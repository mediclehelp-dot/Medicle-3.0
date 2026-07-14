import { cookies } from 'next/headers';

export async function getServerCookie(name) {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(name);
  return cookie ? cookie.value : null;
}

export async function hasServerCookie(name) {
  const cookieStore = await cookies();
  return cookieStore.has(name);
}
