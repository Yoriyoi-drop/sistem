// backend/src/models/UserSession.js
const { postgresPool } = require('../config/database');

class UserSession {
  static tableName = 'user_sessions';

  static async create(sessionData) {
    const { userId, sessionToken, refreshToken, expiresAt } = sessionData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, session_token, refresh_token, expires_at) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, user_id, session_token, refresh_token, expires_at, created_at`,
      [userId, sessionToken, refreshToken, expiresAt]
    );
    
    return result.rows[0];
  }

  static async findByToken(sessionToken) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE session_token = $1`, 
      [sessionToken]
    );
    return result.rows[0];
  }

  static async findByRefreshToken(refreshToken) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE refresh_token = $1`, 
      [refreshToken]
    );
    return result.rows[0];
  }

  static async deleteByUserId(userId) {
    const result = await postgresPool.query(
      `DELETE FROM ${this.tableName} WHERE user_id = $1 RETURNING id`, 
      [userId]
    );
    return result.rows[0];
  }

  static async deleteById(id) {
    const result = await postgresPool.query(
      `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING id`, 
      [id]
    );
    return result.rows[0];
  }

  static async updateLastAccessed(id) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET last_accessed = NOW() WHERE id = $1 RETURNING id`, 
      [id]
    );
    return result.rows[0];
  }
}

module.exports = UserSession;