// Migration to create user_preferences table
exports.up = async function ( knex ) {
  // Create user_preferences table
  await knex.schema.createTable('user_preferences', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable().unique();
    table.string('language_code', 5).defaultTo('en');
    table.string('timezone', 50).defaultTo('UTC');
    table.string('date_format', 20).defaultTo('MM/DD/YYYY');
    table.jsonb('notification_settings');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('user_preferences', table => {
    table.index(['user_id']);
    table.index(['language_code']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('user_preferences');
};