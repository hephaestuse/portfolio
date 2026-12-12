'use server';

import { cookies } from 'next/headers';

export async function setPreference(form: FormData) {
  const language = form.get('language');
  const theme = form.get('theme');
  const jar = await cookies();
  const options = { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' as const };
  if (language === 'fa' || language === 'en') jar.set('language', language, options);
  if (theme === 'light' || theme === 'dark') jar.set('theme', theme, options);
}
