import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Mock } from 'vitest';
import { PROFILE } from '@/components/portfolio/constants';

/*
 * The form is a client's only way in without WhatsApp. These tests call the
 * route directly with a fake mail transport, so they never send a message, not
 * even on a computer that has the real password.
 */
const { sendMail, createTransport } = vi.hoisted(() => {
  const send = vi.fn<(message: object) => Promise<object>>();
  // Typed loosely: only the one method the route uses is faked.
  const create: Mock = vi.fn<() => { sendMail: typeof send }>(() => ({
    sendMail: send,
  }));
  return { sendMail: send, createTransport: create };
});

vi.mock(import('nodemailer'), () => ({ createTransport }));

const MESSAGE = {
  name: 'Ana Pérez',
  email: 'visitor@example.com',
  msg: 'Quiero una página para mi restaurante.',
};

const submit = async (body: unknown) => {
  const { POST } = await import('@/app/api/contact/route');
  return await POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  );
};

describe('the contact form', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv('DATABASE_URL', 'postgresql://unused:unused@localhost:1/unused');
    vi.stubEnv('PASS_NODEMAILER', 'not-a-real-password');
    sendMail.mockResolvedValue({});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('delivers the message to the address the page shows, ready to be answered', async () => {
    const response = await submit(MESSAGE);

    expect(response.status).toBe(200);
    expect(sendMail).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        to: PROFILE.email,
        replyTo: MESSAGE.email,
        subject: expect.stringContaining(MESSAGE.name),
        text: expect.stringContaining(MESSAGE.msg),
      })
    );
  });

  it.each([
    ['no name', { ...MESSAGE, name: '  ' }],
    ['an address that is not an email', { ...MESSAGE, email: 'visitor' }],
    ['almost no message', { ...MESSAGE, msg: 'hola' }],
    ['a message that is not text', { ...MESSAGE, msg: { $ne: '' } }],
  ])('refuses a message with %s', async (_, body) => {
    const response = await submit(body);

    expect(response.status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  // The page tells the visitor to use another channel when the answer is not ok.
  it('admits it when the message was not sent', async () => {
    sendMail.mockRejectedValue(new Error('Gmail is down'));
    const response = await submit(MESSAGE);

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toStrictEqual({
      error: 'Failed to send message',
    });
  });

  it('admits it when the mail password is missing', async () => {
    vi.stubEnv('PASS_NODEMAILER', undefined);
    const response = await submit(MESSAGE);

    expect(response.status).toBe(503);
    expect(createTransport).not.toHaveBeenCalled();
  });
});
