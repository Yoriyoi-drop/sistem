// backend/src/models/LangGraphWorkflow.js
const { postgresPool } = require('../config/database');

class LangGraphWorkflow {
  static tableName = 'langgraph_workflows';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 AND is_active = true ORDER BY created_at DESC`, 
      [userId]
    );
    return result.rows;
  }

  static async findById(id, userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE id = $1 AND user_id = $2 AND is_active = true`, 
      [id, userId]
    );
    return result.rows[0];
  }

  static async findByWorkflowId(workflowId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE workflow_id = $1 AND is_active = true`, 
      [workflowId]
    );
    return result.rows[0];
  }

  static async create(workflowData) {
    const { userId, workflowName, workflowId, description, config } = workflowData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, workflow_name, workflow_id, description, config) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [userId, workflowName, workflowId, description, config]
    );
    
    return result.rows[0];
  }

  static async update(id, userId, workflowData) {
    const fields = [];
    const values = [];
    let query = `UPDATE ${this.tableName} SET `;
    
    // Build dynamic query based on provided fields
    if (workflowData.workflowName) {
      fields.push('workflow_name = $' + (values.length + 1));
      values.push(workflowData.workflowName);
    }
    if (workflowData.description) {
      fields.push('description = $' + (values.length + 1));
      values.push(workflowData.description);
    }
    if (workflowData.config) {
      fields.push('config = $' + (values.length + 1));
      values.push(workflowData.config);
    }
    if (workflowData.isActive !== undefined) {
      fields.push('is_active = $' + (values.length + 1));
      values.push(workflowData.isActive);
    }
    
    fields.push('updated_at = NOW()');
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

module.exports = LangGraphWorkflow;