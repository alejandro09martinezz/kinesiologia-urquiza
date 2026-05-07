"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Brain,
  Zap,
  CheckCircle2,
  Star,
  Phone,
  MapPin,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Smile,
  Droplets,
  Hand,
  Home as HomeIcon,
  Shield,
  Heart,
  MessageCircle,
  Clock,
  CreditCard,
} from "lucide-react";

const WA_LINK = "https://wa.me/541127008371";
const PHONE = "4522-0342";

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const services = [
  {
    icon: Activity,
    title: "Rehabilitación Postural",
    tecnica: "Reeducación Postural Global (RPG)",
    description:
      "Tratamiento integral para corregir la postura y aliviar dolores crónicos de espalda, cuello y articulaciones. Trabajamos el cuerpo como un todo.",
  },
  {
    icon: Smile,
    title: "Dolor de Mandíbula y Bruxismo",
    tecnica: "Kinesiología ATM",
    description:
      "Tratamiento específico para el dolor de mandíbula, dificultad para abrir la boca, bruxismo y cefaleas de origen muscular.",
  },
  {
    icon: Brain,
    title: "Mareos y Problemas de Equilibrio",
    tecnica: "Rehabilitación Vestibular",
    description:
      "Recuperación del equilibrio y reducción de mareos mediante ejercicios específicos. Ideal para vértigo, sensación de inestabilidad o caídas frecuentes.",
  },
  {
    icon: Droplets,
    title: "Drenaje Linfático",
    tecnica: "Drenaje Linfático Manual",
    description:
      "Técnica de masaje suave para reducir la retención de líquidos, mejorar la circulación y aliviar la hinchazón post-operatoria o crónica.",
  },
  {
    icon: Zap,
    title: "Fisioterapia y Electroterapia",
    tecnica: "Ultrasonido / TENS / Corrientes",
    description:
      "Aplicación de ultrasonido, TENS, corrientes interferenciales y otras tecnologías para acelerar la recuperación y reducir el dolor.",
  },
  {
    icon: Shield,
    title: "Vendaje Neuromuscular",
    tecnica: "Kinesio Tape",
    description:
      "Aplicación de vendaje elástico funcional para sostener músculos y articulaciones, aliviar el dolor y mejorar el rendimiento deportivo.",
  },
  {
    icon: Hand,
    title: "Masajes Terapéuticos",
    tecnica: "Terapia Manual",
    description:
      "Técnicas manuales de masoterapia para liberar contracturas, mejorar la movilidad articular y aliviar tensiones musculares profundas.",
  },
  {
    icon: HomeIcon,
    title: "Atención a Domicilio",
    tecnica: "Kinesiología domiciliaria",
    description:
      "Llevamos el tratamiento hasta tu casa para pacientes con dificultades de movilidad, post-operados o personas mayores que no pueden trasladarse.",
  },
];

const stats = [
  { value: "+500", label: "Pacientes tratados" },
  { value: "10+", label: "Años de experiencia" },
  { value: "OSDE", label: "Cobertura directa" },
  { value: "L a V", label: "8:00 a 20:00 hs" },
];

const differentiators = [
  {
    icon: CheckCircle2,
    title: "Tratamiento 100% personalizado",
    description:
      "No existen dos pacientes iguales. Cada plan de tratamiento es diseñado específicamente para vos, considerando tu condición, tu obra social y tus objetivos de recuperación.",
  },
  {
    icon: Zap,
    title: "Equipamiento de última generación",
    description:
      "Contamos con camillas de rehabilitación, bicicletas terapéuticas, implementos de resistencia, tablas de propiocepción y tecnología de electroterapia actualizada.",
  },
  {
    icon: CreditCard,
    title: "Cobertura OSDE directa",
    description:
      "Trabajamos directamente con OSDE planes 210, 310, 410 y 510 sin trámites complicados. Para otras obras sociales ofrecemos comprobantes para reintegro.",
  },
  {
    icon: Heart,
    title: "Experiencia y calidez humana",
    description:
      "Un ambiente amplio, confortable y cálido donde el paciente es siempre el centro de la atención. Profesionalismo con trato cercano.",
  },
];

