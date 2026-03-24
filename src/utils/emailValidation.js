export const SIMPLE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (email = "") => {
  const normalizedEmail = String(email).trim();
  return SIMPLE_EMAIL_REGEX.test(normalizedEmail);
};