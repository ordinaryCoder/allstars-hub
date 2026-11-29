export interface UserNameFields {
  first_name?: string | null;
  last_name?: string | null;
}

export interface UserDisplayInfo {
  displayName: string;
  initials: string;
}

/**
 * Resolves a user's display name and 2-character monogram initials
 * consistently across role layouts and views.
 */
export function getUserDisplayInfo(
  dbUser: UserNameFields | null | undefined,
  email?: string | null,
  fallbackName = 'User',
  metadata?: UserNameFields | null
): UserDisplayInfo {
  const first = dbUser?.first_name ?? metadata?.first_name ?? '';
  const last = dbUser?.last_name ?? metadata?.last_name ?? '';
  const fullName = `${first} ${last}`.trim();

  const displayName = fullName || email?.split('@')[0] || fallbackName;

  const initials =
    fullName
      ? fullName
          .split(/\s+/)
          .map((part) => part[0])
          .join('')
          .substring(0, 2)
          .toUpperCase()
      : (displayName[0] || fallbackName[0] || 'U').toUpperCase();

  return { displayName, initials };
}
