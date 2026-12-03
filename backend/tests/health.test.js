const express = require('express');
const request = require('supertest');

const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'backend' });
});

describe('Backend Health Check', () => {
  test('should return healthy status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'healthy',
      service: 'backend'
    });
  });
});
