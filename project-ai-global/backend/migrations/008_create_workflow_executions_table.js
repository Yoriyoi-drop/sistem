// Migration to create workflow_executions table
exports.up = async function ( knex ) {
  // Create workflow_executions table
  await knex.schema.createTable('workflow_executions', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('workflow_id', 255).notNullable(); // Can reference either LangGraph or n8n workflow
    table.string('workflow_type', 20).notNullable(); // 'langgraph' or 'n8n'
    table.string('execution_id', 255).notNullable().unique();
    table.string('status', 20).defaultTo('running'); // running, completed, failed, cancelled
    table.jsonb('input_data');
    table.jsonb('output_data');
    table.integer('execution_time_ms');
    table.timestamp('started_at').defaultTo(knex.fn.now());
    table.timestamp('completed_at');
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('workflow_executions', table => {
    table.index(['user_id']);
    table.index(['workflow_id']);
    table.index(['workflow_type']);
    table.index(['execution_id']);
    table.index(['status']);
    table.index(['started_at']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('workflow_executions');
};