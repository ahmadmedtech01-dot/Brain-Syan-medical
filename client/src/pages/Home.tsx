import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import {
  Menu,
  X,
  ArrowUp,
  CheckCircle2,
  BookOpen,
  BrainCircuit,
  BarChart3,
  Target,
  Layers,
  Activity,
  Bookmark,
  ChevronRight,
  Clock,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Download,
  Flame,
  Award,
  Zap,
  Star,
  Quote,
  ListTodo,
  Timer,
  ListChecks,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  FileText,
  Save,
  GraduationCap,
  Mail,
  MessageSquare,
  Clock3,
  Send,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import dashboardImg from "@assets/image_1771917310056.png";
import heroBrainImg from "@assets/ChatGPT_Image_Feb_24,_2026,_08_59_16_PM_(1)_1771949845670.png";
import notesImg from "@/assets/images/notes-mockup.png";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  life: number; maxLife: number;
  color: string;
}

function AiTechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const prevMouseRef = useRef({ x: -9999, y: -9999 });
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const bgParticlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; baseOpacity: number }>>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const smoothMouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mq.matches;
    const motionHandler = (e: MediaQueryListEvent) => { reducedMotion = e.matches; };
    mq.addEventListener("change", motionHandler);

    const isMobile = "ontouchstart" in window || window.innerWidth < 768;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const BG_COUNT = 50;
    const CONNECTION_DIST = 160;
    const MOUSE_ATTRACT = 280;

    if (bgParticlesRef.current.length === 0) {
      for (let i = 0; i < BG_COUNT; i++) {
        const baseOp = 0.08 + Math.random() * 0.14;
        bgParticlesRef.current.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: 1.5 + Math.random() * 2,
          opacity: baseOp,
          baseOpacity: baseOp,
        });
      }
    }

    const spawnTrailParticles = (mx: number, my: number, pmx: number, pmy: number) => {
      const dx = mx - pmx;
      const dy = my - pmy;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed / 3) + 1, 6);
      for (let i = 0; i < count; i++) {
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.8;
        const spd = 0.5 + Math.random() * 2;
        const isTeal = Math.random() > 0.25;
        particlesRef.current.push({
          x: mx + (Math.random() - 0.5) * 10,
          y: my + (Math.random() - 0.5) * 10,
          vx: -Math.cos(angle) * spd + (Math.random() - 0.5) * 0.5,
          vy: -Math.sin(angle) * spd + (Math.random() - 0.5) * 0.5,
          size: 1 + Math.random() * 2.5,
          life: 1,
          maxLife: 40 + Math.random() * 40,
          color: isTeal ? "45,177,166" : "254,130,31",
        });
      }
    };

    const draw = () => {
      if (reducedMotion || isMobile) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        animFrameRef.current = requestAnimationFrame(draw);
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const sm = smoothMouseRef.current;
      const m = mouseRef.current;
      sm.x += (m.x - sm.x) * 0.12;
      sm.y += (m.y - sm.y) * 0.12;

      if (glowRef.current && sm.x > -1000) {
        glowRef.current.style.transform = `translate(${sm.x - 250}px, ${sm.y - 250}px)`;
        glowRef.current.style.opacity = "1";
      }

      if (gridRef.current && sm.x > -1000) {
        const px = ((sm.x / w) - 0.5) * 12;
        const py = ((sm.y / h) - 0.5) * 12;
        gridRef.current.style.transform = `translate(${px}px, ${py}px)`;
      }

      const bgP = bgParticlesRef.current;
      for (const p of bgP) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > w) { p.x = w; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > h) { p.y = h; p.vy *= -1; }

        if (sm.x > -1000) {
          const dx = sm.x - p.x;
          const dy = sm.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_ATTRACT) {
            const force = (MOUSE_ATTRACT - dist) / MOUSE_ATTRACT;
            p.vx += dx * force * 0.0008;
            p.vy += dy * force * 0.0008;
            p.opacity = p.baseOpacity + force * 0.3;
          } else {
            p.opacity += (p.baseOpacity - p.opacity) * 0.05;
          }
        }

        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > 1.2) { p.vx *= 0.98; p.vy *= 0.98; }
      }

      for (let i = 0; i < bgP.length; i++) {
        for (let j = i + 1; j < bgP.length; j++) {
          const dx = bgP[i].x - bgP[j].x;
          const dy = bgP[i].y - bgP[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const fade = 1 - dist / CONNECTION_DIST;
            const nearMouse = sm.x > -1000 ? Math.max(
              1 - Math.sqrt((bgP[i].x - sm.x) ** 2 + (bgP[i].y - sm.y) ** 2) / 350,
              1 - Math.sqrt((bgP[j].x - sm.x) ** 2 + (bgP[j].y - sm.y) ** 2) / 350,
              0
            ) : 0;
            const lineOpacity = fade * (0.06 + nearMouse * 0.18);
            ctx.beginPath();
            ctx.moveTo(bgP[i].x, bgP[i].y);
            ctx.lineTo(bgP[j].x, bgP[j].y);
            ctx.strokeStyle = nearMouse > 0.3
              ? `rgba(254, 130, 31, ${lineOpacity})`
              : `rgba(45, 177, 166, ${lineOpacity})`;
            ctx.lineWidth = 0.6 + nearMouse * 0.6;
            ctx.stroke();
          }
        }
      }

      for (const p of bgP) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45, 177, 166, ${p.opacity})`;
        ctx.fill();
      }

      const pm = prevMouseRef.current;
      if (sm.x > -1000 && pm.x > -1000) {
        spawnTrailParticles(sm.x, sm.y, pm.x, pm.y);
      }
      prevMouseRef.current = { x: sm.x, y: sm.y };

      const trail = particlesRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life++;
        if (p.life > p.maxLife) { trail.splice(i, 1); continue; }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        const alpha = (1 - p.life / p.maxLife);
        const sz = p.size * (0.3 + alpha * 0.7);

        ctx.beginPath();
        ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.5})`;
        ctx.fill();

        if (alpha > 0.3) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, sz + 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.08})`;
          ctx.fill();
        }
      }

      if (sm.x > -1000) {
        for (const p of bgP) {
          const dx = sm.x - p.x;
          const dy = sm.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const fade = (1 - dist / 200);
            ctx.beginPath();
            ctx.moveTo(sm.x, sm.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(254, 130, 31, ${fade * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
      mq.removeEventListener("change", motionHandler);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        ref={gridRef}
        className="absolute -inset-4"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(45,177,166,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        ref={glowRef}
        className="absolute w-[500px] h-[500px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(45,177,166,0.12) 0%, rgba(254,130,31,0.04) 40%, transparent 70%)",
          filter: "blur(60px)",
          transform: "translate(-9999px, -9999px)",
          opacity: 0,
          transition: "opacity 0.3s",
        }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.1 },
};

function AnimatedCounter({ from = 0, to, duration = 2 }: { from?: number; to: number; duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, isInView]);

  return <span ref={nodeRef}>{from}</span>;
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll events for navbar and active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Find active section
      const sections = ["features", "modes", "notes", "analytics", "pricing", "faqs"];
      let current = "";
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { label: "Features", id: "features" },
    { label: "Exam Modes", id: "modes" },
    { label: "Notes + AI Topics", id: "notes" },
    { label: "Analytics", id: "analytics" },
    { label: "Pricing", id: "pricing" },
    { label: "FAQs", id: "faqs" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-white relative">
      <AiTechBackground />
      {/* NAVIGATION */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-primary">SYAN</span>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-foreground ml-1">EXAMS</span>
              <div className="w-2 h-2 rounded-full bg-secondary ml-1 mt-3"></div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm font-medium transition-colors relative ${
                    activeSection === item.id ? "text-primary" : "text-foreground/80 hover:text-primary"
                  }`}
                  data-testid={`nav-${item.id}`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full flex justify-center"
                    >
                      <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-secondary"></div>
                    </motion.div>
                  )}
                </button>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <a className="text-sm font-semibold text-primary px-5 py-2.5 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/5 transition-all" data-testid="nav-login">
                  Login
                </a>
              </Link>
              <Link href="/start">
                <a className="text-sm font-semibold text-white bg-secondary px-6 py-2.5 rounded-full hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/20 transition-all" data-testid="nav-start">
                  Start Free
                </a>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-foreground p-2"
                data-testid="nav-mobile-toggle"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-4"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left py-3 text-base font-medium text-foreground hover:text-primary"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Link href="/login">
                <a className="w-full text-center text-sm font-semibold text-primary py-3 rounded-xl border border-primary/30">
                  Login
                </a>
              </Link>
              <Link href="/start">
                <a className="w-full text-center text-sm font-semibold text-white bg-secondary py-3 rounded-xl shadow-md">
                  Start Free
                </a>
              </Link>
            </div>
          </motion.div>
        )}
      </nav>
      {/* Floating Back to Top */}
      {isScrolled && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all group"
          data-testid="btn-back-to-top"
        >
          <ArrowUp className="text-secondary group-hover:-translate-y-1 transition-transform" size={20} strokeWidth={3} />
        </motion.button>
      )}
      {/* SECTION 1: HERO */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mt-[-50px] mb-[-50px] bg-[transparent]">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/50 px-3 py-1 mb-6 shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                <span className="text-xs font-semibold text-foreground/80 tracking-wide uppercase">
                  For FCPS • MBBS • USMLE • MRCP • AMC • NRE
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[1.1] bg-[#ad584512] mt-[11px] mb-[11px] pt-[3px] pb-[3px]">
                <span className="text-primary">SYAN EXAMS</span> — Your Complete Medical Exam Prep System
              </h1>
              
              <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-lg leading-relaxed">
                Practice high-quality MCQs, learn from high-yield notes, get smart explanations, and track progress with powerful analytics.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/start">
                  <a className="inline-flex justify-center items-center px-8 py-4 rounded-full text-white bg-secondary font-bold text-lg hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/20 transition-all hover:-translate-y-0.5" data-testid="hero-start">
                    Start Free Practice
                  </a>
                </Link>
                <button 
                  onClick={() => scrollTo("pricing")}
                  className="inline-flex justify-center items-center px-8 py-4 rounded-full text-primary border-2 border-primary/20 font-bold text-lg hover:border-primary hover:bg-primary/5 transition-all"
                  data-testid="hero-pricing"
                >
                  View Plans
                </button>
              </div>
              
              {/* Trust micro-stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Target, label: "Thousands of MCQs" },
                  { icon: BookOpen, label: "High-Yield Notes" },
                  { icon: Sparkles, label: "AI Topic Boost" },
                  { icon: BarChart3, label: "Detailed Analytics" }
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col items-center sm:items-start space-y-2 p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <stat.icon size={16} />
                    </div>
                    <span className="text-xs font-semibold text-foreground/80 text-center sm:text-left">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual — 3D Brain */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] lg:w-[440px] lg:h-[440px] bg-teal-400/15 rounded-full blur-3xl -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute w-[200px] h-[200px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-[320px] bg-orange-400/10 rounded-full blur-3xl -z-10 top-[60%] left-[40%] -translate-x-1/2 -translate-y-1/2"></div>

              <div className="animate-hero-float relative">
                <svg
                  className="absolute inset-0 w-full h-full -z-[1] pointer-events-none"
                  viewBox="0 0 520 520"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ overflow: 'visible' }}
                >
                  <defs>
                    <linearGradient id="gold-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d4a017" stopOpacity="0" />
                      <stop offset="40%" stopColor="#f0c040" stopOpacity="0.9" />
                      <stop offset="60%" stopColor="#ffe066" stopOpacity="1" />
                      <stop offset="100%" stopColor="#d4a017" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="gold-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d4a017" stopOpacity="0" />
                      <stop offset="40%" stopColor="#f0c040" stopOpacity="0.8" />
                      <stop offset="60%" stopColor="#ffe066" stopOpacity="1" />
                      <stop offset="100%" stopColor="#d4a017" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="gold-grad-3" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#d4a017" stopOpacity="0" />
                      <stop offset="45%" stopColor="#f5d060" stopOpacity="0.7" />
                      <stop offset="55%" stopColor="#ffe066" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#d4a017" stopOpacity="0" />
                    </linearGradient>
                    <filter id="gold-glow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <ellipse cx="260" cy="260" rx="240" ry="100" className="animate-orbit-1" stroke="url(#gold-grad-1)" strokeWidth="1.5" filter="url(#gold-glow)" />
                  <ellipse cx="260" cy="260" rx="250" ry="110" className="animate-orbit-2" stroke="url(#gold-grad-2)" strokeWidth="1" filter="url(#gold-glow)" />
                  <ellipse cx="260" cy="260" rx="230" ry="90" className="animate-orbit-3" stroke="url(#gold-grad-3)" strokeWidth="1" filter="url(#gold-glow)" />
                </svg>
                <img 
                  src={heroBrainImg} 
                  alt="SYAN MedTech 3D Brain" 
                  className="w-[260px] sm:w-[320px] md:w-[420px] lg:w-[520px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] md:rotate-[-2deg] relative z-10"
                  data-testid="img-hero-brain"
                />
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>
      {/* SECTION 2: FEATURES */}
      <section id="features" className="py-24 bg-gray-50/50 relative mt-[-85px] mb-[-85px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Everything students need to score higher</h2>
            <p className="text-lg text-foreground/60">A complete ecosystem designed to optimize your medical exam preparation.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Layers, title: "Exam-Specific MCQ Banks", desc: "Curated for FCPS, MBBS, USMLE, MRCP, AMC, & NRE patterns." },
              { icon: BookOpen, title: "High-Yield Notes", desc: "Short, exam-focused materials for incredibly fast revision." },
              { icon: BrainCircuit, title: "Smart Explanations", desc: "Clear, stepwise reasoning why options are correct or incorrect." },
              { icon: Sparkles, title: "AI Topic Notes", desc: "AI-assisted topic summaries & key points for quick mastery." },
              { icon: Target, title: "Topic-wise Practice", desc: "Learn system by system, or module by module for targeted prep." },
              { icon: Flame, title: "Difficulty Levels", desc: "Progress from Beginner to Advanced / FCPS-style questions." },
              { icon: Activity, title: "Performance Analytics", desc: "Track weak areas, accuracy, time spent, and overall progress." },
              { icon: Bookmark, title: "Bookmarks + Mistake Bank", desc: "Save weak questions & auto-compile mistakes for targeted revision." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group relative overflow-hidden"
                data-testid={`card-feature-${i}`}
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[3px] h-0 bg-secondary group-hover:h-12 transition-all duration-300 rounded-r"></div>
                
                <div className="w-12 h-12 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">{feature.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* SECTION 3: EXAM MODES */}
      <section id="modes" className="py-24 bg-gray-50/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <motion.div {...fadeInUp} className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-[#2d3f47] mb-3">Flexible Exam Modes</h2>
              <p className="text-lg text-[#2d3f47]/70 font-medium">Tailor your study session based on your current needs, whether it's learning or testing.</p>
            </motion.div>
            
            {/* Segmented Control */}
            <motion.div 
              {...fadeInUp}
              className="inline-flex bg-gray-100/80 p-1.5 rounded-full text-sm font-bold"
            >
              <div className="px-6 py-2.5 rounded-full bg-white shadow-sm text-[#2d3f47] cursor-pointer">Practice</div>
              <div className="px-6 py-2.5 rounded-full text-[#2d3f47]/50 hover:text-[#2d3f47] cursor-pointer transition-colors">Assessment</div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              { 
                id: "Practice Mode", 
                icon: ListTodo, 
                desc: "Untimed with instant explanations. Great for initial learning.",
                popular: false,
              },
              { 
                id: "Timed Mock", 
                icon: Timer, 
                desc: "Real exam constraints. Best for tracking your actual readiness.",
                popular: true,
              },
              { 
                id: "Topic Test", 
                icon: ListChecks, 
                desc: "Choose specific chapters or systems to focus your efforts.",
                popular: false,
              },
              { 
                id: "Revision Mode", 
                icon: RotateCcw, 
                desc: "Revisit only your incorrect answers or flagged questions.",
                popular: false,
              },
            ].map((mode, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`relative flex flex-col bg-white rounded-[1.5rem] p-5 ${mode.popular ? 'border-2 border-secondary shadow-lg shadow-secondary/10' : 'border border-gray-100 shadow-sm hover:shadow-md'} transition-all`}
                data-testid={`card-mode-${i}`}
              >
                {mode.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider z-10 whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}
                
                {/* Icon Container */}
                <div className={`w-full aspect-[4/3] rounded-2xl flex items-center justify-center mb-6 ${mode.popular ? 'bg-[#fff5ee]' : 'bg-[#f0f9f8]'}`}>
                  <mode.icon size={56} className={mode.popular ? 'text-secondary' : 'text-primary'} strokeWidth={2.5} />
                </div>
                
                {/* Text Content */}
                <div className="flex-grow flex flex-col text-left px-1">
                  <h3 className={`text-xl font-heading font-extrabold mb-2 ${mode.popular ? 'text-secondary' : 'text-[#2d3f47]'}`}>{mode.id}</h3>
                  <p className="text-[#2d3f47]/60 text-[13px] font-medium leading-relaxed mb-6 flex-grow">{mode.desc}</p>
                  
                  {/* Select Button */}
                  <button 
                    className={`w-full py-3 rounded-2xl font-bold transition-all ${mode.popular ? 'bg-secondary text-white hover:bg-secondary/90 shadow-md shadow-secondary/20' : 'bg-[#f0f9f8] text-primary hover:bg-[#e2f3f1]'}`}
                  >
                    Select
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quiz Exam Screen Mockup & Counters */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="text-center mb-10">
              <h3 className="text-2xl font-heading font-bold text-[#2d3f47] mb-2">Experience the Real Exam Interface</h3>
              <p className="text-[#2d3f47]/60">Familiarize yourself with the actual testing environment before exam day.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-stretch">
              
              {/* LEFT COLUMN: QUIZ SCREEN */}
              <motion.div 
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true, margin: "-50px" }}
                variants={staggerContainer}
                className="w-full lg:w-[60%] bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col relative z-10 shrink-0"
              >
                {/* Top Bar */}
                <motion.div variants={fadeInUp} className="flex items-center justify-between px-6 py-5 border-b border-gray-100/80">
                  <div className="flex items-center space-x-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-0.5">Question</span>
                      <span className="font-bold text-[#2d3f47]">12 <span className="text-gray-400 font-medium">/ 50</span></span>
                    </div>
                    <div className="h-10 w-px bg-gray-200/60"></div>
                    <div className="flex items-center text-[#2d3f47] font-semibold tracking-wide">
                      <Timer size={18} className="mr-2 text-primary" />
                      02:45:10
                    </div>
                  </div>
                  <button className="px-5 py-2 rounded-xl bg-red-50 text-red-600 text-sm font-bold hover:bg-red-100 transition-colors">
                    Finish Exam
                  </button>
                </motion.div>

                {/* Question Area */}
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <motion.div variants={fadeInUp} className="mb-10">
                    <h4 className="text-[17px] md:text-[19px] font-medium text-[#2d3f47] leading-[1.7]">
                      A 45-year-old male presents to the emergency department with sudden onset, severe tearing chest pain that radiates to his back. His blood pressure is 180/110 mmHg in the right arm and 140/90 mmHg in the left arm. A diastolic murmur is heard over the right sternal border. What is the most appropriate initial diagnostic imaging modality?
                    </h4>
                  </motion.div>

                  {/* Options */}
                  <div className="space-y-4 flex-grow">
                    {[
                      "Transthoracic echocardiogram (TTE)",
                      "CT angiography (CTA) of the chest",
                      "Magnetic resonance angiography (MRA)",
                      "Chest X-ray (CXR)"
                    ].map((option, idx) => (
                      <motion.div 
                        key={idx}
                        variants={fadeInUp}
                        whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
                        whileTap={{ scale: 0.99 }}
                        className={`flex items-center p-5 rounded-2xl border-2 transition-all cursor-pointer group ${idx === 1 ? 'border-primary bg-primary/[0.03]' : 'border-gray-100/80 hover:border-gray-200 bg-white shadow-sm hover:shadow-md'}`}
                      >
                        <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 mr-5 shrink-0 transition-colors ${idx === 1 ? 'border-primary bg-primary' : 'border-gray-200 group-hover:border-gray-300 bg-white'}`}>
                          {idx === 1 && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2.5 h-2.5 rounded-full bg-white"></motion.div>}
                        </div>
                        <span className={`text-[15px] ${idx === 1 ? 'text-[#2d3f47] font-semibold' : 'text-[#2d3f47]/80 font-medium group-hover:text-[#2d3f47]'}`}>{option}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom Bar */}
                <motion.div variants={fadeInUp} className="px-8 py-5 border-t border-gray-100/80 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button className="flex items-center text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors group">
                    <Bookmark size={18} className="mr-2.5 group-hover:fill-gray-200 transition-colors" /> Mark for Review
                  </button>
                  <div className="flex space-x-3 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-7 py-3 rounded-2xl border border-gray-200 text-[#2d3f47] font-bold hover:bg-gray-50 transition-colors">
                      Previous
                    </button>
                    <button className="flex-1 sm:flex-none px-9 py-3 rounded-2xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5">
                      Next
                    </button>
                  </div>
                </motion.div>
              </motion.div>

              {/* Dotted Divider (Desktop only) */}
              <div className="hidden lg:block w-px border-l-2 border-dotted border-gray-200 self-stretch my-8 shrink-0"></div>

              {/* RIGHT COLUMN: STATISTICS & COUNTERS */}
              <div className="w-full lg:w-[40%] flex flex-col justify-center shrink-0">
                <div className="mb-8 text-center lg:text-left">
                  <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-[#2d3f47] mb-3">
                    Trusted by Thousands of Medical Aspirants
                  </h3>
                  <p className="text-[#2d3f47]/70 font-medium">
                    Massive question bank. Real exam experience. Proven scale.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {[
                    { exam: "FCPS", count: 30 },
                    { exam: "MBBS", count: 20 },
                    { exam: "AMC", count: 14 },
                    { exam: "MRCP", count: 15 }
                  ].map((stat, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i, duration: 0.5 }}
                      className="bg-white rounded-2xl p-5 border-t-4 border-t-primary shadow-sm hover:shadow-md hover:-translate-y-1 border-x border-b border-gray-100 transition-all duration-300"
                    >
                      <div className="text-3xl font-extrabold text-primary mb-1">
                        <AnimatedCounter to={stat.count} />K+
                      </div>
                      <div className="text-sm font-bold text-[#2d3f47]">{stat.exam} MCQs</div>
                    </motion.div>
                  ))}
                </div>

                {/* Highlighted Total Stats */}
                <div className="space-y-4 mt-2">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="bg-white rounded-2xl p-6 border border-primary/20 shadow-md shadow-primary/5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10">
                      <div className="text-4xl font-extrabold text-primary mb-2">
                        <AnimatedCounter to={100} duration={2.5} />K+
                      </div>
                      <div className="text-sm font-bold text-[#2d3f47] uppercase tracking-wide">Total Question Bank</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="bg-white rounded-2xl p-6 border-t-4 border-t-secondary border-x border-b border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex justify-between items-center"
                  >
                    <div>
                      <div className="text-3xl font-extrabold text-[#2d3f47] mb-1">
                        <AnimatedCounter to={5} duration={1.5} />K+
                      </div>
                      <div className="text-sm font-bold text-[#2d3f47]/60">Active Students</div>
                    </div>
                    <div className="bg-secondary/10 text-secondary text-xs font-extrabold px-3 py-1.5 rounded-full border border-secondary/20 uppercase tracking-wide">
                      Growing Daily
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* SECTION 4: NOTES + AI TOPICS */}
      <section id="notes" className="py-24 relative overflow-hidden bg-[#ffffff00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* LEFT COLUMN */}
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-4 text-[#2d3f47]">High-Yield Notes + <span className="text-primary">AI Topic Boost</span></h2>
              <p className="text-lg text-[#2d3f47]/70 mb-8 leading-relaxed">Faster revision, better retention — straight to the exam-focused key points.</p>
              
              {/* Mode Toggle */}
              <div className="inline-flex bg-gray-100 rounded-xl p-1 mb-10">
                {["High-Yield", "AI Topic Notes", "Quick Sheets"].map((mode, i) => (
                  <button key={i} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${i === 0 ? 'bg-primary text-white shadow-sm' : 'text-[#2d3f47]/60 hover:text-[#2d3f47]'}`}>
                    {mode}
                  </button>
                ))}
              </div>
              
              {/* Feature Cards */}
              <div className="space-y-4 mb-10">
                {[
                  { 
                    title: "High-Yield Notes", 
                    desc: "Manually curated, exam-first notes.",
                    bullets: ["Key points only", "Clinically accurate"],
                    icon: <FileText size={20} className="text-primary" />
                  },
                  { 
                    title: "AI Topic Notes", 
                    desc: "AI-assisted summaries for complex topics.",
                    bullets: ["Fast overview", "High-yield highlights"],
                    icon: <BrainCircuit size={20} className="text-primary" />
                  },
                  { 
                    title: "Quick Revision Sheets", 
                    desc: "Bullets, mnemonics, and comparison tables.",
                    bullets: ["Rapid recall", "Last-day revision"],
                    icon: <Zap size={20} className="text-primary" />
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
                  >
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4 shrink-0 group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-[#2d3f47] text-lg mb-1">{item.title}</h4>
                        <p className="text-[#2d3f47]/60 text-sm mb-2">{item.desc}</p>
                        <div className="flex items-center gap-3 text-xs font-semibold text-[#2d3f47]/50">
                          {item.bullets.map((b, j) => (
                            <span key={j} className="flex items-center"><div className="w-1 h-1 rounded-full bg-primary mr-1.5"></div>{b}</span>
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded shrink-0 ml-2 hidden sm:block">Included</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="flex items-center gap-4 flex-wrap">
                <Link href="/notes">
                  <a className="inline-flex items-center px-6 py-3 rounded-full text-primary border-2 border-primary font-bold hover:bg-primary hover:text-white transition-all group" data-testid="btn-explore-notes">
                    Explore Notes
                    <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Link>
                <a href="#" className="text-secondary font-bold text-sm hover:underline">See a sample topic &rarr;</a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Notes Viewer Mock */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-white rounded-[18px] shadow-xl border border-gray-100 overflow-hidden">
                {/* Viewer Top Bar */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-0.5">Topic</p>
                    <h4 className="font-bold text-[#2d3f47] text-lg">Acute Asthma (Adult)</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-primary/10 text-primary px-2.5 py-1 rounded-full">High Yield</span>
                    <span className="text-[10px] font-extrabold bg-secondary/10 text-secondary px-2.5 py-1 rounded-full">AI Boost</span>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="px-6 pt-3 pb-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 mb-1.5">
                    <span>Revision completeness</span>
                    <span className="text-primary">68%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: "68%" }} transition={{ duration: 1.5, delay: 0.3 }} className="h-full bg-primary rounded-full"></motion.div>
                  </div>
                </div>

                {/* Viewer Content */}
                <div className="p-6 space-y-5 text-sm">
                  {[
                    { heading: "Key Concepts", points: ["Airway inflammation + bronchial hyperresponsiveness", "Triggers: viral URTI, allergens, exercise, smoke"] },
                    { heading: "Presentation", points: ["Wheeze, dyspnea, cough, chest tightness", "Silent chest = severe obstruction"] },
                    { heading: "Diagnosis", points: ["PEF/FEV1 reduced", "ABG: rising PaCO2 indicates fatigue"] },
                    { heading: "Management (Exam Focus)", points: ["O2 to target saturation", "SABA + ipratropium nebulization", "Systemic steroids early", "IV MgSO4 in severe cases"] },
                    { heading: "High-Yield Pearls", points: ["Do NOT sedate", "Consider intubation if exhaustion / altered sensorium"] },
                  ].map((section, i) => (
                    <div key={i}>
                      <h5 className="font-bold text-[#2d3f47] mb-2 flex items-center">
                        <div className="w-1 h-4 bg-primary rounded-full mr-2.5"></div>
                        {section.heading}
                      </h5>
                      <ul className="space-y-1.5 pl-5">
                        {section.points.map((point, j) => (
                          <li key={j} className="text-[#2d3f47]/70 text-[13px] leading-relaxed flex items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2.5 mt-1.5 shrink-0"></div>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Action Row */}
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {[
                      { icon: <Save size={16} />, label: "Save" },
                      { icon: <Bookmark size={16} />, label: "Bookmark" },
                      { icon: <Download size={16} />, label: "Download" },
                    ].map((action, i) => (
                      <button key={i} className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
                        {action.icon} {action.label}
                      </button>
                    ))}
                  </div>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-secondary bg-secondary/10 px-3 py-1.5 rounded-lg hover:bg-secondary/20 transition-colors">
                    <GraduationCap size={14} /> Quiz this Topic
                  </button>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>
      {/* SECTION 5: ANALYTICS */}
      <section id="analytics" className="py-24 bg-white relative pt-[10px] pb-[10px] ml-[0px] mr-[0px] mt-[-30px] mb-[-30px] text-[#304f43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#d4b2b01c]">
          {/* Header Row */}
          <motion.div {...fadeInUp} className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6 text-[#2d3f47]">Your progress, explained clearly</h2>
            <p className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed">
              Stop guessing. Know exactly what to revise next with smart analytics built for FCPS, MBBS, USMLE, MRCP, AMC & NRE.
            </p>
            
            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Topic Heatmap", "Time-per-MCQ", "Weakness Map", "Mock Trends", "Difficulty Insights"
              ].map((badge, i) => (
                <span key={i} className="px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/20 text-sm font-bold shadow-sm">
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Main Content: 2-Column Layout */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* LEFT (65%): Analytics Preview Grid */}
            <div className="w-full lg:w-[65%] grid gap-6 shrink-0">
              
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1) Weak Topic Heatmap */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative group"
                >
                  <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider">Live Preview</div>
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4 shrink-0">
                      <Activity className="text-primary" size={20} />
                    </div>
                    <h4 className="font-bold text-lg text-[#2d3f47]">Weak Topic Heatmap</h4>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {/* Mock Heatmap Tiles */}
                    {[
                      { bg: "bg-red-400", name: "Cardio", val: "42%" },
                      { bg: "bg-orange-300", name: "Resp", val: "61%" },
                      { bg: "bg-green-400", name: "Neuro", val: "85%" },
                      { bg: "bg-primary", name: "Renal", val: "78%" },
                      { bg: "bg-orange-400", name: "Endo", val: "55%" },
                      { bg: "bg-green-500", name: "GI", val: "92%" },
                      { bg: "bg-red-500", name: "Hemat", val: "38%" },
                      { bg: "bg-primary/80", name: "ID", val: "71%" },
                    ].map((tile, i) => (
                      <div key={i} className={`h-10 rounded-lg ${tile.bg} opacity-90 relative group/tile cursor-help transition-transform hover:scale-105`}>
                         <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#2d3f47] text-white text-xs font-bold py-1 px-2 rounded opacity-0 group-hover/tile:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-xl">
                            {tile.name}: {tile.val}
                         </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>Needs Revision</span>
                    <span>Strong</span>
                  </div>
                </motion.div>

                {/* 2) Accuracy Trend */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4 shrink-0">
                        <BarChart3 className="text-primary" size={20} />
                      </div>
                      <h4 className="font-bold text-lg text-[#2d3f47]">Accuracy Trend</h4>
                    </div>
                    <span className="text-green-500 text-sm font-bold bg-green-50 px-2 py-1 rounded">+9%</span>
                  </div>
                  
                  <div className="h-24 w-full relative mt-4">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="10" x2="100" y2="10" stroke="#f3f4f6" strokeWidth="0.5" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="#f3f4f6" strokeWidth="0.5" />
                      <line x1="0" y1="30" x2="100" y2="30" stroke="#f3f4f6" strokeWidth="0.5" />
                      
                      {/* Animated Line */}
                      <motion.polyline 
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        points="0,35 15,28 30,30 45,18 60,22 80,12 100,5" 
                        fill="none" 
                        stroke="#2DB1A6" 
                        strokeWidth="3" 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      
                      {/* Data Points */}
                      {[
                        {x: 0, y: 35}, {x: 15, y: 28}, {x: 30, y: 30}, {x: 45, y: 18}, 
                        {x: 60, y: 22}, {x: 80, y: 12}, {x: 100, y: 5}
                      ].map((point, i) => (
                        <motion.circle 
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1 + (i * 0.1) }}
                          cx={point.x} 
                          cy={point.y} 
                          r="3" 
                          fill="white" 
                          stroke="#2DB1A6" 
                          strokeWidth="2" 
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-2">
                    <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
                  </div>
                </motion.div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 3) Time per Question */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4 shrink-0">
                      <Timer className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#2d3f47]">Time per Question</h4>
                      <p className="text-xs font-semibold text-gray-500 mt-0.5">Avg: 52s • Slow: Neuro, Pharma</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { label: "Cardio", width: "40%", val: "45s", color: "bg-primary" },
                      { label: "Neuro", width: "85%", val: "82s", color: "bg-orange-400" },
                      { label: "Pharma", width: "95%", val: "90s", color: "bg-red-400" }
                    ].map((bar, i) => (
                      <div key={i} className="flex items-center text-sm font-semibold">
                        <span className="w-14 text-gray-500">{bar.label}</span>
                        <div className="flex-1 h-3 bg-gray-100 rounded-full mx-3 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }} whileInView={{ width: bar.width }} transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full rounded-full ${bar.color}`}
                          ></motion.div>
                        </div>
                        <span className="w-8 text-right text-[#2d3f47]">{bar.val}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* 4) Difficulty Breakdown */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4 shrink-0">
                      <Layers className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#2d3f47]">Difficulty Breakdown</h4>
                      <p className="text-xs font-semibold text-gray-500 mt-0.5">Hard questions drive rank</p>
                    </div>
                  </div>
                  
                  <div className="flex h-5 w-full rounded-full overflow-hidden mb-3">
                     <motion.div initial={{ width: 0 }} whileInView={{ width: "50%" }} transition={{ duration: 1 }} className="bg-primary"></motion.div>
                     <motion.div initial={{ width: 0 }} whileInView={{ width: "33%" }} transition={{ duration: 1, delay: 0.2 }} className="bg-secondary"></motion.div>
                     <motion.div initial={{ width: 0 }} whileInView={{ width: "17%" }} transition={{ duration: 1, delay: 0.4 }} className="bg-red-400"></motion.div>
                  </div>
                  
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-primary mr-1.5"></div>Easy (50%)</span>
                    <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-secondary mr-1.5"></div>Med (33%)</span>
                    <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-red-400 mr-1.5"></div>Hard (17%)</span>
                  </div>
                </motion.div>
              </div>

              {/* Row 3: Mistake Bank (Desktop only optional, showing it as a full width card) */}
              <motion.div 
                 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
                 className="hidden md:flex bg-white rounded-2xl p-5 border border-gray-200 shadow-sm items-center justify-between hover:shadow-md transition-shadow"
              >
                 <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mr-4 shrink-0">
                      <AlertTriangle className="text-red-500" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2d3f47]">Mistake Bank Insights</h4>
                      <p className="text-sm font-medium text-gray-500">Repeated mistakes: 18 • Top topic: Cardio</p>
                    </div>
                 </div>
                 <button className="text-secondary font-bold text-sm hover:underline flex items-center">
                    Review Mistakes <ChevronRight size={16} className="ml-1" />
                 </button>
              </motion.div>

            </div>

            {/* RIGHT (35%): Features + CTA */}
            <div className="w-full lg:w-[35%] flex flex-col justify-center">
              
              {/* Stacked Feature Cards */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "Know Your Weak Topics",
                    desc: "Heatmap shows where you lose marks—by system & topic.",
                    metric: "Weak topics detected instantly",
                    icon: <Target size={20} className="text-primary" />
                  },
                  {
                    title: "Improve Faster",
                    desc: "Track accuracy + speed across weeks and mocks.",
                    metric: "Measure real improvement",
                    icon: <TrendingUp size={20} className="text-primary" />
                  },
                  {
                    title: "Personalized Revision Plan",
                    desc: "Get focused revision suggestions from your own performance.",
                    metric: "Study what matters next",
                    icon: <Lightbulb size={20} className="text-primary" />
                  }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + (i * 0.1) }}
                    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start mb-2">
                      <div className="p-2 bg-primary/5 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#2d3f47] text-lg">{feature.title}</h4>
                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                    <div className="mt-3 ml-14 flex items-center text-xs font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-md w-fit">
                      <CheckCircle2 size={12} className="mr-1.5" />
                      {feature.metric}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Short Bullet List */}
              <motion.ul 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}
                className="space-y-3 mb-8 pl-2"
              >
                {[
                  "Accuracy by topic & system",
                  "Time-per-question analysis",
                  "Mock exam trend tracking",
                  "Strength vs weakness map"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-sm font-semibold text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-3 shrink-0"></div>
                    {item}
                  </li>
                ))}
              </motion.ul>
              

            </div>

          </div>
        </div>
      </section>
      {/* SECTION 6: SOCIAL PROOF */}
      <section className="py-24 bg-primary/5 border-y border-primary/10 relative overflow-hidden mt-[-72px] mb-[-72px]">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[80px] -z-10"></div>
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-[80px] -z-10"></div>
        
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div {...fadeInUp} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Built for serious exam prep</h2>
            <p className="text-foreground/60 font-semibold tracking-wider text-sm uppercase flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="hidden sm:block h-px w-8 bg-gray-300"></span>
              Used by students preparing for FCPS, MBBS, USMLE, MRCP, AMC, NRE
              <span className="hidden sm:block h-px w-8 bg-gray-300"></span>
            </p>
          </motion.div>

          <div className="relative w-full overflow-hidden py-4 -mx-4 px-4">
            <motion.div 
              className="flex space-x-6 w-max"
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                duration: 40,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {/* Duplicate the array twice for seamless infinite scrolling */}
              {[...Array(2)].map((_, arrayIndex) => (
                <div key={arrayIndex} className="flex space-x-6">
                  {[
                    { 
                      quote: "Explanations are crisp and exam-focused. It cut my revision time in half.", 
                      exam: "FCPS Part 1 Candidate",
                      initials: "FC",
                      name: "Sarah Johnson",
                      color: "bg-teal-50 text-teal-700 ring-teal-100"
                    },
                    { 
                      quote: "Analytics helped me find weak topics I didn't even know I had. Extremely precise.", 
                      exam: "USMLE Step 1 Student",
                      initials: "US",
                      name: "Michael Chen",
                      color: "bg-orange-50 text-orange-700 ring-orange-100"
                    },
                    { 
                      quote: "Mock mode feels exactly like real exam pressure. Best practice interface I've used.", 
                      exam: "MRCP Candidate",
                      initials: "MR",
                      name: "Elena Rodriguez",
                      color: "bg-blue-50 text-blue-700 ring-blue-100"
                    },
                    { 
                      quote: "The AI topic boost gave me summaries that perfectly matched the real exam questions.", 
                      exam: "AMC Candidate",
                      initials: "AM",
                      name: "David Smith",
                      color: "bg-purple-50 text-purple-700 ring-purple-100"
                    },
                    { 
                      quote: "I've tried 4 different Q-banks and this is by far the most clinically accurate one.", 
                      exam: "MBBS Student",
                      initials: "MB",
                      name: "Aisha Patel",
                      color: "bg-rose-50 text-rose-700 ring-rose-100"
                    },
                    { 
                      quote: "The mistake bank feature is a lifesaver for the last 2 weeks of prep.", 
                      exam: "NRE Candidate",
                      initials: "NR",
                      name: "James Wilson",
                      color: "bg-indigo-50 text-indigo-700 ring-indigo-100"
                    },
                    { 
                      quote: "Topic-wise practice allowed me to master Cardiology before moving to Neuro.", 
                      exam: "USMLE Step 2 CS",
                      initials: "US",
                      name: "Hassan Ali",
                      color: "bg-emerald-50 text-emerald-700 ring-emerald-100"
                    },
                    { 
                      quote: "Absolutely worth the investment. I passed my exams on the first attempt.", 
                      exam: "FCPS Part 2 Candidate",
                      initials: "FC",
                      name: "Olivia Brown",
                      color: "bg-cyan-50 text-cyan-700 ring-cyan-100"
                    }
                  ].map((testimonial, i) => (
                    <div 
                      key={`${arrayIndex}-${i}`}
                      className="w-[350px] md:w-[400px] shrink-0 bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/40 border border-gray-100 text-left relative group hover:-translate-y-2 transition-transform duration-300"
                    >
                      <div className="relative z-10 h-full flex flex-col">
                        <div className="flex text-secondary mb-6">
                          {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" className="mr-1 drop-shadow-sm" />)}
                        </div>
                        
                        <p className="text-[15px] font-medium text-[#2d3f47] mb-8 leading-relaxed italic">
                          "{testimonial.quote}"
                        </p>
                        
                        <div className="flex items-center mt-auto pt-6 border-t border-gray-50">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4 ring-2 ${testimonial.color}`}>
                            {testimonial.initials}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-foreground">{testimonial.name}</h4>
                            <span className="text-xs font-semibold text-foreground/50">{testimonial.exam}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
            
            {/* Gradient overlays for smooth fading on edges */}
            <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-[#f2fafa] to-transparent z-20 pointer-events-none"></div>
            <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-[#f2fafa] to-transparent z-20 pointer-events-none"></div>
          </div>
        </div>
      </section>
      {/* SECTION: OUR TEAM */}
      <section id="team" className="py-24 bg-gray-50/50 relative mt-[-60px] mb-[-60px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-6">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-4 text-[#2d3f47]">Meet the Team</h2>
            <p className="text-lg text-[#2d3f47]/60 leading-relaxed">
              Built by doctors and technologists focused on exam realism, accuracy, and outcomes.
            </p>
          </motion.div>

          {/* Credibility Strip */}
          <motion.div {...fadeInUp} className="flex flex-wrap justify-center gap-3 mb-16">
            {["Clinically Reviewed", "Exam-Focused", "High-Yield Notes", "Analytics Driven"].map((badge, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full bg-white text-primary border border-primary/20 text-xs font-bold shadow-sm">
                {badge}
              </span>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Clinical Lead",
                role: "Clinical & Content Review",
                badge: "Clinical Lead",
                desc: "Ensures every MCQ explanation is exam-aligned and clinically accurate.",
                tags: ["Content Quality", "High-Yield", "Guidelines"],
                initials: "CL"
              },
              {
                name: "Product & UX Lead",
                role: "Learning Experience Design",
                badge: "UX Lead",
                desc: "Designs a distraction-free exam interface and smooth revision workflows.",
                tags: ["Student UX", "Exam UI", "Retention"],
                initials: "UX"
              },
              {
                name: "Engineering Lead",
                role: "Platform & Analytics",
                badge: "Tech Lead",
                desc: "Builds fast performance tracking, smart analytics, and reliable exam modes.",
                tags: ["Analytics", "Performance", "Scalability"],
                initials: "EL"
              }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group relative"
              >
                {/* Top accent line */}
                <div className="h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent"></div>
                
                <div className="p-7">
                  {/* Top row: Avatar + Badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-full border-2 border-primary/30 flex items-center justify-center font-heading font-bold text-primary text-lg bg-primary/5 group-hover:border-primary/60 transition-colors">
                      {member.initials}
                    </div>
                    <span className="text-[10px] font-extrabold bg-primary/10 text-primary px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {member.badge}
                    </span>
                  </div>

                  {/* Name + Role */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-[#2d3f47] mb-1 flex items-center">
                      {member.name}
                      <div className="w-2 h-2 rounded-full bg-secondary ml-2"></div>
                    </h3>
                    <p className="text-secondary font-semibold text-sm">{member.role}</p>
                  </div>

                  {/* Bio */}
                  <p className="text-[#2d3f47]/65 text-sm leading-relaxed mb-5">{member.desc}</p>

                  {/* Focus Tags */}
                  <div className="flex flex-wrap gap-2">
                    {member.tags.map((tag, j) => (
                      <span key={j} className="text-[11px] font-semibold text-[#2d3f47]/50 bg-gray-100 px-3 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      {/* SECTION 7: PRICING */}
      <section id="pricing" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Simple plans for every student</h2>
            <p className="text-lg text-foreground/60">Choose the duration that fits your exam timeline.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {[
              { title: "3 MONTH PLAN", subtitle: "Quick Prep", highlight: false },
              { title: "6 MONTH PLAN", subtitle: "Standard Prep", highlight: true },
              { title: "1 YEAR PLAN", subtitle: "Most Complete", highlight: false },
            ].map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col bg-white rounded-3xl p-8 border-2 transition-all ${plan.highlight ? 'border-primary shadow-xl scale-105 z-10' : 'border-gray-100 shadow-sm hover:border-gray-200'}`}
                data-testid={`card-pricing-${i}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                    Best Value
                  </div>
                )}
                
                <div className="text-center mb-8 border-b border-gray-100 pb-8">
                  <h3 className="font-heading font-extrabold text-2xl text-foreground">{plan.title}</h3>
                  <p className="text-foreground/60 text-sm font-medium mt-1">{plan.subtitle}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Full access to MCQs (exam-specific)",
                    "High-yield notes",
                    "AI topic notes",
                    "Mock exams + modes",
                    "Analytics dashboard",
                    "Bookmarks + mistake bank"
                  ].map((feature, j) => (
                    <li key={j} className="flex items-start text-sm font-medium text-foreground/80">
                      <CheckCircle2 size={18} className="text-primary mr-3 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20' : 'border-2 border-primary/20 text-primary hover:border-primary hover:bg-primary/5'}`}
                  data-testid={`btn-choose-plan-${i}`}
                >
                  Choose {plan.title.split(' ')[0]} Months
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-10 text-sm font-medium text-foreground/50">
            Cancel anytime. Upgrade anytime.
          </div>
        </div>
      </section>
      {/* SECTION 8: FAQs + CONTACT */}
      <section id="faqs" className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-4 text-[#2d3f47]">Frequently Asked Questions</h2>
            <p className="text-[#2d3f47]/60">Everything you need to know about SYAN EXAMS.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* LEFT: Contact Us Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent"></div>
                <div className="p-7">
                  <h3 className="text-2xl font-heading font-extrabold text-[#2d3f47] mb-2">Contact Us</h3>
                  <p className="text-sm text-[#2d3f47]/60 leading-relaxed mb-6">
                    Need help choosing a plan or want institutional access? Message us and we'll respond quickly.
                  </p>

                  {/* Contact Options */}
                  <div className="space-y-4 mb-8">
                    {[
                      { icon: <MessageSquare size={18} className="text-primary" />, label: "Chat on WhatsApp", value: "" },
                      { icon: <Mail size={18} className="text-primary" />, label: "Email", value: "support@syaanexams.com" },
                      { icon: <Clock3 size={18} className="text-primary" />, label: "Office Hours", value: "Mon–Sat • 10 AM – 8 PM (PKT)" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mr-3 shrink-0">{item.icon}</div>
                        <div>
                          <p className="text-xs font-bold text-[#2d3f47]/50 uppercase tracking-wider">{item.label}</p>
                          {item.value && <p className="text-sm font-semibold text-[#2d3f47]">{item.value}</p>}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Contact Form */}
                  <div className="space-y-3 mb-6">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-[#2d3f47] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      data-testid="input-contact-name"
                    />
                    <input 
                      type="text" 
                      placeholder="Email or WhatsApp Number" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-[#2d3f47] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      data-testid="input-contact-email"
                    />
                    <textarea 
                      placeholder="Message" 
                      rows={3} 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-[#2d3f47] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                      data-testid="input-contact-message"
                    ></textarea>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 mb-4">
                    <button className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-secondary text-white font-bold text-sm hover:bg-[#E57519] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5" data-testid="btn-send-message">
                      <Send size={16} /> Send Message
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-2 border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-all" data-testid="btn-whatsapp">
                      <MessageSquare size={16} /> WhatsApp
                    </button>
                  </div>

                  <p className="text-[11px] font-semibold text-gray-400 text-center">Usually replies within 24 hours.</p>

                  {/* Help Chips */}
                  <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-gray-100">
                    {["Pricing Help", "Supported Exams", "Notes & AI"].map((chip, i) => (
                      <button key={i} className="text-[11px] font-bold text-primary bg-primary/5 border border-primary/15 px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors">
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: FAQs Accordion */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="bg-white rounded-2xl p-4 md:p-8 border border-gray-100 shadow-sm">
                <Accordion type="single" collapsible className="w-full">
                  {[
                    { q: "Which exams do you support?", a: "We currently support targeted preparation for FCPS, MBBS, USMLE, MRCP, AMC, and NRE with specific patterns for each." },
                    { q: "Do I get explanations for every MCQ?", a: "Yes, every single question features a detailed, step-by-step explanation detailing why the correct answer is right, and why the others are wrong." },
                    { q: "Are notes included in all plans?", a: "Yes! High-yield notes and AI-assisted topic notes are included across all subscription durations." },
                    { q: "What is AI Topic Notes?", a: "Our AI processes vast amounts of medical literature to provide you with concise, easy-to-read, and highly testable bullet points for rapid revision." },
                    { q: "Can I practice by topic and difficulty?", a: "Absolutely. You can filter questions by system, module, or specific topic, and choose between Beginner, Intermediate, or Advanced difficulty levels." },
                    { q: "Do you have full-length mock exams?", a: "Yes, our 'Timed Mock Exam' mode simulates the exact format, timer, and pressure of the real exams." },
                    { q: "How do analytics help me improve?", a: "Our analytics track your accuracy over time, identify your weakest subjects in a heatmap, and suggest specifically what you should revise next." },
                  ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 last:border-0">
                      <AccordionTrigger className="text-left font-semibold text-[#2d3f47] hover:text-primary transition-colors py-5 text-[15px]">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[#2d3f47]/65 leading-relaxed pb-5 text-sm">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* SECTION 9: FOOTER */}
      <footer className="bg-foreground text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
            
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-primary">SYAN</span>
                <span className="font-heading font-extrabold text-2xl tracking-tight text-white ml-1">EXAMS</span>
                <div className="w-2 h-2 rounded-full bg-secondary ml-1 mt-3"></div>
              </div>
              <p className="text-white/60 text-lg mb-6">Practice. Learn. Improve.</p>
              <div className="flex space-x-4">
                <Link href="/login">
                  <a className="text-sm font-semibold text-white px-6 py-2.5 rounded-full border border-white/20 hover:bg-white/10 transition-all">
                    Login
                  </a>
                </Link>
                <Link href="/start">
                  <a className="text-sm font-semibold text-white bg-secondary px-6 py-2.5 rounded-full hover:bg-secondary/90 transition-all">
                    Start Free
                  </a>
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Product</h4>
              <ul className="space-y-3">
                {['Features', 'Exam Modes', 'Notes', 'Analytics', 'Pricing'].map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollTo(item.toLowerCase().split(' ')[0])} className="text-white/60 hover:text-primary transition-colors text-sm">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Support & Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm">Contact Us</a></li>
                <li><button onClick={() => scrollTo('faqs')} className="text-white/60 hover:text-primary transition-colors text-sm">FAQs</button></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              </ul>
            </div>

          </div>
          
          <div className="text-center text-white/40 text-sm">
            &copy; {new Date().getFullYear()} SYAN EXAMS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
