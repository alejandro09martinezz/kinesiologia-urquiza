"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// ─── Logo SVG (Celtic knot) ───────────────────────────────────────────────────
export function KineLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="4" />
      {/* Horizontal band top — under */}
      <path d="M 18 37 L 44 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 56 37 L 82 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* Horizontal band bottom — under */}
      <path d="M 18 63 L 44 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      <path d="M 56 63 L 82 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* Vertical band left — full (goes over horizontal at 2 crossings) */}
      <path d="M 37 18 L 37 82" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* White bridge: horizontal top goes over vertical at (37,37) */}
      <path d="M 31 37 L 43 37" stroke="white" strokeWidth="13" />
      {/* Redraw horizontal top over bridge */}
      <path d="M 18 37 L 43 37" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* Vertical band right — full */}
      <path d="M 63 18 L 63 82" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* White bridge: horizontal bottom goes over vertical right at (63,63) */}
      <path d="M 57 63 L 69 63" stroke="white" strokeWidth="13" />
      {/* Redraw horizontal bottom over bridge */}
      <path d="M 57 63 L 82 63" stroke="currentColor" strokeWidth="11" strokeLinecap="butt" />
      {/* Outer corner loops — top */}
      <path d="M 37 18 C 37 10 63 10 63 18" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      {/* Outer corner loops — bottom */}
      <path d="M 37 82 C 37 90 63 90 63 82" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      {/* Outer corner loops — left */}
      <path d="M 18 37 C 10 37 10 63 18 63" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
      {/* Outer corner loops — right */}
      <path d="M 82 37 C 90 37 90 63 82 63" stroke="currentColor" strokeWidth="11" fill="none" strokeLinecap="butt" />
    </svg>
  );
}

// ─── Tipos ────────────────────────────────────────────────────────────────────
interface Joint {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  phase: number; phaseSpeed: number;
  opacity: number;
}

interface Mote {
  x: number; y: number;
  vy: number;
  size: number; opacity: number;
  phase: number; hue: number;
}

function mkJoint(w: number, h: number): Joint {
  return {
    x: 80 + Math.random() * (w - 160),
    y: 80 + Math.random() * (h - 160),
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2,
    r: 7 + Math.random() * 10,
    phase: Math.random() * Math.PI * 2,
    phaseSpeed: 0.007 + Math.random() * 0.011,
    opacity: 0.4 + Math.random() * 0.35,
  };
}

function mkMote(w: number, h: number, scattered = false): Mote {
  return {
    x: Math.random() * w,
    y: scattered ? Math.random() * h : h + 10 + Math.random() * 80,
    vy: -(0.25 + Math.random() * 0.5),
    size: 1 + Math.random() * 2.5,
    opacity: 0.2 + Math.random() * 0.4,
    phase: Math.random() * Math.PI * 2,
    hue: 168 + Math.floor(Math.random() * 26),
  };
}

