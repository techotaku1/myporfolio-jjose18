import { spawn, spawnSync } from 'node:child_process';
import type { ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import path from 'node:path';
import { setInterval } from 'node:timers/promises';

const root = path.resolve(import.meta.dirname, '../..');
const READY_TIMEOUT = 60_000;

const getFreePort = async () => {
  const server = createServer().listen(0);
  await once(server, 'listening');
  const address = server.address();
  server.close();

  if (!address || typeof address === 'string') {
    throw new Error('Could not find a free port');
  }
  return address.port;
};

const stop = (server: ChildProcess) => {
  if (server.exitCode !== null || server.pid === undefined) {
    return;
  }
  // `next dev` serves from a child process. A signal reaches it on Linux and
  // macOS, but Windows would only end the parent and leave the port taken.
  if (process.platform === 'win32') {
    // Its exit code is ignored: it fails when a child ends before its turn.
    spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], {
      stdio: 'ignore',
    });
  } else {
    server.kill('SIGTERM');
  }
};

/**
 * Serves the site for the acceptance tests and leaves its address in
 * `ACCEPTANCE_URL`, which the test workers inherit.
 *
 * It uses the dev server rather than a production build because `next build`
 * downloads the Google fonts and fails without network, while dev falls back
 * to system fonts. To test a server you started yourself, such as a production
 * build, set `ACCEPTANCE_URL`, and then this file is not used.
 * @returns The teardown that stops the server.
 */
export default async function startSite() {
  const port = await getFreePort();
  let output = '';
  const server = spawn(
    process.execPath,
    [
      path.join(root, 'node_modules/next/dist/bin/next'),
      'dev',
      '--port',
      String(port),
    ],
    {
      cwd: root,
      env: {
        ...process.env,
        NODE_ENV: 'development',
        BROWSER_TO_TERMINAL_DISABLED: 'true',
        // No page opens a connection; `Env.ts` only asks for a value.
        DATABASE_URL: 'postgresql://unused:unused@localhost:1/unused',
        // Real environment variables win over `.env`, so no test can send mail
        // or report to Sentry from a computer that has the owner's keys.
        PASS_NODEMAILER: '',
        NEXT_PUBLIC_SENTRY_DISABLED: 'true',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );
  const collect = (chunk: Buffer) => {
    output += chunk.toString();
  };
  server.stdout.on('data', collect);
  server.stderr.on('data', collect);

  const findAddress = async () => {
    // Next allows one dev server per folder and names the one that is running.
    // It serves this same code, so use it and leave it running.
    const running = /(?<=already running[\s\S]*?Local:\s+)http:\/\/\S+/u.exec(
      output
    )?.[0];
    if (running) {
      return running;
    }
    const own = `http://localhost:${port}`;
    try {
      const response = await fetch(`${own}/robots.txt`);
      return response.ok ? own : null;
    } catch {
      return null;
    }
  };

  const deadline = Date.now() + READY_TIMEOUT;
  for await (const _ of setInterval(250)) {
    const address = await findAddress();
    if (address) {
      process.env.ACCEPTANCE_URL = address;
      break;
    }
    if (server.exitCode !== null || Date.now() > deadline) {
      stop(server);
      throw new Error(`The site did not start:\n${output}`);
    }
  }

  return () => {
    stop(server);
  };
}
