import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.ts';

const globalQueryClient = postgres(process.env.DATABASE_URL!, {
  max: 5,
  ssl: 'require',
  prepare: true,
});
export const db = drizzle(globalQueryClient, { schema });
export { schema };
export type DB = typeof db;
