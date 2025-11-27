const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middleware/security');
const n8nController = require('../controllers/n8nController');
const { authenticateToken } = require('../middleware/auth');

// Get n8n workflow status
router.get('/status',
  // Optional authentication - allow unauthenticated access for status checks
  n8nController.getStatus
);

// Execute an n8n workflow
router.post('/execute',
  authenticateToken, // Require authentication for workflow execution
  body('workflowId').isString().trim().escape().isLength({ max: 100 }).notEmpty(),
  body('input').optional().isObject(),
  handleValidationErrors,
  n8nController.executeWorkflow
);

// Get n8n workflow history
router.get('/history',
  authenticateToken, // Require authentication for history access
  n8nController.getHistory
);

module.exports = router;