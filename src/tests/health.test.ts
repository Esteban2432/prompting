import request from 'supertest';
import { describe, expect, test } from 'vitest';

import { app } from '../app.js';

describe('Health endpoint', () => {
  test('responds with status ok', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'ok',
      service: 'tienda-backend-academico'
    });
  });
});