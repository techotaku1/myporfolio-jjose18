import { describe, expect, it } from 'vitest';
import { SERVICES, WHATSAPP_MESSAGES, WHATSAPP_URL, whatsappLink } from './constants';

const CHAT = 'https://wa.me/573241149554';

describe('constants', () => {
  describe(whatsappLink, () => {
    it('opens a chat with the owner number and the message already typed', () => {
      expect(whatsappLink('Hola, quiero una página')).toBe(
        `${CHAT}?text=Hola%2C%20quiero%20una%20p%C3%A1gina`,
      );
    });
  });

  describe('general WhatsApp link', () => {
    it('opens the chat with the general message', () => {
      expect(WHATSAPP_URL).toBe(whatsappLink(WHATSAPP_MESSAGES.general));
    });
  });

  describe('WhatsApp messages', () => {
    it('gives every call to action and every service its own message', () => {
      const messages = [
        ...Object.values(WHATSAPP_MESSAGES),
        ...SERVICES.map((service) => service.message),
      ];

      expect(new Set(messages).size).toBe(messages.length);
    });
  });
});
