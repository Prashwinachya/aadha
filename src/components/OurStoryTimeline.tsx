import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Compass, ShieldCheck, Flame, Sparkles, BookOpen } from 'lucide-react';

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
    phase: 'Chapter 1',
    title: 'How We Became Brothers',
    subtitle: 'From neighbors to family',
    content: 'We started out as two kids on the same street, arguing over nothing and copying each other’s homework. Somewhere along the way you stopped being just a friend and turned into the brother I never actually had.',
    quote: '“You never asked to be my brother, but you got stuck with it anyway.”',
    icon: ShieldCheck,
    tagColor: 'from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-300'
  },
  {
    id: 'ch-2',
    phase: 'Chapter 2',
    title: 'Road Trips & Getting Lost',
    subtitle: 'Windows down, zero direction',
    content: 'Sunroof popped open, cold air hitting our faces, and whatever random playlist we had on repeat at full volume. Some of our best conversations happened on empty roads where neither of us cared where we were actually going.',
    quote: '“Questionable navigation, but I’d do every one of those drives again.”',
    icon: Compass,
    tagColor: 'from-rose-500/20 to-pink-500/10 border-rose-500/30 text-rose-300'
  },
  {
    id: 'ch-3',
    phase: 'Chapter 3',
    title: 'Late Nights & Big Dreams',
    subtitle: 'Talking about what lies ahead',
    content: 'Between the pool games and the roasts, we have spent a lot of late nights talking about our careers, our goals, and where we want to be in the next few years. Having a friend who actually listens and pushes you forward is something I never take for granted.',
    quote: '“Always in your corner, whatever you decide to do.”',
    icon: Flame,
    tagColor: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-300'
  },
  {
    id: 'ch-4',
    phase: 'Chapter 4',
    title: 'The Unspoken Code',
    subtitle: 'One look across the room',
    content: 'We are at the point where we do not even need words. One smirk across the room, one dumb inside joke that nobody else gets, and we are both laughing. That kind of friendship is rare.',
    quote: '“Nobody else gets our humor, and that is probably for the best.”',
    icon: Heart,
    tagColor: 'from-rose-500/20 to-purple-500/10 border-rose-500/30 text-rose-300'
  },
  {
    id: 'ch-5',
    phase: 'Chapter 5',
    title: 'Growing Up Together',
    subtitle: 'Still the same two kids',
    content: 'We have both changed a lot since we were kids, but you still laugh at the same dumb jokes and still pick up the phone when it matters. Watching you figure your life out and grow into who you are has been seriously cool to see.',
    quote: '“Proud of you, always.”',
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
          <span>The Backstory</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
          OUR STORY &amp; <span className="text-gradient-cinematic font-cinzel">BOND</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto font-light leading-relaxed">
          How a couple of kids from the same street turned into brothers for life.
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
