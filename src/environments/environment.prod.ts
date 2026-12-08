export const environment = {
  production: true,
  // Production'da frontend ve backend aynı origin'den sunulur: nginx /api, /uploads ve
  // /audio isteklerini backend'e yönlendirir (bkz. nginx.conf). Bu yüzden göreli yollar.
  apiUrl: '/api',
  apiNetUrl: '',
};
