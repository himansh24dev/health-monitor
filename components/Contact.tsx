"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2, Mail } from "lucide-react";

const services = [
  "Day Care Staff",
  "Night Care Staff",
  "Day & Night Care",
  "Hospital Bed (Rent/Sale)",
  "Oxygen Concentrator (Rent/Sale)",
  "Wheelchair (Rent/Sale)",
  "Other Equipment",
  "Other / General Enquiry",
];

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 81689 43407",
    href: "tel:+918168943407",
    sub: "Available 24 hours, 7 days",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/918168943407",
    sub: "Quick responses guaranteed",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nvnsharmaji@gmail.com",
    href: "mailto:nvnsharmaji@gmail.com",
    sub: "We reply within a few hours",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: MapPin,
    label: "Based In",
    value: "Kurukshetra, Haryana",
    href: "#areas",
    sub: "Serving 4+ cities nearby",
    gradient: "from-orange-500 to-amber-500",
  },
];

const inputClass =
  "w-full border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-700 placeholder:text-slate-300 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  }

  return (
    <section id="contact" className="py-12 md:py-20 lg:py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-full px-4 py-2 mb-4 sm:mb-5">
            <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400">Get In Touch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4 sm:mb-5">
            We're Here When You Need Us
          </h2>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Don't wait — every hour matters when a loved one needs care.
            Reach out and we'll respond as quickly as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 md:gap-10 lg:gap-14 items-start">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 sm:gap-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${info.gradient} rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
                      {info.label}
                    </p>
                    <p className="font-semibold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm sm:text-base truncate">
                      {info.value}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 hidden sm:block">{info.sub}</p>
                  </div>
                </motion.a>
              );
            })}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl sm:rounded-2xl p-5 sm:p-6 text-white"
            >
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-200" />
                <span className="font-semibold text-sm sm:text-base">We Never Close</span>
              </div>
              <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
                Our team is reachable 24 hours a day, 7 days a week — including
                weekends and holidays. Because health emergencies don't wait.
              </p>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-5 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 sm:py-10"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
                  <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-3">Message Received!</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-5 sm:mb-6 max-w-sm mx-auto text-sm sm:text-base">
                  Thank you for reaching out. Our team will contact you very shortly.
                  For urgent needs, please call us directly.
                </p>
                <a
                  href="tel:+918168943407"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:bg-blue-700 transition-colors text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </motion.div>
            ) : (
              <>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white mb-5 sm:mb-7">Send us a message</h3>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange}
                        placeholder="e.g. Ramesh Sharma" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                        placeholder="+91 98765 43210" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Service Required
                    </label>
                    <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Message / Details
                    </label>
                    <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                      placeholder="Tell us about the patient, their condition, care duration needed, or any other details..."
                      className={`${inputClass} resize-none`} />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 sm:py-4 rounded-xl text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" />Send Message</>
                    )}
                  </button>

                  <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
                    For urgent care, call directly at{" "}
                    <a href="tel:+918168943407" className="text-blue-500 font-medium hover:underline">
                      +91 81689 43407
                    </a>
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
