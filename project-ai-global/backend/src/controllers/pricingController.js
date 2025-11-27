const pricingService = require('../services/pricingService');

const getPricingPlans = async (req, res) => {
  try {
    // Log the request for monitoring (without sensitive data)
    console.log(`Pricing plans requested by ${req.user ? 'authenticated user' : 'anonymous user'}`);

    const plans = await pricingService.getAllPricingPlans();
    res.json({
      success: true,
      data: plans
    });
  } catch (error) {
    console.error('Error fetching pricing plans:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch pricing plans'
    });
  }
};

const getPricingByRegion = async (req, res) => {
  try {
    // The regionCode validation and sanitization is handled by express-validator in the route
    const { regionCode } = req.params;

    // Additional sanitization if needed
    const sanitizedRegionCode = regionCode.replace(/[^a-zA-Z0-9\-_]/g, '');

    console.log(`Pricing for region ${sanitizedRegionCode} requested by ${req.user ? 'authenticated user' : 'anonymous user'}`);

    const plans = await pricingService.getPricingByRegion(sanitizedRegionCode);

    res.json({
      success: true,
      data: plans
    });
  } catch (error) {
    console.error(`Error fetching pricing for region ${req.params.regionCode}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch pricing for the specified region'
    });
  }
};

const calculateEstimate = async (req, res) => {
  try {
    // The validation is handled by express-validator in the route
    const { region, plan, usage } = req.body;

    // Additional sanitization if needed
    const sanitizedRegion = region ? region.replace(/[^a-zA-Z0-9\-_]/g, '') : '';
    const sanitizedPlan = plan ? plan.replace(/[^a-zA-Z0-9\-_]/g, '') : '';

    const estimate = await pricingService.calculateEstimate(sanitizedRegion, sanitizedPlan, usage);

    res.json({
      success: true,
      data: estimate
    });
  } catch (error) {
    console.error('Error calculating estimate:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to calculate pricing estimate'
    });
  }
};

module.exports = {
  getPricingPlans,
  getPricingByRegion,
  calculateEstimate
};