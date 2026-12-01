import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Menu,
  X,
  Presentation,
  ExternalLink,
  Settings,
  Cpu,
  Wifi,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Layers,
  HardDrive,
  BookOpen,
  ArrowRight,
  Radio,
  Database,
  FileText,
  ArrowUp,
  Users,
  Award,
  GraduationCap,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import {
  NAV_ITEMS,
  SOURCE_DOCUMENTATION_NOTICE,
  PROJECT_CREATORS,
  PROJECT_MENTOR,
  PROJECT_CREDITS,
  PROJECT_OVERVIEW,
  HARDWARE_COMPONENTS,
  SOFTWARE_TECH_STACK,
  API_ENDPOINTS,
  GOOGLE_SHEETS_ILLUSTRATIVE_DATA,
  GOOGLE_APPS_SCRIPT_CODE,
  TEST_CASES,
  TROUBLESHOOTING_ROWS,
  APPLICATIONS_LIST,
  FUTURE_SCOPE_LIST,
  FAQ_ITEMS,
  GPIO_PIN_TABLE,
} from './data/projectData';
import type { NavSectionId } from './types/documentation';
import {
  RealDiagramSpotlight,
  RealComponentCrop,
  REAL_CIRCUIT_DIAGRAM_PATH,
  REAL_PDF_REPORT_PATH,
} from './components/RealDiagramSpotlight';
import { CircuitViewer } from './components/CircuitViewer';
import { WorkingFlowchart } from './components/WorkingFlowchart';
import { TouchCheckInSim } from './components/TouchCheckInSim';
import { CodeExplainer } from './components/CodeExplainer';
import { ArchitectureDiagrams } from './components/ArchitectureDiagrams';
import { PresentationMode } from './components/PresentationMode';
import { DashboardConfigModal } from './components/DashboardConfigModal';
import { DocumentationHub } from './components/DocumentationHub';
import { FloatingHardwareStage } from './components/FloatingHardwareStage';

const DASHBOARD_URL_STORAGE_KEY = 'rfid_attendance_live_dashboard_url';

