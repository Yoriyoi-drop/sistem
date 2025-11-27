const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const { handleValidationErrors } = require('../middleware/security');
const pricingController = require('../controllers/pricingController');
const { optionalAuthenticateToken } = require('../middleware/auth');

// Get all pricing plans
router.get('/', optionalAuthenticateToken, pricingController.getPricingPlans);

// Get pricing by region
router.get('/region/:regionCode',
  param('regionCode')
    .isString()
    .trim()
    .escape()
    .isLength({ max: 50 })
    .matches(/^[a-zA-Z0-9\-_]+$/),  // Only alphanumeric, hyphens, and underscores
  handleValidationErrors,
  optionalAuthenticateToken,
  pricingController.getPricingByRegion
);

// Calculate pricing estimate
router.post('/estimate',
  optionalAuthenticateToken,
  body('region').optional().isString().trim().escape().isLength({ max: 50 }),
  body('plan').optional().isString().trim().escape().isLength({ max: 50 }),
  body('usage').optional().isObject(),
  body('usage.workflowExecutions').optional().isInt({ min: 0 }),
  body('usage.languages').optional().isInt({ min: 0, max: 100 }),
  handleValidationErrors,
  pricingController.calculateEstimate
);

module.exports = router;