// ─── Canvas articulaciones + partículas ───────────────────────────────────────
function HealthCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const lw = () => canvas.offsetWidth;
    const lh = () => canvas.offsetHeight;

    const joints: Joint[] = Array.from({ length: 13 }, () => mkJoint(lw(), lh()));
    const motes: Mote[] = Array.from({ length: 55 }, () => mkMote(lw(), lh(), true));

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { mouseRef.current = { x: -999, y: -999 }; };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const J_DIST = 210;
    const J_DIST_SQ = J_DIST * J_DIST;
    const REP_R = 105;
    const REP_R_SQ = REP_R * REP_R;

    const draw = () => {
      const W = lw(), H = lh();
      ctx.clearRect(0, 0, W, H);
      const mouse = mouseRef.current;

      // Update joints
      for (const j of joints) {
        j.phase += j.phaseSpeed;
        j.vx += (Math.random() - 0.5) * 0.012;
        j.vy += (Math.random() - 0.5) * 0.012;
        j.vx *= 0.994; j.vy *= 0.994;
        j.x += j.vx; j.y += j.vy;
        if (j.x < 55) j.vx = Math.abs(j.vx);
        if (j.x > W - 55) j.vx = -Math.abs(j.vx);
        if (j.y < 55) j.vy = Math.abs(j.vy);
        if (j.y > H - 55) j.vy = -Math.abs(j.vy);
      }

      // Ligaments (lines between close joints)
      for (let i = 0; i < joints.length; i++) {
        for (let k = i + 1; k < joints.length; k++) {
          const a = joints[i], b = joints[k];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < J_DIST_SQ) {
            const t = 1 - Math.sqrt(dSq) / J_DIST;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(20,184,166,${t * 0.22})`;
            ctx.lineWidth = t * 1.8;
            ctx.stroke();
          }
        }
      }

      // Draw joint nodes (anillos = articulaciones)
      for (const j of joints) {
        const pulse = 1 + Math.sin(j.phase) * 0.16;
        const r = j.r * pulse;

        // Aura
        const aura = ctx.createRadialGradient(j.x, j.y, 0, j.x, j.y, r * 4.5);
        aura.addColorStop(0, `rgba(20,184,166,${j.opacity * 0.22})`);
        aura.addColorStop(1, "rgba(20,184,166,0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(j.x, j.y, r * 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Anillo exterior
        ctx.beginPath();
        ctx.arc(j.x, j.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20,184,166,${j.opacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Anillo interior
        ctx.beginPath();
        ctx.arc(j.x, j.y, r * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20,184,166,${j.opacity * 0.5})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Punto central
        ctx.beginPath();
        ctx.arc(j.x, j.y, r * 0.18, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20,184,166,${j.opacity * 0.9})`;
        ctx.fill();
      }

      // Update motes
      for (const m of motes) {
        m.phase += 0.011;
        m.x += Math.sin(m.phase * 0.5) * 0.28;
        m.y += m.vy;
        // Repulsión del mouse
        const mdx = m.x - mouse.x, mdy = m.y - mouse.y;
        const mSq = mdx * mdx + mdy * mdy;
        if (mSq < REP_R_SQ && mSq > 0.01) {
          const md = Math.sqrt(mSq);
          const f = (1 - md / REP_R) * 1.3;
          m.x += (mdx / md) * f * 0.5;
          m.y += (mdy / md) * f * 0.5;
        }
        if (m.x < -10) m.x = W + 10;
        if (m.x > W + 10) m.x = -10;
        if (m.y < -20) Object.assign(m, mkMote(W, H, false));
      }

      // Draw motes
      for (const m of motes) {
        const pulse = 1 + Math.sin(m.phase) * 0.2;
        const r = m.size * pulse;
        const glow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 5.5);
        glow.addColorStop(0, `hsla(${m.hue},76%,52%,${m.opacity * 0.38})`);
        glow.addColorStop(1, `hsla(${m.hue},70%,48%,0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, r * 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `hsla(${m.hue},72%,46%,${m.opacity})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Edge fades
      const tFade = ctx.createLinearGradient(0, 0, 0, 110);
      tFade.addColorStop(0, "rgba(255,255,255,1)");
      tFade.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = tFade;
      ctx.fillRect(0, 0, W, 110);
      const bFade = ctx.createLinearGradient(0, H - 110, 0, H);
      bFade.addColorStop(0, "rgba(255,255,255,0)");
      bFade.addColorStop(1, "rgba(255,255,255,1)");
      ctx.fillStyle = bFade;
      ctx.fillRect(0, H - 110, W, 110);

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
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

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white">
      <HealthCanvas />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <KineLogo className="w-20 h-20 text-neutral-900" />
          </motion.div>

          {/* Título letra por letra */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-6 tracking-tighter">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.3 + wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-700/80"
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
              transition={{ delay: 1.1, duration: 0.8 }}
              className="text-neutral-500 text-lg md:text-xl mb-6 max-w-xl mx-auto leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}

          {/* Badges de servicios */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="flex flex-wrap gap-2 justify-center mb-10"
          >
            {HERO_SERVICES.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-100"
              >
                {s}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Button
              variant="ghost"
              onClick={onButtonClick}
              className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md bg-white/95 hover:bg-white/100 text-black transition-all duration-300 group-hover:-translate-y-0.5 border border-black/10 hover:shadow-md h-auto"
            >
              <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                {buttonText}
              </span>
              <span className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300">
                →
              </span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
