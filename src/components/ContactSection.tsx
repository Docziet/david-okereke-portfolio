import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Copy, Check, Mail, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

interface ContactSectionProps {
  onOpenCV: () => void;
}

export default function ContactSection({ onOpenCV }: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    setStatus("idle");

    emailjs
      .sendForm(
        "service_ts7rc4u",
        "template_653hc3b",
        formRef.current,
        "VJVosFd2BNJ_QR7P7"
      )
      .then(
        () => {
          setStatus("success");
          toast.success("Message delivered — thank you for reaching out!");
          formRef.current?.reset();
        },
        () => {
          setStatus("error");
          toast.error("Email service unavailable. Please email docziet@gmail.com directly.");
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-[#FAF8F5] dark:bg-[#090B0E]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Channels Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
                07. Contact &amp; Availability
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white">
                Let&apos;s build something thoughtful together.
              </h2>
              <p className="text-sm md:text-base text-[#525866] dark:text-zinc-300 leading-relaxed">
                Available for Frontend Development / Software Engineering internships, product design
                collaborations, and applied AI engineering initiatives.
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-200 dark:border-zinc-800 text-sm">
              <div className="flex items-center justify-between gap-3 py-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 font-medium text-[#111315] dark:text-white hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-[#525866] dark:text-zinc-300 hover:text-[#111315] dark:hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5 py-1 text-[#525866] dark:text-zinc-300">
                <Phone className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                <a href="tel:+2349066189493" className="hover:underline font-mono-nums">
                  {PROFILE.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5 py-1 text-[#525866] dark:text-zinc-300">
                <MapPin className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Verified External Profiles */}
            <div className="pt-4 border-t border-stone-200 dark:border-zinc-800 space-y-3">
              <div className="text-xs font-mono-nums font-semibold text-[#525866] dark:text-zinc-400">
                Verified Profiles &amp; Live Work
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: "LinkedIn", url: PROFILE.links.linkedin },
                  { label: "GitHub", url: PROFILE.links.github },
                  { label: "Datamesolution", url: PROFILE.links.datamesolution },
                  { label: "Facebook", url: PROFILE.links.facebook },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-[#111315] dark:text-zinc-200 hover:border-[#1D4ED8] dark:hover:border-blue-500 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#111315] dark:bg-zinc-100 text-white dark:text-[#111315] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Download Visual / ATS CV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="user_name"
                    className="block text-xs font-semibold text-[#111315] dark:text-zinc-200"
                  >
                    Full Name
                  </label>
                  <input
                    id="user_name"
                    type="text"
                    name="user_name"
                    required
                    placeholder="Your name or organization"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF8F5] dark:bg-[#090B0E] text-[#111315] dark:text-white focus:outline-2 focus:outline-[#1D4ED8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="user_email"
                    className="block text-xs font-semibold text-[#111315] dark:text-zinc-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="user_email"
                    type="email"
                    name="user_email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF8F5] dark:bg-[#090B0E] text-[#111315] dark:text-white focus:outline-2 focus:outline-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-[#111315] dark:text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share details about an internship opportunity, product build, or collaboration..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF8F5] dark:bg-[#090B0E] text-[#111315] dark:text-white focus:outline-2 focus:outline-[#1D4ED8]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[44px]"
                >
                  {sending ? "Sending Message..." : "Send Message"}
                </button>

                {status === "success" && (
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Message sent successfully.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
                    Delivery failed — email {PROFILE.email} directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
