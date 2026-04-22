"use client";

import { motion } from "framer-motion";
import { Star, Shield, Clock, MapPin, ChevronDown, ArrowRight } from "lucide-react";

const stats = [
  { value: "1000+", label: "Families Served" },
  { value: "24/7", label: "Always Available" },
  { value: "4+", label: "Cities Covered" },
  { value: "9+", label: "Years of Trust" },
];

const trust = [
  { icon: Shield, label: "Verified & Trained Staff" },
  { icon: Clock, label: "24/7 Availability" },
  { icon: MapPin, label: "Local & Trusted" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#071a35] via-[#0d2b57] to-[#0e3d3a]">
      {/* Ambient blobs — clipped to viewport */}
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-64 sm:w-96 lg:w-[600px] h-64 sm:h-96 lg:h-[600px] bg-blue-500 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-10 -left-10 w-48 sm:w-80 lg:w-[500px] h-48 sm:h-80 lg:h-[500px] bg-emerald-500 rounded-full blur-[70px] sm:blur-[100px] pointer-events-none"
      />

      {/* Cross pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M18 0h4v40h-4zM0 18h40v4H0z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Star badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-md border border-white/15 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-5 sm:mb-8"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <span className="text-white/80 text-xs sm:text-sm font-medium">
            Trusted by 1000+ families across Haryana
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-white leading-[1.15] mb-4 sm:mb-6 max-w-3xl"
        >
          Care for Your Loved Ones —{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 animate-gradient-x">
            When They Need It Most
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/65 leading-relaxed mb-7 sm:mb-10 max-w-2xl"
        >
          Professional day care &amp; night care staff for patients and the elderly, plus
          hospital equipment on rent or purchase — delivered right to your doorstep in
          Kurukshetra, Karnal, Pehowa, Kaithal and neighbouring areas.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12"
        >
          <a
            href="#services"
            className="btn-primary group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/35 text-sm sm:text-base"
          >
            Explore Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 backdrop-blur-sm border border-white/25 text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl transition-all duration-300 hover:scale-105 text-sm sm:text-base"
          >
            Contact Us Today
          </a>
        </motion.div>

        {/* Trust pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap gap-3 sm:gap-5"
        >
          {trust.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/65">
              <Icon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 mt-auto border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-0.5 sm:mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/50 tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-white/30" />
      </motion.div>
    </section>
  );
}
