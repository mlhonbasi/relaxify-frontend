export function getUserNameFromToken(): string | null {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;

  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));

    const nameClaim = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name";
    return decoded[nameClaim] ?? null;
  } catch (error) {
    console.error('Token çözümleme hatası:', error);
    return null;
  }
}
