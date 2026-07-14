export function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return match[2];
  return null;
}

export function setCookie(name, value, options = {}) {
  if (typeof document === 'undefined') return;

  const defaults = {
    path: '/',
    maxAge: 31536000,
    sameSite: 'Lax',
    secure: window.location.protocol === 'https:'
  };

  const opts = { ...defaults, ...options };
  
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
  cookieString += `; path=${opts.path}`;
  if (opts.maxAge) cookieString += `; max-age=${opts.maxAge}`;
  if (opts.sameSite) cookieString += `; samesite=${opts.sameSite}`;
  if (opts.secure) cookieString += `; secure`;

  document.cookie = cookieString;
}

export function hasCookie(name) {
  return getCookie(name) !== null;
}

export function deleteCookie(name) {
  setCookie(name, '', { maxAge: 0 });
}
