# Ahad Mohammadi’s portfolio

One public page at `/` and a private callback inbox at `/admin`. The site starts in English and remembers the visitor’s language and theme. Callback requests stay in PostgreSQL; the site does not send emails or publish Ahad’s phone number.

## Run locally

Use Node.js 24 and PostgreSQL. Run `npm ci`, copy `.env.example` to `.env.local`, and fill in the values below. Then run `npm run db:setup` and `npm run dev`. The public page can be previewed without credentials, but callback submission and inbox sign-in require configuration.

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. Use the provider’s pooled, TLS-enabled URL on Vercel. |
| `AUTH_SECRET` | A random secret, e.g. from `openssl rand -base64 32`. Use a different secret per environment. |
| `ADMIN_PASSWORD_HASH` | Salted password hash for the `ahad` login: 16 random bytes of salt as hex, followed by `:`, followed by the hex output of `scryptSync(password, saltBytes, 64)` using Node.js defaults. Store the hash, not the password, in Vercel. |

## Deploy on Vercel

1. Deploy the project to Vercel with the Next.js preset and Node.js 24.
2. Provision managed Postgres (for example via the Vercel Marketplace). Add the pooled connection string to the project’s **Production** environment as `DATABASE_URL`. Apply `db/schema.sql` once in the provider’s SQL console, or run `npm run db:setup` with that database URL.
3. Generate a strong unique owner password, store it privately, and set its `ADMIN_PASSWORD_HASH` and a new `AUTH_SECRET` as sensitive **Production** environment variables. Leave them out of source control and use separate credentials and a separate database if you enable previews.
4. Redeploy. Submit a test callback from `/`, sign into `/admin` as `ahad`, mark it called, and delete it.

Callback submissions are limited to five per hour per requester using Vercel’s forwarded IP. The stored rate-limit key is a keyed digest, not a raw IP. When reviewing requests, delete those you no longer need.

To add Telegram when the public handle is ready, set `profile.telegram` in `lib/content.ts` to its `https://t.me/...` URL. The public résumé PDF and demos of the internal case studies are not included.
