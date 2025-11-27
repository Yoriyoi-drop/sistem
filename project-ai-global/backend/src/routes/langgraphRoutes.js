const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middleware/security');
const langgraphController = require('../controllers/langgraphController');
const { authenticateToken } = require('../middleware/auth');

// Get LangGraph workflow status
router.get('/status',
  // Optional authentication - allow unauthenticated access for status checks
  langgraphController.getStatus
);

// Execute a LangGraph workflow
router.post('/execute',
  authenticateToken, // Require authentication for workflow execution
  body('workflowId').isString().trim().escape().isLength({ max: 100 }).notEmpty(),
  body('input').optional().isObject(),
  handleValidationErrors,
  langgraphController.executeWorkflow
);

// Get workflow history
router.get('/history',
  authenticateToken, // Require authentication for history access
  langgraphController.getHistory
);

module.exports = router;