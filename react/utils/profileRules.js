export function validateProfile(values) {
  const errors = {};
  const name = values.name.trim(), email = values.email.trim(), phone = values.phone.trim();
  if (name.length < 2 || name.length > 100 || !/^\p{L}[\p{L}\p{M} .'-]+$/u.test(name)) errors.name = 'Enter a valid full name (2–100 characters).';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (phone.length > 30 || !/^\+?[\d\s()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,''))) errors.phone = 'Enter a valid phone number (7–15 digits).';
  return errors;
}
