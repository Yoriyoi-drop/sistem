// Mock pricing data by region
const pricingData = {
  global: {
    starter: { monthly: 0, description: 'Free tier with limited features' },
    professional: { monthly: 49, description: 'Professional tier with advanced features' },
    enterprise: { monthly: 'Custom', description: 'Enterprise tier with custom features' }
  },
  'asia-pacific': {
    starter: { monthly: 0, description: 'Free tier with limited features' },
    professional: { monthly: 39, description: 'Professional tier with regional discount' },
    enterprise: { monthly: 'Custom', description: 'Enterprise tier with custom features' }
  },
  indonesia: {
    starter: { monthly: 0, description: 'Free tier with limited features' },
    professional: { monthly: 350000, description: 'Professional tier in Indonesian Rupiah' },
    enterprise: { monthly: 'Custom', description: 'Enterprise tier with custom features' }
  }
};

const getAllPricingPlans = async () => {
  return pricingData.global;
};

const getPricingByRegion = async (regionCode) => {
  // Normalize the region code to lowercase
  const normalizedRegion = regionCode.toLowerCase();
  
  // Return region-specific pricing or global if not found
  return pricingData[normalizedRegion] || pricingData.global;
};

const calculateEstimate = async (region, plan, usage) => {
  // Get the base pricing
  const regionPricing = await getPricingByRegion(region);
  const planDetails = regionPricing[plan.toLowerCase()];
  
  if (!planDetails) {
    throw new Error(`Plan ${plan} not found for region ${region}`);
  }

  // Calculate additional costs based on usage
  let additionalCost = 0;
  if (usage && plan !== 'enterprise') {
    // Example: Additional cost per 1000 workflow executions beyond base limit
    if (usage.workflowExecutions > 100000) {
      additionalCost = (usage.workflowExecutions - 100000) * 0.01; // $0.01 per execution
    }
    
    // Example: Additional cost for extra languages beyond base limit
    if (usage.languages > 10) {
      additionalCost += (usage.languages - 10) * 10; // $10 per extra language
    }
  }

  return {
    basePrice: planDetails.monthly,
    additionalCost,
    total: typeof planDetails.monthly === 'number' ? planDetails.monthly + additionalCost : 'Custom',
    currency: getCurrencyForRegion(region),
    usage
  };
};

const getCurrencyForRegion = (region) => {
  switch(region.toLowerCase()) {
    case 'indonesia':
      return 'IDR';
    case 'japan':
      return 'JPY';
    case 'korea':
      return 'KRW';
    case 'china':
      return 'CNY';
    case 'thailand':
      return 'THB';
    case 'vietnam':
      return 'VND';
    default:
      return 'USD';
  }
};

module.exports = {
  getAllPricingPlans,
  getPricingByRegion,
  calculateEstimate
};