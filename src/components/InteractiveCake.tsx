import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, RefreshCw, Gift, Wind } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

interface CandleState {
  id: number;
  cx: number;
  cy: number;
  isLit: boolean;
}

const INITIAL_CANDLES: CandleState[] = [
  { id: 1, cx: 90, cy: 92, isLit: true },
  { id: 2, cx: 120, cy: 88, isLit: true },
  { id: 3, cx: 150, cy: 86, isLit: true },
  { id: 4, cx: 180, cy: 88, isLit: true },
  { id: 5, cx: 210, cy: 92, isLit: true }
];

const InteractiveCake: React.FC = () => {
  const [candles, setCandles] = useState<CandleState[]>(INITIAL_CANDLES);
  const [makeWish, setMakeWish] = useState('');
  const [submittedWish, setSubmittedWish] = useState(false);
  const [revealedCoupon, setRevealedCoupon] = useState<number | null>(null);

  const allCandlesBlown = candles.every(c => !c.isLit);

  const extinguishCandle = (id: number) => {
    sounds.playBlowCandles();
    setCandles(prev =>
      prev.map(c => (c.id === id ? { ...c, isLit: false } : c))
    );

    const remainingLit = candles.filter(c => c.id !== id && c.isLit);
    if (remainingLit.length === 0) {
      triggerCakeCelebration();
    }
  };

  const blowAllCandles = () => {
    sounds.playBlowCandles();
    setCandles(prev => prev.map(c => ({ ...c, isLit: false })));
    triggerCakeCelebration();
  };

  const triggerCakeCelebration = () => {
    confetti({
      particleCount: 160,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#E11D48', '#FCD34D', '#FFFFFF', '#FB7185']
    });
  };

  const handleRelight = () => {
    sounds.playClick();
    setCandles(INITIAL_CANDLES);
    setSubmittedWish(false);
    setRevealedCoupon(null);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!makeWish.trim()) return;
    sounds.playFanfare();
    setSubmittedWish(true);
  };

  return (
    <section id="cake" className="relative z-10 py-16 px-4 max-w-4xl mx-auto text-center content-auto">
      <div className="glass-panel-gold p-7 sm:p-12 rounded-3xl border border-amber-500/35 shadow-[0_25px_60px_rgba(245,158,11,0.2)] relative overflow-hidden">
        <div className="absolute inset-0 shimmer-effect pointer-events-none opacity-20" />

        {/* Header */}
        <div className="mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wide mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Birthday Tradition</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            BLOW OUT THE <span className="text-gradient-cinematic font-cinzel">CANDLES 🎂</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2 font-light max-w-md mx-auto">
            {allCandlesBlown
              ? "All candles are out. Make sure you made a good wish."
              : "Click each flame or tap the button to blow out your candles."}
          </p>
        </div>

        {/* Animated SVG Birthday Cake */}
        <div className="relative w-72 sm:w-88 mx-auto my-5 select-none">
          <svg viewBox="0 0 300 240" className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            {/* Platter */}
            <ellipse cx="150" cy="222" rx="136" ry="16" fill="#18181B" stroke="#D97706" strokeWidth="2.5" />
            <ellipse cx="150" cy="219" rx="128" ry="12" fill="#27272A" />

            {/* Bottom Cake Layer */}
            <path d="M 38 165 Q 150 195 262 165 L 262 205 Q 150 235 38 205 Z" fill="#3B1219" />
            <path d="M 38 135 Q 150 165 262 135 L 262 172 Q 150 202 38 172 Z" fill="#581C26" />

            {/* Icing Drips */}
            <path
              d="M 38 135 Q 55 155 72 138 Q 90 160 110 138 Q 130 162 150 138 Q 170 162 190 138 Q 210 160 228 138 Q 245 155 262 135"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Middle Layer */}
            <path d="M 60 98 Q 150 125 240 98 L 240 135 Q 150 162 60 135 Z" fill="#881337" />
            {/* Top Frosting */}
            <ellipse cx="150" cy="98" rx="90" ry="22" fill="#FEF3C7" />

            {/* Birthday Chocolate Nameplate */}
            <rect x="85" y="104" width="130" height="22" rx="6" fill="#1C1917" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="150" y="119" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="bold" letterSpacing="1">
              HAPPY BIRTHDAY PRATHAM
            </text>

            {/* 5 Animated Candles */}
            {candles.map((candle) => (
              <g
                key={candle.id}
                onClick={() => candle.isLit && extinguishCandle(candle.id)}
                className="cursor-pointer"
              >
                {/* Stick */}
                <rect
                  x={candle.cx - 4.5}
                  y={candle.cy - 36}
                  width="9"
                  height="36"
                  rx="3"
                  fill="url(#goldCandleGrad)"
                />
                {/* Wick */}
                <line
                  x1={candle.cx}
                  y1={candle.cy - 36}
                  x2={candle.cx}
                  y2={candle.cy - 43}
                  stroke="#27272A"
                  strokeWidth="2"
                />

                {/* Animated Flame */}
                {candle.isLit ? (
                  <motion.g
                    animate={{
                      scale: [1, 1.15, 0.95, 1],
                      opacity: [0.9, 1, 0.85, 0.9]
                    }}
                    transition={{ repeat: Infinity, duration: 0.5 + candle.id * 0.1 }}
                  >
                    <ellipse cx={candle.cx} cy={candle.cy - 52} rx="6.5" ry="11" fill="#F59E0B" />
                    <ellipse cx={candle.cx} cy={candle.cy - 50} rx="3.5" ry="7" fill="#FEF08A" />
                  </motion.g>
                ) : (
                  <motion.circle
                    initial={{ opacity: 0.8, r: 2, cy: candle.cy - 46 }}
                    animate={{ opacity: 0, r: 9, cy: candle.cy - 72, cx: candle.cx + (candle.id % 2 === 0 ? 4 : -4) }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.8 }}
                    cx={candle.cx}
                    fill="#CBD5E1"
                  />
                )}
              </g>
            ))}

            <defs>
              <linearGradient id="goldCandleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mt-5">
          {!allCandlesBlown ? (
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(245,158,11,0.5)' }}
              whileTap={{ scale: 0.96 }}
              onClick={blowAllCandles}
              className="px-7 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-sm sm:text-base rounded-2xl shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <Wind className="w-4 h-4" />
              <span>Blow out all candles</span>
            </motion.button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleRelight}
                className="px-5 py-2.5 bg-slate-900/90 hover:bg-slate-800 text-amber-300 font-medium text-sm rounded-2xl border border-amber-500/30 transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4 text-amber-400" />
                <span>Relight candles</span>
              </motion.button>

              <button
                onClick={triggerCakeCelebration}
                className="px-5 py-2.5 bg-rose-950/80 hover:bg-rose-900 text-rose-200 font-medium text-sm rounded-2xl border border-rose-500/30 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span>More confetti</span>
              </button>
            </div>
          )}
        </div>

        {/* Surprise Unlocked after candles are blown out */}
        <AnimatePresence>
          {allCandlesBlown && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-9 pt-7 border-t border-amber-500/25 max-w-xl mx-auto"
            >
              {/* Dad Coupon Surprises */}
              <div className="mb-6">
                <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5 font-heading">
                  Claim your birthday voucher
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm font-light mb-4">
                  As your unofficial dad, I will honor whichever one you pick:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                  {[
                    { id: 1, title: '🚗 Road Trip Pass', desc: 'I drive the entire trip next time. You get shotgun and control the music.' },
                    { id: 2, title: '🛡️ Free Pass', desc: '24 hours completely free of me giving you unsolicited life advice.' },
                    { id: 3, title: '🎱 Pool Hall Truce', desc: 'I will officially admit on record that you won that game.' }
                  ].map((coupon) => (
                    <button
                      key={coupon.id}
                      onClick={() => {
                        sounds.playFanfare();
                        setRevealedCoupon(coupon.id);
                      }}
                      className={`p-3.5 rounded-2xl border text-xs transition-all cursor-pointer ${
                        revealedCoupon === coupon.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md'
                          : 'bg-black/40 border-slate-700/60 text-slate-300 hover:border-amber-500/40'
                      }`}
                    >
                      <Gift className="w-4 h-4 text-amber-400 mb-1" />
                      <p className="font-bold text-white text-xs mb-1">{coupon.title}</p>
                      <p className="text-[11px] text-slate-400">{coupon.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Wish Registration Form */}
              {!submittedWish ? (
                <form onSubmit={handleWishSubmit} className="space-y-3 mt-5">
                  <div className="flex items-center justify-center gap-1.5 text-amber-300 text-xs sm:text-sm font-medium">
                    <span>Lock in your birthday wish for this year</span>
                  </div>
                  <input
                    type="text"
                    value={makeWish}
                    onChange={(e) => setMakeWish(e.target.value)}
                    placeholder="e.g. Getting that car, hitting my goals, zero stress..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-amber-500/35 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-sm shadow hover:from-amber-400 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Lock in wish</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-sm font-medium mt-3"
                >
                  Wish locked in: <strong className="text-white italic">&quot;{makeWish}&quot;</strong>. Now go make it happen.
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default InteractiveCake;
