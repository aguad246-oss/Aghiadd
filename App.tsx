import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowUp,
  ArrowUpLeft,
  Menu,
  X,
} from "lucide-react";

type SectionId = "home" | "about" | "projects";

const navigation: { id: SectionId; label: string }[] = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "نبذة عني" },
  { id: "projects", label: "مشاريعي" },
];

// Titles and previews come from the live websites rather than search caches.
const projects = [
  {
    id: "01",
    name: "Luxury Massage & Spa",
    language: "en",
    category: "موقع مساج وسبا",
    description:
      "موقع لمركز مساج وسبا يعرض جلسات الاسترخاء والباقات، مع إمكانية طلب حجز موعد عبر واتساب.",
    url: "https://aguad246-oss.github.io/msag2/",
    path: "aguad246-oss.github.io/msag2/",
    image: "./images/msag2-preview.webp",
    theme: "luxury",
  },
  {
    id: "02",
    name: "كوكب الخدمات",
    language: "ar",
    category: "موقع خدمات إلكترونية",
    description:
      "موقع للخدمات الإلكترونية الحكومية والتجارية، يعرّف بالخدمات المتاحة وخطوات طلبها ووسائل التواصل.",
    url: "https://aguad246-oss.github.io/kokb-alkadmat/",
    path: "aguad246-oss.github.io/kokb-alkadmat/",
    image: "./images/kokb-alkadmat-preview.webp",
    theme: "services",
  },
  {
    id: "03",
    name: "Massage & Relax",
    language: "en",
    category: "موقع مساج واسترخاء",
    description:
      "موقع لمركز مساج واسترخاء يعرض أنواع الجلسات ومعلومات المركز، ويتيح طلب حجز موعد.",
    url: "https://aguad246-oss.github.io/msaag/",
    path: "aguad246-oss.github.io/msaag/",
    image: "./images/msaag-preview.webp",
    theme: "relax",
  },
];

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#home"
      className={`wordmark${footer ? " wordmark-footer" : ""}`}
      aria-label="أغيد، العودة إلى الرئيسية"
      dir="ltr"
    >
      Aghiad<span>.</span>
    </a>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <p className="section-label">
      <span className="section-line" aria-hidden="true" />
      {children}
      <span className="section-number" dir="ltr" aria-hidden="true">
        / {number}
      </span>
    </p>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateNavigation = () => {
      setScrolled(window.scrollY > 24);
      let current: SectionId = "home";
      for (const item of navigation) {
        const section = document.getElementById(item.id);
        if (
          section &&
          section.getBoundingClientRect().top <= window.innerHeight * 0.4
        )
          current = item.id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateNavigation);
    };
    updateNavigation();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 760) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const navigate = (id: SectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <div className="portfolio" dir="rtl">
      <a className="skip-link" href="#main-content">
        انتقل إلى المحتوى
      </a>
      <header
        className={`site-header${scrolled || mobileOpen ? " is-scrolled" : ""}`}
      >
        <div className="shell header-inner">
          <Wordmark />
          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : ""}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="header-cta"
            href="#projects"
            onClick={() => navigate("projects")}
          >
            لنستكشف الأعمال
            <ArrowUpLeft size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="قائمة التنقل للجوال"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              {navigation.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                  onClick={() => navigate(item.id)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      {mobileOpen && (
        <button
          type="button"
          className="menu-backdrop"
          tabIndex={-1}
          aria-label="إغلاق قائمة التنقل"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-heading">
          <motion.img
            className="hero-image"
            src="./images/creative-workspace.jpg"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            initial={reduceMotion ? false : { scale: 1.045 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="shell hero-layout">
            <motion.div
              className="hero-copy"
              variants={stagger}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
            >
              <motion.p className="hero-intro" variants={rise}>
                <span aria-hidden="true" />
                أهلاً بك في مساحتي الرقمية
              </motion.p>
              <motion.h1
                id="hero-heading"
                className="hero-name"
                dir="ltr"
                variants={rise}
              >
                Aghiad<span>.</span>
              </motion.h1>
              <motion.p className="hero-tagline" variants={rise}>
                من الفكرة إلى <span>واقع رقمي.</span>
              </motion.p>
              <motion.p className="hero-description" variants={rise}>
                أنا أغيد، أستخدم أدوات الذكاء الاصطناعي
                <br />
                لإنشاء وتنفيذ المشاريع.
              </motion.p>
              <motion.div className="hero-actions" variants={rise}>
                <a className="primary-button" href="#projects">
                  استكشف مشاريعي
                  <ArrowDownLeft
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>
                <a className="text-button" href="#about">
                  تعرّف عليّ
                  <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>
          </div>
          <a
            className="hero-scroll"
            href="#about"
            aria-label="مرّر إلى النبذة التعريفية"
          >
            <span>المزيد في الأسفل</span>
            <span className="scroll-track" aria-hidden="true">
              <ArrowDown size={15} strokeWidth={1.3} />
            </span>
          </a>
          <div className="hero-bottom-line" aria-hidden="true" />
        </section>

        <section
          id="about"
          className="about-section"
          aria-labelledby="about-heading"
        >
          <motion.div
            className="shell about-grid"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.div variants={rise}>
              <SectionLabel number="01">نبذة عني</SectionLabel>
              <h2 id="about-heading" className="about-title">
                فضول يقود الفكرة،
                <br />
                <span>وأدوات تساعد على تنفيذها.</span>
              </h2>
            </motion.div>
            <motion.div className="about-copy" variants={rise}>
              <p>
                أنا أغيد. أعمل على إنشاء وتنفيذ المشاريع بمساعدة
                <strong> أدوات الذكاء الاصطناعي.</strong>
              </p>
              <p>
                هذه المساحة تجمع مشاريعي الثلاثة، لتتعرف على ما أنجزته، وتستكشف
                كل مشروع بنفسك من خلال موقعه المباشر.
              </p>
            </motion.div>
          </motion.div>
        </section>

        <section
          id="projects"
          className="projects-section"
          aria-labelledby="projects-heading"
        >
          <div className="shell">
            <motion.div
              className="projects-heading-row"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              <motion.div variants={rise}>
                <SectionLabel number="02">مشاريعي</SectionLabel>
                <h2 id="projects-heading" className="section-title">
                  أفكار أصبحت واقعاً<span>.</span>
                </h2>
              </motion.div>
              <motion.p className="projects-intro" variants={rise}>
                ثلاثة مشاريع، لكلٍّ منها تجربته.
                <br />
                ألقِ نظرة، واستكشف المواقع مباشرةً.
              </motion.p>
            </motion.div>
            <motion.div
              className="projects-grid"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              {projects.map((project) => (
                <motion.article
                  key={project.id}
                  className="project-item"
                  variants={rise}
                >
                  <a
                    href={project.url}
                    className="project-card group"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`زيارة مشروع ${project.name}، يفتح في علامة تبويب جديدة`}
                  >
                    <div className={`project-preview preview-${project.theme}`}>
                      <div className="browser-window" dir="ltr">
                        <div className="browser-toolbar" aria-hidden="true">
                          <div className="browser-dots">
                            <i />
                            <i />
                            <i />
                          </div>
                          <span>{project.path}</span>
                          <span className="browser-more">+</span>
                        </div>
                        <img
                          src={project.image}
                          alt={`لقطة فعلية للصفحة الرئيسية لموقع ${project.name}`}
                          width={1080}
                          height={750}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                    <div className="project-body">
                      <div className="project-category">
                        <span>{project.category}</span>
                        <span className="project-number" dir="ltr">
                          {project.id}
                        </span>
                      </div>
                      <h3
                        className="project-title"
                        lang={project.language}
                        dir={project.language === "en" ? "ltr" : "rtl"}
                      >
                        {project.name}
                      </h3>
                      <p className="project-description">
                        {project.description}
                      </p>
                      <div className="project-link">
                        <span>زيارة المشروع</span>
                        <span className="project-arrow">
                          <ArrowUpLeft
                            size={19}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </a>
                </motion.article>
              ))}
            </motion.div>
            <p className="projects-note">
              <span aria-hidden="true" />
              جميع المعاينات من المواقع الفعلية، والروابط تفتح في علامة تبويب
              جديدة.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-brand">
            <Wordmark footer />
            <span className="copyright">&copy; {new Date().getFullYear()}</span>
          </div>
          <p>من فكرة، إلى تجربة رقمية.</p>
          <a className="back-to-top" href="#home">
            العودة للأعلى
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
