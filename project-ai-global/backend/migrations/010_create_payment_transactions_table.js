// Migration to create payment_transactions table
exports.up = async function ( knex ) {
  // Create payment_transactions table
  await knex.schema.createTable('payment_transactions', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.integer('subscription_id').unsigned();
    table.string('transaction_id', 255).notNullable().unique();
    table.decimal('amount', 10, 2).notNullable();
    table.string('currency_code', 3).notNullable();
    table.string('payment_method', 50);
    table.string('status', 20).notNullable(); // pending, paid, failed, refunded
    table.timestamp('transaction_date').defaultTo(knex.fn.now());
    table.jsonb('metadata');
    
    // Foreign key constraints
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.foreign('subscription_id').references('id').inTable('subscriptions').onDelete('SET NULL');
  });

  // Create indexes
  await knex.schema.table('payment_transactions', table => {
    table.index(['user_id']);
    table.index(['subscription_id']);
    table.index(['transaction_id']);
    table.index(['status']);
    table.index(['transaction_date']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('payment_transactions');
};