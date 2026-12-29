import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatPriceFrom,
  getService,
  PRICING_NOTE,
  SERVICES,
  serviceOffer,
  WHATSAPP_MESSAGES,
  WHATSAPP_URL,
  whatsappLink,
} from './constants';

const CHAT = 'https://wa.me/573241149554';

describe('constants', () => {
  describe(whatsappLink, () => {
    it('opens a chat with the owner number and the message already typed', () => {
      expect(whatsappLink('Hola, quiero una página')).toBe(
        `${CHAT}?text=Hola%2C%20quiero%20una%20p%C3%A1gina`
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

  describe(getService, () => {
    it('returns the package for its page slug', () => {
      expect(getService('landing-pages').name).toBe('Landing page');
    });
  });

  describe('service pages', () => {
    it('gives every package its own page under the portfolio routes', () => {
      for (const service of SERVICES) {
        const page = path.join(
          process.cwd(),
          'src/app/[locale]/(portfolio)',
          service.slug,
          'page.tsx'
        );

        expect(existsSync(page)).toBeTruthy();
      }
    });
  });

  describe('package prices and delivery times', () => {
    it.each([
      ['landing-pages', 'Desde $850.000 COP', '7 a 10 días hábiles'],
      ['paginas-web-cali', 'Desde $1.700.000 COP', '3 a 4 semanas'],
      ['automatizacion-whatsapp', 'Desde $1.200.000 COP', '1 a 2 semanas'],
    ] as const)(
      'shows the %s package price and delivery time',
      (slug, price, delivery) => {
        const service = getService(slug);

        expect(`Desde ${formatPriceFrom(service.priceFromCop)}`).toBe(price);
        expect(service.delivery).toBe(delivery);
      }
    );

    it('notes that Meta charges WhatsApp messages apart only on the WhatsApp package', () => {
      expect(getService('automatizacion-whatsapp').priceNote).toBe(
        'Lo que Meta cobra por los mensajes de WhatsApp va aparte'
      );
      expect(getService('landing-pages').priceNote).toBeNull();
      expect(getService('paginas-web-cali').priceNote).toBeNull();
    });

    it('explains when delivery times start and that the final price is confirmed by WhatsApp', () => {
      expect(PRICING_NOTE).toBe(
        'Los tiempos cuentan desde que me envías textos y fotos. El precio final depende de lo que necesites; te lo confirmo por WhatsApp'
      );
    });
  });

  describe(serviceOffer, () => {
    it('gives the structured data the minimum price in Colombian pesos', () => {
      expect(serviceOffer(getService('paginas-web-cali'))).toStrictEqual({
        '@type': 'Offer',
        priceCurrency: 'COP',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 1_700_000,
          priceCurrency: 'COP',
        },
      });
    });
  });
});
