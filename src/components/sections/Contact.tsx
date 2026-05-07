"use client";

import dynamic from "next/dynamic";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { useRef, useState, type FormEvent } from "react";
import { Section } from "@/components/ui/Section";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const ContactScene = dynamic(
  () => import("@/components/three/ContactScene").then((m) => m.ContactScene),
  { ssr: false, loading: () => null },
);

type Status = "idle" | "sending" | "success" | "error";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const body = String(formData.get("message") ?? "").trim();

    if (!name || !email || !body) {
      setStatus("error");
      setMessage("Please fill in name, email, and message.");
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const mailBody = encodeURIComponent(
        `From: ${name} <${email}>\n\n${body}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${mailBody}`;
      setStatus("success");
      setMessage(
        "Opening your email client — EmailJS isn't configured yet, so I dropped this into a mailto: draft instead.",
      );
      return;
    }

    try {
      setStatus("sending");
      setMessage("");
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("success");
      setMessage("Message sent — I'll get back to you within 24–48 hours.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? `Couldn't send: ${err.message}`
          : "Something went wrong sending the message.",
      );
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: undefined,
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Have an AI/ML problem worth solving? Let's talk."
      subtitle="I'm currently open to internships, full-time roles, and applied AI consulting. The fastest way to reach me is the form below or a direct email."
    >
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/40 backdrop-blur">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
        >
          <ContactScene />
        </div>

        <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Reach out directly
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Prefer a different channel? Pick one — they all land in the same
              inbox.
            </p>

            <div className="mt-8 space-y-3">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <span className="flex items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-background/60 text-accent transition-colors group-hover:border-accent">
                      <Icon size={15} />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {label}
                      </span>
                      <span className="text-sm text-foreground">
                        {value}
                      </span>
                    </span>
                  </span>
                );

                return href ? (
                  <a
                    key={label}
                    href={href}
                    data-cursor="hover"
                    className="group block rounded-2xl border border-border bg-background/40 p-3 transition-colors hover:border-accent/60"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={label}
                    className="group block rounded-2xl border border-border bg-background/40 p-3"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cursor="hover"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-sm transition-colors hover:border-accent"
              >
                <Github size={14} />
                GitHub
                <ArrowUpRight
                  size={12}
                  className="-mr-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cursor="hover"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-sm transition-colors hover:border-accent"
              >
                <Linkedin size={14} />
                LinkedIn
                <ArrowUpRight
                  size={12}
                  className="-mr-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="lg:col-span-7"
            noValidate
          >
            <div className="grid gap-5">
              <Field label="Your name" htmlFor="contact-name">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Jane Doe"
                  data-cursor="hover"
                  className={inputClass}
                />
              </Field>

              <Field label="Email" htmlFor="contact-email">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@company.com"
                  data-cursor="hover"
                  className={inputClass}
                />
              </Field>

              <Field label="What can I help with?" htmlFor="contact-message">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about the role, problem, or idea you'd like to discuss…"
                  data-cursor="hover"
                  className={cn(inputClass, "resize-none")}
                />
              </Field>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                data-cursor="hover"
                whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
                whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/30 transition-shadow hover:shadow-accent/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send message
                  </>
                )}
              </motion.button>

              {message && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "rounded-2xl border px-4 py-3 text-sm",
                    status === "error"
                      ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
                  )}
                  role="status"
                >
                  {message}
                </motion.p>
              )}
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}

const inputClass =
  "w-full rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
