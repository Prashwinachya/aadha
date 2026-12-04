import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, RefreshCw, Send, MessageSquareHeart, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

const FRIEND_ADVICE = [
  '“Work hard, stay humble, and let the results do the talking.”',
  '“Keep your circle small and real. Quality over quantity, always.”',
  '“Don’t stress over the stuff you can’t control. Focus on what’s next.”',
  '“When in doubt, put the sunglasses on and handle it.”',
  '“Take care of your health and your peace of mind. The rest sorts itself out.”',
  '“And one thing that never changes: you don’t get to escape me. We’re brothers for good.”'
];

interface BirthdayNote {
  id: string;
  author: string;
  message: string;
  time: string;
}

const INITIAL_NOTES: BirthdayNote[] = [
  {
    id: 'n-1',
    author: 'Your Best Friend, Since Day One',
    message: 'Happy birthday to the brother I got to choose. Watching you grow up has honestly been the best part of my life.',
    time: 'Just now'
  },
  {
    id: 'n-2',
    author: 'The Old Crew',
    message: 'Still waiting on that reunion trip, birthday boy. Bring the playlist.',
    time: '15m ago'
  }
];

const BestFriendLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [adviceIndex, setAdviceIndex] = useState(0);
  const [notes, setNotes] = useState<BirthdayNote[]>(INITIAL_NOTES);
  const [guestName, setGuestName] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleOpenLetter = () => {
    sounds.playFanfare();
    confetti({
      particleCount: 140,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#E11D48', '#FBBF24']
    });
    setIsOpen(true);
  };

  const nextAdvice = () => {
    sounds.playClick();
    setAdviceIndex(prev => (prev + 1) % FRIEND_ADVICE.length);
  };

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;

    sounds.playSparkle();
    const newNote: BirthdayNote = {
      id: `note-${Date.now()}`,
      author: guestName.trim(),
      message: guestMessage.trim(),
      time: 'Just now'
    };

    setNotes([newNote, ...notes]);
    setGuestName('');
    setGuestMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="letter" className="relative z-10 py-16 px-4 max-w-5xl mx-auto content-auto">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wide mb-3">
          <span>A Note For You</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
          A LETTER FOR <span className="text-gradient-cinematic font-cinzel">MY BEST FRIEND</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto font-light leading-relaxed">
          A few words from me on your birthday.
        </p>
      </div>

      {/* Main Letter Container */}
      <div className="max-w-3xl mx-auto mb-16">
        {!isOpen ? (
          /* Sealed Envelope Presentation */
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            onClick={handleOpenLetter}
            className="glass-panel-burgundy p-8 sm:p-12 rounded-3xl border border-amber-500/35 text-center cursor-pointer shadow-[0_20px_60px_rgba(225,29,72,0.2)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 shimmer-effect pointer-events-none opacity-20" />

            {/* Seal Icon */}
            <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-tr from-rose-800 via-rose-600 to-amber-500 flex items-center justify-center shadow-lg border border-amber-300/40 group-hover:scale-105 transition-transform">
              <Mail className="w-9 h-9 text-white" />
            </div>

            <span className="text-xs uppercase tracking-widest text-amber-400 font-medium block mb-2">
              For Abhish
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 font-heading">
              A LETTER FROM YOUR BEST FRIEND
            </h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto font-light mb-7">
              Click below to open and read what I wrote for you today.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-7 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-bold text-sm sm:text-base rounded-2xl shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Open Letter</span>
            </motion.button>
          </motion.div>
        ) : (
          /* Unfolded Letter */
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel-gold p-7 sm:p-12 rounded-3xl border border-amber-400/45 shadow-[0_25px_80px_rgba(245,158,11,0.2)] relative text-left"
          >
            {/* Header Stamp */}
            <div className="flex flex-wrap items-center justify-between border-b border-amber-500/25 pb-5 mb-7 gap-3">
              <div>
                <span className="text-xs font-medium text-amber-400/90 tracking-wider uppercase">
                  On your birthday
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif">
                  Dear Abhish,
                </h3>
              </div>
              <div className="px-3 py-1 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs font-medium">
                From your best friend
              </div>
            </div>

            {/* Letter Body */}
            <div className="space-y-4 text-slate-200 text-base sm:text-lg font-light leading-relaxed font-sans">
              <p>
                First of all, <strong className="text-amber-300 font-medium">happy birthday, man.</strong> Another year older, and you&apos;re somehow still the same kid I grew up with.
              </p>

              <p>
                We&apos;ve known each other since we were kids running around the same street, and I don&apos;t think either of us knew back then that we&apos;d still be stuck together this long. We&apos;ve been through everything—school, stupid fights, big wins, rough patches—and you&apos;ve never once made me feel like I had to explain myself.
              </p>

              <p>
                At this point you&apos;re less like a friend and more like the <strong className="text-rose-300 font-medium">brother I got to choose</strong>. I&apos;ve watched you grow from that kid who always had an answer for everything into someone I genuinely look up to. I want to see you get every single thing you&apos;re working toward this year.
              </p>

              <p>
                Thanks for the years of inside jokes, the late-night talks, and for always picking up when I call. No matter where life takes us, you&apos;ll always have a brother in me.
              </p>

              <p className="text-amber-300 font-serif text-lg font-normal pt-2">
                Have the best birthday, make a good wish, and let&apos;s make this year count.
              </p>
            </div>

            {/* Signature & Seal */}
            <div className="pt-6 mt-7 border-t border-amber-500/25 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Always,</p>
                <p className="text-lg sm:text-xl font-cinzel font-bold text-gradient-gold">
                  Your Best Friend, Since Day One ❤️
                </p>
              </div>

              {/* Advice Dispenser */}
              <button
                onClick={nextAdvice}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium border border-amber-400/35 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                <span>Advice #{adviceIndex + 1}</span>
              </button>
            </div>

            {/* Advice Highlight Banner */}
            <div className="mt-5 p-4 rounded-xl bg-black/60 border border-amber-500/20 text-amber-200 text-sm font-serif italic flex items-center gap-3">
              <span className="text-base text-amber-400">💡</span>
              <p>{FRIEND_ADVICE[adviceIndex]}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Guestbook / Notes to Abhish */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 max-w-5xl mx-auto">
        {/* Form Box */}
        <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-700/60 lg:col-span-1 h-fit text-left">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-base sm:text-lg mb-2">
            <MessageSquareHeart className="w-4 h-4 text-rose-500" />
            <span>Leave a Birthday Note</span>
          </div>
          <p className="text-xs text-slate-400 font-light mb-4">
            Drop a message or an inside joke for his birthday wall.
          </p>

          <form onSubmit={handlePostNote} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1">
                Your Note for Abhish
              </label>
              <textarea
                value={guestMessage}
                onChange={(e) => setGuestMessage(e.target.value)}
                rows={3}
                placeholder="Write your note..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white font-semibold text-sm shadow hover:brightness-105 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Note</span>
            </button>

            {submitted && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium justify-center mt-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Note posted to the wall.</span>
              </div>
            )}
          </form>
        </div>

        {/* Live Notes Feed */}
        <div className="lg:col-span-2 space-y-3.5 text-left">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Birthday Wall ({notes.length})
            </span>
          </div>

          <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
            <AnimatePresence>
              {notes.map((note) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-panel p-4 sm:p-5 rounded-2xl border border-slate-800 hover:border-amber-500/25 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-white text-sm">
                      {note.author}
                    </span>
                    <span className="text-xs text-slate-500">{note.time}</span>
                  </div>
                  <p className="text-slate-300 text-sm font-light leading-relaxed">
                    {note.message}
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

export default BestFriendLetter;
