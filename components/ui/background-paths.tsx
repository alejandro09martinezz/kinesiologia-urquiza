"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

// ─── Logo SVG (Celtic knot) ───────────────────────────────────────────────────
export function KineLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="4" />
      <path d="M 18 37 L 44 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 56 37 L 82 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 18 63 L 44 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 56 63 L 82 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 37 18 L 37 82" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 31 37 L 43 37" stroke="white" strokeWidth="13" />
      <path d="M 18 37 L 43 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 63 18 L 63 82" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 57 63 L 69 63" stroke="white" strokeWidth="13" />
      <path d="M 57 63 L 82 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 37 18 C 37 10 63 10 63 18" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      <path d="M 37 82 C 37 90 63 90 63 82" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      <path d="M 18 37 C 10 37 10 63 18 63" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      <path d="M 82 37 C 90 37 90 63 82 63" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
    </svg>
  );
}

// ─── Niebla / humo de transición ─────────────────────────────────────────────
function BottomClouds() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none" style={{ height: 420 }}>
      <svg
        viewBox="0 0 1440 380"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Solo blur suave — sin afilar bordes, efecto niebla/humo */}
          <filter id="mist-far"  x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id="mist-mid"  x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
          <filter id="mist-near" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Capa 1 — muy difusa, alta, casi invisible */}
        <motion.g fill="white" opacity="0.18" filter="url(#mist-far)"
          animate={{ y: [0, -14, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
          <ellipse cx="200"  cy="300" rx="260" ry="120" />
          <ellipse cx="550"  cy="290" rx="280" ry="130" />
          <ellipse cx="900"  cy="305" rx="270" ry="125" />
          <ellipse cx="1250" cy="295" rx="260" ry="120" />
          <rect x="0" y="330" width="1440" height="50" />
        </motion.g>

        {/* Capa 2 — media, niebla volumétrica */}
        <motion.g fill="white" opacity="0.28" filter="url(#mist-mid)"
          animate={{ y: [0, -10, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>
          <ellipse cx="100"  cy="320" rx="200" ry="105" />
          <ellipse cx="380"  cy="308" rx="220" ry="115" />
          <ellipse cx="680"  cy="315" rx="215" ry="110" />
          <ellipse cx="980"  cy="310" rx="210" ry="108" />
          <ellipse cx="1270" cy="318" rx="218" ry="112" />
          <rect x="0" y="345" width="1440" height="35" />
        </motion.g>

        {/* Capa 3 — más densa, base */}
        <motion.g fill="white" opacity="0.42" filter="url(#mist-near)"
          animate={{ y: [0, -7, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
          <ellipse cx="160"  cy="345" rx="230" ry="110" />
          <ellipse cx="480"  cy="332" rx="250" ry="120" />
          <ellipse cx="780"  cy="340" rx="245" ry="116" />
          <ellipse cx="1080" cy="335" rx="240" ry="114" />
          <ellipse cx="1360" cy="342" rx="220" ry="108" />
          <rect x="0" y="358" width="1440" height="22" />
        </motion.g>

        {/* Capa 4 — casi sólida solo en la base, transición a blanco */}
        <motion.g fill="white" opacity="0.70" filter="url(#mist-near)"
          animate={{ y: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
          <ellipse cx="0"    cy="375" rx="220" ry="90" />
          <ellipse cx="360"  cy="368" rx="260" ry="95" />
          <ellipse cx="720"  cy="372" rx="255" ry="92" />
          <ellipse cx="1080" cy="369" rx="250" ry="93" />
          <ellipse cx="1440" cy="374" rx="220" ry="90" />
          <rect x="0" y="375" width="1440" height="5" />
        </motion.g>
      </svg>

      {/* Funde la base de la niebla con el blanco de la siguiente sección */}
      <div className="absolute bottom-0 left-0 right-0 h-24"
        style={{ background: "linear-gradient(to top, white 0%, transparent 100%)" }} />
    </div>
  );
}

// ─── Servicios visibles en el hero ────────────────────────────────────────────
const HERO_SERVICES = [
  "Rehabilitación Postural",
  "Kinesio Tape",
  "Vestibular",
  "ATM / Mandíbula",
  "Drenaje Linfático",
  "Domicilio",
];

// ─── Componente principal ─────────────────────────────────────────────────────
export function BackgroundPaths({
  title = "Background Paths",
  subtitle,
  buttonText = "Discover Excellence",
  onButtonClick,
}: {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}) {
  const words = title.split(" ");
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY      = useTransform(scrollYProgress, [0, 0.55], [0, -80]);
  const bgScale       = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const scrollHintOp  = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen w-full overflow-hidden">

      {/* ── Foto 4K con parallax ── */}
      <motion.div className="absolute inset-0 will-change-transform" style={{ scale: bgScale }}>
        <Image
          src="https://images.unsplash.com/photo-1716996236828-18583f5abe5d?q=90&w=3840&auto=format&fit=crop"
          alt="Anatomía humana"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay: oscuro arriba, se desvanece completamente abajo */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.10) 78%, transparent 100%)"
        }} />
      </motion.div>

      {/* ── Nubes de transición ── */}
      <BottomClouds />

      {/* ── Contenido con fade al scrollear ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-6 text-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="max-w-4xl mx-auto">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex justify-center mb-6"
          >
            <KineLogo className="w-16 h-16 text-white/90 drop-shadow-lg" />
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-white/60 text-sm tracking-[0.28em] uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Villa Urquiza · CABA
          </motion.p>

          {/* Título con Cormorant */}
          <h1
            className="mb-6 leading-none tracking-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.6 + wordIndex * 0.12 + letterIndex * 0.025,
                      type: "spring",
                      stiffness: 120,
                      damping: 22,
                    }}
                    className="inline-block text-white text-6xl sm:text-8xl md:text-9xl font-light drop-shadow-md"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Subtítulo */}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-white/75 text-lg md:text-xl mb-7 max-w-lg mx-auto leading-relaxed font-light"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.25rem", letterSpacing: "0.01em" }}
            >
              {subtitle}
            </motion.p>
          )}

          {/* Línea divisoria elegante */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
            className="w-16 h-px bg-white/40 mx-auto mb-7"
          />

          {/* Badges de servicios */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="flex flex-wrap gap-2 justify-center mb-10"
          >
            {HERO_SERVICES.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs tracking-wider uppercase border border-white/20 backdrop-blur-sm"
                style={{ fontFamily: "var(--font-geist-sans)", letterSpacing: "0.08em" }}
              >
                {s}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            <Button
              variant="ghost"
              onClick={onButtonClick}
              className="rounded-full px-10 py-6 text-base font-medium bg-white text-black hover:bg-white/90 transition-all duration-300 hover:-translate-y-0.5 shadow-2xl h-auto tracking-widest uppercase"
              style={{ fontFamily: "var(--font-geist-sans)", letterSpacing: "0.12em", fontSize: "0.8rem" }}
            >
              {buttonText}
              <span className="ml-4 opacity-50">→</span>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Indicador de scroll ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{ opacity: scrollHintOp }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-1 h-2.5 rounded-full bg-white/50" />
        </motion.div>
      </motion.div>

    </div>
  );
}
