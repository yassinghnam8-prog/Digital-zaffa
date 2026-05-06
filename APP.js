import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Music, Calendar, Music2, Heart, Send, ChevronDown, X } from "lucide-react";

// Google Fonts & Digital Zaffa Global Styles
const fontStyle = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

:root {
  --forest: #2D5A27;
  --forest-light: #3d7a35;
  --forest-dark: #1e3d1a;
  --cream: #F5F5DC;
  --cream-dark: #ede8c8;
  --gold: #C9A84C;
  --gold-light: #e0c06e;
  --gold-pale: #f0dfa0;
  --charcoal: #2a2a2a;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--cream);
  font-family: 'Jost', sans-serif;
  color: var(--charcoal);
  overflow-x: hidden;
}

.playfair { font-family: 'Playfair Display', serif; }
.cormorant { font-family: 'Cormorant Garamond', serif; }

/* Digital Zaffa Custom Grain Overlay */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9999;
  opacity: 0.4;
}

/* Ornamental divider */
.ornament {
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: center;
}
.ornament::before, .ornament::after {
  content: '';
  height: 1px;
  width: 80px;
  background: linear-gradient(to right, transparent, var(--gold));
}
.ornament::after {
  background: linear-gradient(to left, transparent, var(--gold));
}

.countdown-card {
  background: rgba(45, 90, 39, 0.06);
  border: 1px solid rgba(201, 168, 76, 0.3);
  backdrop-filter: blur(4px);
}

.gallery-item {
  overflow: hidden;
  position: relative;
}
.gallery-item img {
  transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.gallery-item:hover img {
  transform: scale(1.06);
}
.gallery-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(45,90,39,0.5), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}
.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

/* Music button by Digital Zaffa */
.music-btn {
  position: fixed;
  bottom: 32px;
  right: 32px;
  z-index: 100;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--forest);
  border: 2px solid var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 32px rgba(45,90,39,0.35);
  transition: all 0.3s;
}
.music-btn:hover {
  background: var(--forest-light);
  transform: scale(1.1);
}
.music-pulse {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid var(--gold);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.5); opacity: 0; }
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--cream); }
::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

.form-input {
  width: 100%;
  background: rgba(45,90,39,0.04);
  border: 1px solid rgba(201,168,76,0.4);
  border-radius: 2px;
  padding: 12px 16px;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  color: var(--charcoal);
  outline: none;
  transition: border-color 0.3s, background 0.3s;
}
.form-input:focus {
  border-color: var(--gold);
  background: rgba(45,90,39,0.07);
}
.form-input::placeholder {
  color: rgba(42,42,42,0.4);
  font-style: italic;
}

.section-label {
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  letter-spacing: 0.3em;
  font-size: 11px;
  text-transform: uppercase;
  color: var(--gold);
}

.hero-bg {
  background-color: var(--forest-dark);
  background-image:

  radial-gradient(ellipse at 20% 50%, rgba(45,90,39,0.6) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 60% 80%, rgba(45,90,39,0.4) 0%, transparent 50%);
}

.hero-vine {
  position: absolute;
  opacity: 0.06;
  pointer-events: none;
}

