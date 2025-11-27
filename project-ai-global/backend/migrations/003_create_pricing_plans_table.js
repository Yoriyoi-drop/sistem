// Migration to create pricing_plans table
exports.up = async function ( knex ) {
  // Create pricing_plans table
  await knex.schema.createTable('pricing_plans', table => {
    table.increments('id').primary();
    table.string('plan_code', 50).notNullable().unique();
    table.string('name', 100).notNullable();
    table.text('description');
    table.decimal('base_price', 10, 2).defaultTo(0);
    table.string('currency_code', 3).defaultTo('USD');
    table.integer('monthly_executions_limit').defaultTo(0);
    table.integer('max_languages').defaultTo(1);
    table.jsonb('features');
    table.boolean('is_active').defaultTo(true);
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

  // Create indexes
  await knex.schema.table('pricing_plans', table => {
    table.index(['plan_code']);
    table.index(['is_active']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('pricing_plans');
};