import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, MessageSquare, Send, Quote, RefreshCw } from 'lucide-react';
import { sounds } from '../utils/audio';

interface WishMessage {
  id: string;
  name: string;
  message: string;
  time: string;
  emoji: string;
}

const INITIAL_WISHES: WishMessage[] = [
  {
    id: 'w-1',
    name: 'The Old Crew 👑',
    message: 'Happy birthday, Abhish. Same street, same nonsense, same friendship after all these years. Here’s to the next chapter, brother.',
    time: 'Just now',
    emoji: '🔥'
  },
  {
    id: 'w-2',
    name: 'The Foodie Crew 🍔',
    message: 'Happy birthday, Abhish. Another year of midnight food runs and questionable decisions together. Wouldn’t trade it for anything.',
    time: '5m ago',
    emoji: '🥳'
  },
  {
    id: 'w-3',
    name: 'Day Ones 🚀',
    message: 'Happy birthday, boss. Keep doing your thing — we’ve been watching you grow since day one and we’re still proud of you.',
    time: '12m ago',
    emoji: '👑'
  }
];

const RANDOM_TOASTS = [
  '🥂 To Abhish: the guy who turns ordinary days into memories we still laugh about.',
  '🚀 Another year, same friendship. Watching you grow never gets old.',
  '⚡ To Abhish: keep the same energy, the same laugh, the same heart. We’re all here for it.',
  '👑 Happy birthday, Abhish. From the same street to wherever life takes us next — together.',
  '🍔 Here’s to more midnight snacks, ridiculous arguments, and years of friendship ahead.'
];

const WishesSection: React.FC = () => {
  const [wishes, setWishes] = useState<WishMessage[]>(INITIAL_WISHES);
  const [toastIndex, setToastIndex] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [userMsg, setUserMsg] = useState('');
  const [postedSuccess, setPostedSuccess] = useState(false);

  const nextToast = () => {
    sounds.playClick();
    setToastIndex((prev) => (prev + 1) % RANDOM_TOASTS.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !userMsg.trim()) return;

    sounds.playFanfare();
    const newEntry: WishMessage = {
      id: `w-${Date.now()}`,
      name: authorName.trim(),
      message: userMsg.trim(),
      time: 'Just now',
      emoji: ['👑', '⭐', '🔥', '🎉', '💎'][Math.floor(Math.random() * 5)]
    };

    setWishes([newEntry, ...wishes]);
    setAuthorName('');
    setUserMsg('');
    setPostedSuccess(true);
    setTimeout(() => setPostedSuccess(false), 4000);
  };

  return (
    <section id="wishes" className="relative z-10 py-12 px-4 max-w-5xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Heart className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
          <span>CELEBRATION TOASTS & MESSAGES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading">
          SPECIAL WISHES FOR <span className="text-gradient-gold">ABHISH 📜❤️</span>
        </h2>
      </div>

      {/* Main Golden Birthday Letter Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel-gold p-8 sm:p-12 rounded-3xl mb-12 relative overflow-hidden border border-amber-500/30 text-left"
      >
        <div className="flex items-center gap-3 text-amber-400 font-bold text-xl sm:text-2xl mb-6">
          <Quote className="w-8 h-8 text-amber-400 opacity-80" />
          <span>Dear Abhish, Happy Birthday! 🎂👑</span>
        </div>

        <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light mb-4">
          Happy birthday, man. I could sit here and list every memory we&apos;ve got, but the good ones never fit on a page. We grew up side by side, and somewhere between the dumb fights and the late-night talks, you stopped being just a friend and became family.
        </p>

        <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light mb-4">
          This year, I hope you get the things you&apos;ve been quietly working toward. And whatever happens, keep that same laugh and that same good heart — that&apos;s the part of you nobody can replace.
        </p>

        <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light mb-6">
          Enjoy your day, eat way too much cake, and let&apos;s make this year a good one. 🥳🎉✨
        </p>

        <div className="pt-6 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-4">
          <span className="text-amber-300 font-semibold text-sm sm:text-base">
            Here&apos;s to many more years of this. 🥂✨
          </span>

          {/* Random Toast Generator Button */}
          <button
            onClick={nextToast}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold border border-amber-500/40 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
            <span>Generate Birthday Toast 🥂</span>
          </button>
        </div>

        {/* Display Random Toast */}
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-amber-500/20 text-amber-200 text-sm italic">
          {RANDOM_TOASTS[toastIndex]}
        </div>
      </motion.div>

      {/* Interactive Wish Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Wish Input Form */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/60 lg:col-span-1 h-fit">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-lg mb-4">
            <MessageSquare className="w-5 h-5" />
            <span>Leave a Birthday Wish</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Alex / Old Friend"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Your Birthday Wish for Abhish
              </label>
              <textarea
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                rows={4}
                placeholder="Write your personal birthday note for Abhish..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-amber-500 text-white font-bold text-sm shadow-md hover:from-purple-500 hover:to-amber-400 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Post Birthday Note 💌</span>
            </button>

            {postedSuccess && (
              <p className="text-xs text-emerald-400 text-center font-medium animate-bounce mt-2">
                ✅ Your wish has been posted to Abhish&apos;s wall!
              </p>
            )}
          </form>
        </div>

        {/* Live Wishes Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Wall Messages ({wishes.length})
            </span>
            <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Abhish&apos;s Wall of Love
            </span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            <AnimatePresence>
              {wishes.map((w) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-panel p-5 rounded-2xl border border-slate-700/50 hover:border-amber-500/30 transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{w.emoji}</span>
                      <span className="font-bold text-white text-sm">{w.name}</span>
                    </div>
                    <span className="text-xs text-slate-500">{w.time}</span>
                  </div>
                  <p className="text-slate-300 text-sm font-light leading-relaxed">
                    {w.message}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
