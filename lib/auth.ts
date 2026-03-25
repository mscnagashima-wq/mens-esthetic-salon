import { cookies } from 'next/headers';

const ADMIN_PASSWORD = '1111';
const SESSION_COOKIE = 'admin_session';

export function verifyPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  return session?.value === 'authenticated';
}
