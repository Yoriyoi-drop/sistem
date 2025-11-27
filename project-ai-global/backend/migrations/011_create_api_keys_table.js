// Migration to create api_keys table
exports.up = async function ( knex ) {
  // Create api_keys table
  await knex.schema.createTable('api_keys', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('key_name', 100).notNullable();
    table.string('api_key_hash', 255).notNullable().unique();
    table.jsonb('permissions'); // Define what operations this key can perform
    table.boolean('is_active').defaultTo(true);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('expires_at');
    
    // Foreign key constraint
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  });

  // Create indexes
  await knex.schema.table('api_keys', table => {
    table.index(['user_id']);
    table.index(['api_key_hash']);
    table.index(['is_active']);
  });
};

exports.down = async function ( knex ) {
  await knex.schema.dropTableIfExists('api_keys');
};