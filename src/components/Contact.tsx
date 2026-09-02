import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { toast } from "sonner";
import { PERSON } from "@/lib/site";
import { Reveal, SectionHeading } from "./Reveal";

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: PERSON.email,
    href: `mailto:${PERSON.email}`,
  },
  ...PERSON.phones.map((phone, index) => ({
    icon: Phone,
    label: index === 0 ? "Phone" : "Alternate phone",
    value: phone.replace(/-/g, " "),
    href: `tel:${phone.replace(/-/g, "")}`,
  })),
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/karnveer-singh-sonigara-3b0518286",
    href: "https://www.linkedin.com/in/karnveer-singh-sonigara-3b0518286",
  },
  { icon: Twitter, label: "X / Twitter", value: "@karrnveer", href: "https://x.com/karrnveer" },
  {
    icon: Github,
    label: "GitHub",
    value: "@getkcoin-alt",
    href: "https://github.com/getkcoin-alt",
  },
  { icon: MapPin, label: "Based in", value: "Udaipur, Rajasthan — 313002", href: "#contact" },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    setSending(true);
    const subject = encodeURIComponent(`Workflow enquiry from ${name} — karnveer.com`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:kssonigara@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      toast.success("Opening your mail client", {
        description: "Your message is pre-filled — hit send and it lands in my inbox.",
      });
      form.reset();
    }, 600);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="09 — Uplink"
        title="Start with one expensive workflow."
        description="Tell me where manual work, slow handoffs or disconnected tools are costing your team. I will reply with the next diagnostic step and a fixed first milestone."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <ul className="space-y-3">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glass-hover flex items-center gap-4 rounded-2xl p-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-accent">
                    <c.icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{c.label}</span>
                    <span className="block text-xs text-muted-foreground">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass neon-border space-y-4 rounded-3xl p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                  Name
                </span>
                <input
                  required
                  name="name"
                  className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                  Email
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
                Message
              </span>
              <textarea
                required
                name="message"
                rows={5}
                className="w-full resize-none rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                placeholder="Which workflow is slow, repetitive or error-prone? Which tools are involved?"
              />
            </label>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-colors duration-300 hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
            >
              {sending ? "Opening email..." : "Request a Workflow Audit"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} Karnveer Singh — Future isn&apos;t predicted. It&apos;s
          engineered.
        </p>
        <p className="font-mono tracking-widest">🧬 🕳️ ⚙️</p>
      </div>
    </footer>
  );
}
