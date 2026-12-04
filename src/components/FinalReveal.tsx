import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Crown, ChevronLeft, ChevronRight, Share2, Check } from 'lucide-react';
import { sounds } from '../utils/audio';

const FINALE_PHOTOS = [
  {
    url: '/photos/IMG_0208.PNG',
    title: 'Suit, Shades & Confidence',
    subtitle: 'Black-and-white, dressed sharp, camera-ready'
  },
  {
    url: '/photos/IMG_0867.jpg',
    title: 'Taking the Wheel',
    subtitle: 'You drive, I’ll take shotgun next time'
  },
  {
    url: '/photos/IMG_0889_Original.jpg',
    title: 'All Dressed Up, Side by Side',
    subtitle: 'Looking sharp, still just us'
  },
  {
    url: '/photos/IMG_0943.jpg',
    title: 'Dinner, Mid-Call',
    subtitle: 'Phone call in progress, dinner on standby'
  }
];

const FinalReveal: React.FC = () => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const triggerCelebration = () => {
    sounds.playFanfare();
    const count = 220;
    const defaults = { origin: { y: 0.7 }, zIndex: 100 };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 30, startVelocity: 60, colors: ['#F59E0B', '#FBBF24', '#E11D48'] });
    fire(0.2, { spread: 70, colors: ['#FB7185', '#FDA4AF', '#FFFFFF'] });
    fire(0.35, { spread: 120, decay: 0.91, scalar: 1.2 });
    fire(0.1, { spread: 140, startVelocity: 35, decay: 0.92, scalar: 1.3 });
    fire(0.1, { spread: 150, startVelocity: 55 });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhotoIdx((prev) => (prev + 1) % FINALE_PHOTOS.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const handleCopyMessage = () => {
    sounds.playClick();
    navigator.clipboard.writeText(
      "From two kids on the same street to brothers for life. Happy Birthday, Abhish! ❤️"
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="finale" className="relative z-10 py-18 px-4 max-w-5xl mx-auto text-center content-auto">
      <div className="relative glass-panel-burgundy p-8 sm:p-14 rounded-3xl border border-amber-500/40 shadow-[0_30px_90px_rgba(225,29,72,0.3)] overflow-hidden">
        {/* Ambient Halo Behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(225,29,72,0.18)_0%,transparent_70%)] pointer-events-none" />

        {/* Crown Badge */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 flex items-center justify-center shadow-lg text-slate-950"
        >
          <Crown className="w-7 h-7 sm:w-8 sm:h-8 text-slate-950 fill-slate-950/20" />
        </motion.div>

        {/* Section Badge */}
        <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold block mb-3">
          One Last Thing
        </span>

        {/* Core Required Climax Message */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight font-heading mb-5"
        >
          “Some things never change — <br className="hidden sm:inline" />
          <span className="text-gradient-cinematic font-cinzel">you&apos;re still my brother.</span> <br />
          Happy Birthday, Abhish! <span className="text-rose-500 inline-block">❤️</span>”
        </motion.h2>

        <p className="text-slate-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed mb-9">
          From late-night drives to all the milestones ahead—I&apos;m grateful to have you as my best friend and my brother. Always in your corner.
        </p>

        {/* Showcase Rotating Photo Carousel */}
        <div className="relative max-w-sm sm:max-w-md mx-auto mb-9">
          <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-amber-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={FINALE_PHOTOS[activePhotoIdx].url}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7 }}
                className="relative w-full h-full"
              >
                <img
                  src={FINALE_PHOTOS[activePhotoIdx].url}
                  alt={FINALE_PHOTOS[activePhotoIdx].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover select-none"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-5 text-left">
                  <span className="px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium mb-1.5 inline-block">
                    {FINALE_PHOTOS[activePhotoIdx].subtitle}
                  </span>
                  <h4 className="text-xl font-bold text-white font-heading">
                    {FINALE_PHOTOS[activePhotoIdx].title}
                  </h4>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Controls */}
            <button
              onClick={() => {
                sounds.playClick();
                setActivePhotoIdx((prev) => (prev - 1 + FINALE_PHOTOS.length) % FINALE_PHOTOS.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-amber-500 text-white hover:text-black transition-all border border-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setActivePhotoIdx((prev) => (prev + 1) % FINALE_PHOTOS.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-amber-500 text-white hover:text-black transition-all border border-white/20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-1.5 mt-3.5">
            {FINALE_PHOTOS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  sounds.playClick();
                  setActivePhotoIdx(i);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === activePhotoIdx ? 'w-6 bg-amber-400' : 'w-1.5 bg-slate-700'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Interactive Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(245,158,11,0.5)' }}
            whileTap={{ scale: 0.96 }}
            onClick={triggerCelebration}
            className="px-7 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-sm sm:text-base rounded-2xl shadow-md transition-all cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Celebrate again</span>
          </motion.button>

          <button
            onClick={handleCopyMessage}
            className="px-5 py-3.5 rounded-2xl glass-panel border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 text-sm font-medium transition-all cursor-pointer flex items-center gap-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy quote'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalReveal;
