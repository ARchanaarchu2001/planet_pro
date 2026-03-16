// src/components/Footer.jsx
import React from "react";
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

// Brand
const BRAND = "#126736";

// Static company info
const COMPANY = "PLANET PRO";
const ADDRESS = "Abu Dhabi, United Arab Emirates";
const PHONE   = "+971 56 911 9252";
const EMAIL   = "info@planetpro.ae";

// Social links
const LINKS = {
  facebook: "usiness.facebook.com/latest/home?business_id=748136148022364&asset_id=741470329058433",
  instagram: "https://www.instagram.com/planetproservices?igsh=Z2x4dGoyeXI0a2ly",
  tiktok: "tiktok.com/@planetproservices", 
};

// Minimal TikTok icon (stroke style, matches lucide look)
const TikTokIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke={color}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 3v9.6a3.9 3.9 0 1 1-3.6-3.86" />
    <path d="M12 3c1.35 1.95 3.7 3.25 5.8 3.25" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const telHref  = `tel:${PHONE.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${EMAIL}`;

  return (
    <footer className="border-t bg-white" style={{ borderColor: "#e6efe9" }}>
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand + blurb */}
        <div>
          <h2
            className="text-2xl font-extrabold tracking-tight mb-3"
            style={{ color: BRAND }}
          >
            {COMPANY}
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Reliable, eco-friendly cleaning services across Abu Dhabi. From
            homes to offices, we deliver spotless results with trained staff and
            flexible scheduling.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#about" className="text-slate-700 hover:text-slate-900">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="text-slate-700 hover:text-slate-900">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="text-slate-700 hover:text-slate-900">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <MapPin className="w-5 h-5" style={{ color: BRAND }} />
              <span>{ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5" style={{ color: BRAND }} />
              <a href={telHref} className="hover:underline">
                {PHONE}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5" style={{ color: BRAND }} />
              <a href={mailHref} className="hover:underline">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Follow Us
          </h3>
          <div className="flex items-center gap-4">
            <a
              href={LINKS.facebook}
              aria-label="Facebook"
              className="text-slate-600 hover:text-slate-900"
              style={{ color: BRAND }}
            >
              <Facebook />
            </a>
            <a
              href={LINKS.instagram}
              aria-label="Instagram"
              className="text-slate-600 hover:text-slate-900"
              style={{ color: BRAND }}
            >
              <Instagram />
            </a>
            <a
              href={LINKS.tiktok}
              aria-label="TikTok"
              className="text-slate-600 hover:text-slate-900"
              style={{ color: BRAND }}
            >
              <TikTokIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t py-6 text-center text-sm text-slate-600" style={{ borderColor: "#e6efe9" }}>
        © {year} {COMPANY}. All rights reserved.
      </div>
    </footer>
  );
}
