// backend/src/models/WorkflowExecution.js
const { postgresPool } = require('../config/database');

class WorkflowExecution {
  static tableName = 'workflow_executions';

  static async findByUserId(userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE user_id = $1 ORDER BY started_at DESC LIMIT 50`, 
      [userId]
    );
    return result.rows;
  }

  static async findById(id, userId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE id = $1 AND user_id = $2`, 
      [id, userId]
    );
    return result.rows[0];
  }

  static async findByExecutionId(executionId) {
    const result = await postgresPool.query(
      `SELECT * FROM ${this.tableName} WHERE execution_id = $1`, 
      [executionId]
    );
    return result.rows[0];
  }

  static async create(executionData) {
    const { userId, workflowId, workflowType, executionId, status, inputData, outputData, executionTimeMs } = executionData;
    
    const result = await postgresPool.query(
      `INSERT INTO ${this.tableName} 
       (user_id, workflow_id, workflow_type, execution_id, status, input_data, output_data, execution_time_ms) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [userId, workflowId, workflowType, executionId, status, inputData, outputData, executionTimeMs]
    );
    
    return result.rows[0];
  }

  static async updateStatus(executionId, status, outputData, executionTimeMs) {
    const result = await postgresPool.query(
      `UPDATE ${this.tableName} 
       SET status = $1, output_data = $2, execution_time_ms = $3, completed_at = NOW()
       WHERE execution_id = $4 
       RETURNING *`,
      [status, outputData, executionTimeMs, executionId]
    );
    return result.rows[0];
  }

  static async getStatsByUserId(userId, days = 30) {
    const result = await postgresPool.query(
      `SELECT 
         COUNT(*) as total_executions,
         COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_executions,
         COUNT(CASE WHEN status = 'failed' THEN 1 END) as failed_executions,
         AVG(execution_time_ms) as avg_execution_time
       FROM ${this.tableName}
       WHERE user_id = $1 AND started_at >= NOW() - INTERVAL '${days} days'`,
      [userId]
    );
    return result.rows[0];
  }
}

module.exports = WorkflowExecution;