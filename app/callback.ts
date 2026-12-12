'use server';

import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { database } from '../lib/db';
import { parseCallback } from '../lib/validation';

export type CallbackState = 'idle' | 'saved' | 'limited' | 'failed' | 'name' | 'phone' | 'message';

export async function requestCallback(_: CallbackState, form: FormData): Promise<CallbackState> {
  const request = parseCallback(form);
  if (request.error) return request.error;
  try {
    const secret = process.env.AUTH_SECRET;
    if (!secret) return 'failed';
    const ip = (await headers()).get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
    const key = createHmac('sha256', secret).update(ip).digest('hex');
    const created = await database().begin(async sql => {
      // Serialize requests from the same source so concurrent submissions cannot bypass the limit.
      await sql`select pg_advisory_xact_lock(hashtextextended(${key}, 0))`;
      const [limit] = await sql`select count(*)::int as total from callback_requests where rate_key = ${key} and created_at > now() - interval '1 hour'`;
      if (limit.total >= 5) return false;
      await sql`insert into callback_requests (name, phone, message, rate_key) values (${request.name}, ${request.phone}, ${request.message}, ${key})`;
      return true;
    });
    return created ? 'saved' : 'limited';
  } catch {
    console.error('Could not save callback request');
    return 'failed';
  }
}
