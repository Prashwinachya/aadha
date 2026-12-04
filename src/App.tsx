import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import ParticleBackground from './components/ParticleBackground';
import IntroGate from './components/IntroGate';
import NavigationHeader from './components/NavigationHeader';
import HeroSection from './components/HeroSection';
import PhotoGallery from './components/PhotoGallery';
import OurStoryTimeline from './components/OurStoryTimeline';
import BestFriendLetter from './components/BestFriendLetter';
import InteractiveCake from './components/InteractiveCake';
import BalloonGame from './components/BalloonGame';
import FinalReveal from './components/FinalReveal';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);

  const handleUnlock = (startAudio = true) => {
    setIsUnlocked(true);
    if (startAudio) {
      setAutoPlayMusic(true);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-amber-500 selection:text-black font-sans bg-black">
      {/* Particle & Ambient background mesh */}
      <ParticleBackground />

      {/* Intro VIP Gate Screen */}
      <AnimatePresence>
        {!isUnlocked && (
          <IntroGate key="intro" onUnlock={handleUnlock} />
        )}
      </AnimatePresence>

      {/* Main Birthday Experience */}
      {isUnlocked && (
        <div className="relative z-10 flex flex-col min-h-screen pb-16">
          <NavigationHeader
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          <main className="space-y-12 sm:space-y-16 flex-grow">
            <HeroSection />
            <PhotoGallery />
            <OurStoryTimeline />
            <BestFriendLetter />
            <InteractiveCake />
            <BalloonGame />
            <FinalReveal />
          </main>

          {/* Footer Branding */}
          <footer className="mt-20 pt-8 pb-10 text-center border-t border-slate-800/80 max-w-4xl mx-auto w-full px-4">
            <p className="text-slate-300 text-sm font-light">
              Made for <span className="text-amber-400 font-medium">Abhish&apos;s birthday</span> by his best friend since we were kids.
            </p>
            <p className="text-slate-500 text-xs mt-2 font-mono">
              “From two kids on the same street to brothers for life.”
            </p>
          </footer>
        </div>
      )}

      {/* Persistent Background Music Player */}
      <MusicPlayer autoPlayTrigger={autoPlayMusic} />
    </div>
  );
}

export default App;
