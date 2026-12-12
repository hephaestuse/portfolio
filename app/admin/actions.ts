'use server';

import { revalidatePath } from 'next/cache';
import { auth, authConfigured } from '../../lib/auth';
import { database } from '../../lib/db';

export async function updateRequest(_: boolean, form: FormData) {
  if (!authConfigured() || !(await auth())?.user) return false;
  const id = form.get('id');
  const operation = form.get('operation');
  if (typeof id !== 'string' || !/^[1-9]\d{0,17}$/.test(id)) return false;
  try {
    const sql = database();
    if (operation === 'call') await sql`update callback_requests set called_at = coalesce(called_at, now()) where id = ${id}`;
    else if (operation === 'delete') await sql`delete from callback_requests where id = ${id}`;
    else return false;
  } catch {
    return false;
  }
  revalidatePath('/admin');
  return true;
}
