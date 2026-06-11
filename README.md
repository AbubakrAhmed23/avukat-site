# Av. Ahmet Kadir Çiftçi — Hukuk Bürosu Web Sitesi

Next.js 16 (App Router) + TypeScript + Tailwind v4 ile geliştirilmiş, **TBB Reklam Yasağı Yönetmeliği'ne uygun** avukat tanıtım sitesi.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi (tüm sayfalar statik)
npm start        # üretim sunucusu
```

## Mimari

- **İçerik tek yerden yönetilir:** `src/lib/site.ts` (iletişim/kimlik) ve `src/lib/content.ts` (çalışma alanları, SSS, süreç).
- **Blog:** `content/blog/*.md` (frontmatter + markdown). Yeni makale = yeni `.md` dosyası.
- **i18n hazır:** metinler merkezi; Arapça/İngilizce sonradan eklenebilir.
- **SEO:** her sayfada metadata + JSON-LD (`Attorney`, `FAQPage`, `BreadcrumbList`, `Article`), `sitemap.xml`, `robots.txt`.

## ⚠️ Yayın öncesi DOLDURULACAK placeholder'lar

`src/lib/site.ts` içinde `TODO` ile işaretli alanlar — gerçek bilgilerle değiştirin:

- `barRegistrationNo` — baro sicil numarası
- `startedPracticeYear` — mesleğe başlama yılı (deneyim otomatik hesaplanır)
- `phoneDisplay` / `phoneE164` — telefon
- `whatsappE164` — WhatsApp numarası (başında `+` yok)
- `email` — e-posta
- `addressLine` / `addressDistrictCity` / `mapEmbedQuery` — adres ve harita
- `domain` — **branş İÇERMEYEN, ad-soyad bazlı** alan adı (örn. `ahmetkadirciftci.av.tr`)

Ayrıca: Hero ve künyedeki **"AÇ" baş harf placeholder'ı** yerine profesyonel fotoğraf eklenecek; `src/components/home/Hero.tsx` ve `Header/Footer` içindeki portre/logo alanı.

## İletişim formu (e-posta)

Form, `RESEND_API_KEY` ortam değişkeni tanımlıysa Resend ile e-posta gönderir; tanımlı değilse talep kabul edilir (kullanıcı telefon/WhatsApp ile de ulaşabilir). `.env.local`:

```
RESEND_API_KEY=re_xxx
```

## Mevzuat uyumu (değiştirmeden önce oku)

Bu site bilinçli olarak şunları **İÇERMEZ**: müşteri yorumu, "başarı hikayeleri", dava istatistiği, "uzman/en iyi/lider" ifadeleri, ilçe-keyword sayfaları, fiyat/kampanya. İçerik eklerken bu kurallara uyun. Yayın öncesi metinleri kayıtlı baroya teyit ettirmeniz önerilir.

## Yayınlama

Vercel önerilir (ücretsiz, otomatik HTTPS). Repo bağlanır, `RESEND_API_KEY` eklenir, deploy edilir.
```bash
npx vercel
```
