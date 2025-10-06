const getAdminEmails = (): string[] => {
  const envEmails = import.meta.env.VITE_ADMIN_EMAILS;
  if (envEmails) {
    return envEmails.split(',').map(email => email.trim().toLowerCase());
  }
  // Fallback to hardcoded emails if env var not set
  return [
    "admin@cattitudebangladesh.com",
    "xabeersiraji@gmail.com"
  ];
};

export const ALLOWED_ADMIN_EMAILS = getAdminEmails();

export const isAdminEmail = (email: string | undefined): boolean => {
  if (!email) {
    console.log('isAdminEmail: No email provided');
    return false;
  }
  
  const normalizedEmail = email.toLowerCase().trim();
  const isAdmin = ALLOWED_ADMIN_EMAILS.includes(normalizedEmail);
  
  console.log('isAdminEmail check:', {
    input: email,
    normalized: normalizedEmail,
    allowed: ALLOWED_ADMIN_EMAILS,
    result: isAdmin
  });
  
  return isAdmin;
};