const steps = [
  {
    number: "01",
    title: "Consultá por WhatsApp",
    description:
      "Escribinos con tu nombre, tu plan de obra social y qué molestia tenés. Te respondemos en el día para coordinar el turno.",
  },
  {
    number: "02",
    title: "Primera evaluación",
    description:
      "El kinesiólogo evalúa tu condición, revisa estudios previos si los tenés, y define el diagnóstico kinesiológico.",
  },
  {
    number: "03",
    title: "Tu plan de recuperación",
    description:
      "Diseñamos un plan de sesiones personalizado con objetivos claros, frecuencia y seguimiento continuo de tu evolución.",
  },
];

const testimonials = [
  {
    name: "María G.",
    role: "Paciente de rehabilitación postural",
    text: "Llegué con un dolor de espalda crónico que me impedía trabajar. A las pocas semanas de tratamiento pude retomar mi rutina completamente. El trato es excelente.",
    stars: 5,
  },
  {
    name: "Carlos R.",
    role: "Paciente con vértigo",
    text: "Tenía episodios de mareos que no podía controlar. Gracias al tratamiento de rehabilitación vestibular recuperé el equilibrio y la seguridad para moverme.",
    stars: 5,
  },
  {
    name: "Ana M.",
    role: "Paciente de drenaje linfático",
    text: "Vine por retención de líquidos post-operatoria y quedé encantada. Muy profesionales, el consultorio es cómodo y el resultado fue notorio desde la primera sesión.",
    stars: 5,
  },
];


const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
];

