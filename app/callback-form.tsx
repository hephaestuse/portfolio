'use client';

import { useActionState, useState } from 'react';
import { copy, type Locale } from '../lib/content';
import { requestCallback, type CallbackState } from './callback';

export function CallbackForm({ locale }: { locale: Locale }) {
  const [version, setVersion] = useState(0);
  return <CallbackFields key={version} locale={locale} onAgain={() => setVersion(version => version + 1)} />;
}

function CallbackFields({ locale, onAgain }: { locale: Locale; onAgain: () => void }) {
  const t = copy[locale];
  const [state, submit, pending] = useActionState<CallbackState, FormData>(requestCallback, 'idle');
  const [fields, setFields] = useState({ name: '', phone: '', message: '' });
  if (state === 'saved') return <div className="callback-form success"><p role="status">{t.saved}</p><button className="button primary" onClick={onAgain}>{t.again}</button></div>;

  const error = state === 'name' || state === 'phone' || state === 'message' ? t.invalid[state] : state === 'failed' || state === 'limited' ? t[state] : '';
  return <form className="callback-form" action={submit} aria-busy={pending} aria-describedby="callback-privacy">
    <div className="field-row">
      <label>{t.fieldName}<input name="name" autoComplete="name" required minLength={2} maxLength={100} value={fields.name} onChange={(event) => setFields({ ...fields, name: event.target.value })} aria-invalid={state === 'name'} aria-describedby={state === 'name' ? 'callback-error' : undefined}/></label>
      <label>{t.fieldPhone}<input name="phone" type="tel" dir="ltr" autoComplete="tel" required maxLength={32} value={fields.phone} onChange={(event) => setFields({ ...fields, phone: event.target.value })} aria-invalid={state === 'phone'} aria-describedby={state === 'phone' ? 'callback-error' : undefined}/></label>
    </div>
    <label>{t.fieldMessage}<textarea name="message" required rows={4} minLength={5} maxLength={2000} value={fields.message} onChange={(event) => setFields({ ...fields, message: event.target.value })} aria-invalid={state === 'message'} aria-describedby={state === 'message' ? 'callback-error' : undefined}/></label>
    <p id="callback-privacy" className="privacy">{t.privacy}</p>
    <button className="button primary" disabled={pending}>{pending ? t.sending : t.send}</button>
    <div id="callback-error" className="error" role="alert">{pending ? '' : error}</div>
  </form>;
}
