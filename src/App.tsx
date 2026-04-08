import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, X, ChevronLeft, ChevronRight, Lock, Edit2, Plus, Trash2, Save, Upload, Mail, Linkedin } from 'lucide-react';

const initialData = {
  name: "Zakariyya Boudad",
  profileImage: "https://picsum.photos/seed/zakariyya/200/200",
  phone: "+212 693 42 48 97",
  email: "zakariyya.boudad12@gmail.com",
  linkedin: "https://linkedin.com/in/zakariyyaboudad",
  bio: "A curated perspective on modern elegance. Specializing in minimalist aesthetics, architectural photography, and luxury visual storytelling. Every frame is a deliberate study in light, space, and quiet sophistication.",
  images: [
    { id: '1', src: "https://picsum.photos/seed/arch1/800/1200", note: "Morning Light & Shadows", noteColor: "#c5a059", noteBgColor: "#f5f2ed" },
    { id: '2', src: "https://picsum.photos/seed/arch2/800/1200", note: "Urban Geometry", noteColor: "#c5a059", noteBgColor: "#f5f2ed" },
    { id: '3', src: "https://picsum.photos/seed/arch3/800/1200", note: "Minimalist Space", noteColor: "#c5a059", noteBgColor: "#f5f2ed" },
    { id: '4', src: "https://picsum.photos/seed/arch4/800/1200", note: "Concrete Textures", noteColor: "#c5a059", noteBgColor: "#f5f2ed" },
    { id: '5', src: "https://picsum.photos/seed/arch5/800/1200", note: "Golden Hour Reflections", noteColor: "#c5a059", noteBgColor: "#f5f2ed" },
  ]
};

