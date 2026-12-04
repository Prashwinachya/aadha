import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Heart, Flame, Shield, Award, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

const HeroSection: React.FC = () => {
  const triggerExplosion = () => {
    sounds.playFanfare();

    const count = 250;
    const defaults = { origin: { y: 0.7 }, zIndex: 100 };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 35, startVelocity: 60, colors: ['#F59E0B', '#FCD34D', '#E11D48'] });
    fire(0.2, { spread: 80, colors: ['#FB7185', '#F59E0B', '#FDA4AF', '#FFFFFF'] });
    fire(0.35, { spread: 110, decay: 0.91, scalar: 1.15 });
    fire(0.1, { spread: 130, startVelocity: 35, decay: 0.92, scalar: 1.3 });
    fire(0.1, { spread: 140, startVelocity: 55 });
  };

  const scrollToMemories = () => {
    sounds.playClick();
    const el = document.getElementById('memories');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative z-10 pt-4 pb-16 px-4 max-w-5xl mx-auto text-center">
      {/* Top Floating Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-950/70 via-amber-950/50 to-rose-950/70 border border-amber-500/35 text-amber-300 text-xs sm:text-sm font-medium mb-6 shadow-lg backdrop-blur-xl"
      >
        <Crown className="w-4 h-4 text-amber-400" />
        <span>A little birthday surprise for my oldest friend</span>
      </motion.div>

      {/* Main Headline for Abhish: "HAPPY BIRTHDAY, ABHISH ❤️" */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mb-8"
      >
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.1] font-heading mb-4">
          HAPPY BIRTHDAY, <br />
          <span className="text-gradient-cinematic font-cinzel drop-shadow-[0_0_40px_rgba(245,158,11,0.45)]">
            ABHISH
          </span>{' '}
          <span className="inline-block text-rose-500">❤️</span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg font-light max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
          Happy birthday to my best friend, partner in crime, and the brother I got to choose.
          We grew up side by side, and watching you become the person you are today makes me seriously proud.
        </p>
      </motion.div>

      {/* Hero Showcase Photo */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative max-w-sm sm:max-w-md mx-auto my-9 group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/25 to-rose-600/25 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-700 -z-10" />

        <div className="relative rounded-3xl overflow-hidden border border-amber-400/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] bg-slate-950">
          <img
            src="/photos/IMG_0208.PNG"
            alt="Abhish posing in a dark suit and sunglasses in a black-and-white portrait"
            loading="eager"
            decoding="async"
            className="w-full h-[450px] sm:h-[500px] object-cover object-top group-hover:scale-103 transition-transform duration-700 select-none will-change-transform"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-90" />

          {/* Top Pill Labels */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 shadow-md">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>Camera-ready</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-rose-950/80 backdrop-blur-md border border-rose-400/40 text-rose-300 text-xs font-medium flex items-center gap-1 shadow-md">
              <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
              <span>My brother</span>
            </span>
          </div>

          {/* Caption */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Suit, Shades &amp; Confidence
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 font-light leading-snug">
              Black-and-white, dressed sharp, and wearing those shades like the camera was expected. You pull it off.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3.5 mb-14"
      >
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(245,158,11,0.5)' }}
          whileTap={{ scale: 0.96 }}
          onClick={triggerExplosion}
          className="px-7 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-base rounded-2xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
          <span>Fire Confetti</span>
        </motion.button>

        <button
          onClick={scrollToMemories}
          className="px-6 py-3.5 rounded-2xl glass-panel border border-amber-500/30 text-slate-200 hover:text-amber-300 hover:border-amber-400/60 transition-all font-medium text-sm sm:text-base cursor-pointer flex items-center gap-2"
        >
          <span>Look back at our memories</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </motion.div>

      {/* Best Friend Report Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left"
      >
        <div className="glass-panel-gold p-4 sm:p-5 rounded-2xl border border-amber-500/30">
          <div className="flex items-center gap-2 text-amber-400 mb-1.5">
            <Flame className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80">Vibe Check</span>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-heading">10 / 10</p>
          <p className="text-xs text-slate-400 mt-1">Learned it all from me, obviously.</p>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-rose-500/30 bg-rose-950/20">
          <div className="flex items-center gap-2 text-rose-400 mb-1.5">
            <Shield className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200/80">Brotherhood</span>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-heading">SOLID</p>
          <p className="text-xs text-slate-400 mt-1">Through literally everything.</p>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-amber-500/30">
          <div className="flex items-center gap-2 text-amber-400 mb-1.5">
            <Award className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80">Taking My Advice</span>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-heading">14%</p>
          <p className="text-xs text-slate-400 mt-1">Still ignores half of it.</p>
        </div>

        <div className="glass-panel-gold p-4 sm:p-5 rounded-2xl border border-amber-500/30">
          <div className="flex items-center gap-2 text-amber-400 mb-1.5">
            <Crown className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80">What&apos;s Next</span>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white font-heading">BIG THINGS</p>
          <p className="text-xs text-slate-400 mt-1">Just getting started.</p>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
