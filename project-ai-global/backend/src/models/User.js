// backend/src/models/User.js
const { postgresPool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static tableName = 'users';

  static async findAll() {
    const result = await postgresPool.query(`SELECT * FROM ${this.tableName} WHERE is_active = true`);
    return result.rows;
  }

  static async findById(id) {
    const result = await postgresPool.query(
      `SELECT id, email, first_name, last_name, company_name, region_code, created_at, updated_at 
       FROM ${this.tableName} 
       WHERE id = $1 AND is_active = true`, 
      [id]
    );
    return result.rows[0];
  }

  static async findByEmail(email) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE email = $1`, 
      [email]
    );
    return result.rows[0];
  }

  static async create(userData) {
    const { email, password, firstName, lastName, companyName, regionCode } = userData;
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (email, password_hash, first_name, last_name, company_name, region_code) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, email, first_name, last_name, company_name, region_code, created_at`,
      [email, hashedPassword, firstName, lastName, companyName, regionCode]
    );
    
    return result.rows[0];
  }

  static async update(id, userData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (userData.firstName) {
      fields.push('first_name = $' + (values.length + 1));
      values.push(userData.firstName);
    }
    if (userData.lastName) {
      fields.push('last_name = $' + (values.length + 1));
      values.push(userData.lastName);
    }
    if (userData.companyName) {
      fields.push('company_name = $' + (values.length + 1));
      values.push(userData.companyName);
    }
    if (userData.regionCode) {
      fields.push('region_code = $' + (values.length + 1));
      values.push(userData.regionCode);
    }
    if (userData.password) {
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
      fields.push('password_hash = $' + (values.length + 1));
      values.push(hashedPassword);
    }
    
    fields.push('updated_at = NOW()');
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

module.exports = User;