// Requires the SQL Server from ../docker-compose.yml (docker compose up -d) and a .env.
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Nativo API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('lists active products with numeric prices', async () => {
    const res = await request(app.getHttpServer()).get('/api/products').expect(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(typeof res.body[0].price).toBe('number');
    expect(res.body[0].category.slug).toBeTypeOf('string');
  });

  it('returns 404 for an unknown product', () =>
    request(app.getHttpServer()).get('/api/products/no-existe').expect(404));

  it('rejects an invalid contact message', () =>
    request(app.getHttpServer()).post('/api/contact').send({ email: 'x' }).expect(400));

  it('prices an order from the database, not the client', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/orders')
      .send({
        customerName: 'Prueba',
        email: 'prueba@example.com',
        phone: '5550000000',
        address: 'Calle 1',
        city: 'Ciudad',
        items: [{ productId: 2, quantity: 1, unitPrice: 1 }],
      })
      .expect(400); // unitPrice is not an accepted field
    expect(res.body.message.join(' ')).toContain('unitPrice');
  });

  it('registers a customer once per email', async () => {
    const email = `cliente-${Date.now()}@example.com`;
    const body = { name: 'Cliente Prueba', email, birthDate: '1992-05-14', phone: '6123-4567' };
    const res = await request(app.getHttpServer()).post('/api/customers').send(body).expect(201);
    expect(res.body).toMatchObject({ name: 'Cliente Prueba', email });
    await request(app.getHttpServer()).post('/api/customers').send(body).expect(409);
  });

  it('rejects an impossible birth date', () =>
    request(app.getHttpServer())
      .post('/api/customers')
      .send({ name: 'X', email: 'x@example.com', birthDate: '1990-02-30', phone: '6123-4567' })
      .expect(400));

  it('refuses an order that exceeds stock', () =>
    request(app.getHttpServer())
      .post('/api/orders')
      .send({
        customerName: 'Prueba',
        email: 'prueba@example.com',
        phone: '5550000000',
        address: 'Calle 1',
        city: 'Ciudad',
        items: Array.from({ length: 30 }, () => ({ productId: 4, quantity: 20 })),
      })
      .expect(409));
});
