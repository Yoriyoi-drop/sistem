// Migration to create langgraph_workflows table
exports.up = async function ( knex ) {
  // Create langgraph_workflows table
  await knex.schema.createTable('langgraph_workflows', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('workflow_name', 255).notNullable();
    table.string('workflow_id', 255).notNullable().unique();
    table.text('description');
    table.jsonb('config');
    table.boolean('is_active').defaultTo(true);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('langgraph_workflows', table => {
    table.index(['user_id']);
    table.index(['workflow_id']);
    table.index(['is_active']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('langgraph_workflows');
};