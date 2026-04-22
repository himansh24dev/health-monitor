"use client";

import { motion } from "framer-motion";
import { Sun, Moon, Clock3, CheckCircle2, Heart, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Sun,
    badge: "Morning to Evening",
    title: "Day Care Staff",
    description:
      "Our trained daytime caregivers take care of everything so you can focus on work without guilt. Medication reminders, meals, daily hygiene, physiotherapy assistance, and most importantly — warm companionship.",
    features: [
      "Daily hygiene & personal care",
      "Medication management & reminders",
      "Meal preparation & feeding assistance",
      "Physiotherapy support",
      "Companion & engagement activities",
    ],
    gradient: "from-orange-500 to-amber-400",
    glow: "shadow-orange-500/20",
    border: "border-orange-100 dark:border-orange-900/40",
    check: "text-orange-500",
  },
  {
    icon: Moon,
    badge: "Evening to Morning",
    title: "Night Care Staff",
    description:
      "Peaceful nights for your whole family. Our night caregivers monitor vitals, assist with bathroom trips, handle emergencies, and ensure your loved one sleeps safely — giving you real rest.",
    features: [
      "Continuous nighttime monitoring",
      "Emergency response & alerting",
      "Position changes for bedridden patients",
      "Assistance with bathroom trips",
      "Vital sign checks as needed",
    ],
    gradient: "from-blue-600 to-indigo-500",
    glow: "shadow-blue-500/25",
    border: "border-blue-100 dark:border-blue-900/40",
    check: "text-blue-500",
    featured: true,
  },
  {
    icon: Clock3,
    badge: "Round the Clock",
    title: "Day & Night Care",
    description:
      "For patients who need continuous attention. Our dedicated shift-based team ensures seamless 24/7 care with regular family updates — because some situations simply can't afford a gap.",
    features: [
      "24/7 uninterrupted coverage",
      "Shift-based professional caregivers",
      "Regular family progress reports",
      "Critical patient monitoring",
      "Coordination with doctors",
    ],
    gradient: "from-emerald-600 to-teal-500",
    glow: "shadow-emerald-500/20",
    border: "border-emerald-100 dark:border-emerald-900/40",
    check: "text-emerald-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-20 lg:py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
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
            <Heart className="w-4 h-4 text-blue-500 fill-blue-100" />
            <span className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400">Professional Caregiving</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4 sm:mb-5">
            Our Care Services
          </h2>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We understand how hard it is to balance life while caring for a sick family member.
            Our trained, compassionate staff become an extension of your family.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative card-hover bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border ${svc.border} ${
                  svc.featured
                    ? `shadow-xl ${svc.glow} ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900`
                    : "shadow-sm hover:shadow-xl"
                }`}
              >
                {svc.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white text-xs font-bold px-4 sm:px-5 py-1.5 rounded-full shadow-md whitespace-nowrap">
                    ★ Most Popular
                  </div>
                )}

                <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${svc.gradient} rounded-2xl flex items-center justify-center mb-5 sm:mb-6 shadow-lg ${svc.glow}`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>

                <p className="text-[10px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">
                  {svc.badge}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-3 sm:mb-4">{svc.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm mb-5 sm:mb-6">{svc.description}</p>

                <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${svc.check}`} />
                      <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`group inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${svc.gradient} bg-clip-text text-transparent`}
                >
                  Enquire Now
                  <ArrowRight className={`w-4 h-4 ${svc.check} group-hover:translate-x-1 transition-transform`} />
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-400 dark:text-slate-500 text-xs sm:text-sm mt-8 sm:mt-10"
        >
          All caregivers are background-verified, trained, and regularly evaluated.{" "}
          <a href="#why-us" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
            Learn why families trust us →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
