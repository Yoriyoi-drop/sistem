// backend/src/models/ApiKey.js
const { postgresPool } = require('../config/database');

class ApiKey {
  static tableName = 'api_keys';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT id, key_name, is_active, created_at, expires_at FROM ${this.tableName} 
       WHERE user_id = $1 AND is_active = true ORDER BY created_at DESC`, 
      [userId]
    );
    return result.rows;
  }

  static async findByHash(apiKeyHash) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE api_key_hash = $1 AND is_active = true`, 
      [apiKeyHash]
    );
    return result.rows[0];
  }

  static async findByIdAndUserId(id, userId) {
    const result = await postgresPool.query(
      `SELECT id, key_name, is_active, created_at, expires_at FROM ${this.tableName} 
       WHERE id = $1 AND user_id = $2 AND is_active = true`, 
      [id, userId]
    );
    return result.rows[0];
  }

  static async create(apiKeyData) {
    const { userId, keyName, apiKeyHash, permissions } = apiKeyData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, key_name, api_key_hash, permissions) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, key_name, created_at`,
      [userId, keyName, apiKeyHash, permissions]
    );
    
    return result.rows[0];
  }

  static async update(id, userId, updateData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (updateData.keyName) {
      fields.push('key_name = $' + (values.length + 1));
      values.push(updateData.keyName);
    }
    if (updateData.permissions) {
      fields.push('permissions = $' + (values.length + 1));
      values.push(updateData.permissions);
    }
    if (updateData.isActive !== undefined) {
      fields.push('is_active = $' + (values.length + 1));
      values.push(updateData.isActive);
    }
    if (updateData.expiresAt) {
      fields.push('expires_at = $' + (values.length + 1));
      values.push(updateData.expiresAt);
    }
    
    query += fields.join(', ') + ` WHERE id = $${values.length + 1} AND user_id = $${values.length + 2} RETURNING *`;
    values.push(id, userId);
    
    const result = await postgresPool.query(query, values);
    return result.rows[0];
  }

  static async delete(id, userId) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET is_active = false WHERE id = $1 AND user_id = $2 RETURNING id`, 
      [id, userId]
    );
    return result.rows[0];
  }
}

module.exports = ApiKey;