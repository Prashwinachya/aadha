import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  xOffset: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  symbol: string;
}

const SYMBOLS = ['✨', '✦', '⭐', '❤️', '👑', '🍾', '🎉'];
const COLORS = [
  'text-amber-400/60',
  'text-yellow-300/50',
  'text-rose-400/50',
  'text-rose-300/40',
  'text-amber-200/60'
];

const createInitialParticles = (): Particle[] => {
  return Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    x: Math.random() * 92 + 4,
    xOffset: Math.random() * 6 - 3,
    size: Math.random() * 12 + 10,
    duration: Math.random() * 12 + 14,
    delay: Math.random() * 8,
    color: COLORS[i % COLORS.length],
    symbol: SYMBOLS[i % SYMBOLS.length]
  }));
};

const ParticleBackground: React.FC = () => {
  const [particles] = useState<Particle[]>(createInitialParticles);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ contain: 'strict' }}
    >
      {/* Deep Midnight Burgundy & Gold Ambient Background */}
      <div className="absolute inset-0 bg-[#060509]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,20,50,0.2),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_60%,rgba(180,83,9,0.1),transparent_70%)]" />

      {/* Lightweight Soft Ambient Glow Orbs (Radial Gradients instead of heavy CSS blurs) */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(159,18,57,0.14)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(217,119,6,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(136,19,55,0.18)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating Animated Symbols (GPU Accelerated without drop-shadow filters) */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.65, 0.85, 0],
            x: [`${p.x}%`, `${p.x + p.xOffset}%`]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear'
          }}
          className={`absolute ${p.color}`}
          style={{ 
            left: 0, 
            fontSize: `${p.size}px`,
            willChange: 'transform, opacity',
            transform: 'translateZ(0)'
          }}
        >
          {p.symbol}
        </motion.div>
      ))}
    </div>
  );
};

export default ParticleBackground;
