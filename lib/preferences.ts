import { cookies } from 'next/headers';

export async function preferences() {
  const jar = await cookies();
  const theme = jar.get('theme')?.value;
  return {
    locale: jar.get('language')?.value === 'fa' ? 'fa' as const : 'en' as const,
    theme: theme === 'light' || theme === 'dark' ? theme : undefined,
  };
}
