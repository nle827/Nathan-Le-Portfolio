"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";

interface ContactSectionProps {
  topMargin?: string;
  className?: string;
}

const ContactForm: React.FC<ContactSectionProps> = ({
  topMargin = "mt-0",
  className = "",
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sent" | "error" | "captcha">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!captchaToken) {
      setStatus("captcha");
      return;
    }

    if (!formRef.current) return;

    setIsSending(true);

    emailjs
      .send(
        "service_mzbqe7x",
        "template_e3jefhl",
        {
          name: (formRef.current.elements.namedItem("name") as HTMLInputElement)
            .value,
          email: (formRef.current.elements.namedItem("email") as HTMLInputElement)
            .value,
          message: (formRef.current.elements.namedItem("message") as HTMLTextAreaElement)
            .value,
          "g-recaptcha-response": captchaToken,
        },
        "nJwoD52y7lpFOPV8V"
      )
      .then(
        () => {
          setStatus("sent");
          formRef.current?.reset();
          setCaptchaToken(null);
        },
        (error) => {
          console.error("EmailJS send failed", error);
          setStatus("error");
        }
      )
      .finally(() => setIsSending(false));
  };

  const field =
    "w-full px-4 py-3.5 rounded-xl bg-white border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[#86868b] focus:outline-none focus:border-[var(--olive)] focus:ring-4 focus:ring-[var(--olive-tint)]";

  return (
    <section id="contact" className={`${topMargin} w-full bg-white ${className}`}>
      <div className="max-w-[980px] mx-auto px-5 py-24 sm:py-32 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="display text-[40px] sm:text-[56px]">Let&apos;s talk.</h2>
          <p className="mt-5 text-[21px] leading-snug text-[var(--ink-2)] max-w-md">
            Hiring for a developer or systems role, or have something you want built? Send a note and I&apos;ll get back to you.
          </p>
          <dl className="mt-10 space-y-4 text-[17px]">
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Email</dt>
              <dd><a className="text-link" href="mailto:nathanale27@gmail.com">nathanale27@gmail.com</a></dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Based in</dt>
              <dd>Los Angeles, open to remote and hybrid</dd>
            </div>
          </dl>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate={false}>
          <label className="sr-only" htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" type="text" placeholder="Name" required autoComplete="name" className={field} />
          <label className="sr-only" htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" placeholder="Email" required autoComplete="email" className={field} />
          <label className="sr-only" htmlFor="cf-message">Message</label>
          <textarea id="cf-message" name="message" rows={5} placeholder="Message" required className={field}></textarea>

          <div className="pt-1">
            <ReCAPTCHA
              sitekey="6LcyHdgrAAAAAHCr9O9IwvgZCo0NptUeuvSHMt1h"
              onChange={(token) => {
                setCaptchaToken(token);
                if (status === "captcha") setStatus("idle");
              }}
            />
          </div>

          <button type="submit" disabled={isSending} className="btn btn-olive mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
            {isSending ? "Sending…" : "Send message"}
          </button>

          <p role="status" aria-live="polite" className="min-h-[1.5em] text-[15px]">
            {status === "sent" && <span className="text-[var(--olive)]">Message sent. I&apos;ll reply to the email you gave.</span>}
            {status === "error" && <span className="text-[#b3261e]">Your message didn&apos;t send. Try again, or email me directly.</span>}
            {status === "captcha" && <span className="text-[#b3261e]">Check the reCAPTCHA box, then send again.</span>}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
