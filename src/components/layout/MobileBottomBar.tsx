import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/site";

/** Mobilde ekran altına sabitlenen hızlı erişim çubuğu: Ara / WhatsApp / Ön Görüşme. */
export function MobileBottomBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-3">
        <a
          href={telHref}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-navy-700"
        >
          <Phone className="h-5 w-5" />
          Ara
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-xs font-medium text-[#1c9b50]"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
        <Link
          href="/iletisim"
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-gold-700"
        >
          <CalendarCheck className="h-5 w-5" />
          Ön Görüşme
        </Link>
      </div>
    </nav>
  );
}
