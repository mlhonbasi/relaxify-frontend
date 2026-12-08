# Relaxify Frontend

![Angular](https://img.shields.io/badge/Angular-19-DD0031.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6.svg)
![UI](https://img.shields.io/badge/UI-PrimeNG%20%2B%20Bootstrap-6f42c1.svg)

## Genel Bakış

Relaxify'ın web istemcisi — nefes egzersizi, meditasyon, rahatlatıcı müzik ve
basit oyunlar üzerinden stres yönetimini kullanıcıya sunan Angular
uygulaması. Backend ile [`relaxify-backend`](https://github.com/mlhonbasi/relaxify-backend)
üzerinden, ML tabanlı öneri/stres tahmini ve chatbot ile backend üzerinden
dolaylı olarak konuşur (bkz. o reponun README'si).

Standart bir CRUD arayüzünün ötesinde: canlı bir stres testi + trend raporu,
sayfa bağlamına duyarlı bir chatbot widget'ı, rozet/başarım sistemi ve bir
admin içerik yönetim paneli içerir.

## İçindekiler

- [Özellikler](#özellikler)
- [Mimari](#mimari)
- [Teknoloji Yığını](#teknoloji-yığını)
- [Proje Yapısı](#proje-yapısı)
- [Gereksinimler](#gereksinimler)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [Notlar](#notlar)

---

## Özellikler

- **Kimlik doğrulama** — JWT tabanlı login/register; `AuthGuard`/`GuestGuard`
  ile route seviyesinde erişim kontrolü, `AuthInterceptor` ile her isteğe
  otomatik `Authorization: Bearer` header'ı.
- **İçerik keşfi** — nefes egzersizi, meditasyon, müzik ve oyun modülleri;
  favoriye ekleme, ilerleme/kullanım logları.
- **Stres testi ve raporlama** — soru/cevap akışı, geçmiş sonuçlar,
  günlük/haftalık/aylık trend grafiklerini gösteren `stress-report` sayfası
  ve `stress-prediction-card` bileşeni.
- **AI asistan widget'ı** — sohbet penceresi (`chat-widget`), backend
  üzerinden agent servisine (`relaxify-agent`) bağlanır. Agent kullanıcının
  verisini (stres geçmişi, kullanım, hedefler, ML tahmini ve önerisi) araçlarla
  kendisi çeker; widget sadece sayfa adını ve varsa bakılan içeriğin
  bilgisini gönderir, cevabın altında hangi araçların kullanıldığını gösterir.
- **Rozet/başarım sistemi** — `badge-detail-modal`,
  `notification-container` ile kazanılan başarımların bildirimi.
- **Admin paneli** — nefes/meditasyon/müzik/oyun içeriklerini oluşturma,
  düzenleme ve listeleme sayfaları (`pages/admin/*`).
- **Basit bir kum oyunu** — `sand-game`, p5.js ile canvas üzerinde çalışan
  dokunmatik bir mini oyun.
- **Geri bildirim** — içerik bazlı kullanıcı geri bildirimi (`feedback-modal`)
  ve özet istatistikleri.
- **Mobil WebView köprüsü** — uygulama bir mobil kabuk içine gömülü
  çalıştığında, `postMessage` ile gelen oturum bilgisini karşılayan bir
  entegrasyon noktası (`AppComponent`).

## Mimari

```
src/app/
├── core/               # Uygulama genelinde paylaşılan altyapı
│   ├── config/          # API_CONFIG — backend endpoint haritası (environment tabanlı)
│   ├── guards/           # AuthGuard, GuestGuard
│   ├── interceptors/     # AuthInterceptor (Bearer token enjeksiyonu)
│   ├── services/         # Auth, Content, Stress, Recommendation, AgentChat, Tts, ... servisleri
│   └── utils/            # JwtHelper (token'dan claim okuma)
├── custom-components/  # Sayfalar arası paylaşılan UI bileşenleri (navbar, chat-widget, modal'lar...)
├── models/              # Backend DTO'larına karşılık gelen TypeScript arayüzleri
├── pages/               # Route başına bir sayfa/özellik klasörü
│   ├── admin/            # İçerik yönetim paneli
│   ├── contents/          # Breathing/Meditation/Music/Game içerik sayfaları
│   ├── stress-test/, stress-report/
│   └── login/, register/, profile/, home/, intro/
├── app.routes.ts        # Tüm route'lar + guard atamaları
└── app.component.ts     # Kök bileşen, navbar + router-outlet, mobil köprü dinleyicisi
```

Tüm route'lar **standalone component** olarak `loadComponent()` ile lazy
load edilir (modül tabanlı `NgModule` yapısı kullanılmıyor); backend URL'i
`API_CONFIG` üzerinden tek bir yerden, `src/environments/environment.ts` /
`environment.prod.ts` ayrımıyla okunur.

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Framework | Angular 19 (standalone components) |
| UI | PrimeNG + Bootstrap 5 + Font Awesome |
| Animasyon/efekt | AOS (scroll animasyonları), particles.js (arka plan), p5.js (kum oyunu) |
| HTTP | Angular `HttpClient` + `AuthInterceptor` |
| Test | Karma + Jasmine (iskelet kurulu, kapsam sınırlı) |

## Proje Yapısı

```
relaxify-frontend/
├── src/
│   ├── app/                # Yukarıdaki mimari
│   ├── environments/       # environment.ts (dev) / environment.prod.ts
│   ├── assets/              # Statik dosyalar (görsel, js)
│   └── index.html
├── angular.json
├── package.json
└── public/
```

## Gereksinimler

- **Node.js** + **npm**
- **Angular CLI 19**
- Çalışan bir [`relaxify-backend`](https://github.com/mlhonbasi/relaxify-backend) instance'ı

## Kurulum ve Çalıştırma

```sh
npm install
ng serve
```

`http://localhost:4200` üzerinde açılır. Backend adresi
`src/environments/environment.ts` içindeki `apiUrl`/`apiNetUrl`
alanlarından okunur — varsayılan olarak `http://localhost:5097/api`'ye
bakar; backend'i farklı bir adreste çalıştırıyorsan bu dosyayı güncelle.

Production build almak için:

```sh
ng build --configuration production
```

Bu durumda `src/environments/environment.prod.ts` devreye girer: API
adresleri göreli (`/api`) olur ve frontend ile backend'in aynı origin'den
sunulduğu varsayılır. Repodaki `Dockerfile` uygulamayı nginx ile sunar;
`nginx.conf` `/api`, `/uploads` ve `/audio` isteklerini backend'e yönlendirir.
Tüm sistemi birlikte çalıştırmak için `relaxify-backend` reposundaki
`docker-compose.yml`'a bakın.

> `.npmrc` içindeki `legacy-peer-deps=true`, `ng2-charts@4`'ün eski Angular
> sürümlerini peer dependency olarak istemesinden kaynaklanan kurulum
> çakışmasını aşmak için gerekli.

## Notlar

- Oturum token'ı `localStorage`'da tutulur; bu tercih, uygulamanın mobil
  WebView köprüsüyle (`postMessage` ile token enjeksiyonu) uyumlu kalması
  için bilinçli olarak korunmuştur.

