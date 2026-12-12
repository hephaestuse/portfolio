import 'server-only';
import postgres from 'postgres';

let sql: ReturnType<typeof postgres> | undefined;
export function database() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not configured');
  return sql ??= postgres(url, { max: 2, prepare: false, idle_timeout: 20, connect_timeout: 8 });
}

export type CallbackRequest = { id: string; name: string; phone: string; message: string; created_at: Date; called_at: Date | null };
