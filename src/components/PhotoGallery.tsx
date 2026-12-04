import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Maximize2, X, Camera, LayoutGrid, Layers, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { sounds } from '../utils/audio';

export interface PhotoData {
  id: string;
  url: string;
  title: string;
  badge: string;
  category: 'all' | 'vip' | 'roadtrip' | 'duo';
  description: string;
  note: string;
  likes: number;
  rotation?: number;
}

const ABHISH_PHOTOS: PhotoData[] = [
  {
    id: 'photo-1',
    url: '/photos/IMG_0208.PNG',
    title: 'Suit, Shades & Confidence',
    badge: 'Looking Sharp',
    category: 'vip',
    description: 'A black suit, dark shades, and that unmistakable camera-ready pose. You make it look effortless.',
    note: '“You look like you’re headed to a movie premiere. I’m just glad I got this photo of you.”',
    likes: 184,
    rotation: -1.5
  },
  {
    id: 'photo-2',
    url: '/photos/IMG_0867.jpg',
    title: 'Taking the Wheel',
    badge: 'On the Road',
    category: 'roadtrip',
    description: 'You at the wheel, with the green roadside rolling past. Looks like the kind of drive where there’s nowhere to rush.',
    note: '“I’ll ride shotgun next time. You handle the road, and I’ll handle the playlist.”',
    likes: 162,
    rotation: 1.8
  },
  {
    id: 'photo-3',
    url: '/photos/IMG_0889_Original.jpg',
    title: 'All Dressed Up, Side by Side',
    badge: 'Day Ones',
    category: 'duo',
    description: 'Both of us dressed up and standing together. We clean up well, but underneath it all, we’re still us.',
    note: '“We scrub up alright. My favorite part of this photo is simply having you beside me.”',
    likes: 219,
    rotation: -2.2
  },
  {
    id: 'photo-4',
    url: '/photos/IMG_0943.jpg',
    title: 'Dinner, Mid-Call',
    badge: 'Dinner Break',
    category: 'vip',
    description: 'Settled into a restaurant chair, phone to your ear, with dinner waiting on the table. Completely at ease.',
    note: '“You can’t even get through dinner without answering a call. I’m saving you a bite anyway.”',
    likes: 195,
    rotation: 1.2
  }
];

