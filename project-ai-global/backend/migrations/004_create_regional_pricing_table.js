// Migration to create regional_pricing table
exports.up = async function ( knex ) {
  // Create regional_pricing table
  await knex.schema.createTable('regional_pricing', table => {
    table.increments('id').primary();
    table.integer('pricing_plan_id').unsigned().notNullable();
    table.string('region_code', 10).notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.string('currency_code', 3).notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('pricing_plan_id').references('id').inTable('pricing_plans').onDelete('CASCADE');
    
    // Unique constraint
    table.unique(['pricing_plan_id', 'region_code']);
  });

  // Create indexes
  await knex.schema.table('regional_pricing', table => {
    table.index(['region_code']);
    table.index(['pricing_plan_id']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('regional_pricing');
};