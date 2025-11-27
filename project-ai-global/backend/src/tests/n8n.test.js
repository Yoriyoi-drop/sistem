const request = require('supertest');
const app = require('../../src/server');

describe('n8n Controller', () => {
  // First, we need to authenticate to get a token for protected endpoints
  let authToken;

  beforeAll(async () => {
    // Register a test user
    const registerData = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test.n8n@example.com',
      password: 'password123'
    };

    const registerRes = await request(app)
      .post('/api/auth/register')
      .send(registerData);

    authToken = registerRes.body.data.accessToken;
  });

  describe('GET /api/n8n/status', () => {
    it('should return n8n service status', async () => {
      const response = await request(app)
        .get('/api/n8n/status')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data).toHaveProperty('connected');
      expect(response.body.data).toHaveProperty('health');
    });
  });

  describe('POST /api/n8n/execute', () => {
    it('should execute an n8n workflow with valid token', async () => {
      const workflowData = {
        workflowId: 'test-workflow-456',
        input: { message: 'Hello, n8n!' }
      };

      const response = await request(app)
        .post('/api/n8n/execute')
        .set('Authorization', `Bearer ${authToken}`)
        .send(workflowData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data).toHaveProperty('workflowId');
      expect(response.body.data).toHaveProperty('executionId');
      expect(response.body.data).toHaveProperty('status');
    });

    it('should return error for missing workflowId', async () => {
      const workflowData = {
        input: { message: 'Hello, n8n!' }
      };

      const response = await request(app)
        .post('/api/n8n/execute')
        .set('Authorization', `Bearer ${authToken}`)
        .send(workflowData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return error for unauthenticated request', async () => {
      const workflowData = {
        workflowId: 'test-workflow-456',
        input: { message: 'Hello, n8n!' }
      };

      const response = await request(app)
        .post('/api/n8n/execute')
        .send(workflowData)
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/n8n/history', () => {
    it('should return execution history with valid token', async () => {
      const response = await request(app)
        .get('/api/n8n/history')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return error for unauthenticated request', async () => {
      const response = await request(app)
        .get('/api/n8n/history')
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });
});