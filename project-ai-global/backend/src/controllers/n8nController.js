const n8nService = require('../services/n8nService');

const getStatus = async (req, res) => {
  try {
    const status = await n8nService.getStatus();
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    console.error('Error getting n8n status:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get n8n status'
    });
  }
};

const executeWorkflow = async (req, res) => {
  try {
    const { workflowId, input } = req.body;

    // Validate required fields
    if (!workflowId) {
      return res.status(400).json({
        success: false,
        error: 'Workflow ID is required'
      });
    }

    const result = await n8nService.executeWorkflow(workflowId, input);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error executing n8n workflow:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to execute n8n workflow'
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await n8nService.getHistory();
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Error getting n8n history:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get n8n history'
    });
  }
};

module.exports = {
  getStatus,
  executeWorkflow,
  getHistory
};