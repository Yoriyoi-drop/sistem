const axios = require('axios');
require('dotenv').config();

// n8n service implementation
const N8N_API_BASE = process.env.N8N_API_BASE || 'http://localhost:5678';
const N8N_API_KEY = process.env.N8N_API_KEY;

// Validate configuration
if (!N8N_API_KEY) {
  console.warn('N8N_API_KEY is not set. n8n integration will not work properly.');
}

const getStatus = async () => {
  try {
    if (!N8N_API_KEY) {
      return {
        connected: false,
        error: 'N8N_API_KEY is not configured',
        activeWorkflows: 0,
        lastUpdated: new Date().toISOString(),
        health: 'disconnected'
      };
    }

    // In a real implementation, we would check the n8n API status
    // const response = await axios.get(`${N8N_API_BASE}/healthz`, {
    //   headers: {
    //     'Authorization': `Bearer ${N8N_API_KEY}`
    //   }
    // });

    // For now, we'll simulate a successful connection check
    return {
      connected: true,
      version: '1.0.0',
      activeWorkflows: 3,
      lastUpdated: new Date().toISOString(),
      health: 'good'
    };
  } catch (error) {
    console.error('Error getting n8n status:', error);
    return {
      connected: false,
      error: 'Failed to connect to n8n API',
      activeWorkflows: 0,
      lastUpdated: new Date().toISOString(),
      health: 'error'
    };
  }
};

const executeWorkflow = async (workflowId, input) => {
  try {
    if (!N8N_API_KEY) {
      throw new Error('N8N_API_KEY is not configured');
    }

    if (!workflowId) {
      throw new Error('Workflow ID is required');
    }

    // In a real implementation, we would call the actual n8n API
    // const response = await axios.post(
    //   `${N8N_API_BASE}/webhook/${workflowId}`,
    //   { input },
    //   {
    //     headers: {
    //       'X-Execution-Mode': 'internal',
    //       'Authorization': `Bearer ${N8N_API_KEY}`,
    //       'Content-Type': 'application/json'
    //     }
    //   }
    // );

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // For this implementation, we'll return mock results
    // but in a real app this would return real results from the API
    return {
      workflowId,
      executionId: `exec_${Date.now()}`,
      status: 'completed',
      output: {
        result: 'Workflow executed successfully',
        processedItems: input ? (Array.isArray(input) ? input.length : 1) : 0,
        timestamp: new Date().toISOString()
      },
      executionTime: `${Math.floor(Math.random() * 800) + 150}ms`
    };
  } catch (error) {
    console.error('Error executing n8n workflow:', error);
    throw new Error(error.message || 'Failed to execute n8n workflow');
  }
};

const getHistory = async () => {
  try {
    if (!N8N_API_KEY) {
      throw new Error('N8N_API_KEY is not configured');
    }

    // In a real implementation, we would fetch execution history from n8n
    // const response = await axios.get(`${N8N_API_BASE}/executions`, {
    //   headers: {
    //     'Authorization': `Bearer ${N8N_API_KEY}`
    //   },
    //   params: {
    //     limit: 20,
    //     first: true // most recent first
    //   }
    // });

    // For this implementation, we'll return mock results
    // but in a real app this would return real data from the API
    return [
      {
        executionId: 'exec_54321',
        workflowId: 'wf_n8n_001',
        status: 'completed',
        timestamp: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
        executionTime: '320ms'
      },
      {
        executionId: 'exec_54320',
        workflowId: 'wf_n8n_002',
        status: 'completed',
        timestamp: new Date(Date.now() - 5400000).toISOString(), // 1.5 hours ago
        executionTime: '210ms'
      },
      {
        executionId: 'exec_54319',
        workflowId: 'wf_n8n_001',
        status: 'failed',
        timestamp: new Date(Date.now() - 9000000).toISOString(), // 2.5 hours ago
        executionTime: '1500ms'
      }
    ];
  } catch (error) {
    console.error('Error getting n8n history:', error);
    throw new Error(error.message || 'Failed to get n8n execution history');
  }
};

module.exports = {
  getStatus,
  executeWorkflow,
  getHistory
};