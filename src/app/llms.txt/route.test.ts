import { describe, expect, it } from 'vitest';
import { GET } from './route';

describe(GET, () => {
  it('lists the price and delivery time of every package', async () => {
    const body = await GET().text();

    expect(body).toContain(
      '### Landing page\n' +
        'Una sola página para vender un servicio o una promoción, con un botón que lleva directo a tu WhatsApp.\n'
    );
    expect(body).toContain(
      'Precio: desde $850.000 COP. Entrega: 7 a 10 días hábiles.'
    );
    expect(body).toContain(
      'Precio: desde $1.700.000 COP. Entrega: 3 a 4 semanas.'
    );
    expect(body).toContain(
      'Precio: desde $1.200.000 COP. Entrega: 1 a 2 semanas. Lo que Meta cobra por los mensajes de WhatsApp va aparte.'
    );
  });

  it('explains when delivery times start and that the final price is confirmed by WhatsApp', async () => {
    const body = await GET().text();

    expect(body).toContain(
      'Los tiempos cuentan desde que me envías textos y fotos. El precio final depende de lo que necesites; te lo confirmo por WhatsApp.'
    );
  });
});
