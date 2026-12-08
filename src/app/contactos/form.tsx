"use client";

import { button } from "../ui";

const field = "w-full rounded-lg border border-ink/30 bg-bg px-4 py-3 text-ink";

// shortcut: opens the visitor's mail app, add a mail service when messages must send from the page.
export function ContactForm() {
  function send(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:info@dapetsa.com?subject=${encodeURIComponent(
      String(data.get("subject")),
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className="grid gap-5">
      <label className="grid gap-2">
        Su nombre
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-2">
        Su e-mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-2">
        Asunto
        <input name="subject" required className={field} />
      </label>
      <label className="grid gap-2">
        Mensaje
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button type="submit" className={`${button} justify-self-start bg-accent text-bg hover:bg-ink`}>
        Enviar mensaje
      </button>
      <p className="text-sm text-muted">Se abrirá su aplicación de correo con el mensaje listo para enviar</p>
    </form>
  );
}
