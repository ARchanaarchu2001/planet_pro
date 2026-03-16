// src/pages/ContactPage.jsx
import React, { useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Loader2, Clock, CheckCircle2, XCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const BRAND = "#126736";


const SERVICE_ID  =  "service_mwbn5lg";
const TEMPLATE_ID =  "template_1n9otoi";
const PUBLIC_KEY  =  "rXZ3lfIfT2dzsU649";

export default function ContactPage() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus]   = useState(null); // "ok" | "error" | null
  const [errorMsg, setErrorMsg] = useState("");

  // Used for a basic “submitted too fast” spam check
  const formLoadedAt = useMemo(() => Date.now(), []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // --- Honeypot ---
    const hp = formRef.current?.elements?.namedItem("company")?.value;
    if (hp) return; // bots fill hidden field; ignore silently

    // --- Simple speed check (submitted in < 2s?) ---
    if (Date.now() - formLoadedAt < 2000) {
      setStatus("error");
      setErrorMsg("Submission was too fast. Please try again.");
      return;
    }

    // --- Basic presence guard for keys ---
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("Missing EmailJS keys");
      setStatus("error");
      setErrorMsg("Email service is not configured.");
      return;
    }

    try {
      setSending(true);
      setStatus(null);

      // EmailJS will read inputs by their `name` attributes
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      formRef.current?.reset();
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("Something went wrong while sending your message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="bg-white min-h-screen" style={{ scrollMarginTop: "6rem" }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-10 text-center">
        <span
          className="inline-block rounded-full px-4 py-1 text-sm font-semibold"
          style={{ backgroundColor: "#eaf6f0", color: BRAND }}
        >
          Contact
        </span>
        <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-slate-900">
          Get in touch with Planet Pro
        </h1>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-12">
        {/* Left: info card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border bg-white p-6 md:p-8"
          style={{ borderColor: "#e6efe9" }}
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4">Contact Details</h2>

          <div className="space-y-4 text-slate-700">
            <div className="flex items-center gap-3">
              <Phone style={{ color: BRAND }} />
              <a className="hover:underline" href="tel:+971569119252">+971 56 911 9252</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail style={{ color: BRAND }} />
              <a className="hover:underline" href="mailto:info@planetpro.ae">info@planetpro.ae</a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin style={{ color: BRAND }} />
              <span>Abu Dhabi, United Arab Emirates</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock style={{ color: BRAND }} />
              <span>Daily: 9:00 AM – 8:00 PM</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/971569119252"
              className="inline-flex items-center rounded-full px-5 py-2.5 font-semibold text-white"
              style={{ backgroundColor: BRAND }}
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+971569119252"
              className="inline-flex items-center rounded-full px-5 py-2.5 font-semibold border"
              style={{ borderColor: BRAND, color: BRAND }}
            >
              Call Now
            </a>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.form
          ref={formRef}
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border bg-white p-6 md:p-8 space-y-5"
          style={{ borderColor: "#e6efe9" }}
          aria-labelledby="contact-form-heading"
        >
          <h2 id="contact-form-heading" className="sr-only">Send us a message</h2>

          {/* honeypot (hidden) */}
          <input
            type="text"
            name="company"
            tabIndex="-1"
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* Optional subject for your EmailJS template */}
          <input type="hidden" name="subject" value="New contact from Planet Pro website" />
          {/* Note: set Reply-To = {{user_email}} inside the EmailJS template settings for proper reply behavior */}

          <div>
            <label htmlFor="name" className="block text-slate-800 mb-1">Name</label>
            <input
              id="name"
              name="user_name"
              type="text"
              placeholder="Your full name"
              className="w-full px-4 py-3 border rounded-xl bg-white focus:outline-none focus:ring-2"
              style={{ borderColor: "#e6efe9", boxShadow: "none" }}
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${BRAND}33`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-slate-800 mb-1">Email</label>
            <input
              id="email"
              name="user_email"
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border rounded-xl bg-white focus:outline-none focus:ring-2"
              style={{ borderColor: "#e6efe9", boxShadow: "none" }}
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${BRAND}33`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-slate-800 mb-1">Phone (optional)</label>
            <input
              id="phone"
              name="user_phone"
              type="tel"
              placeholder="+971 ..."
              className="w-full px-4 py-3 border rounded-xl bg-white focus:outline-none focus:ring-2"
              style={{ borderColor: "#e6efe9", boxShadow: "none" }}
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${BRAND}33`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-slate-800 mb-1">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="How can we help?"
              className="w-full px-4 py-3 border rounded-xl bg-white focus:outline-none focus:ring-2"
              style={{ borderColor: "#e6efe9", boxShadow: "none" }}
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${BRAND}33`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
              required
            />
          </div>

          {/* Status messages (accessible) */}
          <div aria-live="polite" aria-atomic="true">
            {status === "ok" && (
              <div className="flex items-start gap-2 rounded-xl bg-green-50 border border-green-200 text-green-800 px-4 py-3">
                <CheckCircle2 className="mt-0.5" />
                <p>Your message has been sent. We’ll get back shortly.</p>
              </div>
            )}
            {status === "error" && (
              <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3">
                <XCircle className="mt-0.5" />
                <p>{errorMsg || "Something went wrong. Please try again."}</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="relative w-full text-white font-semibold py-3 px-6 rounded-xl transition-opacity disabled:opacity-80"
            style={{ backgroundColor: BRAND, opacity: sending ? 0.9 : 1 }}
          >
            <span className="inline-flex items-center justify-center gap-2">
              {sending && <Loader2 className="w-4 h-4 animate-spin" />}
              {sending ? "Sending..." : "Send Message"}
            </span>
          </button>

          {/* Tiny helper text */}
          <p className="text-xs text-slate-500 text-center">
            By submitting this form, you agree to be contacted by Planet Pro.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
