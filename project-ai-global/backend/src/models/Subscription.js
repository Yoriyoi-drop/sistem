// backend/src/models/Subscription.js
const { postgresPool } = require('../config/database');

class Subscription {
  static tableName = 'subscriptions';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT s.*, pp.plan_code, pp.name as plan_name, pp.base_price, pp.currency_code
       FROM ${this.tableName} s
       JOIN pricing_plans pp ON s.pricing_plan_id = pp.id
       WHERE s.user_id = $1 
       ORDER BY s.start_date DESC`, 
      [userId]
    );
    return result.rows[0]; // Return the most recent subscription
  }

  static async findById(id) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE id = $1`, 
      [id]
    );
    return result.rows[0];
  }

  static async create(subscriptionData) {
    const { userId, pricingPlanId, startDate, endDate, status, paymentMethod, paymentStatus } = subscriptionData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, pricing_plan_id, start_date, end_date, status, payment_method, payment_status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [userId, pricingPlanId, startDate || new Date(), endDate, status || 'active', paymentMethod, paymentStatus || 'pending']
    );
    
    return result.rows[0];
  }

  static async update(id, subscriptionData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (subscriptionData.startDate) {
      fields.push('start_date = $' + (values.length + 1));
      values.push(subscriptionData.startDate);
    }
    if (subscriptionData.endDate) {
      fields.push('end_date = $' + (values.length + 1));
      values.push(subscriptionData.endDate);
    }
    if (subscriptionData.status) {
      fields.push('status = $' + (values.length + 1));
      values.push(subscriptionData.status);
    }
    if (subscriptionData.paymentMethod) {
      fields.push('payment_method = $' + (values.length + 1));
      values.push(subscriptionData.paymentMethod);
    }
    if (subscriptionData.paymentStatus) {
      fields.push('payment_status = $' + (values.length + 1));
      values.push(subscriptionData.paymentStatus);
    }
    
    fields.push('updated_at = NOW()');
    query += fields.join(', ') + ` WHERE id = $${values.length + 1} RETURNING *`;
    values.push(id);
    
    const result = await postgresPool.query(query, values);
    return result.rows[0];
  }

  static async updateStatusByUserId(userId, status) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET status = $1, updated_at = NOW() WHERE user_id = $2 RETURNING *`, 
      [status, userId]
    );
    return result.rows[0];
  }
}

module.exports = Subscription;