import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/server.js';  // Export app from server.ts for testing

let server: any;

describe('API Endpoints', () => {
  beforeAll(() => { server = app.listen(0); });
  afterAll(() => { server.close(); });

  it('/api/users returns processed data', async () => {
    const res = await request(server).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
