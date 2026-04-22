"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Zap,
  PhoneCall,
  TrendingUp,
  Users,
  MapPin,
  Star,
} from "lucide-react";

const stats = [
  { icon: Users, value: 1000, suffix: "+", label: "Families Served" },
  { icon: TrendingUp, value: 9, suffix: "+ Yrs", label: "of Trusted Service" },
  { icon: MapPin, value: 4, suffix: "+", label: "Cities Covered" },
  { icon: Star, value: 50, suffix: "+", label: "Trained Caregivers" },
];

const reasons = [
  {
    icon: BadgeCheck,
    title: "Verified & Trained Staff",
    description:
      "Every caregiver undergoes background checks, skill training, and periodic re-evaluation. You get professionals who are qualified — and deeply caring.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: Clock,
    title: "24/7 Reachable",
    description:
      "Health emergencies don't follow office hours. Our team is reachable around the clock — for new bookings, urgent requests, or simply to check on your loved one.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Affordable",
    description:
      "No hidden charges. No surprises. We believe quality healthcare should be accessible — so we keep pricing honest, clear, and fair for every family.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: Zap,
    title: "Quick Deployment",
    description:
      "We understand urgency. In most cases, we can place a trained caregiver at your home within hours of your first call. Because waiting isn't always an option.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
  },
  {
    icon: PhoneCall,
    title: "Ongoing Support",
    description:
      "From onboarding to daily check-ins, we stay connected with you and your family. Our coordinators ensure every caregiver is performing — and that you're happy.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: MapPin,
    title: "Local & Community-Rooted",
    description:
      "We're from Kurukshetra and we serve our own community. We understand the culture, the language, and the care expectations of families in this region.",
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-100",
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-12 md:py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-2 mb-4 sm:mb-5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs sm:text-sm font-semibold text-emerald-300">Why Health Monitor</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-5">
            Why Families{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Trust Us
            </span>
          </h2>
          <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed">
            Because when your loved one's health is at stake, you deserve more than a service —
            you deserve a team that genuinely cares.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 md:mb-20">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300" />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="group bg-white/6 backdrop-blur-sm border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 ${reason.bg} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5`}>
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${reason.color}`} />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{reason.title}</h3>
                <p className="text-xs sm:text-sm text-white/55 leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