const PhotoGallery: React.FC = () => {
  const [photos, setPhotos] = useState<PhotoData[]>(ABHISH_PHOTOS);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'polaroid'>('grid');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'vip' | 'roadtrip' | 'duo'>('all');
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const filteredPhotos = categoryFilter === 'all'
    ? photos
    : photos.filter(p => p.category === categoryFilter);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playHeart();

    setLikedMap(prev => {
      const isAlreadyLiked = prev[id];
      const newStatus = !isAlreadyLiked;

      setPhotos(currentPhotos =>
        currentPhotos.map(p => {
          if (p.id === id) {
            return { ...p, likes: newStatus ? p.likes + 1 : p.likes - 1 };
          }
          return p;
        })
      );

      return { ...prev, [id]: newStatus };
    });
  };

  const openLightbox = (index: number) => {
    sounds.playClick();
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    sounds.playClick();
    setSelectedPhotoIndex(null);
  };

  const navigateLightbox = useCallback((direction: 'prev' | 'next') => {
    sounds.playClick();
    setSelectedPhotoIndex((prev) => {
      if (prev === null) return prev;
      if (direction === 'prev') {
        return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
      }
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, navigateLightbox]);

  const activeLightboxPhoto = selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  return (
    <section id="memories" className="relative z-10 py-16 px-4 max-w-6xl mx-auto content-auto">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wide mb-3">
          <Camera className="w-3.5 h-3.5 text-amber-400" />
          <span>Photo Roll</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
          OUR MEMORIES &amp; <span className="text-gradient-cinematic font-cinzel">MOMENTS</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto font-light leading-relaxed">
          A few of my favorite memories of us over the years. Click on any picture to see what I had to say about it.
        </p>

        {/* Controls Bar: Filter Tags & View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-slate-800/80 max-w-4xl mx-auto">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'vip', label: 'Chilling' },
              { id: 'roadtrip', label: 'Road Trips' },
              { id: 'duo', label: 'The Duo' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setCategoryFilter(tab.id as any);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-amber-500 text-black shadow-md font-semibold'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-700/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-900/90 rounded-full p-1 border border-slate-800">
            <button
              onClick={() => {
                sounds.playClick();
                setViewMode('grid');
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setViewMode('polaroid');
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'polaroid'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Polaroid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Mode */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredPhotos.map((photo, index) => {
            const isLiked = likedMap[photo.id];
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => openLightbox(index)}
                className="group glass-panel-gold rounded-3xl overflow-hidden border border-amber-500/25 shadow-[0_15px_40px_rgba(0,0,0,0.7)] cursor-pointer hover:border-amber-400/60 hover:-translate-y-1 transition-all duration-400 flex flex-col justify-between"
              >
                {/* Image Container with Zoom */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/60">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out select-none will-change-transform"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] via-black/20 to-transparent opacity-85 group-hover:opacity-65 transition-opacity duration-300" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs font-medium flex items-center gap-1.5 shadow-md">
                    <span>{photo.badge}</span>
                  </div>

                  {/* Expand icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Overlay Title & Description */}
                  <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col justify-end">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-slate-300 text-xs font-light line-clamp-2 mb-3">
                      {photo.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <button
                        onClick={(e) => handleLike(photo.id, e)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          isLiked
                            ? 'bg-rose-600 text-white shadow-md shadow-rose-600/40'
                            : 'bg-black/60 hover:bg-slate-800 text-slate-300 border border-white/10'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white text-white' : 'text-rose-400'}`} />
                        <span>{photo.likes}</span>
                      </button>

                      <span className="text-[11px] text-amber-300/80 font-medium">
                        Open photo →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Polaroid Wall Mode */}
      {viewMode === 'polaroid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 py-4">
          {filteredPhotos.map((photo, index) => {
            const isLiked = likedMap[photo.id];
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
                onClick={() => openLightbox(index)}
                style={{ rotate: `${photo.rotation || 0}deg` }}
                className="bg-stone-100 text-stone-900 p-4 sm:p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-amber-200/50 cursor-pointer transition-all duration-300"
              >
                {/* Polaroid Photo Box */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-stone-900 mb-4 shadow-inner">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover select-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-sm text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                    {photo.badge}
                  </div>
                </div>

                {/* Handwritten Style Caption */}
                <div className="px-1 text-left">
                  <h4 className="font-serif font-bold text-base text-stone-900 mb-1 leading-snug">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-stone-600 font-serif italic mb-3 leading-relaxed">
                    {photo.note}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-300/70">
                    <button
                      onClick={(e) => handleLike(photo.id, e)}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                        isLiked
                          ? 'bg-rose-500 text-white'
                          : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white text-white' : 'text-rose-500'}`} />
                      <span>{photo.likes}</span>
                    </button>

                    <span className="text-[11px] text-stone-500 uppercase tracking-widest font-mono">
                      Polaroid #{index + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 p-4 sm:p-8 bg-black/95 backdrop-blur-2xl flex items-center justify-center cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[92vh] glass-panel-gold rounded-3xl overflow-hidden border border-amber-400/40 shadow-[0_0_90px_rgba(245,158,11,0.25)] flex flex-col cursor-default"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/80 hover:bg-amber-500 text-white hover:text-black transition-all cursor-pointer border border-white/20 shadow-lg"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Buttons */}
              <button
                onClick={() => navigateLightbox('prev')}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/75 hover:bg-amber-500 text-white hover:text-black transition-all border border-white/20 shadow-xl cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => navigateLightbox('next')}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/75 hover:bg-amber-500 text-white hover:text-black transition-all border border-white/20 shadow-xl cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="overflow-y-auto max-h-[88vh]">
                {/* Full Resolution Image Container */}
                <div className="w-full bg-black/85 flex items-center justify-center p-2 sm:p-4 min-h-[340px]">
                  <img
                    src={activeLightboxPhoto.url}
                    alt={activeLightboxPhoto.title}
                    className="max-h-[62vh] w-auto max-w-full object-contain rounded-2xl select-none shadow-2xl"
                  />
                </div>

                {/* Details & My Take on It */}
                <div className="p-6 sm:p-8 text-left bg-gradient-to-b from-[#140b12] to-[#0a0710]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                      {activeLightboxPhoto.badge}
                    </span>

                    <span className="text-xs text-slate-400 font-mono">
                      Photo {(selectedPhotoIndex ?? 0) + 1} of {filteredPhotos.length}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 font-heading">
                    {activeLightboxPhoto.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed mb-5">
                    {activeLightboxPhoto.description}
                  </p>

                  {/* My Note Box */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-sm font-medium mb-6 relative">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
                      <Quote className="w-4 h-4" />
                      <span>Note from me:</span>
                    </div>
                    <p className="font-serif italic text-amber-100 text-sm sm:text-base">
                      {activeLightboxPhoto.note}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/60">
                    <button
                      onClick={(e) => handleLike(activeLightboxPhoto.id, e)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                        likedMap[activeLightboxPhoto.id]
                          ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          likedMap[activeLightboxPhoto.id] ? 'fill-white text-white' : 'text-rose-400'
                        }`}
                      />
                      <span>{activeLightboxPhoto.likes} Likes</span>
                    </button>

                    <span className="text-xs text-slate-400 hidden sm:inline">
                      Use left &amp; right arrow keys to browse
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
