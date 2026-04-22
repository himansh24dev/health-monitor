"use client";

import { motion } from "framer-motion";
import { Heart, Phone, MessageCircle, MapPin, Mail, ArrowUp } from "lucide-react";

const quickLinks = [
  { label: "Day Care Staff", href: "#services" },
  { label: "Night Care Staff", href: "#services" },
  { label: "Day & Night Care", href: "#services" },
  { label: "Hospital Equipment", href: "#products" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact Us", href: "#contact" },
];

const cities = [
  "Kurukshetra",
  "Karnal",
  "Pehowa",
  "Kaithal",
  "Thanesar",
  "Ambala",
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Top CTA strip */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-base sm:text-lg">Need care today?</p>
              <p className="text-blue-100 text-xs sm:text-sm">
                Our team is available 24/7 — don't hesitate to call.
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3 flex-wrap w-full sm:w-auto">
              <a
                href="tel:+918168943407"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-4 sm:px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/918168943407"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-4 sm:px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <span className="font-bold text-base text-white block">Health Monitor</span>
                <span className="text-[10px] text-slate-400 tracking-wide">Caring For You</span>
              </div>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Professional home healthcare services in Kurukshetra and neighbouring
              districts. Trusted by over 1000 families since our founding.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-slate-400">
              <a
                href="tel:+918168943407"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                +91 81689 43407
              </a>
              <a
                href="mailto:nvnsharmaji@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                nvnsharmaji@gmail.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                Kurukshetra, Haryana, India
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Service Areas
            </h4>
            <ul className="space-y-2.5">
              {cities.map((city) => (
                <li key={city}>
                  <a
                    href="#areas"
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {city}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Our Services
            </h4>
            <div className="space-y-3">
              {[
                { label: "Day Care Staff", color: "bg-orange-500/20 text-orange-300 border-orange-500/20" },
                { label: "Night Care Staff", color: "bg-blue-500/20 text-blue-300 border-blue-500/20" },
                { label: "24/7 Care", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/20" },
                { label: "Equipment Rental", color: "bg-violet-500/20 text-violet-300 border-violet-500/20" },
                { label: "Equipment Sale", color: "bg-rose-500/20 text-rose-300 border-rose-500/20" },
              ].map((s) => (
                <span
                  key={s.label}
                  className={`inline-block text-xs font-medium px-3 py-1.5 rounded-full border mr-2 mb-1 ${s.color}`}
                >
                  {s.label}
                </span>
              ))}
            </div>
            <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/8">
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                Available 24 hours a day, 365 days a year.
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-medium">Available Right Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Health Monitor. All rights reserved.
            Serving Haryana with compassionate care.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white border border-white/10 hover:border-white/30 px-4 py-2 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
