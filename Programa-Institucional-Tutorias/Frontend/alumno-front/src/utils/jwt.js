// Lightweight JWT payload decoder (no external dependency)
const base64UrlDecode = (str) => {
  try {
    // Replace URL-safe chars
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    // Pad with '='
    while (base64.length % 4) base64 += '=';
    // atob works in browser
    const decoded = atob(base64);
    return decoded;
  } catch (e) {
    return null;
  }
};

export const decodeToken = (token) => {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = parts[1];
    const json = base64UrlDecode(payload);
    if (!json) return null;
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
};

export const isTokenExpired = (token) => {
  const data = decodeToken(token);
  if (!data || !data.exp) return true;
  return Date.now() >= data.exp * 1000;
};
