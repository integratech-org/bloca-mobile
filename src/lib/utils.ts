export const obscureEmail = (email: string): string => {
  if (!email.includes('@')) return '';
  const [name, domain] = email.split('@');
  return `${name[0]}${new Array(name.length).join('•')}@${domain}`;
};

// FOR PH NUMBERS ONLY
export const obscurePhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return '';
  const local = digits.slice(-10); // 9171234534
  return `+63 ${local[0]}•• ••• ••${local.slice(-2)}`;
};

export const obscureAddress = (city: string): string =>
  city ? `Brgy. •••, ${city}` : '';
