import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";

/** Sağ altta sabit (floating) WhatsApp butonu. Masaüstünde görünür. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geçin"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 lg:flex"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