export default function Home() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">

      {/* ── WhatsApp floating button ── */}
      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 transition-colors"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </motion.a>

      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-100"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-600" />
            <span className="font-bold text-lg tracking-tight">Kinesiología Urquiza</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-teal-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-6 h-9 text-sm">
                Reservar por WhatsApp
              </Button>
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white border-t border-neutral-100 px-6 py-5 flex flex-col gap-4 text-sm font-medium"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-neutral-600 hover:text-teal-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-full w-full mt-2">
                Reservar por WhatsApp
              </Button>
            </a>
          </motion.div>
        )}
      </header>

      {/* ── Hero ── */}
      <BackgroundPaths
        title="Kinesiología en Villa Urquiza"
        subtitle="Recuperá tu movimiento con atención personalizada y cobertura OSDE. Turnos disponibles esta semana."
        buttonText="Reservar turno por WhatsApp"
        onButtonClick={() => window.open(WA_LINK, "_blank")}
      />

      {/* scroll hint */}
      <div className="flex justify-center -mt-14 relative z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-neutral-400" />
        </motion.div>
      </div>

      {/* ── Obras sociales strip ── */}
      <div className="bg-teal-600 text-white py-3">
        <div className="container mx-auto px-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-sm font-medium text-center">
          <span className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 opacity-80" />
            Cobertura directa OSDE 210 / 310 / 410 / 510
          </span>
          <span className="hidden sm:block opacity-50">|</span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 opacity-80" />
            Lunes a Viernes · 8:00 a 20:00 hs
          </span>
          <span className="hidden sm:block opacity-50">|</span>
          <span>Reintegro disponible para otras coberturas</span>
        </div>
      </div>

      {/* ── Servicios ── */}
      <section id="servicios" className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Lo que hacemos
            </span>
            <h2 className="text-4xl font-bold tracking-tight mt-3 mb-4">
              Nuestros servicios
            </h2>
            <p className="text-neutral-500 text-lg max-w-xl mx-auto">
              Tratamientos kinesiológicos integrales en Villa Urquiza, explicados en el lenguaje de cada paciente.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 12px 32px -8px rgba(0,0,0,0.1)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white rounded-2xl p-7 border border-neutral-100 h-full flex flex-col"
                >
                  <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center mb-4 shrink-0">
                    <service.icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-base mb-1">{service.title}</h3>
                  <p className="text-teal-600 text-xs font-medium mb-3 uppercase tracking-wide">
                    {service.tecnica}
                  </p>
                  <p className="text-neutral-500 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nosotros + Stats ── */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
                Por qué elegirnos
              </span>
              <h2 className="text-4xl font-bold tracking-tight mt-3 mb-6">
                Tu recuperación es nuestra prioridad
              </h2>
              <p className="text-neutral-500 leading-relaxed mb-8">
                En Kinesiología Urquiza ofrecemos atención kinesiológica de alta calidad en Villa Urquiza, CABA.
                Cada paciente recibe un plan de tratamiento propio, porque sabemos que no hay dos cuerpos iguales.
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                {differentiators.map((d, i) => (
                  <FadeIn key={d.title} delay={i * 0.08}>
                    <div className="flex gap-4 p-5 bg-neutral-50 rounded-2xl border border-neutral-100 h-full">
                      <div className="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <d.icon className="w-4 h-4 text-teal-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{d.title}</h3>
                        <p className="text-neutral-500 text-xs leading-relaxed">{d.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-4 sticky top-24">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-neutral-50 rounded-2xl p-8 text-center border border-neutral-100"
                  >
                    <div className="text-4xl font-bold text-teal-600 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-neutral-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Proceso ── */}
      <section id="proceso" className="py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">
              Cómo funciona
            </span>
            <h2 className="text-4xl font-bold tracking-tight mt-3 mb-4">
              Tu camino a la recuperación
            </h2>
            <p className="text-neutral-400 text-lg max-w-xl mx-auto">
              Un proceso claro y sin complicaciones para que empieces a mejorar desde el primer día.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-px bg-neutral-700" />

            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.12}>
                <div className="relative">
                  <div className="text-7xl font-bold text-teal-500/15 mb-3 leading-none">
                    {step.number}
                  </div>
                  <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center mb-4">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonios ── */}
      <section id="testimonios" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
              Testimonios
            </span>
            <h2 className="text-4xl font-bold tracking-tight mt-3 mb-4">
              Lo que dicen nuestros pacientes
            </h2>
            <p className="text-neutral-500 text-lg max-w-xl mx-auto">
              La recuperación de nuestros pacientes habla por sí sola.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100 flex flex-col h-full">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-neutral-600 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-neutral-400 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / Contacto ── */}
      <section id="contacto" className="py-24 bg-teal-600 text-white">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Empezá tu recuperación hoy
            </h2>
            <p className="text-teal-100 text-lg mb-10 leading-relaxed">
              Escribinos por WhatsApp con tu nombre y qué molestia tenés.
              Te respondemos en el día y coordinamos tu turno.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
                <Button
                  id="cta-whatsapp"
                  className="bg-white text-teal-700 hover:bg-teal-50 rounded-full px-10 h-auto py-4 text-base font-semibold shadow-lg inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Reservar turno por WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href={`tel:${PHONE}`}>
                <Button
                  id="cta-phone"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 rounded-full px-10 h-auto py-4 text-base font-semibold inline-flex items-center gap-2 bg-transparent"
                >
                  <Phone className="w-5 h-5" />
                  Llamar al {PHONE}
                </Button>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 pt-14 border-t border-teal-500">
              {[
                {
                  icon: Phone,
                  label: "Teléfono",
                  value: PHONE,
                  href: `tel:${PHONE}`,
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "11 2700-8371",
                  href: WA_LINK,
                },
                {
                  icon: MapPin,
                  label: "Dirección",
                  value: "Blanco Encalada 4876 8A, entre Triunvirato y Pacheco · Villa Urquiza, CABA",
                  href: "https://maps.google.com/?q=Blanco+Encalada+4876+Villa+Urquiza+Buenos+Aires",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label !== "Teléfono" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex flex-col items-center text-center gap-3 group"
                >
                  <div className="w-11 h-11 bg-white/15 group-hover:bg-white/25 transition-colors rounded-xl flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{item.label}</div>
                    <div className="text-teal-100 text-sm mt-0.5">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Horario */}
            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-6 py-3 text-sm">
                <Clock className="w-4 h-4 opacity-80" />
                <span>Lunes a Viernes · 8:00 a 20:00 hs</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-neutral-900 text-neutral-400 py-8">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-500" />
            <span className="text-white font-semibold">Kinesiología Urquiza</span>
          </div>
          <div>© 2025 Kinesiología Urquiza · Villa Urquiza, CABA. Todos los derechos reservados.</div>
          <nav className="flex gap-5 text-neutral-500">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
