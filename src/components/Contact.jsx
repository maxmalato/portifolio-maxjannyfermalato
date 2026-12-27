import { useState } from "react";
import { socialLinks } from "../data/socialLinks";
import { locale, t } from "../i18n";

// Precisa ser igual ao name do formulário estático em index.html (detectado pelo Netlify).
const FORM_NAME = "contato";

const linkedin = socialLinks.find(({ label }) => label === "LinkedIn");

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-orange-600 dark:border-slate-500 dark:bg-slate-600";

const Field = ({ id, label, children }) => (
  <div className="flex flex-col gap-1">
    <label htmlFor={id} className="font-semibold">
      {label}
    </label>
    {children}
  </div>
);

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("form-name", FORM_NAME);
    data.set("locale", locale);

    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const { fields } = t.contact;

  return (
    <section id="contact" className="pt-24">
      <h2 className="font-bold text-5xl drop-shadow-md text-center mb-4">{t.contact.title}</h2>
      <p className="mx-auto max-w-xl">
        {t.contact.intro}{" "}
        <a
          href={linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-700 underline hover:text-blue-600 dark:text-blue-300"
        >
          {t.contact.linkedinLabel}
        </a>
        .
      </p>

      <form
        name={FORM_NAME}
        method="POST"
        onSubmit={handleSubmit}
        className="mx-auto mt-8 flex max-w-xl flex-col gap-4 text-left"
      >
        <input type="hidden" name="form-name" value={FORM_NAME} />
        {/* Honeypot: invisível para pessoas; o Netlify descarta envios com este campo preenchido. */}
        <div className="hidden" aria-hidden="true">
          <label>
            Não preencha / Do not fill
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <Field id="contact-name" label={fields.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field id="contact-email" label={fields.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            className={inputClass}
          />
        </Field>
        <Field id="contact-company" label={fields.company}>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={100}
            autoComplete="organization"
            className={inputClass}
          />
        </Field>
        <Field id="contact-message" label={fields.message}>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            className={inputClass}
          ></textarea>
        </Field>

        <p className="text-sm text-slate-600 dark:text-slate-300">{t.contact.privacy}</p>

        <button
          type="submit"
          disabled={status === "sending"}
          className="cursor-pointer self-center rounded-lg bg-orange-700 px-6 py-2 text-lg font-semibold text-white hover:bg-orange-800 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? t.contact.sending : t.contact.submit}
        </button>

        <p role="status" aria-live="polite" className="min-h-6 text-center font-semibold">
          {status === "success" && (
            <span className="text-green-700 dark:text-green-300">{t.contact.success}</span>
          )}
          {status === "error" && (
            <span className="text-red-700 dark:text-red-300">{t.contact.error}</span>
          )}
        </p>
      </form>
    </section>
  );
};

export default Contact;