const sectionReveal = {
  initial: { opacity: 0, y: 28, scale: 0.985, filter: 'blur(4px)' },
  whileInView: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.01 },
  transition: { duration: 0.56, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComponentId, setSelectedComponentId] = useState(HARDWARE_COMPONENTS[0].id);
  const [selectedEndpointPath, setSelectedEndpointPath] = useState(API_ENDPOINTS[0].path);
  const [faqCategory, setFaqCategory] = useState<string>('All');
  const [openFaqIds, setOpenFaqIds] = useState<number[]>([1]);
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);
  const [dashboardUrl, setDashboardUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(DASHBOARD_URL_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowFloatingDock(latest > 420);
  });

  const handleSaveDashboardUrl = (url: string) => {
    setDashboardUrl(url);
    try {
      if (url) {
        localStorage.setItem(DASHBOARD_URL_STORAGE_KEY, url);
      } else {
        localStorage.removeItem(DASHBOARD_URL_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenLiveDashboard = () => {
    if (dashboardUrl) {
      window.open(dashboardUrl, '_blank', 'noopener,noreferrer');
    } else {
      setDashboardModalOpen(true);
    }
  };

  const scrollToSection = (id: NavSectionId | string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const handleJumpToComponent = (componentId: string) => {
    setSelectedComponentId(componentId);
    scrollToSection('components');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results: { title: string; category: string; targetId: string; onSelect?: () => void }[] = [];

    NAV_ITEMS.forEach((item) => {
      if (item.label.toLowerCase().includes(q)) {
        results.push({ title: item.label, category: 'Section', targetId: item.id });
      }
    });

    HARDWARE_COMPONENTS.forEach((comp) => {
      if (
        comp.name.toLowerCase().includes(q) ||
        comp.gpioSummary.toLowerCase().includes(q) ||
        comp.protocol.toLowerCase().includes(q)
      ) {
        results.push({
          title: `${comp.shortName} (${comp.gpioSummary})`,
          category: 'Hardware',
          targetId: 'components',
          onSelect: () => setSelectedComponentId(comp.id),
        });
      }
    });

    GPIO_PIN_TABLE.forEach((row) => {
      if (
        row.esp32Gpio.toLowerCase().includes(q) ||
        row.modulePin.toLowerCase().includes(q) ||
        row.module.toLowerCase().includes(q)
      ) {
        results.push({
          title: `${row.module} ${row.modulePin} → ${row.esp32Gpio}`,
          category: 'GPIO Pinout',
          targetId: 'circuit-gpio-table',
        });
      }
    });

    API_ENDPOINTS.forEach((ep) => {
      if (ep.path.toLowerCase().includes(q) || ep.purpose.toLowerCase().includes(q)) {
        results.push({
          title: `${ep.method} ${ep.path}`,
          category: 'API Endpoint',
          targetId: 'web-architecture',
          onSelect: () => setSelectedEndpointPath(ep.path),
        });
      }
    });

    FAQ_ITEMS.forEach((faq) => {
      if (faq.question.toLowerCase().includes(q) || faq.simpleAnswer.toLowerCase().includes(q)) {
        results.push({
          title: faq.question,
          category: 'FAQ',
          targetId: 'faq',
          onSelect: () => {
            setFaqCategory('All');
            setOpenFaqIds((prev) => (prev.includes(faq.id) ? prev : [...prev, faq.id]));
          },
        });
      }
    });

    PROJECT_CREATORS.forEach((creator) => {
      if (
        creator.name.toLowerCase().includes(q) ||
        creator.role.toLowerCase().includes(q) ||
        creator.focus.toLowerCase().includes(q) ||
        'creators'.includes(q) ||
        'team'.includes(q) ||
        'credits'.includes(q)
      ) {
        results.push({
          title: `${creator.name} — ${creator.role}`,
          category: 'Project Team',
          targetId: 'creators',
        });
      }
    });

    if (
      PROJECT_MENTOR.name.toLowerCase().includes(q) ||
      PROJECT_MENTOR.role.toLowerCase().includes(q) ||
      'guide'.includes(q) ||
      'contributor'.includes(q) ||
      'mentor'.includes(q) ||
      'trainer'.includes(q) ||
      'team'.includes(q) ||
      'credits'.includes(q)
    ) {
      results.push({
        title: `${PROJECT_MENTOR.name} — ${PROJECT_MENTOR.role}`,
        category: 'Guide & Contributor',
        targetId: 'project-mentor',
      });
    }

    return results.slice(0, 12);
  }, [searchQuery]);

  const selectedComponent =
    HARDWARE_COMPONENTS.find((c) => c.id === selectedComponentId) ?? HARDWARE_COMPONENTS[0];
  const selectedEndpoint =
    API_ENDPOINTS.find((e) => e.path === selectedEndpointPath) ?? API_ENDPOINTS[0];

  const faqCategories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];
  const filteredFaqs =
    faqCategory === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === faqCategory);

  const toggleFaq = (id: number) => {
    setOpenFaqIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-zinc-100 flex flex-col relative overflow-x-clip">
        {/* Ambient drifting electric-green, pink & cosmic-orange glow layer (visible behind frosted glass) */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden no-print">
          <div className="animate-ambient-float absolute -top-28 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#00E676]/18 blur-3xl" />
          <div
            className="animate-ambient-float absolute top-1/3 left-1/3 h-[24rem] w-[24rem] rounded-full bg-[#FF4D9D]/15 blur-3xl"
            style={{ animationDelay: '-3s' }}
          />
          <div
            className="animate-ambient-float absolute top-1/4 -right-28 h-[32rem] w-[32rem] rounded-full bg-[#FF6B1A]/18 blur-3xl"
            style={{ animationDelay: '-6s' }}
          />
          <div
            className="animate-ambient-float absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#00E676]/14 blur-3xl"
            style={{ animationDelay: '-9s' }}
          />
        </div>

        {/* 3-Zone Top Bar Contract (Frosted Glass Header) */}
        <header className="sticky top-0 z-40 border-b border-white/12 bg-gradient-to-r from-[#060D09]/70 via-[#070B08]/65 to-[#120905]/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] no-print">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            <div className="flex items-center gap-3 shrink-0">
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label="Toggle documentation navigation"
                className="lg:hidden rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:bg-zinc-900"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.button>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="font-display text-base sm:text-lg font-bold tracking-tight bg-gradient-to-r from-[#34F585] via-zinc-100 to-orange-400 bg-clip-text text-transparent animate-gradient-text whitespace-nowrap shrink-0"
              >
                RFID Smart Attendance
              </a>
            </div>

            <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-zinc-300">
              <button
                type="button"
                onClick={() => scrollToSection('overview')}
                className="hover:text-[#34F585] transition-colors whitespace-nowrap shrink-0"
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('circuit')}
                className="hover:text-[#34F585] transition-colors whitespace-nowrap shrink-0"
              >
                Hardware &amp; Circuit
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('firmware')}
                className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
              >
                Firmware &amp; Code
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('google-sheets')}
                className="hover:text-[#34F585] transition-colors whitespace-nowrap shrink-0"
              >
                Cloud &amp; API
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
              >
                Testing &amp; FAQ
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('creators')}
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Project Team
              </button>
            </nav>

            <div className="flex items-center shrink-0">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setPresentationOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E676] to-[#FF6B1A] px-4 py-2 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#FF8540] transition-all whitespace-nowrap shrink-0"
              >
                <Presentation className="h-3.5 w-3.5" />
                Presentation Mode
              </motion.button>
            </div>
          </div>

          {/* Scroll Reading Progress Bar */}
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-[2px] w-full bg-gradient-to-r from-[#00E676] via-[#84CC16] to-[#FF6B1A]"
          />
        </header>

        <div className="max-w-[1440px] w-full mx-auto flex-1 flex items-start relative">
          {/* Sticky Searchable Frosted-Glass Sidebar */}
          <aside
            className={`${
              mobileMenuOpen ? 'fixed inset-y-16 left-0 z-30 block w-72 bg-[#060907]/90 backdrop-blur-2xl shadow-2xl' : 'hidden'
            } lg:sticky lg:top-16 lg:block lg:w-64 shrink-0 border-r border-white/10 bg-[#050806]/55 backdrop-blur-xl h-[calc(100vh-4rem)] overflow-y-auto p-4 space-y-5 no-print`}
          >
            <div className="space-y-2">
              <label htmlFor="doc-search" className="text-xs font-semibold text-zinc-400 block">
                Search Documentation
              </label>
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="doc-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="GPIO 5, RC522, LockService..."
                  className="w-full rounded-lg border border-zinc-800 bg-[#050706] pl-8 pr-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#00E676] focus:outline-none transition-colors"
                />
              </div>

              <AnimatePresence>
                {searchQuery.trim() && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="rounded-lg border border-zinc-800 bg-[#080B09] max-h-60 overflow-y-auto divide-y divide-zinc-800/80"
                  >
                    {searchResults.length === 0 ? (
                      <div className="p-3 text-xs text-zinc-500">No matching topic found.</div>
                    ) : (
                      searchResults.map((res, idx) => (
                        <button
                          key={`${res.targetId}-${idx}`}
                          type="button"
                          onClick={() => {
                            res.onSelect?.();
                            scrollToSection(res.targetId);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-zinc-900 transition-colors"
                        >
                          <div className="text-[10px] font-mono text-orange-400">{res.category}</div>
                          <div className="text-xs text-zinc-100 leading-snug">{res.title}</div>
                        </button>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav aria-label="Documentation Table of Contents" className="space-y-1">
              <div className="text-xs font-semibold text-zinc-400 px-2 pb-1">Table of Contents</div>
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`relative w-full text-left rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors flex items-center justify-between ${
                        active
                          ? 'text-[#34F585] border border-[#00E676]/40'
                          : 'text-zinc-400 hover:bg-zinc-900/70 hover:text-zinc-100 border border-transparent'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebarActiveSection"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E676]/18 to-orange-500/12 pointer-events-none"
                        />
                      )}
                      <span className="relative z-10 truncate">{item.label}</span>
                    </button>
                    <AnimatePresence>
                      {item.subsections && active && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="ml-3 mt-1 space-y-0.5 border-l border-zinc-800 pl-2.5 overflow-hidden"
                        >
                          {item.subsections.map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => scrollToSection(sub.id)}
                              className="block w-full text-left py-1 text-[11px] text-zinc-400 hover:text-orange-300 transition-colors"
                            >
                              {sub.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="border-t border-zinc-800 pt-4 space-y-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleOpenLiveDashboard}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-orange-500/45 bg-orange-500/12 px-3 py-2 text-xs font-medium text-orange-300 hover:bg-orange-500/22 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Dashboard
              </motion.button>
              <button
                type="button"
                onClick={() => setDashboardModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 hover:text-zinc-200 py-1 transition-colors"
              >
                <Settings className="h-3 w-3" />
                {dashboardUrl ? 'Edit Dashboard URL' : 'Configure Dashboard URL'}
              </button>
              <a
                href={REAL_PDF_REPORT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 hover:text-[#34F585] py-1 transition-colors"
              >
                <FileText className="h-3 w-3" />
                Open 20-Page PDF Report
              </a>
            </div>
          </aside>

          {/* Main Content Column */}
          <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-20">
            {/* =========================================================
                1. HERO & HOME SECTION (WITH ACTUAL CIRCUIT DIAGRAM)
               ========================================================= */}
            <section id="home" className="scroll-mt-24 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.985, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] as const }}
                className="rounded-2xl border border-white/14 tech-grid-bg glass-sheen-auto p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="xl:col-span-6 space-y-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="text-cyan-300 font-medium">
                        Developed by Himnesh Yadav &amp; Shourya Singh Rajput
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>ESP32 Dual-Core 240 MHz</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-orange-300">13.56 MHz MFRC522</span>
                      <span aria-hidden="true">·</span>
                      <span>Google Sheets Sync</span>
                    </div>

                    <div className="space-y-3">
                      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-[#34F585] via-white to-orange-400 bg-clip-text text-transparent animate-gradient-text leading-[1.1] max-w-2xl text-balance">
                        RFID SMART ATTENDANCE SYSTEM
                      </h1>
                      <p className="text-base sm:text-lg text-zinc-200 max-w-2xl leading-relaxed">
                        An ESP32-Based IoT Attendance Automation System with Web Dashboard and Google Sheets Integration.
                      </p>
                    </div>

                    {/* Balanced Hero Project Team Attribution (Both Student Developers + Compact Guide & Contributor Line) */}
                    <div className="rounded-xl border border-cyan-400/25 glass-surface glass-sheen p-4 space-y-2.5 max-w-2xl">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="rounded-lg border border-cyan-400/45 bg-gradient-to-r from-cyan-500/12 via-blue-600/8 to-slate-900/60 px-3.5 py-2.5 flex items-center gap-3">
                          <span className="h-8 w-8 rounded-lg bg-cyan-400/15 border border-cyan-400/55 flex items-center justify-center font-mono text-xs font-bold text-cyan-300 shrink-0">
                            HY
                          </span>
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 truncate">
                              Project Developer
                            </div>
                            <div className="text-sm font-bold text-white truncate">
                              Himnesh Yadav
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-blue-400/45 bg-gradient-to-r from-blue-600/12 via-cyan-500/8 to-slate-900/60 px-3.5 py-2.5 flex items-center gap-3">
                          <span className="h-8 w-8 rounded-lg bg-blue-500/15 border border-blue-400/55 flex items-center justify-center font-mono text-xs font-bold text-sky-300 shrink-0">
                            SSR
                          </span>
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300 truncate">
                              Project Developer
                            </div>
                            <div className="text-sm font-bold text-white truncate">
                              Shourya Singh Rajput
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-md border border-white/10 bg-black/35 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-zinc-400">
                          Technical Guide &amp; Project Contributor:
                        </span>
                        <span className="font-medium text-zinc-200">Aditya Jain</span>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
                      Complete interactive technical documentation backed by the attached 20-page Engineering Report (Hardware v1.0) and Master Electrical Wiring Schematic. Designed for robotics exhibition visitors, educators, and technical judges.
                    </p>

                    {/* Animated IoT Signal Link Strip */}
                    <div className="rounded-xl border border-white/12 glass-surface px-4 py-3 flex items-center justify-between gap-2 overflow-x-auto">
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="relative flex h-6 w-6 items-center justify-center">
                          <span className="animate-rf-ripple absolute inset-0 rounded-full border border-[#00E676]" />
                          <Radio className="h-3.5 w-3.5 text-[#34F585]" />
                        </span>
                        <span className="font-mono text-[11px] text-zinc-200">13.56 MHz RFID</span>
                      </div>

                      <svg className="h-3 w-12 shrink-0" viewBox="0 0 48 12" aria-hidden="true">
                        <path d="M0 6 H48" stroke="#00E676" strokeWidth="2" className="animate-packet-flow" />
                      </svg>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <Cpu className="h-3.5 w-3.5 text-orange-400" />
                        <span className="font-mono text-[11px] text-zinc-200">ESP32</span>
                      </div>

                      <svg className="h-3 w-12 shrink-0" viewBox="0 0 48 12" aria-hidden="true">
                        <path d="M0 6 H48" stroke="#FF6B1A" strokeWidth="2" className="animate-packet-flow" />
                      </svg>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <Wifi className="h-3.5 w-3.5 text-[#34F585]" />
                        <span className="font-mono text-[11px] text-zinc-200">Google Sheets</span>
                      </div>
                    </div>

                    {/* 5 Required Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => scrollToSection('overview')}
                        className="rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-4 py-2.5 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] transition-all whitespace-nowrap shrink-0"
                      >
                        Explore Project
                      </motion.button>
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => scrollToSection('circuit')}
                        className="rounded-lg border border-zinc-700 bg-[#050706] px-4 py-2.5 text-xs font-medium text-zinc-100 hover:border-[#00E676] transition-colors whitespace-nowrap shrink-0"
                      >
                        Explore Circuit
                      </motion.button>
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => scrollToSection('working')}
                        className="rounded-lg border border-zinc-700 bg-[#050706] px-4 py-2.5 text-xs font-medium text-zinc-100 hover:border-orange-500 transition-colors whitespace-nowrap shrink-0"
                      >
                        Understand Working
                      </motion.button>
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => scrollToSection('firmware')}
                        className="rounded-lg border border-zinc-700 bg-[#050706] px-4 py-2.5 text-xs font-medium text-zinc-100 hover:border-[#00E676] transition-colors whitespace-nowrap shrink-0"
                      >
                        Explore Firmware
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={handleOpenLiveDashboard}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/50 bg-orange-500/15 px-4 py-2.5 text-xs font-semibold text-orange-300 hover:bg-orange-500/25 transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        View Live Dashboard
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Actual Uploaded Circuit Diagram Image with 3D Floating/Rotating ESP32 & Satellites */}
                  <motion.div
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.14 }}
                    className="xl:col-span-6 space-y-3.5 perspective-stage"
                  >
                    {/* Floating & Rotating Quick-Inspect Module Chips above schematic */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      {[
                        { id: 'esp32', label: 'ESP32 MCU', delay: '0s', cls: 'animate-float-rotate-a', color: 'border-[#00E676]/60 text-[#34F585] hover:border-[#00E676]' },
                        { id: 'rc522', label: 'RC522 13.56 MHz', delay: '-1.2s', cls: 'animate-float-rotate-b', color: 'border-pink-400/60 text-pink-300 hover:border-pink-400' },
                        { id: 'ttp223', label: 'TTP223 Touch', delay: '-2.1s', cls: 'animate-float-rotate-a', color: 'border-orange-500/60 text-orange-300 hover:border-orange-400' },
                        { id: 'lcd', label: '16x2 I2C LCD', delay: '-3.0s', cls: 'animate-float-rotate-b', color: 'border-pink-400/60 text-pink-300 hover:border-pink-400' },
                      ].map((sat) => (
                        <div key={sat.id} className={sat.cls} style={{ animationDelay: sat.delay }}>
                          <motion.button
                            type="button"
                            whileHover={{ y: -5, scale: 1.07 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleJumpToComponent(sat.id)}
                            className={`rounded-lg border ${sat.color} glass-surface glass-sheen px-2.5 py-1.5 font-mono text-[11px] transition-colors whitespace-nowrap`}
                          >
                            {sat.label}
                          </motion.button>
                        </div>
                      ))}
                    </div>

                    <div className="relative">
                      {/* Floating & Rotating Mini Real ESP32 Board Overlay Badge on Desktop */}
                      <div className="hidden sm:block absolute -top-3 -right-2 z-20 w-36 animate-float-rotate-3d">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleJumpToComponent('esp32')}
                          aria-label="Inspect ESP32-WROOM-32 details"
                          className="w-full rounded-xl border border-[#00E676]/65 glass-surface p-1.5 shadow-[0_14px_34px_rgba(0,230,118,0.28)] cursor-pointer"
                        >
                          <div className="rounded-lg bg-white/95 p-1 overflow-hidden">
                            <RealComponentCrop
                              region={{ left: 32, top: 11, width: 37, height: 39 }}
                              alt="Floating rotating ESP32 module"
                              className="w-full"
                            />
                          </div>
                          <div className="mt-1 font-mono text-[9px] text-[#34F585] text-center">
                            ESP32 · 240 MHz
                          </div>
                        </motion.button>
                      </div>

                      <div className="animate-float-slow">
                        <motion.div
                          whileHover={{ y: -5, scale: 1.015 }}
                          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                          className="rounded-xl border border-white/16 glass-surface glass-sheen p-3 shadow-[0_22px_54px_rgba(255,77,157,0.12)] space-y-2.5"
                        >
                          <img
                            src={REAL_CIRCUIT_DIAGRAM_PATH}
                            alt="Master Electrical Wiring Schematic for ESP32 RFID Attendance System"
                            referrerPolicy="no-referrer"
                            className="w-full h-auto rounded-lg"
                          />
                          <div className="rounded-lg border border-white/10 bg-black/35 backdrop-blur-md px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-zinc-200">
                            <span className="text-[#34F585]">VSPI 4 MHz · I2C 0x27</span>
                            <span className="text-zinc-500">|</span>
                            <span className="text-pink-300">TTP223 250 ms Guard</span>
                            <span className="text-zinc-500">|</span>
                            <span className="text-orange-300">&lt;120 ms Response</span>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 px-1">
                      <span>Actual Master Hardware Schematic (Report Figure 2.1, Page 3)</span>
                      <button
                        type="button"
                        onClick={() => scrollToSection('circuit')}
                        className="text-[#34F585] hover:text-emerald-300 font-medium transition-colors"
                      >
                        Inspect Interactive Zoom Viewer →
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Interactive Floating Hardware Constellation */}
              <FloatingHardwareStage onSelectComponent={handleJumpToComponent} />

              {/* Primary Source Transparency Banner */}
              <motion.div
                {...sectionReveal}
                className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldAlert className="h-4 w-4 text-orange-400 shrink-0" />
                  <span>{SOURCE_DOCUMENTATION_NOTICE.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {SOURCE_DOCUMENTATION_NOTICE.summary}{' '}
                  <span className="text-zinc-400">{SOURCE_DOCUMENTATION_NOTICE.unbundledNotice}</span>
                </p>
              </motion.div>

              {/* Hardware, Software & Demo Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Cpu,
                    iconColor: 'text-[#00E676]',
                    title: 'Hardware & Enclosure',
                    text: 'ESP32-WROOM-32 (30-pin), MFRC522 13.56 MHz VSPI reader, TTP223 touch sensor, 16x2 I2C LCD (0x27), Green/Red LEDs with 220R resistors, 85 dBA active buzzer, and PETG enclosure with 1.2 mm RF tap pocket (Report Pages 2–9).',
                    cta: 'Inspect 10 Components',
                    target: 'components',
                    ctaColor: 'text-[#34F585] hover:text-emerald-300',
                  },
                  {
                    icon: Wifi,
                    iconColor: 'text-pink-400',
                    title: 'Dual-Core & Cloud Sync',
                    text: 'Core 1 handles real-time SPI/I2C/GPIO (<120 ms response) while Core 0 manages gzipped WebServer (:80), LittleFS offline queue, and LockService-synchronized Google Apps Script ingestion (Report Pages 1, 10–19).',
                    cta: 'Read Verbatim Firmware',
                    target: 'firmware',
                    ctaColor: 'text-pink-300 hover:text-pink-200',
                  },
                  {
                    icon: Radio,
                    iconColor: 'text-orange-400',
                    title: 'Exhibition Demo & Report',
                    text: 'Demonstrate Check-In/Out TTP223 toggling, inspect the 12-stage execution pipeline, launch 12-slide Presentation Mode, or view the attached 20-page PDF report directly.',
                    cta: 'Try Interactive Simulator',
                    target: 'checkin-checkout',
                    ctaColor: 'text-orange-300 hover:text-orange-200',
                  },
                ].map((card, idx) => {
                  const CardIcon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className={idx === 1 ? 'animate-float-reverse' : 'animate-float-slow'}
                      style={{ animationDelay: `${idx * -1.4}s` }}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.05 }}
                        transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="h-full rounded-xl border border-white/12 glass-surface glass-sheen p-6 space-y-3 transition-colors hover:border-[#00E676]/55"
                      >
                        <div className="animate-float-medium inline-flex">
                          <CardIcon className={`h-5 w-5 ${card.iconColor}`} />
                        </div>
                        <h2 className="text-lg font-semibold text-white">{card.title}</h2>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{card.text}</p>
                        <button
                          type="button"
                          onClick={() => scrollToSection(card.target)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${card.ctaColor} transition-colors`}
                        >
                          {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* =========================================================
                2. PROJECT OVERVIEW
               ========================================================= */}
            <motion.section id="overview" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-cyan-400 mb-1">01. Project Foundations &amp; Development Team (Report Pages 1–2, 20)</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Project Overview</h2>
                </div>
                <div className="rounded-lg border border-cyan-400/25 glass-surface px-3.5 py-2 text-xs flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-zinc-400">Developers:</span>
                  <span className="font-semibold text-cyan-300">Himnesh Yadav</span>
                  <span className="text-zinc-500">&amp;</span>
                  <span className="font-semibold text-sky-300">Shourya Singh Rajput</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">Guide &amp; Contributor:</span>
                  <span className="font-medium text-zinc-300">Aditya Jain</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-[#00E676]/25 glass-surface glass-sheen p-6 space-y-3">
                  <h3 className="text-base font-semibold text-[#34F585]">What Is an RFID Attendance System?</h3>
                  <p className="text-sm text-zinc-200 leading-relaxed">
                    {PROJECT_OVERVIEW.whatIsRfidAttendance.simple}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {PROJECT_OVERVIEW.whatIsRfidAttendance.technical}
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-pink-500/25 glass-surface glass-sheen p-6 space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-pink-300 mb-1.5">Problem Statement</h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {PROJECT_OVERVIEW.problemStatement}
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <h3 className="text-base font-semibold text-[#34F585] mb-1.5">Proposed Solution</h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {PROJECT_OVERVIEW.proposedSolution}
                    </p>
                  </div>
                </motion.div>
              </div>

              <div id="overview-comparison" className="space-y-3">
                <h3 className="text-lg font-semibold text-white">
                  Manual Attendance vs. RFID-Based Automated Attendance
                </h3>
                <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-400">
                      <tr>
                        <th className="py-3 px-4">Criterion</th>
                        <th className="py-3 px-4 text-pink-300">Traditional Manual Attendance</th>
                        <th className="py-3 px-4 text-[#34F585]">RFID Smart Attendance System</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {PROJECT_OVERVIEW.manualVsRfid.map((row) => (
                        <tr key={row.criterion} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 px-4 font-semibold text-zinc-100">{row.criterion}</td>
                          <td className="py-3 px-4 text-zinc-400">{row.manual}</td>
                          <td className="py-3 px-4 text-zinc-200">{row.rfid}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="overview-objectives" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-[#00E676]/25 glass-surface glass-sheen p-6 space-y-3">
                  <h3 className="text-base font-semibold text-white">Main Objectives &amp; Scope</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{PROJECT_OVERVIEW.scope}</p>
                  <ul className="space-y-2 pt-1 text-xs sm:text-sm text-zinc-300">
                    {PROJECT_OVERVIEW.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#00E676] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-orange-500/25 glass-surface glass-sheen p-6 space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-[#34F585] mb-2">Advantages (Report Page 20)</h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                      {PROJECT_OVERVIEW.advantages.map((adv) => (
                        <li key={adv}>• {adv}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <h3 className="text-base font-semibold text-orange-300 mb-2">Engineering Limitations &amp; Audit Notes</h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                      {PROJECT_OVERVIEW.limitations.map((lim) => (
                        <li key={lim}>• {lim}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* =========================================================
                3. HARDWARE COMPONENTS (USING REAL DIAGRAM SPOTLIGHT)
               ========================================================= */}
            <motion.section id="components" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">02. Hardware Subsystem Breakdown (Report Pages 2–9)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Hardware Components (10 Modules)
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Select any component below to locate it directly on the actual Master Circuit Diagram and review its specifications, wiring, and electrical rules.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {HARDWARE_COMPONENTS.map((comp, idx) => {
                  const active = comp.id === selectedComponentId;
                  const tone = idx % 3 === 0 ? 'green' : idx % 3 === 1 ? 'pink' : 'orange';
                  const borderTone =
                    tone === 'green'
                      ? active
                        ? 'border-[#00E676] text-white'
                        : 'border-[#00E676]/25 glass-surface glass-sheen text-zinc-200 hover:border-[#00E676]/70'
                      : tone === 'pink'
                      ? active
                        ? 'border-pink-400 text-white'
                        : 'border-pink-500/25 glass-surface glass-sheen text-zinc-200 hover:border-pink-400/70'
                      : active
                      ? 'border-orange-400 text-white'
                      : 'border-orange-500/25 glass-surface glass-sheen text-zinc-200 hover:border-orange-400/70';
                  const numTone =
                    tone === 'green'
                      ? 'text-[#34F585]'
                      : tone === 'pink'
                      ? 'text-pink-400'
                      : 'text-orange-400';

                  return (
                    <motion.button
                      key={comp.id}
                      type="button"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedComponentId(comp.id)}
                      className={`relative rounded-xl border p-3 text-left transition-colors ${borderTone}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hardwareComponentActiveBg"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00E676]/18 via-pink-500/16 to-orange-500/16 pointer-events-none"
                        />
                      )}
                      <div className={`relative z-10 text-[11px] font-mono ${numTone}`}>
                        #{String(comp.number).padStart(2, '0')}
                      </div>
                      <div className="relative z-10 text-xs font-semibold text-zinc-100 mt-0.5 leading-snug">
                        {comp.shortName}
                      </div>
                      <div className="relative z-10 text-[11px] font-mono text-zinc-400 mt-1 truncate">
                        {comp.voltage}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-white/10 pb-6">
                  <div className="lg:col-span-5 space-y-2.5">
                    <RealDiagramSpotlight
                      label={selectedComponent.shortName}
                      region={selectedComponent.diagramRegion}
                    />
                    <div className="text-[11px] font-mono text-zinc-400">
                      Highlighted on Actual Master Circuit Diagram · {selectedComponent.sourceNote}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedComponent.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] as const }}
                      className="lg:col-span-7 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-1">
                            <span className="text-pink-300">Component {selectedComponent.number} of 10</span>
                            <span aria-hidden="true" className="text-zinc-500">·</span>
                            <span className="text-[#34F585]">{selectedComponent.protocol}</span>
                            <span aria-hidden="true" className="text-zinc-500">·</span>
                            <span className="text-orange-300">{selectedComponent.voltage}</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white">{selectedComponent.name}</h3>
                        </div>

                        {/* 3D Floating & Rotating Cutout of the Selected Hardware Module */}
                        <div className="perspective-stage shrink-0 self-start sm:self-center">
                          <div className="relative flex items-center justify-center p-1">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute h-24 w-24 rounded-full border border-dashed border-pink-400/40 animate-orbit-spin"
                            />
                            <div className="animate-float-rotate-3d h-20 w-24 rounded-xl border border-[#00E676]/55 bg-white/95 p-1.5 shadow-[0_14px_32px_rgba(0,230,118,0.22)] flex items-center justify-center overflow-hidden">
                              <RealComponentCrop
                                region={selectedComponent.diagramRegion}
                                alt={`${selectedComponent.shortName} floating 3D view`}
                                className={
                                  (selectedComponent.diagramRegion.width / selectedComponent.diagramRegion.height) *
                                    (16 / 9) >=
                                  1.2
                                    ? 'w-full rounded'
                                    : 'h-full rounded'
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-zinc-200 leading-relaxed">{selectedComponent.introduction}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-[#00E676]/25 bg-black/35 backdrop-blur-md p-3.5">
                          <div className="text-xs font-semibold text-[#34F585] mb-1">What It Does</div>
                          <p className="text-xs text-zinc-300 leading-relaxed">{selectedComponent.whatItDoes}</p>
                        </div>
                        <div className="rounded-lg border border-pink-500/25 bg-black/35 backdrop-blur-md p-3.5">
                          <div className="text-xs font-semibold text-pink-300 mb-1">Why Used in This Project</div>
                          <p className="text-xs text-zinc-300 leading-relaxed">{selectedComponent.whyUsed}</p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedComponent.id}-details`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="rounded-lg border border-white/10 bg-black/35 backdrop-blur-md p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-[#34F585]">How It Works &amp; Principle</div>
                        <p className="text-xs text-zinc-300 leading-relaxed">{selectedComponent.howItWorks}</p>
                        <p className="text-xs text-zinc-400 leading-relaxed pt-1">{selectedComponent.workingPrinciple}</p>
                      </div>

                      <div className="rounded-lg border border-white/10 bg-black/35 backdrop-blur-md p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-pink-300">ESP32 Interface &amp; Practical Role</div>
                        <p className="text-xs text-zinc-300 leading-relaxed">{selectedComponent.communicationWithEsp32}</p>
                        <p className="text-xs text-[#34F585] leading-relaxed pt-1">{selectedComponent.practicalRole}</p>
                      </div>

                      <div className="rounded-lg border border-orange-500/35 bg-orange-500/10 backdrop-blur-md p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-orange-300">Electrical Considerations</div>
                        <p className="text-xs text-zinc-200 leading-relaxed">{selectedComponent.electricalConsiderations}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-zinc-300">Technical Specifications</div>
                        <div className="rounded-lg border border-white/10 bg-black/35 backdrop-blur-md divide-y divide-white/10">
                          {selectedComponent.specifications.map((spec) => (
                            <div key={spec.label} className="flex items-center justify-between gap-4 px-3.5 py-2 text-xs">
                              <span className="text-zinc-400">{spec.label}</span>
                              <span className="font-mono text-zinc-100 text-right">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-zinc-300">Pin Configuration</div>
                        <div className="rounded-lg border border-white/10 bg-black/35 backdrop-blur-md overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="border-b border-white/10 text-zinc-400 font-mono">
                              <tr>
                                <th className="py-2 px-3">Pin</th>
                                <th className="py-2 px-3">ESP32 Target</th>
                                <th className="py-2 px-3">Role</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                              {selectedComponent.pinConfiguration.map((p) => (
                                <tr key={p.pin}>
                                  <td className="py-2 px-3 font-mono text-[#34F585] whitespace-nowrap">{p.pin}</td>
                                  <td className="py-2 px-3 font-mono text-zinc-100 whitespace-nowrap">{p.connection}</td>
                                  <td className="py-2 px-3 text-zinc-300">{p.role}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.section>

            {/* =========================================================
                4. COMPLETE CIRCUIT DIAGRAM & AUDIT
               ========================================================= */}
            <motion.section id="circuit" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-orange-400 mb-1">03. Electrical Wiring &amp; Pin Allocation (Report Pages 3–5)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Complete Circuit Diagram &amp; GPIO Mapping</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Zoomable viewer featuring your actual Master Electrical Wiring Schematic, clickable component zones (A–F), diagram-vs-report audit, and complete GPIO table.
                </p>
              </div>
              <div id="circuit-groups">
                <CircuitViewer />
              </div>
            </motion.section>

            {/* =========================================================
                5. WORKING PRINCIPLE (12 STEPS)
               ========================================================= */}
            <motion.section id="working" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">04. Deterministic Execution Pipeline (Report Pages 5–6, 17–19)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">12-Step Working Principle</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Interactive walkthrough of every internal stage from boot enumeration to Google Sheets LockService storage.
                </p>
              </div>
              <WorkingFlowchart />
            </motion.section>

            {/* =========================================================
                6. CHECK-IN / CHECK-OUT DEMONSTRATION
               ========================================================= */}
            <motion.section id="checkin-checkout" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-orange-400 mb-1">05. Interactive Exhibition Demo (Report Page 6, 16, 18)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Check-In &amp; Check-Out System (TTP223 Capacitive Touch)
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Active HIGH Touch Sensing',
                    text: 'Tapping the TTP223 dish drives GPIO 4 HIGH (3.3V), replacing mechanical tactile switches with solid-state capacitive sensing (Report Page 6).',
                  },
                  {
                    title: 'Software Debounce (250 ms in Code)',
                    text: 'Firmware checks millis() - lastTouchTime > TOUCH_DEBOUNCE_MS (250 ms on Page 16; 30/50 ms noted on Pages 1/6) so one finger press toggles cleanly.',
                  },
                  {
                    title: '30 ms Chirp & LCD Mode Prompt',
                    text: 'Each mode change emits a 30 ms buzzer chirp on GPIO 25 and refreshes the 16x2 LCD before the student taps their card (Page 6, 18).',
                  },
                ].map((item, idx) => {
                  const toneBorder =
                    idx === 0
                      ? 'border-[#00E676]/25 hover:border-[#00E676]/60'
                      : idx === 1
                      ? 'border-pink-500/25 hover:border-pink-400/60'
                      : 'border-orange-500/25 hover:border-orange-400/60';
                  const titleColor =
                    idx === 0 ? 'text-[#34F585]' : idx === 1 ? 'text-pink-300' : 'text-orange-300';
                  return (
                    <motion.div
                      key={item.title}
                      whileHover={{ y: -5, scale: 1.015 }}
                      className={`rounded-xl border ${toneBorder} glass-surface glass-sheen p-5 space-y-2 transition-colors`}
                    >
                      <h3 className={`text-sm font-semibold ${titleColor}`}>{item.title}</h3>
                      <p className="text-xs text-zinc-300 leading-relaxed">{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>

              <TouchCheckInSim />
            </motion.section>

            {/* =========================================================
                7. SOFTWARE ARCHITECTURE
               ========================================================= */}
            <motion.section id="software-architecture" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">06. Embedded Software Stack &amp; FreeRTOS (Report Pages 10–19)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Software Architecture</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SOFTWARE_TECH_STACK.map((tech, idx) => {
                  const catColor =
                    idx % 3 === 0 ? 'text-[#34F585]' : idx % 3 === 1 ? 'text-pink-400' : 'text-orange-400';
                  const hoverBorder =
                    idx % 3 === 0
                      ? 'hover:border-[#00E676]/50'
                      : idx % 3 === 1
                      ? 'hover:border-pink-400/50'
                      : 'hover:border-orange-400/50';
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.42, delay: (idx % 3) * 0.07, ease: [0.16, 1, 0.3, 1] as const }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className={`rounded-xl border border-white/12 glass-surface glass-sheen p-5 space-y-2 transition-colors ${hoverBorder}`}
                    >
                      <div className={`text-[11px] font-mono ${catColor}`}>
                        {tech.category}
                      </div>
                      <h3 className="text-sm font-semibold text-white">{tech.name}</h3>
                      <p className="text-xs text-zinc-300 leading-relaxed">{tech.whatItDoes}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed pt-1 border-t border-white/10">
                        <span className="text-zinc-300 font-medium">Why required: </span>
                        {tech.whyRequired}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            {/* =========================================================
                8. COMPLETE FIRMWARE EXPLANATION (VERBATIM PDF PAGES 16-19)
               ========================================================= */}
            <motion.section id="firmware" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-pink-400 mb-1">07. Production Firmware v1.0 (Report Pages 16–19)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Complete Firmware &amp; Code Explanation</h2>
              </div>
              <CodeExplainer />
            </motion.section>

            {/* =========================================================
                9. BIN FILE & FLASH PARTITIONS
               ========================================================= */}
            <motion.section id="bin-flashing" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">08. Flash Memory Map &amp; Binary Deployment (Report Page 11)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  BIN File &amp; ESP32 Firmware Flashing
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Report Firmware: <code className="text-[#34F585]">Production Firmware v1.0</code> · Brief Binary Reference:{' '}
                  <code className="text-pink-300">RFID_Attendance_System_ESP32_v3.0.0.bin</code>
                </p>
              </div>

              <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-6 space-y-5">
                <div className="text-xs font-mono text-orange-300">Source-to-Execution Pipeline &amp; 4 MB SPI NOR Partition Table (Report Page 11)</div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center">
                  {[
                    { title: 'C++ Source', sub: 'Pages 16–19 Firmware' },
                    { title: 'Compilation', sub: 'Xtensa GCC Linker' },
                    { title: 'BIN Image', sub: 'Machine Opcodes' },
                    { title: '4 MB Flash', sub: 'app0 / app1 / littlefs / nvs' },
                    { title: 'ROM Boot', sub: 'FreeRTOS → setup()' },
                  ].map((stage, i) => {
                    const stageColor =
                      i % 3 === 0 ? 'text-[#34F585]' : i % 3 === 1 ? 'text-pink-400' : 'text-orange-400';
                    const stageBorder =
                      i % 3 === 0
                        ? 'border-[#00E676]/25 hover:border-[#00E676]/65'
                        : i % 3 === 1
                        ? 'border-pink-500/25 hover:border-pink-400/65'
                        : 'border-orange-500/25 hover:border-orange-400/65';
                    return (
                      <div
                        key={stage.title}
                        className={i % 2 === 0 ? 'animate-float-medium' : 'animate-float-reverse'}
                        style={{ animationDelay: `${i * -0.9}s` }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.25, delay: i * 0.06 }}
                          whileHover={{ y: -5, scale: 1.03 }}
                          className={`h-full rounded-xl border ${stageBorder} glass-surface p-4 transition-colors`}
                        >
                          <div className={`text-xs font-mono mb-1 ${stageColor}`}>
                            Stage {i + 1}
                          </div>
                          <div className="text-sm font-semibold text-white">{stage.title}</div>
                          <div className="text-[11px] text-zinc-400 mt-1">{stage.sub}</div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-orange-500/25 glass-surface glass-sheen p-6 space-y-3">
                  <HardDrive className="h-5 w-5 text-orange-400" />
                  <h3 className="text-base font-semibold text-white">Source Code vs. Compiled .bin Binary</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    A <code>.bin</code> firmware image contains compiled Xtensa machine instructions, not readable C++ source code. The PDF Engineering Report documents <strong>Hardware v1.0 / Production Firmware v1.0</strong> (Pages 1, 16, 17), whereas the binary filename in your project brief is <code>RFID_Attendance_System_ESP32_v3.0.0.bin</code> (not attached in the workspace).
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-[#00E676]/25 glass-surface glass-sheen p-6 space-y-3">
                  <Layers className="h-5 w-5 text-[#00E676]" />
                  <h3 className="text-base font-semibold text-white">Documented 4 MB Flash Partitions (Page 11)</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 font-mono">
                    <li>• app0 (1,280 KB): Primary OTA application partition</li>
                    <li>• app1 (1,280 KB): Secondary OTA slot with rollback</li>
                    <li>• littlefs (1,472 KB): Gzipped Web UI + /offline_queue.json</li>
                    <li>• nvs (20 KB): Wi-Fi credentials &amp; boot parameters</li>
                  </ul>
                </motion.div>
              </div>
            </motion.section>

            {/* =========================================================
                10. WEB DASHBOARD ARCHITECTURE
               ========================================================= */}
            <motion.section id="web-architecture" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-orange-400 mb-1">09. Embedded HTTP Server &amp; REST API (Report Pages 10–11)</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Web Dashboard Architecture</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Gzipped web assets (&lt;24 KB in LittleFS, &lt;120 ms load) + 5 REST endpoints with HTTP Basic Auth &amp; SHA-256 session tokens.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onClick={handleOpenLiveDashboard}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-4 py-2.5 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] transition-all whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Live Dashboard
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onClick={() => setDashboardModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/45 bg-orange-500/12 px-3.5 py-2.5 text-xs font-medium text-orange-300 hover:bg-orange-500/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    Configure URL
                  </motion.button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-2.5">
                  {API_ENDPOINTS.map((ep) => {
                    const active = ep.path === selectedEndpointPath;
                    return (
                      <motion.button
                        key={ep.path}
                        type="button"
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedEndpointPath(ep.path)}
                        className={`relative w-full text-left rounded-xl border p-3.5 transition-colors ${
                          active
                            ? 'border-[#00E676]'
                            : 'border-white/10 glass-surface glass-sheen hover:border-pink-400/50'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="apiEndpointActiveBg"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00E676]/18 via-pink-500/12 to-orange-500/15 pointer-events-none"
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className={`font-mono text-xs font-bold ${ep.method === 'GET' ? 'text-[#34F585]' : 'text-pink-400'}`}>
                            {ep.method}
                          </span>
                          <span className="font-mono text-xs text-zinc-100">{ep.path}</span>
                        </div>
                        <p className="relative z-10 text-xs text-zinc-400 mt-1.5 line-clamp-2">{ep.purpose}</p>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="lg:col-span-8 rounded-xl border border-white/12 glass-surface glass-sheen p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedEndpoint.path}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      <div className="border-b border-white/10 pb-4">
                        <div className="flex items-center gap-2 font-mono text-sm">
                          <span className={selectedEndpoint.method === 'GET' ? 'text-[#34F585] font-bold' : 'text-pink-400 font-bold'}>
                            {selectedEndpoint.method}
                          </span>
                          <span className="text-white font-semibold">{selectedEndpoint.path}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-300 mt-2">{selectedEndpoint.purpose}</p>
                        <p className="text-[11px] font-mono text-orange-300/90 mt-1.5">{selectedEndpoint.provenance}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs font-semibold text-zinc-400 mb-1.5">Request Schema (Report Page 11)</div>
                          <pre className="rounded-lg border border-white/10 bg-black/45 p-3.5 font-mono text-xs text-orange-200 overflow-x-auto">
                            {selectedEndpoint.requestExample}
                          </pre>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-zinc-400 mb-1.5">Response Schema (Report Page 11)</div>
                          <pre className="rounded-lg border border-white/10 bg-black/45 p-3.5 font-mono text-xs text-emerald-200 overflow-x-auto">
                            {selectedEndpoint.responseExample}
                          </pre>
                        </div>
                      </div>

                      <div className="rounded-lg border border-white/10 bg-black/35 p-4">
                        <div className="text-xs font-semibold text-pink-300 mb-1">Practical Dashboard Use</div>
                        <p className="text-xs sm:text-sm text-zinc-300">{selectedEndpoint.practicalUse}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.section>

            {/* =========================================================
                11. GOOGLE SHEETS INTEGRATION & CODE.GS (PAGES 12-14)
               ========================================================= */}
            <motion.section id="google-sheets" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">10. Cloud Backend &amp; Code.gs (Report Pages 12–14)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Google Sheets Integration</h2>
              </div>

              <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs sm:text-sm text-zinc-100">
                  <span className="animate-float-medium rounded-lg border border-[#00E676]/45 glass-surface px-3 py-1.5 text-[#34F585]">
                    ESP32
                  </span>
                  <svg className="h-3 w-7 shrink-0" viewBox="0 0 28 12" aria-hidden="true">
                    <path d="M0 6 H28" stroke="#FF4D9D" strokeWidth="2" className="animate-packet-flow" />
                  </svg>
                  <span
                    className="animate-float-reverse rounded-lg border border-pink-400/45 glass-surface px-3 py-1.5 text-pink-300"
                    style={{ animationDelay: '-1s' }}
                  >
                    HTTPS POST (TLS)
                  </span>
                  <svg className="h-3 w-7 shrink-0" viewBox="0 0 28 12" aria-hidden="true">
                    <path d="M0 6 H28" stroke="#FF6B1A" strokeWidth="2" className="animate-packet-flow" />
                  </svg>
                  <span
                    className="animate-float-medium rounded-lg border border-orange-400/45 glass-surface px-3 py-1.5 text-orange-300"
                    style={{ animationDelay: '-2s' }}
                  >
                    Apps Script Code.gs (LockService)
                  </span>
                  <svg className="h-3 w-7 shrink-0" viewBox="0 0 28 12" aria-hidden="true">
                    <path d="M0 6 H28" stroke="#00E676" strokeWidth="2" className="animate-packet-flow" />
                  </svg>
                  <span
                    className="animate-float-reverse rounded-lg border border-[#00E676]/45 bg-gradient-to-r from-[#00E676]/15 via-pink-500/12 to-orange-500/15 px-3 py-1.5 text-[#34F585]"
                    style={{ animationDelay: '-3s' }}
                  >
                    Attendance_Logs &amp; Student_List
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <motion.div whileHover={{ y: -3 }} className="rounded-lg border border-[#00E676]/25 bg-black/35 backdrop-blur-md p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-[#34F585]">Dual-Sheet Schema (Page 12)</div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      <code>Attendance_Logs</code> (9 columns: Timestamp, Date, Time, Card_UID, Student_Name, Roll_Number, Status, Direction, Terminal_ID) paired with <code>Student_List</code> (7 columns).
                    </p>
                  </motion.div>
                  <motion.div whileHover={{ y: -3 }} className="rounded-lg border border-pink-500/25 bg-black/35 backdrop-blur-md p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-pink-300">LockService Concurrency (Page 13)</div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      <code>LockService.getScriptLock().waitLock(10000)</code> prevents race conditions when multiple terminals append rows simultaneously, followed by <code>SpreadsheetApp.flush()</code>.
                    </p>
                  </motion.div>
                  <motion.div whileHover={{ y: -3 }} className="rounded-lg border border-orange-500/25 bg-black/35 backdrop-blur-md p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-orange-300">Cloud Timestamps &amp; Analytics (Page 13)</div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      <code>Utilities.formatDate(..., &quot;Asia/Kolkata&quot;)</code> eliminates hardware RTC drift; <code>COUNTIFS</code> formulas compute attendance totals dynamically.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Verbatim Code.gs from Page 14 */}
              <div className="rounded-xl border border-white/12 glass-surface overflow-hidden">
                <div className="border-b border-white/10 bg-black/40 px-4 py-3 flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-white">
                    Report Section 6.7 (Page 14) — Verbatim Google Apps Script (Code.gs)
                  </span>
                  <span className="text-[11px] font-mono text-[#34F585]">Verbatim from PDF Report</span>
                </div>
                <pre className="p-4 overflow-x-auto font-mono text-xs leading-6 text-zinc-200">
                  {GOOGLE_APPS_SCRIPT_CODE}
                </pre>
              </div>

              {/* Sample Table from Page 10 */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">Sample Attendance Log Table (From Report Page 10)</h3>
                  <span className="text-xs font-mono text-pink-300">Illustrative Report Sample Data</span>
                </div>
                <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-400">
                      <tr>
                        <th className="py-3 px-4">Timestamp</th>
                        <th className="py-3 px-4">Card UID</th>
                        <th className="py-3 px-4">Student Name</th>
                        <th className="py-3 px-4">Roll Number</th>
                        <th className="py-3 px-4">Direction</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 font-mono text-xs">
                      {GOOGLE_SHEETS_ILLUSTRATIVE_DATA.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors">
                          <td className="py-2.5 px-4 text-zinc-300 tabular-nums whitespace-nowrap">{row.timestamp}</td>
                          <td className="py-2.5 px-4 text-[#34F585] whitespace-nowrap">{row.uid}</td>
                          <td className="py-2.5 px-4 font-sans text-zinc-100 whitespace-nowrap">{row.studentName}</td>
                          <td className="py-2.5 px-4 text-zinc-300 whitespace-nowrap">{row.rollNumber}</td>
                          <td className="py-2.5 px-4 text-zinc-100 whitespace-nowrap">{row.direction}</td>
                          <td
                            className={`py-2.5 px-4 whitespace-nowrap ${
                              row.status.includes('Denied')
                                ? 'text-rose-400'
                                : row.status.includes('Queued')
                                ? 'text-orange-300'
                                : 'text-[#34F585]'
                            }`}
                          >
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.section>

            {/* =========================================================
                12. SYSTEM ARCHITECTURE DIAGRAMS
               ========================================================= */}
            <motion.section id="system-diagrams" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-orange-400 mb-1">11. Engineering Architecture Views</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Data Flow &amp; System Architecture Diagrams</h2>
              </div>
              <ArchitectureDiagrams />
            </motion.section>

            {/* =========================================================
                13. OFFLINE OPERATION (LittleFS)
               ========================================================= */}
            <motion.section id="offline-operation" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">12. Fault Tolerance &amp; Flash Endurance (Report Pages 6, 11, 19)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Offline Operation &amp; LittleFS Queuing</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-[#00E676]/25 glass-surface glass-sheen p-6 space-y-3">
                  <div className="flex items-center gap-2 text-base font-semibold text-white">
                    <Database className="h-5 w-5 text-[#00E676]" />
                    <span>Append-Only NDJSON Queue &amp; Flash Protection</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    When Wi-Fi is disconnected or Google returns HTTP 429/500 (Page 13, 19), <code>queueOfflineRecord()</code> appends a newline-delimited JSON entry in 14 ms typical latency. LittleFS dynamic wear-leveling and atomic <code>/queue.tmp</code> renaming protect the 100,000-cycle NOR flash against brownout corruption (Page 11).
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-xl border border-orange-500/35 glass-surface glass-sheen p-6 space-y-3">
                  <div className="flex items-center gap-2 text-base font-semibold text-orange-300">
                    <AlertTriangle className="h-5 w-5 text-orange-400" />
                    <span>Report Implementation Audit Note</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    While <code>queueOfflineRecord()</code> (Page 19) is printed verbatim in the PDF, the background reconnect replay loop described in Sections 3.6 &amp; 5.7 (Pages 6 &amp; 11) is omitted from Pages 16–19. Also note Page 6 writes <code>/littlefs/offline_queue.json</code> while Page 19 opens <code>&quot;/offline_queue.json&quot;</code>.
                  </p>
                </motion.div>
              </div>
            </motion.section>

            {/* =========================================================
                14. TESTING & TROUBLESHOOTING
               ========================================================= */}
            <motion.section id="testing" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-orange-400 mb-1">13. Bench Verification &amp; Diagnostics</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Testing &amp; Troubleshooting</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  11 verification checks aligned to Report Specifications. No test is claimed as passed because physical test measurement logs are not provided in the report.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-400">
                    <tr>
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Test Name</th>
                      <th className="py-3 px-4">Procedure</th>
                      <th className="py-3 px-4">Expected Outcome</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {TEST_CASES.map((tc) => (
                      <tr key={tc.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 font-mono text-[#34F585] whitespace-nowrap">{tc.id}</td>
                        <td className="py-3 px-4 font-semibold text-zinc-100 whitespace-nowrap">{tc.name}</td>
                        <td className="py-3 px-4 text-zinc-300">{tc.procedure}</td>
                        <td className="py-3 px-4 text-zinc-300">{tc.expectedOutcome}</td>
                        <td className="py-3 px-4 font-mono text-xs text-pink-300 whitespace-nowrap">
                          {tc.verificationStatus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Troubleshooting Reference Table</h3>
                <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-400">
                      <tr>
                        <th className="py-3 px-4">Problem</th>
                        <th className="py-3 px-4">Possible Cause</th>
                        <th className="py-3 px-4">Suggested Solution</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {TROUBLESHOOTING_ROWS.map((row) => (
                        <tr key={row.problem} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 px-4 font-semibold text-orange-300">{row.problem}</td>
                          <td className="py-3 px-4 text-zinc-300">{row.possibleCause}</td>
                          <td className="py-3 px-4 text-emerald-200">{row.suggestedSolution}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.section>

            {/* =========================================================
                15. APPLICATIONS & FUTURE SCOPE
               ========================================================= */}
            <motion.section id="applications" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">14. Deployment Environments (Report Page 20)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Real-World Applications</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {APPLICATIONS_LIST.map((app, idx) => {
                  const hoverTone =
                    idx % 3 === 0
                      ? 'border-[#00E676]/25 hover:border-[#00E676]/60'
                      : idx % 3 === 1
                      ? 'border-pink-500/25 hover:border-pink-400/60'
                      : 'border-orange-500/25 hover:border-orange-400/60';
                  const titleTone =
                    idx % 3 === 0 ? 'text-[#34F585]' : idx % 3 === 1 ? 'text-pink-300' : 'text-orange-300';
                  return (
                    <motion.div
                      key={app.title}
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.4, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] as const }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className={`rounded-xl border ${hoverTone} glass-surface glass-sheen p-5 space-y-2 transition-colors`}
                    >
                      <h3 className={`text-sm font-semibold ${titleTone}`}>{app.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{app.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            <motion.section id="future-scope" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-pink-400 mb-1">15. Future Firmware Roadmap (Report Page 20)</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Future Scope &amp; Improvements</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FUTURE_SCOPE_LIST.map((item, idx) => {
                  const numTone =
                    idx % 3 === 0 ? 'text-[#34F585]' : idx % 3 === 1 ? 'text-pink-400' : 'text-orange-400';
                  const hoverTone =
                    idx % 3 === 0
                      ? 'border-[#00E676]/25 hover:border-[#00E676]/60'
                      : idx % 3 === 1
                      ? 'border-pink-500/25 hover:border-pink-400/60'
                      : 'border-orange-500/25 hover:border-orange-400/60';
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.4, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] as const }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className={`rounded-xl border ${hoverTone} glass-surface glass-sheen p-5 space-y-2 transition-colors`}
                    >
                      <div className={`text-xs font-mono ${numTone}`}>
                        0{idx + 1}
                      </div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-zinc-300 leading-relaxed">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            {/* =========================================================
                16. FAQ FOR EXHIBITION JUDGES
               ========================================================= */}
            <motion.section id="faq" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-[#34F585] mb-1">16. Technical Defense Preparation</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  FAQ for Exhibition Judges ({FAQ_ITEMS.length} Questions)
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {faqCategories.map((cat) => {
                  const active = faqCategory === cat;
                  return (
                    <motion.button
                      key={cat}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setFaqCategory(cat)}
                      className={`relative rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#00E676] text-black font-semibold'
                          : 'border-white/12 glass-surface text-zinc-300 hover:border-pink-400/50'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="faqCategoryActivePill"
                          transition={{ type: 'spring', stiffness: 330, damping: 28 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E676] via-pink-400 to-orange-400"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  const catTone =
                    idx % 3 === 0 ? 'text-[#34F585]' : idx % 3 === 1 ? 'text-pink-400' : 'text-orange-400';
                  return (
                    <div key={faq.id} className="rounded-xl border border-white/12 glass-surface glass-sheen overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
                      >
                        <div>
                          <span className={`text-[11px] font-mono block mb-0.5 ${catTone}`}>
                            Q{String(faq.id).padStart(2, '0')} · {faq.category}
                          </span>
                          <span className="text-sm sm:text-base font-medium text-white">{faq.question}</span>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="shrink-0"
                        >
                          {isOpen ? (
                            <ChevronDown className="h-4 w-4 text-[#00E676]" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-zinc-400" />
                          )}
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden border-t border-white/10 bg-black/40"
                          >
                            <div className="px-5 py-4 space-y-2.5">
                              <p className="text-sm text-zinc-100 leading-relaxed">
                                <span className="font-semibold text-[#34F585]">Simple Answer: </span>
                                {faq.simpleAnswer}
                              </p>
                              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                                <span className="font-semibold text-orange-300">Technical Detail: </span>
                                {faq.technicalAnswer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* =========================================================
                17. PROJECT DEVELOPMENT TEAM & CREDITS
               ========================================================= */}
            <motion.section id="creators" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-cyan-400 mb-1">17. Student Developers &amp; Guidance</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                  <Users className="h-6 w-6 text-cyan-400" />
                  Project Development Team
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Meet the two student developers who built the RFID Smart Attendance System, along with technical guidance and project contribution support.
                </p>
              </div>

              {/* Equal Student Developers Cards + Smaller Guide & Contributor Row */}
              <div id="creators-team" className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PROJECT_CREATORS.map((creator, idx) => {
                    const isFirst = idx === 0;
                    const borderTone = isFirst
                      ? 'border-cyan-400/45 hover:border-cyan-300/80'
                      : 'border-blue-400/45 hover:border-sky-300/80';
                    const avatarTone = isFirst
                      ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-300'
                      : 'border-sky-300/60 bg-blue-500/15 text-sky-300';
                    const roleTone = isFirst ? 'text-cyan-300' : 'text-sky-300';

                    return (
                      <motion.div
                        key={creator.name}
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.05 }}
                        transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
                        whileHover={{ y: -4, scale: 1.01 }}
                        className={`rounded-2xl border ${borderTone} bg-gradient-to-br from-cyan-500/8 via-blue-600/6 to-slate-950/80 glass-surface glass-sheen p-6 space-y-4 transition-colors`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`h-12 w-12 rounded-xl border flex items-center justify-center font-display text-base font-bold shrink-0 ${avatarTone}`}
                          >
                            {creator.initials}
                          </div>
                          <div>
                            <div className={`text-[11px] font-mono uppercase tracking-wider ${roleTone}`}>
                              {creator.role}
                            </div>
                            <h3 className="text-xl font-bold text-white mt-0.5">{creator.name}</h3>
                          </div>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-black/40 px-3.5 py-2.5">
                          <div className="text-[11px] font-mono text-zinc-400 mb-0.5">Key Responsibilities</div>
                          <div className={`text-xs font-medium leading-relaxed ${roleTone}`}>{creator.focus}</div>
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{creator.summary}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Compact & Subtle Technical Guide & Project Contributor Card */}
                <motion.div
                  id="project-mentor"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const }}
                  className="rounded-xl border border-white/12 bg-black/40 glass-surface px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="h-9 w-9 rounded-lg border border-cyan-500/35 bg-cyan-500/10 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      <GraduationCap className="h-4 w-4 text-cyan-300" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-sm font-semibold text-white">{PROJECT_MENTOR.name}</span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-[11px] font-mono text-cyan-300/90">{PROJECT_MENTOR.role}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{PROJECT_MENTOR.summary}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Dedicated Project Credits Section */}
              <div id="project-credits" className="rounded-2xl border border-cyan-400/20 glass-surface glass-sheen p-6 space-y-5">
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-3.5">
                  <Award className="h-5 w-5 text-cyan-400 shrink-0" />
                  <h3 className="text-lg font-bold text-white">Project Credits</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-xl border border-cyan-400/35 bg-black/40 p-4 space-y-1">
                    <div className="text-[11px] font-mono text-cyan-300">{PROJECT_CREDITS.developersRole}</div>
                    <div className="text-sm font-bold text-white">{PROJECT_CREDITS.developers}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-black/30 p-4 space-y-1">
                    <div className="text-[11px] font-mono text-zinc-400">{PROJECT_CREDITS.guideAndContributorRole}</div>
                    <div className="text-sm font-medium text-zinc-200">{PROJECT_CREDITS.guideAndContributor}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-black/35 p-4 space-y-1">
                    <div className="text-[11px] font-mono text-zinc-400">Project Title</div>
                    <div className="text-sm font-semibold text-white">{PROJECT_CREDITS.projectTitle}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-black/35 p-4 space-y-1">
                    <div className="text-[11px] font-mono text-zinc-400">Technology Stack</div>
                    <div className="text-sm font-semibold text-white">{PROJECT_CREDITS.technology}</div>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed border-t border-white/10 pt-3">
                  {PROJECT_CREDITS.referenceIntegrityNote}
                </p>
              </div>
            </motion.section>

            {/* =========================================================
                18. DOCUMENTATION & DOWNLOADS / PRINT HUB
               ========================================================= */}
            <motion.section id="documentation" {...sectionReveal} className="scroll-mt-24 space-y-8 border-t border-zinc-800 pt-12">
              <div>
                <div className="text-xs font-mono text-orange-400 mb-1">18. Attached Engineering Report &amp; Print Export</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                  <BookOpen className="h-6 w-6 text-[#00E676]" />
                  Documentation &amp; Downloads
                </h2>
              </div>
              <DocumentationHub />
            </motion.section>

            <footer className="border-t border-zinc-800 pt-8 pb-12 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
              <div className="space-y-1.5">
                <div className="text-zinc-200 font-medium flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>
                    Project Developers:{' '}
                    <span className="text-cyan-300 font-semibold">Himnesh Yadav</span>
                    {' & '}
                    <span className="text-sky-300 font-semibold">Shourya Singh Rajput</span>
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">
                    Technical Guide &amp; Contributor:{' '}
                    <span className="text-zinc-300 font-medium">Aditya Jain</span>
                  </span>
                </div>
                <div className="text-[11px] text-zinc-500">
                  RFID Smart Attendance System · Backed by the attached 20-Page Engineering Report (Hardware v1.0) &amp; Master Schematic
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPresentationOpen(true)}
                  className="text-[#34F585] hover:text-emerald-300 transition-colors"
                >
                  Launch Presentation Mode
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className="text-orange-300 hover:text-orange-200 transition-colors"
                >
                  Back to Top
                </button>
              </div>
            </footer>
          </main>
        </div>

        {/* Floating Frosted-Glass Quick-Jump Exhibition Dock */}
        <AnimatePresence>
          {showFloatingDock && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.9, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 24, scale: 0.9, filter: 'blur(4px)' }}
              transition={{ type: 'spring', stiffness: 250, damping: 24 }}
              className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-1.5 rounded-xl border border-white/15 glass-surface glass-sheen p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.72)] no-print"
            >
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => scrollToSection('circuit')}
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:bg-zinc-900 hover:text-[#34F585] transition-colors whitespace-nowrap"
              >
                Circuit
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => scrollToSection('checkin-checkout')}
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:bg-zinc-900 hover:text-orange-300 transition-colors whitespace-nowrap"
              >
                Live Sim
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={() => scrollToSection('home')}
                aria-label="Back to top"
                className="rounded-lg bg-gradient-to-r from-[#00E676] to-[#FF6B1A] p-1.5 text-black hover:from-[#33EB91] hover:to-[#FF8540] transition-all"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <PresentationMode isOpen={presentationOpen} onClose={() => setPresentationOpen(false)} />

        <DashboardConfigModal
          isOpen={dashboardModalOpen}
          onClose={() => setDashboardModalOpen(false)}
          dashboardUrl={dashboardUrl}
          onSaveUrl={handleSaveDashboardUrl}
        />
      </div>
    </MotionConfig>
  );
}
