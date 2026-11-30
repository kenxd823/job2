"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";

const THEME_KEY = "phuwaret-portfolio-theme";

type Theme = "dark" | "light";

const themeListeners = new Set<() => void>();
let memoryTheme: Theme | null = null;

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
  };
}

function getThemeSnapshot(): Theme {
  if (memoryTheme) {
    return memoryTheme;
  }

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }

  return "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function setStoredTheme(next: Theme) {
  memoryTheme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Ignore storage errors
  }
  themeListeners.forEach((listener) => listener());
}

const emptySubscribe = () => () => {};
function getYearSnapshot() {
  return String(new Date().getFullYear());
}
function getYearServerSnapshot() {
  return "2026";
}

type SkillCategory = "all" | "languages" | "mobile" | "database" | "tools";

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "languages", label: "Programming Languages" },
  { id: "mobile", label: "Mobile Development" },
  { id: "database", label: "Database & Cloud" },
  { id: "tools", label: "Software & Tools" },
];

const SECTION_NAV_LINKS = [
  { href: "#about", id: "about", label: "เกี่ยวกับฉัน" },
  { href: "#skills", id: "skills", label: "ทักษะ" },
  { href: "#experience", id: "experience", label: "ประสบการณ์" },
  { href: "#education", id: "education", label: "การศึกษา" },
  { href: "#referees", id: "referees", label: "บุคคลอ้างอิง" },
  { href: "#contact", id: "contact", label: "ติดต่อ" },
];

const CONTAINER_CLASS = "mx-auto w-full max-w-[1120px] px-4 sm:px-[18px] md:px-6";
const SECTION_CLASS =
  "relative scroll-mt-[80px] py-[46px] sm:py-[56px] md:scroll-mt-[88px] md:py-[88px] print:break-inside-avoid print:py-6";
const CARD_CLASS =
  "rounded-2xl border border-[var(--p-border)] bg-[var(--p-surface)] p-5 sm:p-7 [box-shadow:var(--p-shadow-sm)] transition-all duration-250 hover:border-[var(--p-border-strong)] hover:[box-shadow:var(--p-shadow-md)] print:shadow-none";
const SECTION_TAG_CLASS =
  "mb-2.5 inline-block [font-family:var(--p-font-mono)] text-[0.8rem] font-semibold tracking-[0.08em] text-[var(--p-accent)]";
const SECTION_TITLE_CLASS =
  "mb-2.5 [font-family:var(--p-font-display)] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.25]";
const SECTION_SUBTITLE_CLASS = "text-[1rem] text-[var(--p-text-muted)]";

interface PortfolioClientProps {
  fontClassName?: string;
}

