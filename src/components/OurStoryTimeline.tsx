import React from 'react';
import { motion } from 'framer-motion';
import { Heart, PhoneCall, Sparkles, BookOpen } from 'lucide-react';

interface StoryChapter {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  content: string;
  quote: string;
  icon: React.ElementType;
  tagColor: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    phase: '1st Standard',
    title: 'From Classmates to Best Friends',
    subtitle: 'Friends since childhood',
    content: 'Me and Abish have been friends since childhood—all the way back to 1st standard. We literally grew up side by side, and somewhere along the way, we stopped being just classmates and became best friends.',
    quote: '“We literally grew up side by side.”',
    icon: BookOpen,
    tagColor: 'from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-300'
  },
  {
    id: 'ch-2',
    phase: 'Growing Up',
    title: 'We Became Family',
    subtitle: 'Each other’s families became our own',
    content: 'Growing up, visiting Abish’s house wasn’t a special occasion—it was just a regular part of life. Over the years, his parents became like my own parents, and my parents became like his. What we have isn’t just friendship; we’ve basically become family.',
    quote: '“His parents became like my own parents, and my parents became like his.”',
    icon: Heart,
    tagColor: 'from-rose-500/20 to-pink-500/10 border-rose-500/30 text-rose-300'
  },
  {
    id: 'ch-3',
    phase: 'Even Today',
    title: 'The First Call',
    subtitle: 'We talk it out',
    content: 'Whenever life gets heavy—whether there’s a worry on our minds, stress, or just a bad day—the first thing we do is call each other and talk it out.',
    quote: '“The first thing we do is call each other and talk it out.”',
    icon: PhoneCall,
    tagColor: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-300'
  },
  {
    id: 'ch-4',
    phase: 'Forever',
    title: 'A Bond No One Can Replace',
    subtitle: 'Always there for each other',
    content: 'No matter what happens, we’ve always been there for each other whenever the other needed someone to lean on. We share a bond that’s rare—something genuine that nobody else could ever replace.',
    quote: '“I’m truly grateful to have you in my life, my friend. Happy Birthday, Abish.”',
    icon: Sparkles,
    tagColor: 'from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-300'
  }
];

const OurStoryTimeline: React.FC = () => {
  return (
    <section id="story" className="relative z-10 py-16 px-4 max-w-5xl mx-auto content-auto">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-medium tracking-wide mb-3">
          <BookOpen className="w-3.5 h-3.5 text-rose-400" />
          <span>Our Story</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
          FROM 1ST STANDARD <span className="text-gradient-cinematic font-cinzel">TO FOREVER</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto font-light leading-relaxed">
          The story of how classmates became best friends, and then family.
        </p>
      </div>

      {/* Timeline Vertical Stack */}
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-amber-500/40 via-rose-500/30 to-amber-500/20 -translate-x-1/2 hidden sm:block" />

        <div className="space-y-10">
          {CHAPTERS.map((chapter, index) => {
            const isEven = index % 2 === 0;
            const Icon = chapter.icon;

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className={`relative flex flex-col sm:flex-row items-center gap-6 sm:gap-8 ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Node */}
                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-950 border border-amber-400/80 items-center justify-center text-amber-400 shadow-md z-20">
                  <Icon className="w-3.5 h-3.5" />
                </div>

                {/* Content Card */}
                <div className="w-full sm:w-1/2">
                  <div className="glass-panel-gold p-6 sm:p-7 rounded-3xl border border-amber-500/30 shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-left hover:border-amber-400/50 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r border ${chapter.tagColor}`}>
                        {chapter.phase}
                      </span>
                      <Icon className="w-3.5 h-3.5 text-amber-400 sm:hidden" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-0.5 font-heading">
                      {chapter.title}
                    </h3>
                    <p className="text-amber-300 text-xs font-normal mb-3">
                      {chapter.subtitle}
                    </p>

                    <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mb-4">
                      {chapter.content}
                    </p>

                    <div className="p-3 rounded-xl bg-black/60 border border-amber-500/20 text-amber-200/90 text-xs sm:text-sm italic font-serif">
                      {chapter.quote}
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurStoryTimeline;
