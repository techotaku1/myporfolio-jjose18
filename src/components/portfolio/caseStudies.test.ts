import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CASES, findCase } from './caseStudies';
import { SERVICES, WHATSAPP_MESSAGES } from './constants';

describe('case studies', () => {
  it('links every case to its live https page', () => {
    for (const item of CASES) {
      expect(new URL(item.url).protocol).toBe('https:');
    }
  });

  it('ships the screenshot of every case in the public folder', () => {
    for (const item of CASES) {
      expect(
        existsSync(path.join(process.cwd(), 'public', item.image))
      ).toBeTruthy();
    }
  });

  it('gives every case a unique slug and its own WhatsApp message', () => {
    const slugs = CASES.map((item) => item.slug);
    const messages = [
      ...Object.values(WHATSAPP_MESSAGES),
      ...SERVICES.map((service) => service.message),
      ...CASES.map((item) => item.message),
    ];

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(messages).size).toBe(messages.length);
  });

  describe(findCase, () => {
    it('returns the case for a known slug', () => {
      expect(findCase('vitaly-skin-care')?.name).toBe('Vitaly Skin Care');
    });

    it('returns undefined for an unknown slug', () => {
      expect(findCase('no-existe')).toBeUndefined();
    });
  });
});
