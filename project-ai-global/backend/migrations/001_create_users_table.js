// Migration to create users table
exports.up = async function ( knex ) {
  // Create users table
  await knex.schema.createTable('users', table => {
    table.increments('id').primary();
    table.string('email').notNullable().unique();
    table.string('password_hash').notNullable();
    table.string('first_name', 100);
    table.string('last_name', 100);
    table.string('phone', 20);
    table.string('company_name', 255);
    table.string('region_code', 10).defaultTo('global');
    table.boolean('is_active').defaultTo(true);
    table.boolean('email_verified').defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });

  // Create indexes
  await knex.schema.table('users', table => {
    table.index(['email']);
    table.index(['region_code']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('users');
};