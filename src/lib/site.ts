/**
 * Merkezi site yapılandırması.
 * Müvekkilden gerçek bilgiler gelince SADECE bu dosyayı güncellemek yeterli.
 * ⚠️ Reklam yasağı: "uzman / en iyi / lider" gibi ifadeler KULLANILMAZ.
 */

export const site = {
  // — Kimlik —
  lawyerName: "Ahmet Kadir Çiftçi",
  lawyerTitle: "Av.", // Avukat
  fullName: "Av. Ahmet Kadir Çiftçi",
  bar: "İstanbul Barosu",
  barRegistrationNo: "00000", // TODO: müvekkilden alınacak
  city: "İstanbul",
  district: "Esenler",
  startedPracticeYear: 2015, // TODO: doğrulanacak

  // — İletişim —
  phoneDisplay: "0 (212) 000 00 00", // TODO
  phoneE164: "+902120000000", // TODO — tel: linki için
  whatsappE164: "905000000000", // TODO — wa.me için (başında + yok)
  whatsappMessage: "Merhaba, hukuki danışmanlık için bir ön görüşme talep etmek istiyorum.",
  email: "info@example.com", // TODO
  addressLine: "Örnek Mah. Örnek Cad. No: 00, Kat: 0",
  addressDistrictCity: "Esenler / İstanbul",
  mapEmbedQuery: "Esenler İstanbul", // Google Maps embed için
  workingHours: "Hafta içi 09:00 – 18:00",

  // — Site —
  domain: "https://ahmetkadirciftci.av.tr", // TODO — branş İÇERMEYEN, ad-soyad bazlı domain
  siteName: "Av. Ahmet Kadir Çiftçi Hukuk Bürosu",
  locale: "tr_TR",

  // — Sosyal (opsiyonel; reklam niteliğinde paylaşım YAPILMAZ) —
  social: {
    linkedin: "", // örn. https://www.linkedin.com/in/...
  },
} as const;

export const telHref = `tel:${site.phoneE164}`;
export const whatsappHref = `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;
export const mailHref = `mailto:${site.email}`;

export const experienceYears = new Date().getFullYear() - site.startedPracticeYear;
