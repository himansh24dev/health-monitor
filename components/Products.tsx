"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, PhoneCall, BedDouble, Wind, Accessibility, Activity, Stethoscope, Droplets } from "lucide-react";

type Tab = "all" | "rent" | "sale";

const products = [
  {
    icon: BedDouble,
    name: "Hospital Bed",
    category: ["all", "rent", "sale"],
    badges: ["On Rent", "For Sale"],
    description:
      "Fully adjustable electric & manual hospital beds for home use. Backrest, leg-rest, side rails, and height adjustment for patient comfort.",
    gradient: "from-blue-500 to-blue-600",
    border: "border-blue-100 dark:border-blue-900/40",
  },
  {
    icon: Wind,
    name: "Oxygen Concentrator",
    category: ["all", "rent", "sale"],
    badges: ["On Rent", "For Sale"],
    description:
      "Reliable oxygen concentrators for respiratory patients. Continuous flow, lightweight models — ideal for home and post-surgery recovery.",
    gradient: "from-sky-500 to-cyan-500",
    border: "border-sky-100 dark:border-sky-900/40",
  },
  {
    icon: Accessibility,
    name: "Wheelchair",
    category: ["all", "rent", "sale"],
    badges: ["On Rent", "For Sale"],
    description:
      "Standard and foldable wheelchairs for mobility assistance. Lightweight frames, comfortable seating, and easy maneuverability.",
    gradient: "from-emerald-500 to-teal-500",
    border: "border-emerald-100 dark:border-emerald-900/40",
  },
  {
    icon: Droplets,
    name: "Suction Machine",
    category: ["all", "rent"],
    badges: ["On Rent"],
    description:
      "Portable suction machines for clearing secretions in bedridden or post-surgery patients. Essential for ICU-level home care.",
    gradient: "from-violet-500 to-purple-500",
    border: "border-violet-100 dark:border-violet-900/40",
  },
  {
    icon: Activity,
    name: "Patient Monitor",
    category: ["all", "rent"],
    badges: ["On Rent"],
    description:
      "Multi-parameter patient monitors tracking SpO2, heart rate, BP, and temperature. Real-time data for home critical care.",
    gradient: "from-rose-500 to-pink-500",
    border: "border-rose-100 dark:border-rose-900/40",
  },
  {
    icon: Stethoscope,
    name: "Medical Equipment Kit",
    category: ["all", "sale"],
    badges: ["For Sale"],
    description:
      "Comprehensive home care kit — BP monitor, pulse oximeter, thermometer, and basic first-aid supplies. Everything you need in one bundle.",
    gradient: "from-amber-500 to-orange-500",
    border: "border-amber-100 dark:border-amber-900/40",
  },
];

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All Equipment" },
  { id: "rent", label: "On Rent" },
  { id: "sale", label: "For Sale" },
];

const badgeColors: Record<string, string> = {
  "On Rent": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  "For Sale": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
};

export default function Products() {
  const [active, setActive] = useState<Tab>("all");
  const visible = products.filter((p) => p.category.includes(active));

  return (
    <section id="products" className="py-12 md:py-20 lg:py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 mb-4 sm:mb-5">
            <Package className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Medical Equipment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4 sm:mb-5">
            Equipment — On Rent or For Sale
          </h2>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Hospital-grade equipment delivered and set up at your home. No need to search far —
            we bring reliable, sanitised equipment right to you.
          </p>
        </motion.div>

        {/* Tabs — scrollable on small screens */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-8 md:mb-12 px-2"
        >
          <div className="inline-flex bg-slate-100 dark:bg-slate-800 rounded-2xl p-1.5 gap-1 w-full max-w-xs sm:max-w-sm md:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`relative flex-1 md:flex-none px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  active === tab.id
                    ? "text-white shadow-md"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                {active === tab.id && (
                  <motion.div
                    layoutId="tab-pill"
                    className="absolute inset-0 bg-blue-600 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {visible.map((product) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`card-hover group bg-white dark:bg-slate-800 rounded-3xl border ${product.border} shadow-sm overflow-hidden`}
                >
                  <div className={`h-1.5 bg-gradient-to-r ${product.gradient}`} />
                  <div className="p-5 sm:p-7">
                    <div className={`w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center mb-4 sm:mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {product.badges.map((b) => (
                        <span key={b} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColors[b]}`}>
                          {b}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white mb-2">{product.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 sm:mb-5">{product.description}</p>
                    <a
                      href="#contact"
                      className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold bg-gradient-to-r ${product.gradient} text-white px-3.5 sm:px-4 py-2 rounded-xl hover:opacity-90 hover:shadow-md transition-all duration-300`}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      Get a Quote
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-slate-400 dark:text-slate-500 text-xs sm:text-sm mt-8 sm:mt-10"
        >
          Need something not listed? Call us — we source and arrange almost any medical equipment.{" "}
          <a href="tel:+918168943407" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
            +91 81689 43407
          </a>
        </motion.p>
      </div>
    </section>
  );
}
