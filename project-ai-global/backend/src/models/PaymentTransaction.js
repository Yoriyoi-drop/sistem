// backend/src/models/PaymentTransaction.js
const { postgresPool } = require('../config/database');

class PaymentTransaction {
  static tableName = 'payment_transactions';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 ORDER BY transaction_date DESC`, 
      [userId]
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE id = $1`, 
      [id]
    );
    return result.rows[0];
  }

  static async findByTransactionId(transactionId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE transaction_id = $1`, 
      [transactionId]
    );
    return result.rows[0];
  }

  static async create(transactionData) {
    const { userId, subscriptionId, transactionId, amount, currencyCode, paymentMethod, status, metadata } = transactionData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, subscription_id, transaction_id, amount, currency_code, payment_method, status, metadata) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [userId, subscriptionId, transactionId, amount, currencyCode, paymentMethod, status, metadata]
    );
    
    return result.rows[0];
  }

  static async updateStatus(transactionId, status) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} SET status = $1 WHERE transaction_id = $2 RETURNING *`, 
      [status, transactionId]
    );
    return result.rows[0];
  }

  static async getRecentTransactions(userId, limit = 10) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 
       ORDER BY transaction_date DESC LIMIT $2`, 
      [userId, limit]
    );
    return result.rows;
  }
}

module.exports = PaymentTransaction;