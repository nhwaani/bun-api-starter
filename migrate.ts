import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

async function run() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('DATABASE_URL is required');
    process.exit(1);
  }

  const queryClient = postgres(url, { max: 1 });
  const db = drizzle(queryClient);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      name VARCHAR(255) NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  console.log('Migration complete');
  await queryClient.end();
}

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
