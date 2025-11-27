// backend/src/models/RegionalPricing.js
const { postgresPool } = require('../config/database');

class RegionalPricing {
  static tableName = 'regional_pricing';

  static async findByRegionAndPlan(regionCode, planId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE region_code = $1 AND pricing_plan_id = $2`, 
      [regionCode, planId]
    );
    return result.rows[0];
  }

  static async findByRegion(regionCode) {
    const result = await postgresPool.query(
      `SELECT rp.*, pp.plan_code, pp.name as plan_name 
       FROM ${this.tableName} rp
       JOIN pricing_plans pp ON rp.pricing_plan_id = pp.id
       WHERE rp.region_code = $1 AND pp.is_active = true`, 
      [regionCode]
    );
    return result.rows;
  }

  static async create(regionalPricingData) {
    const { pricingPlanId, regionCode, price, currencyCode } = regionalPricingData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (pricing_plan_id, region_code, price, currency_code) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [pricingPlanId, regionCode, price, currencyCode]
    );
    
    return result.rows[0];
  }

  static async updateByRegionAndPlan(regionCode, planId, updateData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (updateData.price !== undefined) {
      fields.push('price = $' + (values.length + 1));
      values.push(updateData.price);
    }
    if (updateData.currencyCode) {
      fields.push('currency_code = $' + (values.length + 1));
      values.push(updateData.currencyCode);
    }
    
    fields.push('created_at = NOW()');
    query += fields.join(', ') + ` WHERE region_code = $${values.length + 1} AND pricing_plan_id = $${values.length + 2} RETURNING *`;
    values.push(regionCode, planId);
    
    const result = await postgresPool.query(query, values);
    return result.rows[0];
  }

  static async deleteByRegionAndPlan(regionCode, planId) {
    const result = await postgresPool.query(
      `DELETE FROM ${this.tableName} WHERE region_code = $1 AND pricing_plan_id = $2 RETURNING id`, 
      [regionCode, planId]
    );
    return result.rows[0];
  }
}

module.exports = RegionalPricing;