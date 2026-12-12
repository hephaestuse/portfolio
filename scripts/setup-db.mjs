import { readFile } from 'node:fs/promises';
import postgres from 'postgres';

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL before applying the schema.');
const sql = postgres(process.env.DATABASE_URL, { max: 1, connect_timeout: 8 });
try {
  await sql.unsafe(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
  console.log('Callback inbox schema is ready.');
} finally {
  await sql.end();
}
