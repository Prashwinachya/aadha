import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Volume2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

interface Props {
  onUnlock: (startMusic?: boolean) => void;
}

const IntroGate: React.FC<Props> = ({ onUnlock }) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [countdown, setCountdown] = useState<number>(3);
  const [hasStartedCountdown, setHasStartedCountdown] = useState(false);

  useEffect(() => {
    // Stage 0: "Wait... someone very special was born today."
    const t1 = setTimeout(() => {
      setStage(1); // Reveal ABHISH
      sounds.playSparkle();
    }, 2200);

    return () => clearTimeout(t1);
  }, []);

  const handleStartCountdown = () => {
    sounds.playClick();
    setHasStartedCountdown(true);
    let count = 3;
    setCountdown(count);

    const interval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
        sounds.playClick();
      } else {
        clearInterval(interval);
        sounds.playFanfare();
        confetti({
          particleCount: 150,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#FBBF24', '#E11D48', '#FDA4AF']
        });
        setStage(2);
      }
    }, 800);
  };

  const handleEnterExperience = (withAudio = true) => {
    sounds.playFanfare();
    confetti({
      particleCount: 180,
      spread: 110,
      origin: { y: 0.5 },
      colors: ['#F59E0B', '#E11D48', '#FBBF24', '#FFFFFF']
    });
    onUnlock(withAudio);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-3xl overflow-hidden select-none">
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-amber-600/20 via-rose-600/15 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      {/* Floating Stardust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${(i * 19) % 100}vw`,
              y: '105vh',
              opacity: 0,
              scale: 0.4
            }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.6, 0.2, 0],
              scale: [0.4, 1.1, 0.6]
            }}
            transition={{
              duration: 9 + (i % 5) * 2,
              repeat: Infinity,
              delay: (i * 0.5) % 4,
              ease: 'linear'
            }}
            className="absolute text-amber-300/35 text-xs sm:text-sm"
          >
            ✦
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, y: -25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-gold max-w-xl w-full p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-[0_0_90px_rgba(245,158,11,0.2)] border border-amber-500/35"
      >
        <div className="absolute inset-0 shimmer-effect pointer-events-none opacity-30" />

        {/* Crown Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.2 }}
          className="w-18 h-18 sm:w-20 sm:h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-200 flex items-center justify-center shadow-[0_0_35px_rgba(245,158,11,0.5)] text-slate-950"
        >
          <Crown className="w-9 h-9 sm:w-10 sm:h-10 text-slate-950 fill-slate-950/15" />
        </motion.div>

        {/* Phase 0: Opening Line */}
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.div
              key="intro-phase-0"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.7 }}
              className="py-6"
            >
              <span className="text-amber-400/80 text-xs tracking-widest uppercase font-semibold block mb-3">
                Hold up for a second...
              </span>
              <h2 className="text-2xl sm:text-4xl font-normal text-slate-200 tracking-wide font-serif italic">
                “Someone very special was born today…”
              </h2>
              <div className="mt-8 flex justify-center items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span className="text-xs text-slate-400 tracking-wider">Checking calendar</span>
              </div>
            </motion.div>
          )}

          {/* Phase 1: Name Reveal & Countdown */}
          {stage >= 1 && (
            <motion.div
              key="intro-phase-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-medium tracking-wide mb-4">
                <span>To my brother from the very first day</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-3 text-white font-heading">
                IT&apos;S TIME FOR <br />
                <span className="text-gradient-gold drop-shadow-[0_0_40px_rgba(245,158,11,0.5)] font-cinzel">
                  ABHISH
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-md mx-auto font-light leading-relaxed">
                Put together a little something for you to celebrate your birthday.
                A few memories from all the years we&apos;ve known each other, some laughs, and a reminder that you&apos;re stuck with me for life.
              </p>

              {/* Countdown or Direct Enter Buttons */}
              {!hasStartedCountdown && stage === 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(245,158,11,0.5)' }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleStartCountdown}
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-base rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 fill-slate-950" />
                    <span>Start Countdown</span>
                  </motion.button>

                  <button
                    onClick={() => handleEnterExperience(true)}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-2xl border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Just open it</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Countdown in progress */}
              {hasStartedCountdown && stage === 1 && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-3"
                >
                  <div className="w-20 h-20 mx-auto rounded-full border-3 border-amber-400/80 flex items-center justify-center bg-amber-500/10 shadow-[0_0_35px_rgba(245,158,11,0.4)] mb-3">
                    <span className="text-4xl font-black text-amber-300 font-cinzel animate-pulse">
                      {countdown}
                    </span>
                  </div>
                  <p className="text-amber-200/90 text-xs tracking-wider uppercase font-mono">
                    Getting things ready for you...
                  </p>
                </motion.div>
              )}

              {/* Stage 2: Ready */}
              {stage === 2 && (
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <p className="text-amber-200 text-sm font-medium">
                    Alright, you&apos;re all set.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(245,158,11,0.6)' }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleEnterExperience(true)}
                      className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-base sm:text-lg rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2.5"
                    >
                      <Sparkles className="w-5 h-5 fill-slate-950" />
                      <span>Open Your Surprise</span>
                    </motion.button>

                    <button
                      onClick={() => handleEnterExperience(false)}
                      className="text-xs text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer py-2 justify-center"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Open without sound</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default IntroGate;
