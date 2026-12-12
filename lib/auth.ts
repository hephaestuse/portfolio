import 'server-only';
import { createHmac, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { database } from './db';

const derive = promisify(scrypt);
const owner = 'ahad';

function passwordHash() {
  return /^([0-9a-f]{32}):([0-9a-f]{128})$/.exec(process.env.ADMIN_PASSWORD_HASH ?? '');
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [Credentials({
    credentials: {
      username: { label: 'Username' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize({ username, password }, request) {
      const secret = process.env.AUTH_SECRET;
      const hash = passwordHash();
      if (!secret || !hash || username !== owner || typeof password !== 'string' || password.length === 0 || password.length > 256) return null;

      const source = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
      const key = createHmac('sha256', secret).update(`admin:${source}`).digest('hex');
      const sql = database();
      const [attempt] = await sql`
        insert into admin_login_limits (rate_key) values (${key})
        on conflict (rate_key) do update
          set attempts = case when admin_login_limits.window_start <= now() - interval '10 minutes' then 1 else admin_login_limits.attempts + 1 end,
              window_start = case when admin_login_limits.window_start <= now() - interval '10 minutes' then now() else admin_login_limits.window_start end
          where admin_login_limits.window_start <= now() - interval '10 minutes' or admin_login_limits.attempts < 10
        returning attempts
      `;
      if (!attempt) return null;

      const actual = await derive(password, Buffer.from(hash[1], 'hex'), 64) as Buffer;
      if (!timingSafeEqual(actual, Buffer.from(hash[2], 'hex'))) return null;
      await sql`delete from admin_login_limits where rate_key = ${key} or window_start <= now() - interval '1 day'`;
      return { id: owner, name: owner };
    },
  })],
  pages: { signIn: '/admin' },
  session: { strategy: 'jwt', maxAge: 60 * 60 * 12 },
});

export function authConfigured() {
  return Boolean(process.env.AUTH_SECRET && process.env.DATABASE_URL && passwordHash());
}
