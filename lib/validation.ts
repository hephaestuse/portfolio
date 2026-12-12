export function parseCallback(form: FormData) {
  const read = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const name = read('name');
  const message = read('message');
  const phone = read('phone').replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)).replace(/[\s().-]/g, '');
  if (name.length < 2 || name.length > 100) return { error: 'name' } as const;
  if (!/^\+?\d{7,15}$/.test(phone)) return { error: 'phone' } as const;
  if (message.length < 5 || message.length > 2000) return { error: 'message' } as const;
  return { name, phone, message } as const;
}
