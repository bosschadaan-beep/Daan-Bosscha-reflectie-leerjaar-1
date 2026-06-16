import { motion } from 'motion/react';
import { ArrowDown, GraduationCap, Calendar, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-radial from-sage-50/70 via-white to-white"
    >
      {/* Decorative ambient blurred blobs in the background to inject warmth without clutter */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-sage-100/40 rounded-full blur-3xl select-none pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-emerald-50/30 rounded-full blur-3xl select-none pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Category Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap justify-center gap-2 mb-6"
        >
          <div className="inline-flex items-center space-x-2 bg-white border border-slate-150 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800 shadow-3xs">
            <GraduationCap className="w-3.5 h-3.5 text-sage-600" />
            <span>Hogeschool van Amsterdam</span>
          </div>
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-800 shadow-3xs">
            <Calendar className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Reflectie Portfolio, CE Jaar 1</span>
          </div>
        </motion.div>

        {/* Name Title */}
        <motion.h1
          id="hero-name-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-medium text-slate-900 tracking-tight leading-tight mb-4"
        >
          Daan Bosscha
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          id="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl font-display text-sage-700/90 font-medium tracking-wide mb-10 max-w-2xl mx-auto"
        >
          Reflectie Jaar 1 | Commerciële Economie, HvA
        </motion.p>

        {/* Personal Quote Card with a Quote Icon decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-white/80 backdrop-blur-xs border border-slate-100 p-8 md:p-10 rounded-2xl shadow-xs max-w-2xl mx-auto mb-10 relative"
          id="hero-philosophical-card"
        >
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-sage-50 border border-emerald-100 flex items-center justify-center shadow-3xs">
            <Sparkles className="w-3.5 h-3.5 text-sage-600" />
          </div>
          <blockquote className="text-xl md:text-2xl font-display font-light text-slate-800 tracking-tight leading-relaxed italic">
            "Vorig jaar keek ik toe. Dit jaar deed ik mee."
          </blockquote>
        </motion.div>

        {/* Scroll Action Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col items-center justify-center space-y-2 mt-8"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Ontdek Mijn Ontwikkeling
          </span>
          <a
            id="hero-scroll-indicator"
            href="#skills"
            className="w-10 h-10 rounded-full border border-slate-200/80 bg-white flex items-center justify-center text-slate-400 hover:text-sage-700 hover:border-sage-300 hover:shadow-2xs transition-all cursor-pointer"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
