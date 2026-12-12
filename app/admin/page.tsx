import type { Metadata } from 'next';
import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';
import { auth, authConfigured, signIn, signOut } from '../../lib/auth';
import { database, type CallbackRequest } from '../../lib/db';
import { copy } from '../../lib/content';
import { preferences } from '../../lib/preferences';
import { RequestControls } from './request-controls';

export const metadata: Metadata = { title: 'Callback inbox', robots: { index: false, follow: false } };

export default async function Admin({ searchParams }: PageProps<'/admin'>) {
  const { locale } = await preferences();
  const t = copy[locale];
  const configured = authConfigured();
  const session = configured ? await auth() : null;
  const denied = (await searchParams).error;
  let requests: CallbackRequest[] | undefined;
  if (session?.user) {
    try {
      requests = await database()<CallbackRequest[]>`select id, name, phone, message, created_at, called_at from callback_requests order by created_at desc, id desc`;
    } catch { console.error('Could not load callback inbox'); }
  }
  const format = new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Tehran' });
  return <main className="frame admin">
    <header className="admin-header"><a href="/">{t.back}</a>{session?.user ? <form action={async () => { 'use server'; await signOut({ redirectTo: '/admin' }); }}><button className="button secondary">{t.logout}</button></form> : null}</header>
    <h1>{t.inbox}</h1><p className="category">{t.private}</p>
    {!session?.user ? <div className="inbox-message">{configured ? <>
      <form className="admin-login callback-form" action={async (form: FormData) => {
        'use server';
        try {
          await signIn('credentials', { username: form.get('username'), password: form.get('password'), redirectTo: '/admin' });
        } catch (error) {
          if (error instanceof AuthError) redirect('/admin?error=signin');
          throw error;
        }
      }}>
        <label>{t.username}<input name="username" autoComplete="username" required maxLength={64} /></label>
        <label>{t.password}<input type="password" name="password" autoComplete="current-password" required maxLength={256} /></label>
        {denied ? <p role="alert">{t.signInError}</p> : null}
        <button className="button primary">{t.login}</button>
      </form>
    </> : <p>{locale === 'fa' ? 'ورود مدیر هنوز تنظیم نشده است.' : 'Admin sign-in has not been configured.'}</p>}</div>
    : !requests ? <p className="inbox-message" role="alert">{t.loadError}</p>
    : requests.length === 0 ? <p className="inbox-message">{t.noRequests}</p>
    : <ul className="inbox-list">{requests.map(request => <li key={request.id}><article>
      <div className="request-title"><h2 dir="auto">{request.name}</h2><span className="status">{request.called_at ? t.called : t.pending}</span></div>
      <div className="request-meta"><a href={`tel:${request.phone}`} dir="ltr">{request.phone}</a><time dateTime={request.created_at.toISOString()}>{format.format(request.created_at)}</time></div>
      <p className="message" dir="auto">{request.message}</p><RequestControls id={request.id} called={Boolean(request.called_at)} locale={locale}/>
    </article></li>)}</ul>}
  </main>;
}
