// Migration to create usage_tracking table
exports.up = async function ( knex ) {
  // Create usage_tracking table
  await knex.schema.createTable('usage_tracking', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.date('month_year'); // First day of the month being tracked
    table.integer('executions_count').defaultTo(0);
    table.decimal('ai_credits_used', 10, 2).defaultTo(0);
    table.integer('api_calls_count').defaultTo(0);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    
    // Unique constraint
    table.unique(['user_id', 'month_year']);
  });

  // Create indexes
  await knex.schema.table('usage_tracking', table => {
    table.index(['user_id']);
    table.index(['month_year']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('usage_tracking');
};