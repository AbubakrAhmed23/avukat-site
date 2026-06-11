"use client";

import { useActionState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions";
import { cn } from "@/lib/cn";

const initial: ContactState = { ok: false, message: "" };

const fieldBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-gold-500/40";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-card border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
        <h3 className="font-serif text-xl font-semibold text-navy-700">
          Teşekkürler!
        </h3>
        <p className="text-sm leading-relaxed text-muted">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot (gizli) */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Ad Soyad" error={err.name} required>
          <input name="name" className={cn(fieldBase, err.name ? "border-red-300" : "border-line")} placeholder="Adınız Soyadınız" />
        </Field>
        <Field label="Telefon" error={err.phone} required>
          <input name="phone" type="tel" className={cn(fieldBase, err.phone ? "border-red-300" : "border-line")} placeholder="05XX XXX XX XX" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="E-posta" error={err.email}>
          <input name="email" type="email" className={cn(fieldBase, "border-line")} placeholder="ornek@eposta.com" />
        </Field>
        <Field label="Konu" error={err.subject}>
          <input name="subject" className={cn(fieldBase, "border-line")} placeholder="Görüşme konusu" />
        </Field>
      </div>

      <Field label="Mesajınız" error={err.message} required>
        <textarea
          name="message"
          rows={5}
          className={cn(fieldBase, "resize-y", err.message ? "border-red-300" : "border-line")}
          placeholder="Durumunuzu kısaca açıklayın. (Lütfen bu aşamada hassas/kişisel bilgi paylaşmayın.)"
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          className="mt-0.5 h-4 w-4 rounded border-line text-navy-700 focus:ring-gold-500"
        />
        <span>
          <a href="/kvkk" className="text-navy-600 underline underline-offset-2">
            KVKK Aydınlatma Metni
          </a>
          'ni okudum; formdaki bilgilerimin iletişim amacıyla işlenmesini
          onaylıyorum.
          {err.consent && (
            <span className="mt-1 block text-red-600">{err.consent}</span>
          )}
        </span>
      </label>

      {state.message && !state.ok && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-base font-medium text-navy-900 shadow-soft transition-all hover:bg-gold-400 hover:shadow-lift disabled:opacity-60 sm:w-auto"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        {pending ? "Gönderiliyor…" : "Talebi Gönder"}
      </button>

      <p className="text-xs leading-relaxed text-muted">
        Bu form yalnızca iletişim kurmak amacıyla kullanılır ve avukat–müvekkil
        ilişkisi doğurmaz. Form aracılığıyla iletilen bilgiler hukuki danışmanlık
        niteliği taşımaz.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy-700">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
