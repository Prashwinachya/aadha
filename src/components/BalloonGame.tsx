import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, RotateCcw, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

interface Balloon {
  id: number;
  x: number;
  speed: number;
  color: string;
  size: number;
  points: number;
  emoji: string;
}

const BALLOON_STYLES = [
  { color: 'bg-gradient-to-tr from-amber-600 to-yellow-400 shadow-amber-500/50', emoji: '👑' },
  { color: 'bg-gradient-to-tr from-rose-600 to-pink-400 shadow-rose-500/50', emoji: '❤️' },
  { color: 'bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-cyan-500/50', emoji: '🚗' },
  { color: 'bg-gradient-to-tr from-purple-600 to-indigo-400 shadow-purple-500/50', emoji: '🎱' },
  { color: 'bg-gradient-to-tr from-emerald-600 to-teal-400 shadow-emerald-500/50', emoji: '⭐' }
];

const BalloonGame: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  const startGame = () => {
    sounds.playFanfare();
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(20);
    setBalloons([]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          sounds.playFanfare();
          confetti({ particleCount: 100, spread: 75, origin: { y: 0.6 } });
          setIsPlaying(false);
          setHighScore((currentHigh) => Math.max(currentHigh, score));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, score]);

  useEffect(() => {
    if (!isPlaying) return;

    const spawner = setInterval(() => {
      setBalloons((prev) => {
        if (prev.length > 14) return prev;
        const style = BALLOON_STYLES[Math.floor(Math.random() * BALLOON_STYLES.length)];
        const newBalloon: Balloon = {
          id: Date.now() + Math.random(),
          x: Math.random() * 85 + 5,
          speed: 2.8 + Math.random() * 3.5,
          color: style.color,
          emoji: style.emoji,
          size: 48 + Math.random() * 20,
          points: 10
        };
        return [...prev, newBalloon].slice(-16);
      });
    }, 650);

    return () => clearInterval(spawner);
  }, [isPlaying]);

  const popBalloon = (id: number, points: number) => {
    sounds.playPop();
    setScore((prev) => prev + points);
    setBalloons((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <section id="game" className="relative z-10 py-16 px-4 max-w-4xl mx-auto content-auto">
      <div className="glass-panel-gold p-6 sm:p-10 rounded-3xl border border-amber-500/30 shadow-[0_20px_50px_rgba(245,158,11,0.15)] relative overflow-hidden">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-medium tracking-wide mb-2">
            <Gamepad2 className="w-4 h-4 text-amber-400" />
            <span>Mini Game</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-heading">
            BALLOON POP <span className="text-gradient-cinematic font-cinzel">CHALLENGE</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 font-light">
            A quick test of your reflexes. Pop as many as you can in 20 seconds.
          </p>
        </div>

        {/* Game Stats Bar */}
        <div className="flex items-center justify-around bg-black/60 p-3.5 rounded-2xl border border-slate-800 mb-6 max-w-md mx-auto">
          <div className="text-center">
            <span className="text-[11px] text-slate-400 uppercase font-medium">Time</span>
            <p className={`text-2xl font-bold ${timeLeft <= 5 && isPlaying ? 'text-rose-400 animate-pulse' : 'text-amber-400'}`}>
              {timeLeft}s
            </p>
          </div>
          <div className="h-7 w-px bg-slate-800" />
          <div className="text-center">
            <span className="text-[11px] text-slate-400 uppercase font-medium">Score</span>
            <p className="text-2xl font-bold text-amber-300">{score}</p>
          </div>
          <div className="h-7 w-px bg-slate-800" />
          <div className="text-center">
            <span className="text-[11px] text-slate-400 uppercase font-medium">High Score</span>
            <p className="text-2xl font-bold text-rose-400">{highScore}</p>
          </div>
        </div>

        {/* Game Screen Canvas Box */}
        <div className="relative w-full h-[350px] bg-black/80 rounded-2xl border border-slate-800/80 overflow-hidden shadow-inner flex flex-col items-center justify-center">
          {!isPlaying && (
            <div className="text-center p-6 z-20">
              <Trophy className="w-10 h-10 text-amber-400 mx-auto mb-2.5 animate-bounce" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5 font-heading">
                {score > 0 ? `Final Score: ${score}` : 'Ready to play?'}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-5 max-w-xs mx-auto font-light">
                {score > 0
                  ? 'Not bad. Can you beat your score?'
                  : 'Tap below to start the timer.'}
              </p>
              <button
                onClick={startGame}
                className="px-7 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-sm sm:text-base rounded-2xl shadow hover:from-amber-400 transition-all cursor-pointer flex items-center gap-2 mx-auto"
              >
                {score > 0 ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{score > 0 ? 'Play again' : 'Start game'}</span>
              </button>
            </div>
          )}

          {/* Floating Balloons during gameplay */}
          {isPlaying && (
            <AnimatePresence>
              {balloons.map((b) => (
                <motion.button
                  key={b.id}
                  initial={{ y: '350px', opacity: 1, scale: 0.8 }}
                  animate={{ y: '-70px' }}
                  exit={{ scale: 1.4, opacity: 0 }}
                  transition={{ duration: b.speed, ease: 'linear' }}
                  onClick={() => popBalloon(b.id, b.points)}
                  className={`absolute rounded-full shadow-lg ${b.color} cursor-pointer flex items-center justify-center text-white text-base font-bold transition-transform active:scale-120 select-none`}
                  style={{
                    left: `${b.x}%`,
                    width: `${b.size}px`,
                    height: `${b.size * 1.25}px`,
                    borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%'
                  }}
                >
                  <span>{b.emoji}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

export default BalloonGame;
