// backend/src/models/UserPreference.js
const { postgresPool } = require('../config/database');

class UserPreference {
  static tableName = 'user_preferences';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1`, 
      [userId]
    );
    return result.rows[0];
  }

  static async create(preferencesData) {
    const { userId, languageCode, timezone, dateFormat, notificationSettings } = preferencesData;
    
    try {
      const result = await postgresPool.query(
        `INSERT INTO ${this.tableName} 
         (user_id, language_code, timezone, date_format, notification_settings) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING *`,
        [userId, languageCode, timezone, dateFormat, notificationSettings]
      );
      
      return result.rows[0];
    } catch (error) {
      // If duplicate key error (user already has preferences), we'll update instead
      if (error.code === '23505') { // unique violation
        return await this.update(userId, preferencesData);
      }
      throw error;
    }
  }

  static async update(userId, preferencesData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (preferencesData.languageCode) {
      fields.push('language_code = $' + (values.length + 1));
      values.push(preferencesData.languageCode);
    }
    if (preferencesData.timezone) {
      fields.push('timezone = $' + (values.length + 1));
      values.push(preferencesData.timezone);
    }
    if (preferencesData.dateFormat) {
      fields.push('date_format = $' + (values.length + 1));
      values.push(preferencesData.dateFormat);
    }
    if (preferencesData.notificationSettings) {
      fields.push('notification_settings = $' + (values.length + 1));
      values.push(preferencesData.notificationSettings);
    }
    
    fields.push('updated_at = NOW()');
    query += fields.join(', ') + ` WHERE user_id = $${values.length + 1} RETURNING *`;
    values.push(userId);
    
    const result = await postgresPool.query(query, values);
    return result.rows[0];
  }

  static async updateNotificationSettings(userId, notificationSettings) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET notification_settings = $1, updated_at = NOW()
       WHERE user_id = $2 RETURNING *`,
      [notificationSettings, userId]
    );
    return result.rows[0];
  }
}

module.exports = UserPreference;