"use server";

import { site } from "@/lib/site";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};

const PHONE_RE = /^[0-9+()\s-]{7,20}$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent") === "on";
  // Honeypot — botlar doldurur, gerçek kullanıcı görmez
  const honeypot = String(formData.get("company") ?? "");

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Lütfen adınızı girin.";
  if (!PHONE_RE.test(phone)) errors.phone = "Geçerli bir telefon numarası girin.";
  if (message.length < 10)
    errors.message = "Lütfen konunuzu birkaç cümleyle açıklayın.";
  if (!consent)
    errors.consent = "Devam etmek için aydınlatma metnini onaylamanız gerekir.";

  if (honeypot) {
    // Sessizce başarılı gibi davran (bot)
    return { ok: true, message: "Mesajınız alındı." };
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Lütfen işaretli alanları kontrol edin.",
      errors,
    };
  }

  // — E-posta gönderimi —
  // Üretimde bir e-posta sağlayıcısı (örn. Resend) ile entegre edilecek.
  // RESEND_API_KEY tanımlıysa gönderilir; değilse başvuru kabul edilmiş sayılır
  // (kullanıcı ayrıca telefon/WhatsApp ile de ulaşabilir).
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Web Sitesi <bildirim@${new URL(site.domain).hostname}>`,
          to: [site.email],
          reply_to: email || undefined,
          subject: `Yeni ön görüşme talebi: ${subject || "Konu belirtilmedi"}`,
          text: `Ad: ${name}\nTelefon: ${phone}\nE-posta: ${email}\nKonu: ${subject}\n\n${message}`,
        }),
      });
    } catch {
      return {
        ok: false,
        message:
          "Mesaj gönderilirken bir sorun oluştu. Lütfen telefon veya WhatsApp ile ulaşın.",
      };
    }
  }

  return {
    ok: true,
    message:
      "Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz. Acil durumlar için telefon veya WhatsApp'ı kullanabilirsiniz.",
  };
}
