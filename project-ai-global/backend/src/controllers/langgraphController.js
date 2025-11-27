const langgraphService = require('../services/langgraphService');

const getStatus = async (req, res) => {
  try {
    const status = await langgraphService.getStatus();
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    console.error('Error getting LangGraph status:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get LangGraph status'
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

    const result = await langgraphService.executeWorkflow(workflowId, input);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error executing LangGraph workflow:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to execute LangGraph workflow'
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await langgraphService.getHistory();
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Error getting LangGraph history:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get LangGraph history'
    });
  }
};

module.exports = {
  getStatus,
  executeWorkflow,
  getHistory
};