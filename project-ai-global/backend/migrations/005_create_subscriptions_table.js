// Migration to create subscriptions table
exports.up = async function ( knex ) {
  // Create subscriptions table
  await knex.schema.createTable('subscriptions', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.integer('pricing_plan_id').unsigned().notNullable();
    table.timestamp('start_date').defaultTo(knex.fn.now());
    table.timestamp('end_date');
    table.string('status', 20).defaultTo('active'); // active, inactive, cancelled, expired
    table.string('payment_method', 50);
    table.string('payment_status', 20).defaultTo('pending'); // pending, paid, failed
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key constraints
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.foreign('pricing_plan_id').references('id').inTable('pricing_plans').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('subscriptions', table => {
    table.index(['user_id']);
    table.index(['pricing_plan_id']);
    table.index(['status']);
    table.index(['payment_status']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('subscriptions');
};