export function PortfolioClient({ fontClassName = "" }: PortfolioClientProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getYearSnapshot,
    getYearServerSnapshot
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Close mobile menu on outside click or Escape key
  useEffect(() => {
    if (!menuOpen) return;

    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as Node;
      const clickedInsideNav = navRef.current?.contains(target);
      const clickedToggle = menuToggleRef.current?.contains(target);
      if (!clickedInsideNav && !clickedToggle) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Scroll progress bar and back-to-top button
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section highlight and scroll reveal
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const trackedSections = container.querySelectorAll("main section[id]");
    const revealItems = container.querySelectorAll(".portfolio-reveal");

    let sectionObserver: IntersectionObserver | null = null;
    let revealObserver: IntersectionObserver | null = null;

    if ("IntersectionObserver" in window && trackedSections.length > 0) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0,
        }
      );

      trackedSections.forEach((section) => sectionObserver?.observe(section));
    }

    if ("IntersectionObserver" in window && revealItems.length > 0) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      revealItems.forEach((item) => revealObserver?.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    return () => {
      sectionObserver?.disconnect();
      revealObserver?.disconnect();
    };
  }, []);

  function handleThemeToggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setStoredTheme(next);
    showToast(
      next === "dark" ? "เปลี่ยนเป็นโหมดมืดแล้ว" : "เปลี่ยนเป็นโหมดสว่างแล้ว"
    );
  }

  async function handleCopy(text: string, label: string, key: string) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      setCopiedKey(key);
      showToast(`คัดลอก${label} (${text}) เรียบร้อยแล้ว`);

      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 1800);
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง");
    }
  }

  function isSkillVisible(category: Exclude<SkillCategory, "all">) {
    return skillFilter === "all" || skillFilter === category;
  }

  return (
    <div
      ref={rootRef}
      className={`portfolio-theme min-h-screen max-w-full overflow-x-clip bg-[var(--p-bg)] [font-family:var(--p-font-sans)] leading-[1.7] text-[var(--p-text)] transition-[background-color,color] duration-250 ${fontClassName}`.trim()}
      data-theme={theme}
    >
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-[1100] h-[3px] [background:var(--p-accent-gradient)] transition-[width] duration-75 ease-linear print:hidden"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Navigation Header */}
      <header
        className="sticky top-0 z-[1000] h-16 border-b border-[var(--p-border)] bg-[var(--p-header-bg)] backdrop-blur-[14px] transition-[background-color,border-color] duration-250 md:h-[72px] print:hidden"
        id="header"
      >
        <div
          className={`${CONTAINER_CLASS} flex h-full items-center justify-between gap-5`}
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-[0.98rem] font-bold text-inherit no-underline sm:gap-2.5 sm:text-[1.05rem]"
            aria-label="กลับไปด้านบน"
          >
            <span className="[font-family:var(--p-font-display)] tracking-[-0.01em]">
              Phuwaret
            </span>
          </a>

          <nav
            ref={navRef}
            id="navMenu"
            aria-label="เมนูหลัก"
            className={`transition-all duration-250 max-md:fixed max-md:inset-x-0 max-md:top-16 max-md:max-h-[calc(100vh-64px)] max-md:overflow-y-auto max-md:border-b max-md:border-[var(--p-border)] max-md:bg-[var(--p-surface-solid)] max-md:px-[18px] max-md:pt-3.5 max-md:pb-5 max-md:[box-shadow:var(--p-shadow-md)] ${
              menuOpen
                ? "max-md:pointer-events-auto max-md:translate-y-0 max-md:opacity-100"
                : "max-md:pointer-events-none max-md:-translate-y-[120%] max-md:opacity-0"
            }`}
          >
            <ul className="m-0 flex list-none flex-col items-stretch gap-1.5 p-0 md:flex-row md:items-center">
              <li>
                <Link
                  href="/"
                  className="block rounded-[10px] px-3.5 py-[11px] text-[0.94rem] font-medium text-[var(--p-text-secondary)] no-underline transition-[color,background-color] duration-250 hover:bg-[var(--p-accent-soft)] hover:text-[var(--p-accent)] md:rounded-full md:py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  หน้าแรก
                </Link>
              </li>
              {SECTION_NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`block rounded-[10px] px-3.5 py-[11px] text-[0.94rem] font-medium no-underline transition-[color,background-color] duration-250 md:rounded-full md:py-2 ${
                        isActive
                          ? "bg-[var(--p-accent-soft)] text-[var(--p-accent)]"
                          : "text-[var(--p-text-secondary)] hover:bg-[var(--p-accent-soft)] hover:text-[var(--p-accent)]"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--p-border)] bg-[var(--p-surface)] text-inherit transition-all duration-250 hover:-translate-y-px hover:border-[var(--p-border-strong)]"
              onClick={handleThemeToggle}
              aria-label="สลับโหมดสีมืดและสว่าง"
              title="สลับโหมดสีมืด / สว่าง"
            >
              {/* Sun Icon (shown in dark mode) */}
              <svg
                className={`h-[19px] w-[19px] ${theme === "dark" ? "block" : "hidden"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              {/* Moon Icon (shown in light mode) */}
              <svg
                className={`h-[19px] w-[19px] ${theme === "light" ? "block" : "hidden"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>

            <button
              ref={menuToggleRef}
              type="button"
              className="inline-flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[10px] border border-[var(--p-border)] bg-[var(--p-surface)] text-inherit transition-all duration-250 hover:-translate-y-px hover:border-[var(--p-border-strong)] md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "ปิดเมนูนำทาง" : "เปิดเมนูนำทาง"}
              aria-expanded={menuOpen}
              aria-controls="navMenu"
            >
              <span
                className={`h-[2px] w-[18px] rounded-[2px] bg-[var(--p-text)] transition-all duration-250 ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-[18px] rounded-[2px] bg-[var(--p-text)] transition-all duration-250 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-[18px] rounded-[2px] bg-[var(--p-text)] transition-all duration-250 ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <main className="overflow-x-clip">
        {/* Hero Section */}
        <section
          className="relative scroll-mt-[80px] overflow-hidden pt-9 pb-14 md:scroll-mt-[88px] md:pt-[72px] md:pb-[92px] print:break-inside-avoid print:py-6"
          id="hero"
        >
          <div
            className="pointer-events-none absolute -top-20 -right-20 z-0 h-[300px] w-[300px] bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(16,185,129,0.08)_45%,transparent_70%)] md:-top-[120px] md:-right-[120px] md:h-[520px] md:w-[520px] print:hidden"
            aria-hidden="true"
          />
          <div
            className={`${CONTAINER_CLASS} relative z-1 grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12`}
          >
            <div className="portfolio-reveal min-w-0 max-w-full">
              <div className="mb-4 inline-flex items-center gap-[9px] rounded-full border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-3 py-[5px] text-[0.8rem] font-semibold text-[var(--p-accent)] sm:mb-[22px] sm:px-3.5 sm:py-1.5 sm:text-[0.86rem]">
                <span
                  className="h-2 w-2 animate-[portfolioPulse_2s_infinite] rounded-full bg-[var(--p-accent)] motion-reduce:animate-none"
                  aria-hidden="true"
                />
                <span>พร้อมเริ่มงาน • Software Developer</span>
              </div>

              <p className="mb-1.5 text-[1.05rem] text-[var(--p-text-muted)]">
                สวัสดีครับ ผมชื่อ
              </p>
              <h1 className="mb-4 break-words bg-[linear-gradient(135deg,var(--p-text)_35%,var(--p-accent-secondary)_100%)] bg-clip-text [font-family:var(--p-font-display)] text-[clamp(1.85rem,7.6vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-transparent md:text-[clamp(2.2rem,4.8vw,3.6rem)] print:bg-none print:text-[#0f172a] print:[-webkit-text-fill-color:#0f172a]">
                Phuwaret
                <br />
                Phattarapakorn
              </h1>
              <p className="mb-5 flex flex-wrap items-center gap-2 text-[0.96rem] text-[var(--p-text-secondary)] md:gap-2.5 md:text-[1.05rem]">
                <span className="rounded-lg bg-[var(--p-accent-soft)] px-3 py-1 [font-family:var(--p-font-mono)] text-[0.9rem] font-semibold text-[var(--p-accent)]">
                  Software Developer
                </span>
                <span className="text-[var(--p-text-muted)]">•</span>
                <span>บัณฑิตจบใหม่ด้านการพัฒนาซอฟต์แวร์</span>
              </p>

              <p className="mb-[22px] max-w-[580px] text-[0.96rem] text-[var(--p-text-secondary)] md:mb-7 md:text-[1.02rem]">
                มีประสบการณ์ลงมือทำด้านการพัฒนาแอปพลิเคชัน
                เรียนรู้เทคโนโลยีใหม่ได้เร็ว ทำงานร่วมกับทีมได้ดี
                และรับมือกับความกดดันได้
                พร้อมสร้างโซลูชันที่ใช้งานได้จริงเพื่อขับเคลื่อนเป้าหมายขององค์กร
              </p>

              <div className="mb-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 print:hidden">
                <a
                  href="#contact"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-transparent [background:var(--p-accent-gradient)] px-[18px] py-3 text-[0.95rem] font-semibold text-white no-underline shadow-[0_8px_22px_rgba(16,185,129,0.28)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(16,185,129,0.38)] sm:w-auto sm:px-[22px]"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>ติดต่อฉัน</span>
                </a>
                <a
                  href="#experience"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--p-border)] bg-[var(--p-surface)] px-[18px] py-3 text-[0.95rem] font-semibold text-[var(--p-text)] no-underline transition-all duration-250 hover:-translate-y-0.5 hover:border-[var(--p-border-strong)] hover:bg-[var(--p-surface-hover)] sm:w-auto sm:px-[22px]"
                >
                  ดูประสบการณ์ทำงาน
                </a>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2.5 border-t border-[var(--p-border)] pt-4 sm:gap-[18px] sm:pt-5">
                <a
                  href="tel:0613201356"
                  className="inline-flex items-center gap-2 text-[0.94rem] text-[var(--p-text-muted)] no-underline transition-colors duration-250 hover:text-[var(--p-accent)]"
                >
                  <svg
                    className="h-[17px] w-[17px] text-[var(--p-accent)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>061-320-1356</span>
                </a>
                <a
                  href="mailto:phuwaret.p@ku.th"
                  className="inline-flex items-center gap-2 text-[0.94rem] text-[var(--p-text-muted)] no-underline transition-colors duration-250 hover:text-[var(--p-accent)]"
                >
                  <svg
                    className="h-[17px] w-[17px] text-[var(--p-accent)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>phuwaret.p@ku.th</span>
                </a>
              </div>
            </div>

            <div className="portfolio-reveal order-first w-full min-w-0 max-w-full lg:order-none">
              <div className="flex w-full min-w-0 max-w-full flex-col gap-[18px]">
                <div className="relative mx-auto w-full max-w-[210px] rounded-3xl border border-[var(--p-border)] bg-[var(--p-surface)] p-1.5 [box-shadow:var(--p-shadow-md)] sm:max-w-[240px] sm:p-2 lg:max-w-[280px]">
                  <Image
                    src="/images/693a0917-91b6-44ea-8a1a-ef0f6a691a87.jpg"
                    alt="รูปโปรไฟล์ของ Phuwaret Phattarapakorn"
                    className="block aspect-[3/4] h-auto w-full rounded-[18px] object-cover object-top"
                    width={768}
                    height={1364}
                    priority
                  />
                </div>

                <div
                  className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-400/20 bg-[var(--p-code-bg)] [box-shadow:var(--p-shadow-md)]"
                  aria-label="ข้อมูลสรุปโปรไฟล์"
                >
                  <div className="flex items-center gap-[7px] border-b border-slate-400/14 bg-white/[0.04] px-3.5 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="ml-1.5 [font-family:var(--p-font-mono)] text-[0.78rem] text-slate-400">
                      developer.json
                    </span>
                  </div>
                  <pre className="m-0 max-w-full overflow-x-auto p-3 [font-family:var(--p-font-mono)] text-[0.72rem] leading-[1.65] whitespace-pre-wrap break-words text-slate-200 sm:p-3.5 sm:text-[0.76rem] md:p-4 md:text-[0.8rem] md:whitespace-pre">
                    <code className="whitespace-inherit">
                      {"{\n  "}
                      <span className="text-sky-400">&quot;name&quot;</span>
                      {": "}
                      <span className="text-emerald-400">
                        &quot;Phuwaret Phattarapakorn&quot;
                      </span>
                      {",\n  "}
                      <span className="text-sky-400">&quot;role&quot;</span>
                      {": "}
                      <span className="text-emerald-400">
                        &quot;Software Developer&quot;
                      </span>
                      {",\n  "}
                      <span className="text-sky-400">
                        &quot;education&quot;
                      </span>
                      {": "}
                      <span className="text-emerald-400">
                        &quot;KU Kamphaeng Saen (2026)&quot;
                      </span>
                      {",\n  "}
                      <span className="text-sky-400">&quot;stack&quot;</span>
                      {": ["}
                      <span className="text-emerald-400">&quot;Java&quot;</span>
                      {", "}
                      <span className="text-emerald-400">&quot;C&quot;</span>
                      {", "}
                      <span className="text-emerald-400">
                        &quot;React Native&quot;
                      </span>
                      {", "}
                      <span className="text-emerald-400">&quot;Expo&quot;</span>
                      {", "}
                      <span className="text-emerald-400">
                        &quot;Firebase&quot;
                      </span>
                      {"]\n}"}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className={SECTION_CLASS} id="about">
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>01 // ABOUT ME</span>
              <h2 className={SECTION_TITLE_CLASS}>เกี่ยวกับฉัน</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                ภาพรวมตัวตน เป้าหมาย และจุดแข็งในการทำงานด้านพัฒนาซอฟต์แวร์
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_1.15fr]">
              <article
                className={`${CARD_CLASS} portfolio-reveal flex min-w-0 max-w-full flex-col justify-between`}
              >
                <div>
                  <h3 className="mb-3.5 text-[1.2rem] font-semibold">
                    แนะนำตัว
                  </h3>
                  <p className="mb-6 text-[1.02rem] text-[var(--p-text-secondary)]">
                    บัณฑิตจบใหม่ด้านการพัฒนาซอฟต์แวร์
                    มีประสบการณ์ลงมือทำด้านการพัฒนาแอปพลิเคชัน
                    เรียนรู้เทคโนโลยีใหม่ได้เร็ว ทำงานร่วมกับทีมได้ดี
                    และรับมือกับความกดดันได้
                    พร้อมนำทักษะการเขียนโปรแกรมมาสร้างโซลูชันที่ใช้งานได้จริงเพื่อขับเคลื่อนเป้าหมายขององค์กร
                  </p>
                </div>
                <div className="grid gap-3 border-t border-[var(--p-border)] pt-5">
                  <div className="flex flex-col items-start justify-between gap-0.5 text-[0.94rem] sm:flex-row sm:items-center sm:gap-3">
                    <span className="text-[var(--p-text-muted)]">
                      ตำแหน่งที่สนใจ
                    </span>
                    <span className="text-left font-semibold sm:text-right">
                      Software Developer
                    </span>
                  </div>
                  <div className="flex flex-col items-start justify-between gap-0.5 text-[0.94rem] sm:flex-row sm:items-center sm:gap-3">
                    <span className="text-[var(--p-text-muted)]">
                      มหาวิทยาลัย
                    </span>
                    <span className="text-left font-semibold sm:text-right">
                      Kasetsart University (KPS)
                    </span>
                  </div>
                  <div className="flex flex-col items-start justify-between gap-0.5 text-[0.94rem] sm:flex-row sm:items-center sm:gap-3">
                    <span className="text-[var(--p-text-muted)]">
                      ปีที่สำเร็จการศึกษา
                    </span>
                    <span className="text-left font-semibold sm:text-right">
                      2026
                    </span>
                  </div>
                </div>
              </article>

              <div className="portfolio-reveal grid min-w-0 max-w-full grid-cols-1 gap-[18px] md:grid-cols-2">
                <div
                  className={`${CARD_CLASS} p-[22px] hover:-translate-y-1`}
                >
                  <div className="mb-3.5 inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[21px] w-[21px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <h3 className="mb-1.5 text-[1.02rem] font-semibold">
                    พัฒนาแอปพลิเคชันจริง
                  </h3>
                  <p className="text-[0.9rem] leading-[1.6] text-[var(--p-text-muted)]">
                    มีประสบการณ์ลงมือพัฒนาแอปพลิเคชันและโปรแกรมภายในเพื่อแก้ปัญหาการทำงานจริง
                  </p>
                </div>

                <div
                  className={`${CARD_CLASS} p-[22px] hover:-translate-y-1`}
                >
                  <div className="mb-3.5 inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[21px] w-[21px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <h3 className="mb-1.5 text-[1.02rem] font-semibold">
                    เรียนรู้เทคโนโลยีใหม่ได้เร็ว
                  </h3>
                  <p className="text-[0.9rem] leading-[1.6] text-[var(--p-text-muted)]">
                    เปิดรับเครื่องมือ ภาษา และเฟรมเวิร์กใหม่ ๆ
                    พร้อมปรับตัวให้ทันกับความต้องการของโปรเจกต์
                  </p>
                </div>

                <div
                  className={`${CARD_CLASS} p-[22px] hover:-translate-y-1`}
                >
                  <div className="mb-3.5 inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[21px] w-[21px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <h3 className="mb-1.5 text-[1.02rem] font-semibold">
                    ทำงานร่วมกับทีมได้ดี
                  </h3>
                  <p className="text-[0.9rem] leading-[1.6] text-[var(--p-text-muted)]">
                    สื่อสารชัดเจน
                    ประสานงานกับเพื่อนร่วมงานและหน่วยงานที่เกี่ยวข้องได้อย่างราบรื่น
                  </p>
                </div>

                <div
                  className={`${CARD_CLASS} p-[22px] hover:-translate-y-1`}
                >
                  <div className="mb-3.5 inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[21px] w-[21px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <h3 className="mb-1.5 text-[1.02rem] font-semibold">
                    รับมือความกดดันได้
                  </h3>
                  <p className="text-[0.9rem] leading-[1.6] text-[var(--p-text-muted)]">
                    รักษาความรอบคอบและความถูกต้องของงานได้แม้ภายใต้ข้อจำกัดด้านเวลาและภาระงาน
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          className={`${SECTION_CLASS} bg-[var(--p-bg-alt)]`}
          id="skills"
        >
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>
                02 // SKILLS &amp; TECH STACK
              </span>
              <h2 className={SECTION_TITLE_CLASS}>ทักษะและความเชี่ยวชาญ</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                ภาษาโปรแกรม เฟรมเวิร์ก ฐานข้อมูล
                และเครื่องมือที่ใช้ในการพัฒนาและทำงาน
              </p>
            </div>

            <div
              className="portfolio-reveal mb-[22px] flex flex-wrap gap-2 md:mb-7 md:gap-2.5 print:hidden"
              role="tablist"
              aria-label="ตัวกรองหมวดหมู่ทักษะ"
            >
              {SKILL_FILTERS.map((filter) => {
                const isActive = skillFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`cursor-pointer rounded-full border px-[13px] py-[7px] text-[0.84rem] font-medium transition-all duration-250 md:px-4 md:py-2 md:text-[0.88rem] ${
                      isActive
                        ? "border-transparent [background:var(--p-accent-gradient)] text-white"
                        : "border-[var(--p-border)] bg-[var(--p-surface)] text-[var(--p-text-secondary)] hover:border-[var(--p-border-strong)] hover:text-[var(--p-accent)]"
                    }`}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSkillFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div
              className="grid grid-cols-1 gap-[22px] md:grid-cols-2"
              id="skillsGrid"
            >
              {/* Programming Languages */}
              <article
                className={`${CARD_CLASS} portfolio-reveal min-w-0 max-w-full hover:-translate-y-1 ${!isSkillVisible("languages") ? "hidden" : ""}`}
              >
                <div className="mb-3.5 flex items-center gap-3.5">
                  <div className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[22px] w-[22px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="4 17 10 11 4 5" />
                      <line x1="12" x2="20" y1="19" y2="19" />
                    </svg>
                  </div>
                  <div>
                    <span className="mb-0.5 block [font-family:var(--p-font-mono)] text-[0.76rem] text-[var(--p-accent)]">
                      Programming Languages
                    </span>
                    <h3 className="text-[1.08rem] font-semibold">ภาษาโปรแกรม</h3>
                  </div>
                </div>
                <p className="mb-[18px] text-[0.92rem] text-[var(--p-text-muted)]">
                  พื้นฐานการเขียนโปรแกรมเชิงโครงสร้างและเชิงวัตถุสำหรับการพัฒนาซอฟต์แวร์และตรรกะระบบ
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    Java
                  </span>
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    C
                  </span>
                </div>
              </article>

              {/* Mobile Development */}
              <article
                className={`${CARD_CLASS} portfolio-reveal min-w-0 max-w-full hover:-translate-y-1 ${!isSkillVisible("mobile") ? "hidden" : ""}`}
              >
                <div className="mb-3.5 flex items-center gap-3.5">
                  <div className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[22px] w-[22px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                      <path d="M12 18h.01" />
                    </svg>
                  </div>
                  <div>
                    <span className="mb-0.5 block [font-family:var(--p-font-mono)] text-[0.76rem] text-[var(--p-accent)]">
                      Mobile Development
                    </span>
                    <h3 className="text-[1.08rem] font-semibold">
                      การพัฒนาแอปพลิเคชันมือถือ
                    </h3>
                  </div>
                </div>
                <p className="mb-[18px] text-[0.92rem] text-[var(--p-text-muted)]">
                  พัฒนาแอปพลิเคชันมือถือแบบ Cross-Platform
                  ที่ใช้งานง่ายและตอบสนองรวดเร็ว
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    React Native
                  </span>
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    Expo
                  </span>
                </div>
              </article>

              {/* Database & Cloud Services */}
              <article
                className={`${CARD_CLASS} portfolio-reveal min-w-0 max-w-full hover:-translate-y-1 ${!isSkillVisible("database") ? "hidden" : ""}`}
              >
                <div className="mb-3.5 flex items-center gap-3.5">
                  <div className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[22px] w-[22px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                    </svg>
                  </div>
                  <div>
                    <span className="mb-0.5 block [font-family:var(--p-font-mono)] text-[0.76rem] text-[var(--p-accent)]">
                      Database &amp; Cloud Services
                    </span>
                    <h3 className="text-[1.08rem] font-semibold">
                      ฐานข้อมูลและบริการคลาวด์
                    </h3>
                  </div>
                </div>
                <p className="mb-[18px] text-[0.92rem] text-[var(--p-text-muted)]">
                  เชื่อมต่อและจัดการข้อมูลแบบเรียลไทม์
                  รวมถึงบริการหลังบ้านบนคลาวด์สำหรับแอปพลิเคชัน
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    Firebase
                  </span>
                </div>
              </article>

              {/* Software & Tools */}
              <article
                className={`${CARD_CLASS} portfolio-reveal min-w-0 max-w-full hover:-translate-y-1 ${!isSkillVisible("tools") ? "hidden" : ""}`}
              >
                <div className="mb-3.5 flex items-center gap-3.5">
                  <div className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)]">
                    <svg
                      className="h-[22px] w-[22px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M3 9h18M3 15h18M9 3v18" />
                    </svg>
                  </div>
                  <div>
                    <span className="mb-0.5 block [font-family:var(--p-font-mono)] text-[0.76rem] text-[var(--p-accent)]">
                      Software &amp; Tools
                    </span>
                    <h3 className="text-[1.08rem] font-semibold">
                      ซอฟต์แวร์และเครื่องมือทำงาน
                    </h3>
                  </div>
                </div>
                <p className="mb-[18px] text-[0.92rem] text-[var(--p-text-muted)]">
                  จัดการ ตรวจสอบ และสรุปข้อมูลอย่างเป็นระบบเพื่อสนับสนุนการดำเนินงานขององค์กร
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center rounded-[10px] border border-[var(--p-border-strong)] bg-[var(--p-accent-soft)] px-[15px] py-[7px] [font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text)]">
                    Microsoft Excel
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className={SECTION_CLASS} id="experience">
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>03 // EXPERIENCE</span>
              <h2 className={SECTION_TITLE_CLASS}>ประสบการณ์ทำงาน</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                ประสบการณ์การทำงานจริงที่ผสานทั้งด้านการสนับสนุนงานไอทีและการพัฒนาโปรแกรมภายใน
              </p>
            </div>

            <div className="relative pl-[22px] before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-[2px] before:[background:linear-gradient(to_bottom,var(--p-accent),var(--p-border))] before:content-[''] sm:pl-[30px] sm:before:left-[7px]">
              <article className="portfolio-reveal relative">
                <div
                  className="absolute top-[22px] -left-[22px] h-3.5 w-3.5 rounded-full border-[3px] border-[var(--p-bg)] bg-[var(--p-accent)] shadow-[0_0_0_3px_var(--p-accent-soft)] sm:top-7 sm:-left-[30px] sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <div className={CARD_CLASS}>
                  <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--p-border)] pb-4">
                    <div>
                      <span className="mb-2 inline-block rounded-full bg-[var(--p-accent-soft)] px-2.5 py-1 [font-family:var(--p-font-mono)] text-[0.76rem] font-semibold text-[var(--p-accent)]">
                        Part-Time
                      </span>
                      <h3 className="[font-family:var(--p-font-display)] text-[1.15rem] font-bold sm:text-[1.35rem]">
                        Administrative &amp; IT Support
                      </h3>
                    </div>
                    <span className="rounded-full border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3.5 py-1.5 [font-family:var(--p-font-mono)] text-[0.9rem] font-semibold text-[var(--p-text-secondary)]">
                      ปี 2024
                    </span>
                  </div>

                  <ul className="m-0 mb-[22px] grid list-none gap-3.5 p-0">
                    <li className="relative flex flex-col gap-0.5 pl-5 before:absolute before:top-2.5 before:left-0 before:h-[7px] before:w-[7px] before:rounded-full before:bg-[var(--p-accent)] before:content-['']">
                      <strong className="font-medium text-[var(--p-text)]">
                        ตรวจสอบข้อมูลพนักงานเพื่อให้ฐานข้อมูลมีความถูกต้อง
                      </strong>
                      <span className="text-[0.86rem] text-[var(--p-text-muted)]">
                        Employee data verification
                      </span>
                    </li>
                    <li className="relative flex flex-col gap-0.5 pl-5 before:absolute before:top-2.5 before:left-0 before:h-[7px] before:w-[7px] before:rounded-full before:bg-[var(--p-accent)] before:content-['']">
                      <strong className="font-medium text-[var(--p-text)]">
                        ติดตามการเข้างานตามกะรายวันของพนักงาน
                      </strong>
                      <span className="text-[0.86rem] text-[var(--p-text-muted)]">
                        Monitored daily employee shift attendance
                      </span>
                    </li>
                    <li className="relative flex flex-col gap-0.5 pl-5 before:absolute before:top-2.5 before:left-0 before:h-[7px] before:w-[7px] before:rounded-full before:bg-[var(--p-accent)] before:content-['']">
                      <strong className="font-medium text-[var(--p-text)]">
                        พัฒนาโปรแกรมภายในเพื่อสนับสนุนการดำเนินงานของบริษัท
                      </strong>
                      <span className="text-[0.86rem] text-[var(--p-text-muted)]">
                        Developed internal programs to support company operations
                      </span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Verification",
                      "Shift Attendance Monitoring",
                      "Internal Software Development",
                      "IT Support",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3 py-[5px] text-[0.8rem] text-[var(--p-text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section
          className={`${SECTION_CLASS} bg-[var(--p-bg-alt)]`}
          id="education"
        >
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>04 // EDUCATION</span>
              <h2 className={SECTION_TITLE_CLASS}>ประวัติการศึกษา</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                เส้นทางการศึกษาตั้งแต่ระดับมัธยมศึกษาจนถึงระดับอุดมศึกษา
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
              <article
                className={`${CARD_CLASS} portfolio-reveal flex min-w-0 max-w-full flex-col justify-between hover:-translate-y-1`}
              >
                <div>
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <span className="rounded-full bg-[var(--p-accent-soft)] px-3 py-1 text-[0.85rem] font-semibold text-[var(--p-accent)]">
                      ระดับมหาวิทยาลัย
                    </span>
                    <span className="[font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text-muted)]">
                      2026
                    </span>
                  </div>
                  <h3 className="mb-1.5 [font-family:var(--p-font-display)] text-[1.1rem] font-bold leading-[1.35] sm:text-[1.22rem]">
                    Kasetsart University, Kamphaeng Saen Campus
                  </h3>
                  <p className="mb-[22px] text-[0.92rem] text-[var(--p-text-muted)]">
                    มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน
                  </p>
                </div>
                <div className="border-t border-[var(--p-border)] pt-4">
                  <span className="inline-flex items-center gap-2.5 rounded-[10px] border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3.5 py-1.5">
                    <span className="[font-family:var(--p-font-mono)] text-[0.8rem] text-[var(--p-text-muted)]">
                      GPAX
                    </span>
                    <strong className="[font-family:var(--p-font-mono)] text-[1rem] text-[var(--p-accent)]">
                      2.63
                    </strong>
                  </span>
                </div>
              </article>

              <article
                className={`${CARD_CLASS} portfolio-reveal flex min-w-0 max-w-full flex-col justify-between hover:-translate-y-1`}
              >
                <div>
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <span className="rounded-full bg-[var(--p-accent-soft)] px-3 py-1 text-[0.85rem] font-semibold text-[var(--p-accent)]">
                      ระดับมัธยมศึกษา
                    </span>
                    <span className="[font-family:var(--p-font-mono)] text-[0.88rem] font-semibold text-[var(--p-text-muted)]">
                      2017–2022
                    </span>
                  </div>
                  <h3 className="mb-1.5 [font-family:var(--p-font-display)] text-[1.1rem] font-bold leading-[1.35] sm:text-[1.22rem]">
                    Nongchangwittaya
                  </h3>
                  <p className="mb-[22px] text-[0.92rem] text-[var(--p-text-muted)]">
                    โรงเรียนหนองฉางวิทยา
                  </p>
                </div>
                <div className="border-t border-[var(--p-border)] pt-4">
                  <span className="inline-flex items-center gap-2.5 rounded-[10px] border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3.5 py-1.5">
                    <span className="[font-family:var(--p-font-mono)] text-[0.8rem] text-[var(--p-text-muted)]">
                      GPAX
                    </span>
                    <strong className="[font-family:var(--p-font-mono)] text-[1rem] text-[var(--p-accent)]">
                      2.87
                    </strong>
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Referees Section */}
        <section className={SECTION_CLASS} id="referees">
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>05 // REFEREES</span>
              <h2 className={SECTION_TITLE_CLASS}>บุคคลอ้างอิง</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                ข้อมูลบุคคลอ้างอิงสำหรับการตรวจสอบประวัติการทำงาน
              </p>
            </div>

            <div className="portfolio-reveal">
              <article
                className={`${CARD_CLASS} flex max-w-[780px] flex-col items-start gap-4 md:flex-row md:gap-[22px]`}
              >
                <div
                  className="inline-flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl [background:var(--p-accent-gradient)] [font-family:var(--p-font-display)] text-[1.45rem] font-extrabold text-white"
                  aria-hidden="true"
                >
                  T
                </div>
                <div>
                  <span className="mb-1 inline-block text-[0.84rem] font-semibold text-[var(--p-accent)]">
                    หัวหน้างาน (Boss)
                  </span>
                  <h3 className="mb-2.5 [font-family:var(--p-font-display)] text-[1.25rem] font-bold">
                    Boss : Toon
                  </h3>
                  <p className="flex items-start gap-2.5 break-words text-[0.95rem] text-[var(--p-text-secondary)]">
                    <svg
                      className="mt-[3px] h-[19px] w-[19px] shrink-0 text-[var(--p-accent)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>
                      173 Soi Rakkandee Road, Uthai Mai Subdistrict, Mueang
                      Uthai Thani District, Uthai Thani 61000, Thailand
                    </span>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          className={`${SECTION_CLASS} bg-[var(--p-bg-alt)]`}
          id="contact"
        >
          <div className={CONTAINER_CLASS}>
            <div className="portfolio-reveal mb-[30px] max-w-[680px] md:mb-11">
              <span className={SECTION_TAG_CLASS}>06 // CONTACT</span>
              <h2 className={SECTION_TITLE_CLASS}>ติดต่อฉัน</h2>
              <p className={SECTION_SUBTITLE_CLASS}>
                ยินดีรับโอกาสในการร่วมงาน ตำแหน่ง Software Developer
                หรือพูดคุยแลกเปลี่ยนด้านการพัฒนาซอฟต์แวร์
              </p>
            </div>

            <div className="portfolio-reveal grid grid-cols-1 gap-5 md:grid-cols-2">
              <div
                className={`${CARD_CLASS} flex min-w-0 max-w-full items-center gap-3 p-4 sm:gap-4 sm:p-[22px]`}
              >
                <div className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)] sm:h-12 sm:w-12">
                  <svg
                    className="h-[22px] w-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[0.84rem] text-[var(--p-text-muted)]">
                    โทรศัพท์
                  </span>
                  <a
                    href="tel:0613201356"
                    className="break-words text-[0.94rem] font-semibold text-inherit no-underline transition-colors duration-250 hover:text-[var(--p-accent)] sm:text-[1.02rem]"
                  >
                    061-320-1356
                  </a>
                </div>
                <button
                  type="button"
                  className="shrink-0 cursor-pointer rounded-[9px] border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3 py-1.5 text-[0.8rem] font-semibold text-[var(--p-text-secondary)] transition-all duration-250 hover:border-[var(--p-border-strong)] hover:text-[var(--p-accent)] sm:px-3.5 sm:py-[7px] sm:text-[0.84rem] print:hidden"
                  onClick={() =>
                    handleCopy("061-320-1356", "เบอร์โทรศัพท์", "phone")
                  }
                >
                  {copiedKey === "phone" ? "คัดลอกแล้ว" : "คัดลอก"}
                </button>
              </div>

              <div
                className={`${CARD_CLASS} flex min-w-0 max-w-full items-center gap-3 p-4 sm:gap-4 sm:p-[22px]`}
              >
                <div className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[var(--p-accent-soft)] text-[var(--p-accent)] sm:h-12 sm:w-12">
                  <svg
                    className="h-[22px] w-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[0.84rem] text-[var(--p-text-muted)]">
                    อีเมล
                  </span>
                  <a
                    href="mailto:phuwaret.p@ku.th"
                    className="break-words text-[0.94rem] font-semibold text-inherit no-underline transition-colors duration-250 hover:text-[var(--p-accent)] sm:text-[1.02rem]"
                  >
                    phuwaret.p@ku.th
                  </a>
                </div>
                <button
                  type="button"
                  className="shrink-0 cursor-pointer rounded-[9px] border border-[var(--p-border)] bg-[var(--p-bg-alt)] px-3 py-1.5 text-[0.8rem] font-semibold text-[var(--p-text-secondary)] transition-all duration-250 hover:border-[var(--p-border-strong)] hover:text-[var(--p-accent)] sm:px-3.5 sm:py-[7px] sm:text-[0.84rem] print:hidden"
                  onClick={() =>
                    handleCopy("phuwaret.p@ku.th", "อีเมล", "email")
                  }
                >
                  {copiedKey === "email" ? "คัดลอกแล้ว" : "คัดลอก"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--p-border)] bg-[var(--p-bg)] py-7">
        <div
          className={`${CONTAINER_CLASS} flex flex-col flex-wrap items-center justify-between gap-2 text-center md:flex-row md:gap-3.5 md:text-left`}
        >
          <div className="inline-flex items-center gap-2.5 text-[0.94rem] font-medium">
            <span>Phuwaret Phattarapakorn — Software Developer</span>
          </div>
          <p className="text-[0.86rem] text-[var(--p-text-muted)]">
            &copy; <span>{currentYear}</span> Phuwaret Phattarapakorn. All
            rights reserved.
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        type="button"
        className={`fixed right-4 bottom-4 z-[950] inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-xl border border-[var(--p-border-strong)] bg-[var(--p-surface-solid)] text-[var(--p-accent)] [box-shadow:var(--p-shadow-md)] transition-all duration-250 hover:bg-[var(--p-accent)] hover:text-white sm:right-6 sm:bottom-6 sm:h-[46px] sm:w-[46px] print:hidden ${
          showBackToTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0"
        }`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="กลับขึ้นด้านบน"
        title="กลับขึ้นด้านบน"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>

      {/* Toast Notification */}
      <div
        className={`pointer-events-none fixed bottom-5 left-1/2 z-[1200] w-max max-w-[calc(100vw-32px)] rounded-full border border-[var(--p-border-strong)] bg-[var(--p-surface-solid)] px-4 py-2.5 text-center text-[0.85rem] font-medium text-[var(--p-text)] [box-shadow:var(--p-shadow-md)] transition-all duration-250 sm:bottom-7 sm:px-5 sm:py-3 sm:text-[0.9rem] print:hidden ${
          toastVisible
            ? "-translate-x-1/2 translate-y-0 opacity-100"
            : "-translate-x-1/2 translate-y-4 opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}
