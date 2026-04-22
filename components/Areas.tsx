"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Star } from "lucide-react";

const cities = [
  {
    name: "Kurukshetra",
    note: "Our Home Base",
    desc: "Full services available — fastest response times.",
    highlight: true,
    delay: 0,
  },
  {
    name: "Karnal",
    note: "Nearby City",
    desc: "Day care, night care, and equipment delivery available.",
    delay: 0.1,
  },
  {
    name: "Pehowa",
    note: "Nearby Town",
    desc: "Complete caregiving and equipment services.",
    delay: 0.2,
  },
  {
    name: "Kaithal",
    note: "Nearby City",
    desc: "All care services and equipment on rent/sale.",
    delay: 0.3,
  },
  {
    name: "Ambala",
    note: "Neighbouring Area",
    desc: "Available on request — call to confirm availability.",
    delay: 0.4,
  },
  {
    name: "Thanesar",
    note: "Kurukshetra District",
    desc: "Fully covered — same-day service available.",
    delay: 0.5,
  },
];

export default function Areas() {
  return (
    <section id="areas" className="py-12 md:py-20 lg:py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 rounded-full px-4 py-2 mb-4 sm:mb-5">
            <Navigation className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">Our Service Areas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4 sm:mb-5">
            We're Close to Home
          </h2>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Rooted in Kurukshetra and expanding across the region — because every family in
            our neighbourhood deserves access to quality care.
          </p>
        </motion.div>

        {/* Cities grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
          {cities.map((city) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: city.delay }}
              className={`card-hover group relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 border transition-all duration-300 ${
                city.highlight
                  ? "bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500 text-white shadow-xl shadow-blue-500/20"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700"
              }`}
            >
              {city.highlight && (
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/20 rounded-full px-2.5 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                  <span className="text-xs font-semibold text-white">HQ</span>
                </div>
              )}

              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 ${
                city.highlight
                  ? "bg-white/20"
                  : "bg-blue-50 dark:bg-blue-900/30 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors"
              }`}>
                <MapPin className={`w-5 h-5 sm:w-6 sm:h-6 ${city.highlight ? "text-white" : "text-blue-600 dark:text-blue-400"}`} />
              </div>

              <p className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-1 sm:mb-1.5 ${
                city.highlight ? "text-blue-200" : "text-slate-400 dark:text-slate-500"
              }`}>
                {city.note}
              </p>
              <h3 className={`text-xl sm:text-2xl font-bold mb-2 sm:mb-3 ${city.highlight ? "text-white" : "text-slate-800 dark:text-white"}`}>
                {city.name}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${city.highlight ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>
                {city.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Expanding note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/20 dark:to-emerald-900/20 border border-blue-100 dark:border-blue-800/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-sm">
            <Navigation className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white mb-2">
            Don't see your city? Call us anyway.
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-lg mx-auto">
            We're actively expanding and often serve areas beyond our listed zones.
            If you're within 60 km of Kurukshetra, we're likely able to help you.
          </p>
          <a
            href="tel:+918168943407"
            className="btn-primary inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <MapPin className="w-4 h-4" />
            Check Your Area
          </a>
        </motion.div>
      </div>
    </section>
  );
}
