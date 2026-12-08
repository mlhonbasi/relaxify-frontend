const NAME_CLAIM = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

// Token'ın payload kısmını çözer. İmza burada doğrulanmaz: bu bilgi sadece arayüzü
// şekillendirmek için kullanılır, asıl yetki kontrolü backend'de yapılır.
function decodeTokenPayload(): Record<string, unknown> | null {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;

  try {
    // JWT base64url kullanır; atob için standart base64'e çevir ve UTF-8 olarak çöz
    // (isimlerdeki Türkçe karakterler bozulmasın).
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (error) {
    console.error('Token çözümleme hatası:', error);
    return null;
  }
}

export function getUserNameFromToken(): string | null {
  const name = decodeTokenPayload()?.[NAME_CLAIM];
  return typeof name === 'string' ? name : null;
}

export function getRolesFromToken(): string[] {
  const role = decodeTokenPayload()?.[ROLE_CLAIM];
  if (Array.isArray(role)) return role.filter((r): r is string => typeof r === 'string');
  return typeof role === 'string' ? [role] : [];
}

export function isAdminFromToken(): boolean {
  return getRolesFromToken().includes('Admin');
}
