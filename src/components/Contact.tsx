import { useState } from "react";
import { ArrowRight, CalendarClock, CheckCircle2, Mail, MapPin, MessageCircle, Phone, AlertCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PROJECT_TYPES } from "@/lib/content";
import { SITE, whatsappLink } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  website: string; // honeypot anti-spam
}
const EMPTY: FormState = { name: "", email: "", company: "", projectType: "", message: "", website: "" };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "error";

const validate = (f: FormState): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Informe seu nome.";
  if (!EMAIL_REGEX.test(f.email.trim())) e.email = "Informe um e-mail válido.";
  if (f.message.trim().length < 10) e.message = "Conte um pouco mais sobre o projeto (mínimo de 10 caracteres).";
  return e;
};

const inputClass =
  "w-full min-h-11 rounded-lg border border-input bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive";

const Field = ({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="flex items-center justify-between text-sm font-medium text-foreground">
      {label}
      {optional && <span className="text-xs font-normal text-muted-foreground">opcional</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
        {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "Não foi possível enviar agora.");
      setStatus("success");
      setForm(EMPTY);
    } catch (err) {
      setServerMessage(err instanceof Error ? err.message : "Não foi possível enviar agora.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="surface relative overflow-hidden p-5 sm:p-8 lg:p-12">
          <div className="edge-light absolute inset-x-0 top-0 h-px" aria-hidden="true" />
          <div className="ambient pointer-events-none absolute -bottom-40 -right-32 h-[460px] w-[460px] opacity-50" aria-hidden="true" />

          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow mb-4">Contato</p>
              <h2 id="contact-title" className="text-h2 text-foreground">Vamos conversar sobre o seu projeto?</h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Conte o que você precisa. Respondemos com os próximos passos e um orçamento sem compromisso.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle /> Chamar no WhatsApp
                </a>
                <a
                  href={whatsappLink("Olá! Gostaria de agendar uma reunião para conversar sobre um projeto.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <CalendarClock /> Agendar reunião
                </a>
              </div>

              <ul className="mt-10 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                  <a href={`mailto:${SITE.email}`} className="break-all text-foreground hover:text-primary">{SITE.email}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                  <a href={`tel:+${SITE.phoneDigits}`} className="text-foreground hover:text-primary">{SITE.phoneDisplay}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="text-foreground">{SITE.city} <span className="text-muted-foreground">· atendimento remoto e presencial</span></span>
                </li>
                <li className="pl-7 text-muted-foreground">{SITE.hours}</li>
              </ul>
            </Reveal>

            <Reveal delay={100}>
              {status === "success" ? (
                <div role="status" className="flex h-full min-h-[360px] flex-col items-start justify-center rounded-2xl border border-border bg-background/50 p-8">
                  <CheckCircle2 className="h-10 w-10 text-success" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">Mensagem enviada.</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">Obrigado pelo contato. Retornaremos em breve pelo e-mail informado.</p>
                  <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">Enviar outra mensagem</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-border bg-background/50 p-5 sm:p-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Nome" error={errors.name}>
                      <input id="name" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={set("name")}
                        aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} placeholder="Seu nome" />
                    </Field>
                    <Field id="email" label="E-mail" error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" maxLength={150} value={form.email} onChange={set("email")}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} placeholder="voce@empresa.com" />
                    </Field>
                  </div>

                  <Field id="company" label="Empresa" optional>
                    <input id="company" name="company" autoComplete="organization" maxLength={100} value={form.company} onChange={set("company")} className={inputClass} placeholder="Nome da empresa" />
                  </Field>

                  <fieldset>
                    <legend className="mb-2 flex w-full items-center justify-between text-sm font-medium text-foreground">
                      Tipo de projeto <span className="text-xs font-normal text-muted-foreground">opcional</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((t) => (
                        <label key={t} className="cursor-pointer">
                          <input
                            type="radio"
                            name="projectType"
                            value={t}
                            checked={form.projectType === t}
                            onChange={() => setForm((f) => ({ ...f, projectType: t }))}
                            className="peer sr-only"
                          />
                          <span className="inline-flex min-h-10 items-center rounded-full border border-input px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                            {t}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <Field id="message" label="Mensagem" error={errors.message}>
                    <textarea id="message" name="message" rows={4} maxLength={3000} value={form.message} onChange={set("message")}
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                      className={cn(inputClass, "resize-none")} placeholder="Conte o que você precisa resolver ou construir." />
                  </Field>

                  {/* Honeypot: invisível para pessoas */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Não preencha este campo</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                  </div>

                  {status === "error" && (
                    <div role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-foreground">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                      <p>
                        {serverMessage} Você pode tentar novamente ou{" "}
                        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">falar pelo WhatsApp</a>.
                      </p>
                    </div>
                  )}

                  <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
                    {status === "sending" ? "Enviando..." : "Enviar mensagem"}
                    {status !== "sending" && <ArrowRight className="arrow" />}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
