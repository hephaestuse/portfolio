'use client';

import { useActionState } from 'react';
import { copy, type Locale } from '../../lib/content';
import { updateRequest } from './actions';

export function RequestControls({ id, called, locale }: { id: string; called: boolean; locale: Locale }) {
  const [ok, action, pending] = useActionState(updateRequest, true);
  const t = copy[locale];
  return <form className="request-actions" action={action} aria-busy={pending}>
    <input type="hidden" name="id" value={id}/>
    {!called ? <button className="button primary" name="operation" value="call" disabled={pending}>{t.mark}</button> : null}
    <button className="button secondary" name="operation" value="delete" disabled={pending}>{t.remove}</button>
    {pending ? <span role="status">{t.processing}</span> : !ok ? <span className="error" role="alert">{t.updateError}</span> : null}
  </form>;
}
