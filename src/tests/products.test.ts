import request from 'supertest';
import { afterAll, beforeEach, describe, expect, test } from 'vitest';

import { app } from '../app.js';
import { prisma } from '../lib/prisma.js';

async function clearProductData(): Promise<void> {
  await prisma.purchaseOrderItem.deleteMany();
  await prisma.inventoryMovement.deleteMany();
  await prisma.product.deleteMany();
}

describe('Products endpoints', () => {
  beforeEach(async () => {
    await clearProductData();
  });

  afterAll(async () => {
    await clearProductData();
    await prisma.$disconnect();
  });

  test('creates a product with valid data', async () => {
    const response = await request(app)
      .post('/products')
      .send({
        name: 'Teclado mecánico',
        description: 'Teclado para pruebas básicas',
        price: 120.5,
        stock: 15
      });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      name: 'Teclado mecánico',
      description: 'Teclado para pruebas básicas',
      price: 120.5,
      stock: 15,
      isActive: true
    });
    expect(typeof response.body.id).toBe('string');
  });

  test('lists products after creating one', async () => {
    const created = await request(app)
      .post('/products')
      .send({
        name: 'Mouse ergonómico',
        description: 'Mouse para validar listado',
        price: 55,
        stock: 8
      });

    const response = await request(app).get('/products');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0]).toMatchObject({
      id: created.body.id,
      name: 'Mouse ergonómico'
    });
  });

  test('returns a product by id', async () => {
    const created = await request(app)
      .post('/products')
      .send({
        name: 'Monitor',
        description: 'Monitor para consultar por id',
        price: 300,
        stock: 4
      });

    const response = await request(app).get(`/products/${created.body.id}`);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      id: created.body.id,
      name: 'Monitor',
      description: 'Monitor para consultar por id',
      price: 300,
      stock: 4,
      isActive: true
    });
  });
});