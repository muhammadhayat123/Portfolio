"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";
import { contactSchema, type ContactField } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = { state: "idle" | "sending" | "success" | "error"; message?: string };

const fields: { name: ContactField; label: string; type?: string; placeholder: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", placeholder: "Your full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com", autoComplete: "email" },
];

export function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fe: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as ContactField;
        fe[k] ??= issue.message;
      }
      setErrors(fe);
      setStatus({ state: "error", message: "Please fix the highlighted fields." });
      form.querySelector<HTMLElement>(`[name="${Object.keys(fe)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ state: "success", message: "Thanks! Your message has been sent — I'll reply soon." });
      } else {
        if (json.fieldErrors) setErrors(json.fieldErrors as Partial<Record<ContactField, string>>);
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please email me directly." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection or email me directly." });
    }
  }

  const clearError = (k: ContactField) => errors[k] && setErrors((prev) => ({ ...prev, [k]: undefined }));

  const contactItems = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: personal.phoneHref },
    { icon: LinkedinIcon, label: "LinkedIn", value: "in/muhammad-ali-hayat-911263316", href: personal.linkedin },
    { icon: GithubIcon, label: "GitHub", value: `@${personal.githubUser}`, href: personal.github },
    { icon: MapPin, label: "Location", value: personal.location },
  ];

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great together."
          description="Hiring, collaborating or have a project in mind? Send a message — I usually reply within a day."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="glass glass-ring flex flex-col rounded-[2rem] p-7 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-fg">Get in touch</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {personal.availability}. Comfortable working across time zones.
            </p>
            <ul className="mt-7 space-y-3">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-glass-strong text-accent transition-transform duration-300 group-hover:scale-110">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-subtle">{label}</span>
                      <span className="block truncate text-sm font-medium text-fg">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-glass"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4 p-2">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-[2rem] p-7 sm:p-8">
            <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby="form-status">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label htmlFor={f.name} className="mb-2 block text-sm font-medium text-fg">
                      {f.label}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type ?? "text"}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      required
                      aria-invalid={!!errors[f.name]}
                      aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                      onChange={() => clearError(f.name)}
                      className={cn("field", errors[f.name] && "!border-rose-400/70")}
                    />
                    {errors[f.name] && (
                      <p id={`${f.name}-error`} className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
                        {errors[f.name]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-fg">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  placeholder="Job opportunity, project, collaboration…"
                  required
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  onChange={() => clearError("subject")}
                  className={cn("field", errors.subject && "!border-rose-400/70")}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell me a bit about the role or project…"
                  required
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  onChange={() => clearError("message")}
                  className={cn("field resize-y", errors.message && "!border-rose-400/70")}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                  type="submit"
                  disabled={status.state === "sending"}
                  whileTap={{ scale: 0.97 }}
                  className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status.state === "sending" ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send message
                    </>
                  )}
                </motion.button>
                <p className="text-xs text-subtle">Your details are only used to reply to you.</p>
              </div>

              <div id="form-status" role="status" aria-live="polite">
                <AnimatePresence mode="wait">
                  {(status.state === "success" || status.state === "error") && (
                    <motion.div
                      key={status.state + (status.message ?? "")}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className={cn(
                        "flex items-start gap-2.5 rounded-2xl border p-4 text-sm",
                        status.state === "success"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300"
                          : "border-rose-400/30 bg-rose-400/10 text-rose-700 dark:text-rose-300",
                      )}
                    >
                      {status.state === "success" ? <CircleCheck size={18} className="shrink-0" /> : <CircleAlert size={18} className="shrink-0" />}
                      <span>
                        {status.message}{" "}
                        {status.state === "error" && (
                          <a href={`mailto:${personal.email}`} className="font-semibold underline underline-offset-2">
                            {personal.email}
                          </a>
                        )}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
