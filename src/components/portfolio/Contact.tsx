import { useState, useCallback, useRef, useEffect, memo } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useI18n } from "../../i18n/I18nProvider";
import githubPic from "../assets/icons/github.svg";
import linkdinPic from "../assets/icons/linkdin.svg";
import mailPic from "../assets/icons/mail.svg";
import whatsapPic from "../assets/icons/whatsap.svg";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 2000; // bots submit instantly

type FieldKey = "name" | "email" | "message";
type FormState = { name: string; email: string; message: string; company: string };
type FormErrors = Partial<Record<FieldKey, string>>;
type Status = {
  kind: "idle" | "pending" | "success" | "error";
  msg: string;
  vars: Record<string, string | number> | null;
  raw?: string | null;
  http: number | string | null;
};
type HttpError = Error & { http?: number; raw?: string | null };

function validate({ name, email, message }: FormState) {
  const errors: FormErrors = {};
  if (!name || name.trim().length < 2) errors.name = "contact.err.name.short";
  if (name && name.length > 100) errors.name = "contact.err.name.long";
  if (!email || !EMAIL_RE.test(email.trim())) errors.email = "contact.err.email";
  if (email && email.length > 255) errors.email = "contact.err.email.long";
  if (!message || message.trim().length < 10) errors.message = "contact.err.message.short";
  if (message && message.length > 2000) errors.message = "contact.err.message.long";
  return errors;
}