export default function App() {
  const [data, setData] = useState(initialData);
  const [backupData, setBackupData] = useState(initialData);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'Abc123...@') {
      setBackupData(data);
      setIsEditMode(true);
      setShowPasswordModal(false);
      setPasswordInput('');
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipePower = Math.abs(offset.x) * Math.abs(velocity.x);
    if (swipePower > 5000 || Math.abs(offset.x) > 100) {
      setActiveIndex((prev) => (prev + 1) % data.images.length);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...data.images];
        newImages[idx].src = reader.result as string;
        setData({ ...data, images: newImages });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddNewUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({
          ...data,
          images: [...data.images, { id: Date.now().toString(), src: reader.result as string, note: 'New Note', noteColor: '#c5a059', noteBgColor: '#f5f2ed' }]
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-20 px-6 sm:px-12 relative overflow-x-hidden">
      
      {/* Edit Toggle Button */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        {isEditMode ? (
          <>
            <button
              onClick={() => setIsEditMode(false)}
              className="bg-charcoal text-gold p-4 rounded-full shadow-xl hover:scale-105 transition-transform"
              title="Save Changes"
            >
              <Save size={24} />
            </button>
            <button
              onClick={() => {
                setData(backupData);
                setIsEditMode(false);
              }}
              className="bg-red-900 text-red-100 p-4 rounded-full shadow-xl hover:scale-105 transition-transform"
              title="Cancel Changes"
            >
              <X size={24} />
            </button>
          </>
        ) : (
          <button
            onClick={() => setShowPasswordModal(true)}
            className="bg-charcoal text-gold p-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            title="Edit Portfolio"
          >
            <Edit2 size={24} />
          </button>
        )}
      </div>

      {/* Password Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/80 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-offwhite p-8 rounded-2xl shadow-2xl w-full max-w-md relative"
            >
              <button onClick={() => setShowPasswordModal(false)} className="absolute top-4 right-4 text-charcoal/50 hover:text-charcoal">
                <X size={24} />
              </button>
              <h2 className="text-2xl font-serif text-charcoal mb-2 flex items-center gap-2">
                <Lock size={24} className="text-gold" /> Authentication
              </h2>
              <p className="text-softblack/70 mb-6 text-sm">Please enter the password to edit the portfolio.</p>
              <form onSubmit={handlePasswordSubmit}>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password..."
                  className={`w-full p-3 rounded-lg border ${passwordError ? 'border-red-500 bg-red-50' : 'border-black/10 bg-white'} outline-none focus:border-gold mb-4`}
                  autoFocus
                />
                {passwordError && <p className="text-red-500 text-sm mb-4">Incorrect password.</p>}
                <button type="submit" className="w-full bg-charcoal text-offwhite py-3 rounded-lg font-medium hover:bg-softblack transition-colors">
                  Unlock Edit Mode
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Section */}
      <header className="max-w-4xl w-full text-center flex flex-col items-center mb-32">
        {isEditMode ? (
          <input
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-widest text-charcoal mb-6 uppercase bg-transparent border-b border-gold/50 text-center outline-none w-full"
          />
        ) : (
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-widest text-charcoal mb-6 uppercase"
          >
            {data.name}
          </motion.h1>
        )}

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 relative group"
        >
          <img 
            src={data.profileImage} 
            alt="Profile" 
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-2 border-gold/30 shadow-2xl"
          />
          {isEditMode && (
            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
              <Upload size={24} className="text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={handleProfileUpload} />
            </label>
          )}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-gold mb-12 w-full"
        >
          {/* Phone */}
          <div className="flex items-center gap-2">
            <Phone size={16} className="shrink-0" />
            {isEditMode ? (
              <input
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                className="font-sans font-light tracking-widest text-sm sm:text-base bg-transparent border-b border-gold/50 outline-none w-36 text-center"
                placeholder="Phone"
              />
            ) : (
              <span className="font-sans font-light tracking-widest text-sm sm:text-base">
                {data.phone}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex items-center gap-2">
            <Mail size={16} className="shrink-0" />
            {isEditMode ? (
              <input
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="font-sans font-light tracking-widest text-sm sm:text-base bg-transparent border-b border-gold/50 outline-none w-48 text-center"
                placeholder="Email"
              />
            ) : (
              <a href={`mailto:${data.email}`} className="font-sans font-light tracking-widest text-sm sm:text-base hover:text-charcoal transition-colors">
                {data.email}
              </a>
            )}
          </div>

          {/* LinkedIn */}
          <div className="flex items-center gap-2">
            <Linkedin size={16} className="shrink-0" />
            {isEditMode ? (
              <input
                value={data.linkedin}
                onChange={(e) => setData({ ...data, linkedin: e.target.value })}
                className="font-sans font-light tracking-widest text-sm sm:text-base bg-transparent border-b border-gold/50 outline-none w-48 text-center"
                placeholder="LinkedIn URL"
              />
            ) : (
              <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="font-sans font-light tracking-widest text-sm sm:text-base hover:text-charcoal transition-colors">
                LinkedIn
              </a>
            )}
          </div>
        </motion.div>

        {isEditMode ? (
          <textarea
            value={data.bio}
            onChange={(e) => setData({ ...data, bio: e.target.value })}
            className="font-sans font-light text-softblack text-center w-full max-w-2xl leading-relaxed text-lg sm:text-xl bg-transparent border border-gold/50 rounded-lg p-4 outline-none min-h-[150px]"
          />
        ) : (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-sans font-light text-softblack text-center max-w-2xl leading-relaxed text-lg sm:text-xl"
          >
            {data.bio}
          </motion.p>
        )}
      </header>

      {/* Central Feature: Photo Stack */}
      <main className="w-full max-w-md relative flex justify-center pb-40">
        {data.images.length > 0 ? (
          <div className="relative w-full aspect-[3/4]">
            <AnimatePresence>
              {data.images.map((img, i) => {
                const relativeIndex = (i - activeIndex + data.images.length) % data.images.length;
                const isTop = relativeIndex === 0;

                // Only render top 4 cards to avoid clutter
                if (relativeIndex > 3 && relativeIndex !== data.images.length - 1) return null;

                const zIndex = data.images.length - relativeIndex;
                const yOffset = relativeIndex * 40;
                const rotate = isTop ? 0 : (relativeIndex % 2 === 0 ? relativeIndex * 1.5 : -relativeIndex * 1.5);
                const xOffset = isTop ? 0 : (relativeIndex % 2 === 0 ? -relativeIndex * 2 : relativeIndex * 2);
                const scale = 1 - relativeIndex * 0.05;

                return (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, y: yOffset + 100 }}
                    animate={{ opacity: 1, y: yOffset, x: xOffset, rotate, scale, zIndex }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`absolute top-0 left-0 w-full h-full shadow-2xl rounded-sm border border-black/5 bg-offwhite ${isTop ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    style={{ transformOrigin: "top center" }}
                    drag={isTop && !isEditMode ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.8}
                    onDragEnd={isTop && !isEditMode ? handleDragEnd : undefined}
                    onClick={() => {
                      if (isTop && !isEditMode) {
                        setLightboxIndex(activeIndex);
                        setLightboxOpen(true);
                      }
                    }}
                    whileHover={isTop && !isEditMode ? { y: -10, transition: { duration: 0.2 } } : {}}
                  >
                    <img 
                      src={img.src} 
                      alt={`Gallery image ${i + 1}`} 
                      className="w-full h-full object-cover pointer-events-none rounded-sm"
                      referrerPolicy="no-referrer"
                    />
                    {!isTop && (
                      <div className="absolute inset-0 bg-black/10 pointer-events-none rounded-sm" />
                    )}
                    
                    {/* Floating Note attached to card */}
                    {!isEditMode && img.note && (
                      <motion.div 
                        className="absolute -bottom-16 left-0 right-0 flex justify-center pointer-events-none"
                        animate={isTop ? { y: [0, -10, 0] } : { y: 0 }}
                        transition={isTop ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : {}}
                      >
                        <span 
                          className="font-serif text-lg sm:text-xl italic px-6 py-2 rounded-full shadow-lg backdrop-blur-md border border-black/10 whitespace-nowrap transition-opacity duration-300"
                          style={{ 
                            color: img.noteColor || '#c5a059', 
                            backgroundColor: img.noteBgColor ? `${img.noteBgColor}E6` : 'rgba(245, 242, 237, 0.9)',
                            opacity: isTop ? 1 : 0.3
                          }}
                        >
                          {img.note}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="w-full aspect-[3/4] border-2 border-dashed border-gold/30 flex items-center justify-center text-gold/50 font-serif text-xl">
            No images in gallery
          </div>
        )}
      </main>

      {/* Edit Mode: Image Management */}
      {isEditMode && (
        <div className="w-full max-w-3xl mt-12 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-black/5 relative z-20">
          <h3 className="text-2xl font-serif mb-6 flex items-center gap-2 text-charcoal">
            <Edit2 size={24} className="text-gold" /> Manage Gallery
          </h3>
          <div className="space-y-4">
            {data.images.map((img, idx) => (
              <div key={img.id} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-offwhite p-4 rounded-lg border border-black/5">
                <img src={img.src} className="w-20 h-20 object-cover rounded shadow-sm" alt="Thumbnail" />
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={img.src}
                      onChange={(e) => {
                        const newImages = [...data.images];
                        newImages[idx].src = e.target.value;
                        setData({ ...data, images: newImages });
                      }}
                      placeholder="Image URL"
                      className="w-full p-2 text-sm border border-black/10 rounded bg-white outline-none focus:border-gold text-charcoal"
                    />
                    <label className="cursor-pointer bg-charcoal text-gold p-2 rounded hover:bg-softblack transition-colors flex items-center justify-center shrink-0" title="Upload from device">
                      <Upload size={18} />
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, idx)} />
                    </label>
                  </div>
                  <div className="flex flex-col xl:flex-row gap-2 xl:items-center">
                    <input
                      type="text"
                      value={img.note}
                      onChange={(e) => {
                        const newImages = [...data.images];
                        newImages[idx].note = e.target.value;
                        setData({ ...data, images: newImages });
                      }}
                      placeholder="Floating Note (Optional)"
                      className="w-full p-2 text-sm border border-black/10 rounded bg-white outline-none focus:border-gold text-charcoal"
                    />
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 bg-white border border-black/10 rounded p-1" title="Note Text Color">
                        <input
                          type="color"
                          value={img.noteColor || '#c5a059'}
                          onChange={(e) => {
                            const newImages = [...data.images];
                            newImages[idx].noteColor = e.target.value;
                            setData({ ...data, images: newImages });
                          }}
                          className="w-6 h-6 p-0 border-0 rounded cursor-pointer"
                        />
                        <input
                          type="text"
                          value={img.noteColor || '#c5a059'}
                          onChange={(e) => {
                            const newImages = [...data.images];
                            newImages[idx].noteColor = e.target.value;
                            setData({ ...data, images: newImages });
                          }}
                          className="w-16 text-xs outline-none uppercase text-center text-charcoal bg-transparent"
                          placeholder="#HEX"
                        />
                      </div>
                      <div className="flex items-center gap-1 bg-white border border-black/10 rounded p-1" title="Note Background Color">
                        <input
                          type="color"
                          value={img.noteBgColor || '#f5f2ed'}
                          onChange={(e) => {
                            const newImages = [...data.images];
                            newImages[idx].noteBgColor = e.target.value;
                            setData({ ...data, images: newImages });
                          }}
                          className="w-6 h-6 p-0 border-0 rounded cursor-pointer"
                        />
                        <input
                          type="text"
                          value={img.noteBgColor || '#f5f2ed'}
                          onChange={(e) => {
                            const newImages = [...data.images];
                            newImages[idx].noteBgColor = e.target.value;
                            setData({ ...data, images: newImages });
                          }}
                          className="w-16 text-xs outline-none uppercase text-center text-charcoal bg-transparent"
                          placeholder="#HEX"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const newImages = data.images.filter((_, i) => i !== idx);
                    setData({ ...data, images: newImages });
                    if (activeIndex >= newImages.length) setActiveIndex(0);
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors shrink-0 self-end sm:self-center"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <button
              onClick={() => {
                setData({
                  ...data,
                  images: [...data.images, { id: Date.now().toString(), src: 'https://picsum.photos/seed/' + Date.now() + '/800/1200', note: 'New Note', noteColor: '#c5a059', noteBgColor: '#f5f2ed' }]
                });
              }}
              className="flex items-center gap-2 text-gold hover:text-charcoal transition-colors font-medium"
            >
              <Plus size={20} /> Add Image via URL
            </button>
            <label className="cursor-pointer flex items-center gap-2 text-gold hover:text-charcoal transition-colors font-medium">
              <Upload size={20} /> Upload New Image
              <input type="file" accept="image/*" className="hidden" onChange={handleAddNewUpload} />
            </label>
          </div>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && data.images.length > 0 && (
          <Lightbox 
            images={data.images} 
            currentIndex={lightboxIndex} 
            onClose={() => setLightboxOpen(false)} 
            onNext={() => setLightboxIndex((prev) => (prev + 1) % data.images.length)} 
            onPrev={() => setLightboxIndex((prev) => (prev - 1 + data.images.length) % data.images.length)} 
            setCurrentIndex={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({ images, currentIndex, onClose, onNext, onPrev, setCurrentIndex }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-md"
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 text-offwhite/70 hover:text-offwhite transition-colors z-50"
      >
        <X size={32} strokeWidth={1} />
      </button>

      <button 
        onClick={onPrev}
        className="absolute left-4 sm:left-12 text-offwhite/50 hover:text-offwhite transition-colors z-50 p-4"
      >
        <ChevronLeft size={48} strokeWidth={1} />
      </button>

      <button 
        onClick={onNext}
        className="absolute right-4 sm:right-12 text-offwhite/50 hover:text-offwhite transition-colors z-50 p-4"
      >
        <ChevronRight size={48} strokeWidth={1} />
      </button>

      <div className="relative w-full max-w-5xl h-[80vh] flex flex-col items-center justify-center px-16 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]?.src}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="max-w-full max-h-full object-contain shadow-2xl cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -10000) {
                onNext();
              } else if (swipe > 10000) {
                onPrev();
              }
            }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {images[currentIndex]?.note && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`note-${currentIndex}`}
            className="absolute bottom-12 font-serif italic text-xl sm:text-2xl px-6 py-2 rounded-full backdrop-blur-sm border border-white/10 shadow-xl"
            style={{ 
              color: images[currentIndex].noteColor || '#c5a059', 
              backgroundColor: images[currentIndex].noteBgColor ? `${images[currentIndex].noteBgColor}CC` : 'rgba(26, 26, 26, 0.8)' 
            }}
          >
            {images[currentIndex].note}
          </motion.div>
        )}
      </div>
      
      {/* Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-50">
        {images.map((_: any, idx: number) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-gold w-8' : 'bg-offwhite/30 hover:bg-offwhite/60 w-2'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
