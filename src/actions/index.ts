import { ActionError, defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
   sendContact: defineAction({
      accept: "json",
      input: z.object({
         name: z.string().trim().min(2, "Podaj imię (min. 2 znaki).").max(100),
         email: z.email("Podaj poprawny adres e-mail.").trim().max(200),
         message: z.string().trim().min(10, "Wiadomość jest za krótka (min. 10 znaków).").max(5000),
         // Honeypot: bots fill it, humans don't see it. Accept any value so
         // autofill doesn't surface a validation error; non-empty is dropped silently.
         website: z.string().optional(),
      }),
      handler: async (input) => {
         if (input.website) {
            return { ok: true as const };
         }

         const apiKey = import.meta.env.RESEND_API_KEY;
         const to = import.meta.env.CONTACT_TO_EMAIL;
         const from = import.meta.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

         if (!apiKey || !to) {
            console.warn("[contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL.", {
               name: input.name,
               email: input.email,
            });
            throw new ActionError({
               code: "INTERNAL_SERVER_ERROR",
               message: "Formularz nie jest jeszcze skonfigurowany. Napisz do mnie na LinkedIn.",
            });
         }

         const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
               Authorization: `Bearer ${apiKey}`,
               "Content-Type": "application/json",
            },
            body: JSON.stringify({
               from,
               to: [to],
               reply_to: input.email,
               subject: `<Portfolio maciejg.dev> - ${input.name}`,
               text: `Imię: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
            }),
         });

         if (!response.ok) {
            const detail = await response.text().catch(() => "");
            console.error("[contact] Resend error", response.status, detail);
            throw new ActionError({
               code: "INTERNAL_SERVER_ERROR",
               message: "Nie udało się wysłać wiadomości. Spróbuj ponownie później.",
            });
         }

         return { ok: true as const };
      },
   }),
};
