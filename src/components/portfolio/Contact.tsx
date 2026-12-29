'use client';

import { useState } from 'react';
import { PROFILE, WHATSAPP_MESSAGES, whatsappLink } from './constants';

const CONTACT_WHATSAPP = whatsappLink(WHATSAPP_MESSAGES.contact);

type FormState = { name: string; email: string; msg: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', msg: '' });
  const [errs, setErrs] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setForm((f) => ({ ...f, [key]: value }));
    };

  const submit = async () => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Escribe tu nombre';
    }
    if (!EMAIL_RE.test(form.email)) {
      next.email = 'Revisa el correo, por ejemplo nombre@correo.com';
    }
    if (form.msg.trim().length < 5) {
      next.msg = 'Cuéntame un poco más';
    }
    setErrs(next);

    if (Object.keys(next).length > 0) {
      return;
    }

    setSending(true);
    setFailed(false);

    // Resolved as a promise chain rather than try/catch/finally: the React
    // Compiler cannot lower a `finally` clause or a `throw` inside `try`.
    const delivered = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.ok)
      .catch(() => false);

    if (delivered) {
      setSent(true);
    } else {
      setFailed(true);
    }
    setSending(false);
  };

  return (
    <section className="sec contact divider" id="contacto">
      <div className="wrap contact-inner">
        <div className="contact-head reveal">
          <span className="eyebrow">CONTACTO</span>
          <h2
            className="display"
            style={{ fontSize: 'clamp(2rem,5vw,3rem)', margin: '0.75rem 0' }}
          >
            HABLEMOS
          </h2>
          <p className="muted">
            ¿Quieres una página para tu negocio o dejar de responder lo mismo
            todos los días por WhatsApp? Escríbeme por ahí: normalmente respondo
            el mismo día.
          </p>
          <a
            href={CONTACT_WHATSAPP}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="contact-whatsapp"
            style={{ marginTop: '1.25rem' }}
          >
            Cotizar por WhatsApp
          </a>
        </div>
        {sent ? (
          <div className="form-ok">
            Mensaje enviado. Gracias, te respondo pronto a tu correo.
          </div>
        ) : (
          <form
            className="form-row reveal"
            onSubmit={async (e) => {
              e.preventDefault();
              await submit();
            }}
            noValidate
          >
            <div className="form-row two">
              <div className={`field${errs.name ? ' err' : ''}`}>
                <label htmlFor="name">NOMBRE</label>
                <input
                  id="name"
                  aria-label="Nombre"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Tu nombre"
                />
                {errs.name && <span className="err-msg">{errs.name}</span>}
              </div>
              <div className={`field${errs.email ? ' err' : ''}`}>
                <label htmlFor="email">CORREO</label>
                <input
                  id="email"
                  type="email"
                  aria-label="Correo"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="tu@correo.com"
                />
                {errs.email && <span className="err-msg">{errs.email}</span>}
              </div>
            </div>
            <div className={`field${errs.msg ? ' err' : ''}`}>
              <label htmlFor="msg">MENSAJE</label>
              <textarea
                id="msg"
                aria-label="Mensaje"
                value={form.msg}
                onChange={set('msg')}
                placeholder="Cuéntame sobre tu proyecto…"
              />
              {errs.msg && <span className="err-msg">{errs.msg}</span>}
            </div>
            <button
              className="btn"
              type="submit"
              disabled={sending}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {sending ? 'ENVIANDO…' : 'ENVIAR MENSAJE'}
            </button>
            {failed && (
              <span className="err-msg" role="alert">
                No se pudo enviar. Intenta de nuevo o escríbeme a{' '}
                {PROFILE.email}.
              </span>
            )}
          </form>
        )}
        <div className="contact-meta">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer">
            {PROFILE.phone}
          </a>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </section>
  );
}
