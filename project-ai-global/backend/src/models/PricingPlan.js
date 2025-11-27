// backend/src/models/PricingPlan.js
const { postgresPool } = require('../config/database');

class PricingPlan {
  static tableName = 'pricing_plans';

  static async findAll() {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE is_active = true ORDER BY base_price ASC`
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE id = $1 AND is_active = true`, 
      [id]
    );
    return result.rows[0];
  }

  static async findByCode(code) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE plan_code = $1 AND is_active = true`, 
      [code]
    );
    return result.rows[0];
  }

  static async create(planData) {
    const { planCode, name, description, basePrice, currencyCode, monthlyExecutionsLimit, maxLanguages, features } = planData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (plan_code, name, description, base_price, currency_code, monthly_executions_limit, max_languages, features) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [planCode, name, description, basePrice, currencyCode, monthlyExecutionsLimit, maxLanguages, features]
    );
    
    return result.rows[0];
  }

  static async update(id, planData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (planData.name) {
      fields.push('name = $' + (values.length + 1));
      values.push(planData.name);
    }
    if (planData.description) {
      fields.push('description = $' + (values.length + 1));
      values.push(planData.description);
    }
    if (planData.basePrice !== undefined) {
      fields.push('base_price = $' + (values.length + 1));
      values.push(planData.basePrice);
    }
    if (planData.currencyCode) {
      fields.push('currency_code = $' + (values.length + 1));
      values.push(planData.currencyCode);
    }
    if (planData.monthlyExecutionsLimit !== undefined) {
      fields.push('monthly_executions_limit = $' + (values.length + 1));
      values.push(planData.monthlyExecutionsLimit);
    }
    if (planData.maxLanguages !== undefined) {
      fields.push('max_languages = $' + (values.length + 1));
      values.push(planData.maxLanguages);
    }
    if (planData.features) {
      fields.push('features = $' + (values.length + 1));
      values.push(planData.features);
    }
    if (planData.isActive !== undefined) {
      fields.push('is_active = $' + (values.length + 1));
      values.push(planData.isActive);
    }
    
    fields.push('created_at = NOW()');
    query += fields.join(', ') + ` WHERE id = $${values.length + 1} RETURNING *`;
    values.push(id);
    
    const result = await postgresPool.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET is_active = false WHERE id = $1 RETURNING id`, 
      [id]
    );
    return result.rows[0];
  }
}

module.exports = PricingPlan;