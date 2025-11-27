const request = require('supertest');
const app = require('../../src/server');

describe('Pricing Controller', () => {
  describe('GET /api/pricing', () => {
    it('should return all pricing plans', async () => {
      const response = await request(app)
        .get('/api/pricing')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data).toHaveProperty('starter');
      expect(response.body.data).toHaveProperty('professional');
      expect(response.body.data).toHaveProperty('enterprise');
    });
  });

  describe('GET /api/pricing/region/:regionCode', () => {
    it('should return pricing for a specific region', async () => {
      const response = await request(app)
        .get('/api/pricing/region/indonesia')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });

    it('should return error for invalid region code format', async () => {
      // Testing with invalid characters that should be filtered out by validation
      const response = await request(app)
        .get('/api/pricing/region/invalid<script>alert(1)</script>')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/pricing/estimate', () => {
    it('should calculate pricing estimate', async () => {
      const estimateData = {
        region: 'global',
        plan: 'professional',
        usage: {
          workflowExecutions: 5000,
          languages: 5
        }
      };

      const response = await request(app)
        .post('/api/pricing/estimate')
        .send(estimateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data).toHaveProperty('basePrice');
      expect(response.body.data).toHaveProperty('total');
    });

    it('should return error for invalid usage data', async () => {
      const invalidData = {
        region: 'global',
        plan: 'professional',
        usage: {
          workflowExecutions: -100, // Invalid: negative
          languages: 150 // Invalid: exceeds max
        }
      };

      const response = await request(app)
        .post('/api/pricing/estimate')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });
});