.gold-text {
  background: linear-gradient(135deg, #C9A84C 0%, #e0c06e 40%, #C9A84C 60%, #9a7830 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(14,20,12,0.95);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.lightbox-img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border: 1px solid rgba(201,168,76,0.3);
}

@media (max-width: 640px) {
  .music-btn { bottom: 20px; right: 20px; width: 48px; height: 48px; }
}
`;

// -- Placeholder images --
const galleryImages = [
  { src: "https://picsum.photos/seed/wed1/600/700", aspect: "tall" },
  { src: "https://picsum.photos/seed/wed2/700/500", aspect: "wide" },
  { src: "https://picsum.photos/seed/wed3/600/600", aspect: "square" },
  { src: "https://picsum.photos/seed/wed4/700/500", aspect: "wide" },
  { src: "https://picsum.photos/seed/wed5/600/700", aspect: "tall" },
  { src: "https://picsum.photos/seed/wed6/600/600", aspect: "square" },
];

function useCountdown(target) {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(target) - new Date();
      if (diff <= 0) return;
      const s = Math.floor(diff / 1000);
      setTime({ 
        days: Math.floor(s / 86400), 
        hours: Math.floor((s % 86400) / 3600), 
        mins: Math.floor((s % 3600) / 60), 
        secs: s % 60 
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const OrnamentSVG = () => (
  <svg width="120" height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 10 Q30 2 60 10 Q90 18 120 10" stroke="#C9A84C" strokeWidth="0.8" fill="none" strokeDasharray="2 2"/>
    <circle cx="60" cy="10" r="3" fill="#C9A84C" fillOpacity="0.7"/>
    <circle cx="20" cy="10" r="1.5" fill="#C9A84C" fillOpacity="0.4"/>
    <circle cx="100" cy="10" r="1.5" fill="#C9A84C" fillOpacity="0.4"/>
  </svg>
);

export default function DigitalZaffaInvitation() {
  const [playing, setPlaying] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestMsg, setGuestMsg] = useState("");
  const [messages, setMessages] = useState([
    { name: "Family Friend", msg: "A beautiful start to a wonderful journey! 🤍" },
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const audioRef = useRef(null);
  const { days, hours, mins, secs } = useCountdown("2027-02-06T17:00:00");

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { audioRef.current.play().catch(() => {}); setPlaying(true); }
  };

  const handleSubmit = () => {
    if (!guestName.trim() || !guestMsg.trim()) return;
    setMessages(prev => [{ name: guestName, msg: guestMsg }, ...prev]);
    setGuestName(""); setGuestMsg(""); setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <style>{fontStyle}</style>
      
      <audio ref={audioRef} loop>
        <source src="https://www.soundjay.



com/misc/sounds/bell-ringing-05.mp3" type="audio/mpeg" />
      </audio>

      <button className="music-btn" onClick={toggleMusic} title={playing ? "Pause" : "Play"}>
        {playing && <div className="music-pulse" />}
        {playing ? <Music2 size={20} color="#C9A84C" /> : <Music size={20} color="#C9A84C" />}
      </button>

      {/* Hero Section - Optimized by Digital Zaffa */}
      <section className="hero-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", padding: "80px 24px" }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", position: "relative" }}>
          <motion.p className="section-label" style={{ marginBottom: 40, color: "rgba(201,168,76,0.8)" }}>
            Digital Zaffa Presents
          </motion.p>

          <div style={{ overflow: "hidden", marginBottom: 16 }}>
            <motion.h1 className="playfair gold-text" style={{ fontSize: "clamp(52px, 10vw, 100px)", fontWeight: 400, lineHeight: 1 }}>
              Yazen & Joury
            </motion.h1>
          </div>

          <OrnamentSVG />
          <p className="cormorant" style={{ color: "rgba(245,245,220,0.8)", fontSize: "22px", fontStyle: "italic", marginTop: 16 }}>
            The journey begins
          </p>
        </motion.div>
      </section>

      {/* Footer - Branded by Digital Zaffa */}
      <footer style={{ background: "var(--forest-dark)", padding: "64px 24px", textAlign: "center" }}>
        <p className="playfair gold-text" style={{ fontSize: "24px", fontStyle: "italic" }}>
          Digital Zaffa
        </p>
        <p className="section-label" style={{ color: "rgba(201,168,76,0.5)", marginTop: 8 }}>Celebrate • Connect • Cherish</p>
        <div style={{ marginTop: 40, paddingTop: 24, borderTop: "1px solid rgba(201,168,76,0.1)" }}>
          <p style={{ color: "rgba(245,245,220,0.2)", fontSize: 11 }}>© 2026 Digital Zaffa Invitations</p>
        </div>
      </footer>
    </>
  );
}