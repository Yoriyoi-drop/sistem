// backend/src/models/UsageTracking.js
const { postgresPool } = require('../config/database');

class UsageTracking {
  static tableName = 'usage_tracking';

  static async findByUserIdAndMonth(userId, monthYear) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 AND month_year = $2`, 
      [userId, monthYear]
    );
    return result.rows[0];
  }

  static async findByUserId(userId, limit = 12) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 
       ORDER BY month_year DESC LIMIT $2`, 
      [userId, limit]
    );
    return result.rows;
  }

  static async createOrUpdate(usageData) {
    const { userId, monthYear, executionsCount, aiCreditsUsed, apiCallsCount } = usageData;
    
    // Check if a record already exists for this user and month
    const existing = await this.findByUserIdAndMonth(userId, monthYear);
    
    if (existing) {
      // Update existing record
      const result = await postgresPool.query(
        `UPDATE ${this.tableName} 
         SET executions_count = executions_count + $1, 
             ai_credits_used = ai_credits_used + $2,
             api_calls_count = api_calls_count + $3,
             updated_at = NOW()
         WHERE user_id = $4 AND month_year = $5
         RETURNING *`,
        [executionsCount, aiCreditsUsed, apiCallsCount, userId, monthYear]
      );
      return result.rows[0];
    } else {
      // Create new record
      const result = await postgresPool.query(
        `INSERT INTO ${this.tableName} 
         (user_id, month_year, executions_count, ai_credits_used, api_calls_count) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING *`,
        [userId, monthYear, executionsCount, aiCreditsUsed, apiCallsCount]
      );
      return result.rows[0];
    }
  }

  static async incrementUsage(userId, monthYear, executionsCount = 0, aiCreditsUsed = 0, apiCallsCount = 0) {
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, month_year, executions_count, ai_credits_used, api_calls_count) 
       VALUES ($1, $2, $3, $4, $5) 
       ON CONFLICT (user_id, month_year)
       DO UPDATE SET 
         executions_count = usage_tracking.executions_count + EXCLUDED.executions_count,
         ai_credits_used = usage_tracking.ai_credits_used + EXCLUDED.ai_credits_used,
         api_calls_count = usage_tracking.api_calls_count + EXCLUDED.api_calls_count,
         updated_at = NOW()
       RETURNING *`,
      [userId, monthYear, executionsCount, aiCreditsUsed, apiCallsCount]
    );
    return result.rows[0];
  }
}

module.exports = UsageTracking;