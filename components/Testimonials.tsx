"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sunita Sharma",
    city: "Kurukshetra",
    relation: "Daughter of patient",
    stars: 5,
    text: "My father had a paralysis attack and we were completely lost. Health Monitor arranged a trained night-care attendant within the same evening. The caregiver was so patient and kind — it felt like she genuinely cared for him, not just doing a job. I can sleep at night now. I cannot thank them enough.",
    initials: "SS",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    name: "Ramesh Verma",
    city: "Karnal",
    relation: "Son of elderly parent",
    stars: 5,
    text: "We hired a day-care attendant for my 80-year-old mother when I had to travel for work. The staff was professional, well-trained, and my mother actually enjoyed the company. The hospital bed they provided on rent was also top quality. Highly recommend Health Monitor to anyone in the region.",
    initials: "RV",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Priya Goyal",
    city: "Pehowa",
    relation: "Wife of patient",
    stars: 5,
    text: "My husband needed an oxygen concentrator urgently after his surgery. Health Monitor delivered and set it up within hours of my call. Their team explained everything clearly and was available on the phone whenever I had questions. Transparent pricing, no hidden costs. Truly a reliable service.",
    initials: "PG",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "Harish Garg",
    city: "Kaithal",
    relation: "Family of elderly patient",
    stars: 5,
    text: "We tried two other services before Health Monitor and the difference is night and day. Their caregivers are actually trained — not just random attendants. The coordinator stays in touch and follows up regularly. For anyone in Kaithal looking for home care, this is the one to call.",
    initials: "HG",
    gradient: "from-rose-500 to-pink-600",
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800/50 rounded-full px-4 py-2 mb-4 sm:mb-5">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
            <span className="text-xs sm:text-sm font-semibold text-yellow-700 dark:text-yellow-400">Real Stories, Real Families</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4 sm:mb-5">
            What Families Are Saying
          </h2>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The best measure of our work is the peace of mind we bring to the families we serve.
            Here's what some of them have shared.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-7">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-hover group bg-slate-50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative transition-colors duration-300"
            >
              <div className="absolute top-5 right-5 sm:top-7 sm:right-7 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-10 h-10 sm:w-14 sm:h-14 text-slate-400 dark:text-slate-500" />
              </div>

              <div className="flex gap-1 mb-4 sm:mb-5">
                {[...Array(t.stars)].map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-[15px] mb-5 sm:mb-7 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 sm:gap-3.5">
                <div className={`w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br ${t.gradient} rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-slate-800 dark:text-white text-sm sm:text-base">{t.name}</div>
                  <div className="text-xs text-slate-400 dark:text-slate-500">
                    {t.relation} · {t.city}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10 sm:mt-12"
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
            Join hundreds of families across Haryana who trust Health Monitor.
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            Get Started Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