function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [attempts, setAttempts] = useState(0);
  // status.msg holds a translation key (+ optional vars) so it re-renders in the active language
  const [status, setStatus] = useState<Status>({ kind: "idle", msg: "", vars: null, http: null });
  const mountedAt = useRef(Date.now());
  const firstErrorRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const onChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => (prev[name as FieldKey] ? { ...prev, [name as FieldKey]: undefined } : prev));
  }, []);

  const onSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // --- Anti-spam: honeypot field + minimum fill time ---
    const elapsed = Date.now() - mountedAt.current;
    if (form.company.trim() !== "" || elapsed < MIN_FILL_MS) {
      setStatus({ kind: "error", msg: "contact.msg.spam", vars: null, http: "blocked" });
      setAttempts((a) => a + 1);
      return;
    }

    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ kind: "error", msg: "contact.msg.fix", vars: null, http: null });
      const firstKey = (["name", "email", "message"] as FieldKey[]).find((k) => errs[k]);
      const el = firstKey && document.getElementById(`cf-${firstKey === "message" ? "msg" : firstKey}`);
      if (el) el.focus();
      return;
    }
    const attempt = attempts + 1;
    setAttempts(attempt);
    setStatus({ kind: "pending", msg: "contact.msg.pending", vars: null, http: null });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          company: form.company,
          elapsedMs: elapsed,
        }),
      });
      clearTimeout(timeoutId);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err: HttpError = new Error(data?.error || "");
        err.http = res.status;
        err.raw = data?.error || null;
        throw err;
      }
      setStatus({ kind: "success", msg: "contact.msg.success", vars: null, http: res.status });
      setForm({ name: "", email: "", message: "", company: "" });
      mountedAt.current = Date.now();
    } catch (e2) {
      clearTimeout(timeoutId);
      const err = e2 as HttpError;
      let msg = "contact.msg.generic";
      let vars: Status["vars"] = null;
      let raw: string | null = null;
      let http: Status["http"] = err.http ?? null;
      if (err.name === "AbortError") {
        msg = "contact.msg.timeout";
        http = "timeout";
      } else if (err.message === "Failed to fetch") {
        msg = "contact.msg.network";
      } else if (err.raw) {
        raw = err.raw;
      } else if (err.http) {
        msg = "contact.msg.http";
        vars = { code: err.http };
      }
      setStatus({ kind: "error", msg, vars, raw, http });
    }
  }, [form, attempts]);

  const statusLabel =
    status.kind === "pending" ? "pending" : status.kind === "success" ? "success" : "error";
  const statusText = status.raw ? status.raw : status.msg ? t(status.msg, status.vars) : "";
  const err = (k: FieldKey) => {
    const key = errors[k];
    return key ? t(key) : null;
  };

  return (
    <section id="contact" className="contact-section contact-section--simple" aria-labelledby="contact-title">
      <h2 className="contact-title" id="contact-title">{t("contact.title")}</h2>
      <p className="contact-lead">{t("contact.lead")}</p>

      <form
        className="contact-form"
        onSubmit={onSubmit}
        noValidate
        aria-describedby="cf-form-hint"
        aria-busy={status.kind === "pending"}
      >
        <p id="cf-form-hint" className="contact-visually-hidden">
          {t("contact.hint")}
        </p>

        <div className="contact-field">
          <label htmlFor="cf-name">{t("contact.name")}</label>
          <input
            id="cf-name" name="name" type="text" autoComplete="name" required
            value={form.name} onChange={onChange} maxLength={100}
            ref={firstErrorRef}
            aria-required="true"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
          />
          {errors.name && <span id="cf-name-err" className="contact-error">{err("name")}</span>}
        </div>
        <div className="contact-field">
          <label htmlFor="cf-email">{t("contact.email")}</label>
          <input
            id="cf-email" name="email" type="email" autoComplete="email" required
            value={form.email} onChange={onChange} maxLength={255}
            dir="ltr"
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
          />
          {errors.email && <span id="cf-email-err" className="contact-error">{err("email")}</span>}
        </div>
        <div className="contact-field">
          <label htmlFor="cf-msg">{t("contact.message")}</label>
          <textarea
            id="cf-msg" name="message" rows={5} required
            value={form.message} onChange={onChange} maxLength={2000}
            aria-required="true"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "cf-msg-err" : undefined}
          />
          {errors.message && <span id="cf-msg-err" className="contact-error">{err("message")}</span>}
        </div>

        {/* Honeypot: hidden from humans, filled by bots */}
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="cf-company">{t("contact.honeypot")}</label>
          <input
            id="cf-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={onChange}
          />
        </div>

        <button type="submit" className="contact-submit" disabled={status.kind === "pending"}>
          {status.kind === "pending" ? t("contact.sending") : t("contact.send")}
        </button>

        {status.kind !== "idle" && (
          <div
            className="contact-status-meta"
            data-testid="contact-status"
            data-state={statusLabel}
            data-http={status.http ?? ""}
            data-attempts={attempts}
          >
            <span className={`contact-status-pill contact-status-pill--${statusLabel}`}>
              {t(`contact.status.${statusLabel}`)}
            </span>
            {status.http != null && <span className="contact-status-code" dir="ltr">HTTP {status.http}</span>}
            {attempts > 0 && (
              <span className="contact-status-attempts">{t("contact.attempt", { n: attempts })}</span>
            )}
          </div>
        )}

        <div
          className="contact-live-region"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          data-testid="contact-live-polite"
        >
          {status.kind === "pending" && (
            <div className="contact-banner contact-banner--pending">{statusText}</div>
          )}
          {status.kind === "success" && (
            <div className="contact-banner contact-banner--success">{statusText}</div>
          )}
        </div>
        <div
          className="contact-live-region"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          data-testid="contact-live-assertive"
        >
          {status.kind === "error" && (
            <div className="contact-banner contact-banner--error">{statusText}</div>
          )}
        </div>
      </form>

      <div className="social-icons1">
        <a href="https://github.com/BenfekhadouMeriem" className="icon-circle github" aria-label={t("a11y.github")} target="_blank" rel="noopener noreferrer">
          <img src={githubPic} alt="GitHub" loading="lazy" />
        </a>
        <a href="mailto:benfekhadoumeriem@gmail.com" className="icon-circle gmail" aria-label={t("a11y.email")}>
          <img src={mailPic} alt="Mail" loading="lazy" />
        </a>
        <a href="https://wa.me/213792191310" className="icon-circle whatsapp" aria-label={t("a11y.whatsapp")} target="_blank" rel="noopener noreferrer">
          <img src={whatsapPic} alt="WhatsApp" loading="lazy" />
        </a>
        <a href="https://www.linkedin.com/in/meriem-benfekhadou-b38846315/" className="icon-circle linkedin" aria-label={t("a11y.linkedin")} target="_blank" rel="noopener noreferrer">
          <img src={linkdinPic} alt="LinkedIn" loading="lazy" />
        </a>
      </div>
    </section>
  );
}

export default memo(Contact);
