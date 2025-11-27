// Migration to create user_sessions table
exports.up = async function ( knex ) {
  // Create user_sessions table
  await knex.schema.createTable('user_sessions', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('session_token').notNullable().unique();
    table.string('refresh_token').notNullable().unique();
    table.timestamp('expires_at').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('last_accessed').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('user_sessions', table => {
    table.index(['user_id']);
    table.index(['session_token']);
    table.index(['refresh_token']);
    table.index(['expires_at']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('user_sessions');
};