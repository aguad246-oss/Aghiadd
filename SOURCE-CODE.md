# الأكواد الكاملة لملف أعمال أغيد Aghiad

كل مربع أدناه يحتوي ملفا واحدا كاملا. انسخ محتوى المربع فقط إلى المسار المحدد فوقه، مع الحفاظ على امتداد الملف. عند التعديل، استبدل النسخة القديمة كاملة.

هذه نسخة React وTypeScript، وليست Java أو ملفات HTML تعمل وحدها دون بناء. لا تخلط TSX بملفات JavaScript. اتبع README-AR.md للتشغيل والنشر.

يجب نسخ public/images وsrc/assets/fonts وpublic/licenses من الحزمة أيضا. الصور والخطوط ملفات ثنائية لا تنسخ من مربعات نصية. ملف package-lock.json مرفق كاملا في الحزمة، أو يولد تلقائيا عند تنفيذ npm install.

## الملف 1: `index.html`

اللغة: **HTML**

المكان: المجلد الرئيسي للموقع. ملف HTML الذي يشغل واجهة React.

```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#10130f" />
    <meta
      name="description"
      content="ملف أعمال أغيد Aghiad. إنشاء وتنفيذ المشاريع بمساعدة أدوات الذكاء الاصطناعي. استكشف مشاريعي الثلاثة ومواقعها الفعلية."
    />
    <meta property="og:title" content="Aghiad | أغيد - ملف الأعمال" />
    <meta
      property="og:description"
      content="من الفكرة إلى واقع رقمي. مشاريعي التي أنشأتها بمساعدة أدوات الذكاء الاصطناعي."
    />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ar_AR" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <link rel="preload" as="image" href="./images/creative-workspace.jpg" />
    <title>Aghiad | أغيد - ملف الأعمال</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## الملف 2: `src/App.tsx`

اللغة: **TypeScript مع JSX (TSX)**

المكان: داخل مجلد src. استبدل محتوى App.tsx كاملا بهذا الكود.

```tsx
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
```

## الملف 3: `src/index.css`

اللغة: **CSS**

المكان: داخل مجلد src. استبدل محتوى index.css كاملا بهذا التنسيق.

```css
@import "tailwindcss";

@font-face {
  font-family: "IBM Plex Sans Arabic";
  src: url("./assets/fonts/ibm-plex-sans-arabic-400.woff2") format("woff2");
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Sans Arabic";
  src: url("./assets/fonts/ibm-plex-sans-arabic-500.woff2") format("woff2");
  font-style: normal;
  font-weight: 500;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Sans Arabic";
  src: url("./assets/fonts/ibm-plex-sans-arabic-600.woff2") format("woff2");
  font-style: normal;
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "Manrope";
  src: url("./assets/fonts/manrope-400-800.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 800;
  font-display: swap;
}

@theme {
  --font-sans: "IBM Plex Sans Arabic", "Manrope", sans-serif;
  --color-accent: #c1dca0;
  --color-canvas: #10130f;
}

:root {
  font-family: "IBM Plex Sans Arabic", "Manrope", sans-serif;
  color: #eeeee7;
  background: #10130f;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  --accent: #c1dca0;
  --muted: #9b9e94;
  --border: rgba(213, 226, 197, 0.1);
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 110px;
}
body {
  margin: 0;
  min-width: 320px;
}
button,
a {
  -webkit-tap-highlight-color: transparent;
}
button,
input {
  font: inherit;
}
button,
a,
img {
  -webkit-user-drag: none;
}
a {
  color: inherit;
  text-decoration: none;
}
button {
  cursor: pointer;
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 6px;
}
::selection {
  color: #10130f;
  background: var(--accent);
}
img {
  display: block;
  max-width: 100%;
}
button,
h1,
h2,
h3,
p {
  margin: 0;
}
main:focus {
  outline: none;
}
.shell {
  width: calc(100% - 112px);
  max-width: 1240px;
  margin-inline: auto;
}
.skip-link {
  position: fixed;
  top: 12px;
  right: 20px;
  z-index: 100;
  padding: 12px 24px;
  color: #10130f;
  background: var(--accent);
  border-radius: 4px;
  transform: translateY(-160%);
}
.skip-link:focus {
  transform: translateY(0);
}

.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  border-bottom: 1px solid rgba(226, 235, 214, 0.09);
  background: rgba(13, 16, 12, 0.4);
  transition:
    background 0.35s,
    backdrop-filter 0.35s;
}
.site-header.is-scrolled {
  background: rgba(15, 19, 14, 0.95);
  backdrop-filter: blur(18px);
}
.header-inner {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  height: 86px;
}
.wordmark {
  justify-self: start;
  font-family: "Manrope", sans-serif;
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -1.5px;
  line-height: 1.2;
}
.wordmark span {
  color: var(--accent);
}
.desktop-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 37px;
}
.desktop-nav a {
  position: relative;
  padding: 30px 0;
  color: #b0b3a9;
  font-size: 14px;
  white-space: nowrap;
  transition: color 0.2s;
}
.desktop-nav a::after {
  content: "";
  position: absolute;
  bottom: 18px;
  left: calc(50% - 2px);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transform: translateY(4px);
  transition:
    transform 0.2s,
    opacity 0.2s;
}
.desktop-nav a:hover,
.desktop-nav a.is-active {
  color: var(--accent);
}
.desktop-nav a.is-active::after {
  opacity: 1;
  transform: translateY(0);
}
.header-cta {
  display: inline-flex;
  justify-self: end;
  gap: 24px;
  align-items: center;
  padding: 10px 17px;
  border: 1px solid #5a6350;
  border-radius: 5px;
  font-size: 13px;
  color: #dde6d2;
  background: rgba(12, 17, 10, 0.3);
  transition:
    background 0.2s,
    border-color 0.2s;
}
.header-cta:hover {
  background: rgba(193, 220, 160, 0.08);
  border-color: var(--accent);
}
.header-cta svg {
  color: var(--accent);
}
.menu-toggle,
.mobile-nav,
.menu-backdrop {
  display: none;
}

.hero {
  position: relative;
  min-height: 760px;
  overflow: hidden;
  isolation: isolate;
  background: #0b0e09;
}
.hero-image {
  position: absolute;
  inset: 0;
  z-index: -3;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 57%;
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    linear-gradient(
      90deg,
      rgba(7, 11, 7, 0.02) 15%,
      rgba(7, 11, 7, 0.07) 42%,
      rgba(7, 11, 7, 0.12) 100%
    ),
    linear-gradient(
      0deg,
      #10130f 0%,
      rgba(16, 19, 15, 0.1) 25%,
      transparent 60%
    );
}
.hero-layout {
  display: flex;
  align-items: center;
  min-height: 760px;
  padding-block: 147px 118px;
}
.hero-copy {
  width: 530px;
  max-width: 50%;
}
.hero-intro {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #c3c7b8;
}
.hero-intro > span {
  display: inline-block;
  width: 25px;
  height: 1px;
  background: var(--accent);
}
.hero-name {
  margin: 17px -4px 15px 0;
  font-family: "Manrope", sans-serif;
  font-size: clamp(90px, 9.1vw, 130px);
  font-weight: 600;
  letter-spacing: -8px;
  line-height: 1.1;
  text-align: right;
  color: #f0f0e8;
}
.hero-name span {
  color: var(--accent);
}
.hero-tagline {
  margin-top: 15px;
  font-size: clamp(25px, 2.5vw, 35px);
  font-weight: 500;
  line-height: 1.6;
}
.hero-tagline > span {
  color: var(--accent);
}
.hero-description {
  margin-top: 20px;
  color: #b2b6a8;
  font-size: 17px;
  line-height: 1.95;
}
.hero-actions {
  display: flex;
  align-items: center;
  gap: 32px;
  margin-top: 31px;
}
.primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  min-height: 51px;
  padding: 13px 23px;
  border-radius: 5px;
  background: var(--accent);
  color: #1d2916;
  font-size: 14px;
  font-weight: 500;
  transition:
    background 0.25s,
    transform 0.25s;
}
.primary-button:hover {
  background: #d0e9b4;
  transform: translateY(-2px);
}
.primary-button svg {
  transition: transform 0.25s;
}
.primary-button:hover svg {
  transform: translate(-2px, 2px);
}
.text-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #c2c6bb;
  transition: color 0.2s;
}
.text-button:hover {
  color: var(--accent);
}
.text-button svg {
  color: #929b86;
  transition: transform 0.25s;
}
.text-button:hover svg {
  transform: translateY(3px);
}
.hero-scroll {
  position: absolute;
  bottom: 28px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transform: translateX(-50%);
  font-size: 11px;
  color: #8d9382;
  transition: color 0.2s;
}
.hero-scroll:hover {
  color: var(--accent);
}
.scroll-track {
  display: grid;
  place-items: center;
  width: 23px;
  height: 34px;
  border: 1px solid #4a5240;
  border-radius: 15px;
}
.scroll-track svg {
  transition: transform 0.25s;
}
.hero-scroll:hover svg {
  transform: translateY(4px);
}
.hero-bottom-line {
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #343b2d 50%, transparent);
}

.about-section {
  padding-block: 84px 88px;
  background: #10130f;
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 90px;
  align-items: center;
}
.section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 21px;
  font-size: 13px;
  color: var(--accent);
}
.section-line {
  width: 22px;
  height: 1px;
  background: #7f946b;
}
.section-number {
  margin-inline-start: 7px;
  font:
    10px "Manrope",
    sans-serif;
  color: #828a78;
  letter-spacing: 1px;
}
.about-title {
  font-size: clamp(25px, 2.5vw, 34px);
  line-height: 1.65;
  font-weight: 500;
}
.about-title > span {
  color: #a0a798;
}
.about-copy {
  padding-top: 25px;
}
.about-copy p:first-child {
  font-size: 21px;
  line-height: 1.95;
  font-weight: 400;
}
.about-copy strong {
  font-weight: 400;
  color: var(--accent);
}
.about-copy p + p {
  margin-top: 15px;
  font-size: 15px;
  line-height: 1.95;
  color: #969d8e;
  max-width: 510px;
}

.projects-section {
  padding-block: 70px 63px;
  border-top: 1px solid var(--border);
  background: #131711;
}
.projects-heading-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 36px;
  margin-bottom: 39px;
}
.projects-heading-row .section-label {
  margin-bottom: 13px;
}
.section-title {
  font-size: clamp(29px, 3.2vw, 40px);
  line-height: 1.5;
  font-weight: 500;
}
.section-title > span {
  color: var(--accent);
}
.projects-intro {
  font-size: 14px;
  color: #9ba392;
  line-height: 1.9;
  padding-bottom: 4px;
}
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
.project-item {
  display: flex;
  min-width: 0;
}
.project-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  border: 1px solid #2b3326;
  border-radius: 9px;
  background: #171d14;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.project-card:hover {
  border-color: #70875c;
  transform: translateY(-5px);
}
.project-preview {
  overflow: hidden;
  padding: 27px 18px 0;
  height: 244px;
  border-bottom: 1px solid #30382b;
}
.preview-luxury {
  background: #333229;
}
.preview-services {
  background: #323a35;
}
.preview-relax {
  background: #3b372e;
}
.browser-window {
  height: 100%;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-bottom: 0;
  border-radius: 6px 6px 0 0;
  overflow: hidden;
  background: #ecece8;
  box-shadow: 0 7px 30px rgba(0, 0, 0, 0.2);
  transform: translateY(3px);
  transform-origin: bottom center;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-card:hover .browser-window {
  transform: translateY(0) scale(1.025);
}
.browser-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 23px;
  padding: 0 8px;
  background: #ecece8;
  color: #62685b;
}
.browser-dots {
  display: flex;
  gap: 3px;
  flex: 0 0 auto;
}
.browser-dots i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #b7b8b2;
}
.browser-toolbar > span:not(.browser-more) {
  flex: 1;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font:
    7px "Manrope",
    sans-serif;
}
.browser-more {
  font:
    11px "Manrope",
    sans-serif;
}
.browser-window > img {
  width: 100%;
  height: calc(100% - 23px);
  object-fit: cover;
  object-position: center top;
}
.project-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px 24px 17px;
}
.project-category {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #a1b18f;
}
.project-number {
  font:
    10px "Manrope",
    sans-serif;
  color: #8b967f;
  letter-spacing: 1px;
}
.project-title {
  margin-top: 13px;
  margin-bottom: 13px;
  min-height: 30px;
  text-align: right;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.45;
  color: #edeee7;
}
.project-title:lang(en) {
  font-family: "Manrope", sans-serif;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.55px;
  padding-top: 2px;
}
.project-description {
  flex: 1;
  min-height: 79px;
  font-size: 13px;
  line-height: 1.95;
  color: #a2a997;
}
.project-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 22px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  font-weight: 500;
  color: #d5e3c4;
}
.project-arrow {
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border: 1px solid #3a4830;
  border-radius: 50%;
  transition:
    background 0.25s,
    color 0.25s,
    border-color 0.25s;
}
.project-arrow svg {
  transition: transform 0.25s;
}
.project-card:hover .project-arrow {
  background: var(--accent);
  color: #182211;
  border-color: var(--accent);
}
.project-card:hover .project-arrow svg {
  transform: translate(-1px, -1px);
}
.projects-note {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  color: #929b86;
  font-size: 11px;
  line-height: 1.8;
}
.projects-note > span {
  display: block;
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #a8bd90;
}

.site-footer {
  border-top: 1px solid var(--border);
  background: #10130f;
}
.footer-inner {
  min-height: 108px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 17px;
}
.wordmark-footer {
  font-size: 24px;
}
.copyright {
  font:
    10px "Manrope",
    sans-serif;
  color: #77816c;
  direction: ltr;
}
.footer-inner > p {
  color: #8f9983;
  font-size: 12px;
}
.back-to-top {
  display: inline-flex;
  gap: 13px;
  align-items: center;
  font-size: 12px;
  color: #b4c1a4;
  transition: color 0.2s;
}
.back-to-top:hover {
  color: var(--accent);
}
.back-to-top svg {
  transition: transform 0.2s;
}
.back-to-top:hover svg {
  transform: translateY(-3px);
}

@media (min-width: 1600px) {
  .hero,
  .hero-layout {
    min-height: 830px;
  }
  .hero-layout {
    padding-block: 155px 130px;
  }
  .hero-copy {
    width: 570px;
  }
}
@media (max-width: 1100px) {
  .shell {
    width: calc(100% - 72px);
  }
  .hero,
  .hero-layout {
    min-height: 700px;
  }
  .hero-copy {
    max-width: 53%;
  }
  .hero-name {
    font-size: 105px;
    letter-spacing: -6px;
  }
  .hero-tagline {
    font-size: 28px;
  }
  .hero-description {
    font-size: 15px;
  }
  .hero-actions {
    gap: 25px;
  }
  .about-grid {
    gap: 50px;
  }
  .about-copy p:first-child {
    font-size: 19px;
  }
  .projects-grid {
    gap: 16px;
  }
  .project-preview {
    height: 207px;
    padding: 24px 13px 0;
  }
  .project-body {
    padding: 21px 18px 15px;
  }
  .project-title:lang(en) {
    font-size: 16px;
  }
  .project-description {
    font-size: 12px;
    min-height: 92px;
  }
}
@media (max-width: 900px) and (min-width: 761px) {
  .header-inner {
    grid-template-columns: 0.8fr 1.2fr 1fr;
  }
  .desktop-nav {
    gap: 24px;
  }
  .header-cta {
    gap: 15px;
    font-size: 12px;
    padding-inline: 12px;
  }
  .hero-name {
    font-size: 91px;
  }
  .hero-tagline {
    font-size: 25px;
  }
  .hero-actions {
    gap: 22px;
  }
  .primary-button {
    padding-inline: 16px;
    gap: 15px;
    font-size: 13px;
  }
  .text-button {
    font-size: 13px;
    gap: 7px;
  }
  .about-grid {
    gap: 32px;
  }
  .about-title {
    font-size: 24px;
  }
  .about-copy p:first-child {
    font-size: 18px;
  }
  .about-copy p + p {
    font-size: 13px;
  }
  .project-preview {
    height: 175px;
    padding: 18px 10px 0;
  }
  .project-title:lang(en) {
    font-size: 14px;
  }
  .project-body {
    padding-inline: 15px;
  }
  .project-description {
    min-height: 108px;
  }
  .project-category {
    font-size: 10px;
  }
}
@media (max-width: 760px) {
  html {
    scroll-padding-top: 90px;
  }
  .shell {
    width: calc(100% - 40px);
  }
  .header-inner {
    height: 72px;
    display: flex;
    justify-content: space-between;
  }
  .wordmark {
    font-size: 26px;
  }
  .desktop-nav,
  .header-cta {
    display: none;
  }
  .menu-toggle {
    display: grid;
    place-items: center;
    border: 1px solid #46513b;
    border-radius: 4px;
    width: 40px;
    height: 38px;
    background: transparent;
    color: var(--accent);
  }
  .mobile-nav {
    display: flex;
    flex-direction: column;
    padding: 12px 20px 22px;
    background: #131910;
    border-bottom: 1px solid #34412a;
  }
  .mobile-nav a {
    display: flex;
    justify-content: space-between;
    padding: 17px 7px;
    border-bottom: 1px solid var(--border);
    color: #d1dbc6;
    font-size: 16px;
  }
  .mobile-nav a[aria-current] {
    color: var(--accent);
  }
  .mobile-nav-number {
    font:
      11px "Manrope",
      sans-serif;
    color: #7a886b;
  }
  .menu-backdrop {
    position: fixed;
    display: block;
    z-index: 40;
    inset: 72px 0 0;
    width: 100%;
    height: calc(100dvh - 72px);
    border: 0;
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(3px);
  }
  .hero,
  .hero-layout {
    min-height: 820px;
  }
  .hero-layout {
    align-items: flex-start;
    padding-block: 137px 310px;
  }
  .hero-copy {
    width: 100%;
    max-width: none;
  }
  .hero-image {
    object-fit: cover;
    object-position: 20% bottom;
    opacity: 0.7;
  }
  .hero-shade {
    background: linear-gradient(
      180deg,
      rgba(10, 14, 9, 0.94) 0%,
      rgba(10, 14, 9, 0.92) 31%,
      rgba(10, 14, 9, 0.66) 53%,
      rgba(10, 14, 9, 0.12) 73%,
      #10130f 100%
    );
  }
  .hero-intro {
    font-size: 13px;
  }
  .hero-name {
    width: fit-content;
    margin-top: 15px;
    margin-right: -3px;
    font-size: clamp(86px, 17vw, 116px);
    letter-spacing: -6px;
  }
  .hero-tagline {
    margin-top: 13px;
    font-size: 29px;
  }
  .hero-description {
    font-size: 15px;
    margin-top: 14px;
  }
  .hero-actions {
    margin-top: 26px;
    gap: 29px;
  }
  .primary-button {
    padding: 12px 20px;
    gap: 20px;
    min-height: 49px;
  }
  .hero-scroll {
    bottom: 28px;
    color: #a5b298;
  }
  .about-section {
    padding-block: 57px 60px;
  }
  .about-grid {
    grid-template-columns: 1fr;
    gap: 23px;
  }
  .section-label {
    margin-bottom: 16px;
    font-size: 12px;
  }
  .about-title {
    font-size: 29px;
  }
  .about-copy {
    padding-top: 0;
    max-width: 550px;
  }
  .about-copy p:first-child {
    font-size: 19px;
  }
  .about-copy p + p {
    margin-top: 12px;
    font-size: 14px;
  }
  .projects-section {
    padding-block: 53px 42px;
  }
  .projects-heading-row {
    display: block;
    margin-bottom: 28px;
  }
  .section-title {
    font-size: 32px;
  }
  .projects-intro {
    margin-top: 14px;
    font-size: 13px;
  }
  .projects-intro br {
    display: none;
  }
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }
  .project-preview {
    height: auto;
    aspect-ratio: 1.63;
    padding: 25px 20px 0;
  }
  .project-body {
    padding: 22px 23px 17px;
  }
  .project-category {
    font-size: 12px;
  }
  .project-title {
    font-size: 25px;
    margin-block: 12px 10px;
  }
  .project-title:lang(en) {
    font-size: 22px;
  }
  .project-description {
    font-size: 14px;
    min-height: auto;
  }
  .project-link {
    margin-top: 21px;
    font-size: 13px;
  }
  .project-arrow {
    width: 34px;
    height: 34px;
  }
  .browser-toolbar {
    height: 25px;
    padding-inline: 10px;
  }
  .browser-toolbar > span:not(.browser-more) {
    font-size: 8px;
  }
  .browser-window > img {
    height: calc(100% - 25px);
  }
  .projects-note {
    font-size: 10px;
    align-items: baseline;
    text-align: right;
    max-width: 320px;
    margin-inline: auto;
    margin-top: 23px;
  }
  .footer-inner {
    min-height: 127px;
    flex-wrap: wrap;
    padding-block: 26px;
    row-gap: 20px;
  }
  .footer-inner > p {
    order: 3;
    width: 100%;
    text-align: center;
    font-size: 11px;
  }
  .footer-brand {
    gap: 12px;
  }
  .wordmark-footer {
    font-size: 24px;
  }
  .back-to-top {
    font-size: 11px;
    gap: 10px;
  }
}
@media (min-width: 520px) and (max-width: 760px) {
  .shell {
    width: calc(100% - 64px);
  }
  .hero,
  .hero-layout {
    min-height: 840px;
  }
  .hero-copy {
    max-width: 460px;
  }
  .project-preview {
    aspect-ratio: 1.8;
  }
  .project-body {
    padding-inline: 28px;
  }
}
@media (max-width: 360px) {
  .shell {
    width: calc(100% - 32px);
  }
  .hero-name {
    font-size: 83px;
  }
  .hero-tagline {
    font-size: 25px;
  }
  .hero-description {
    font-size: 14px;
  }
  .hero-actions {
    gap: 20px;
  }
  .primary-button {
    gap: 13px;
    padding-inline: 15px;
    font-size: 13px;
  }
  .text-button {
    gap: 8px;
    font-size: 13px;
  }
  .about-title {
    font-size: 26px;
  }
  .project-title:lang(en) {
    font-size: 19px;
  }
  .section-title {
    font-size: 28px;
  }
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## الملف 4: `src/main.tsx`

اللغة: **TypeScript مع JSX (TSX)**

المكان: داخل مجلد src. ملف تشغيل React واستيراد التنسيق.

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## الملف 5: `package.json`

اللغة: **JSON**

المكان: المجلد الرئيسي. تعريف المكتبات وأوامر التشغيل.

```json
{
  "name": "react-vite-tailwind",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "clsx": "2.1.1",
    "framer-motion": "^14.14.0",
    "lucide-react": "^1.84.0",
    "react": "19.2.6",
    "react-dom": "19.2.6",
    "tailwind-merge": "3.4.0"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.13.0",
    "@playwright/test": "^1.65.1",
    "@tailwindcss/vite": "4.1.17",
    "@types/node": "22.19.17",
    "@types/react": "19.2.7",
    "@types/react-dom": "19.2.3",
    "@vitejs/plugin-react": "5.1.1",
    "tailwindcss": "4.1.17",
    "typescript": "5.9.3",
    "vite": "7.3.7",
    "vite-plugin-singlefile": "2.3.0"
  }
}
```

## الملف 6: `vite.config.ts`

اللغة: **TypeScript**

المكان: المجلد الرئيسي. إعدادات أداة البناء Vite.

```typescript
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

## الملف 7: `tsconfig.json`

اللغة: **JSON مع تعليقات**

المكان: المجلد الرئيسي. إعدادات TypeScript.

```jsonc
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "types": ["node"],

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Path mapping */
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "vite.config.ts"]
}
```

## الملف 8: `public/favicon.svg`

اللغة: **SVG (XML)**

المكان: داخل مجلد public. أيقونة الموقع.

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#10130f"/>
  <path d="m13 47 15-32h7l15 32h-8l-3-8H24l-3 8Zm14-15h9l-4.5-11Z" fill="#c1dca0"/>
  <circle cx="53" cy="47" r="3" fill="#c1dca0"/>
</svg>
```

## الملف 9: `.gitignore`

اللغة: **نص إعدادات Git**

المكان: المجلد الرئيسي. يستثني الملفات المولدة من Git.

```text
node_modules/
dist/
artifacts/
test-results/
playwright-report/
*.local
```

## الملف 10: `playwright.config.ts`

اللغة: **TypeScript**

المكان: المجلد الرئيسي. إعداد اختبارات المتصفح، وليس مطلوبا لعرض الصفحة.

```typescript
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    viewport: { width: 1440, height: 1000 },
    ignoreHTTPSErrors: true,
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
  },
});
```

## الملف 11: `tests/portfolio.spec.ts`

اللغة: **TypeScript**

المكان: داخل مجلد tests. اختبارات المحتوى والتنقل والروابط والتجاوب وإمكانية الوصول.

```typescript
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const expectedProjects = [
  {
    name: "Luxury Massage & Spa",
    url: "https://aguad246-oss.github.io/msag2/",
  },
  {
    name: "كوكب الخدمات",
    url: "https://aguad246-oss.github.io/kokb-alkadmat/",
  },
  { name: "Massage & Relax", url: "https://aguad246-oss.github.io/msaag/" },
];

test("only the requested sections and three authentic projects are present", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle("Aghiad | أغيد - ملف الأعمال");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("main > section")).toHaveCount(3);
  await expect(page.locator("h1")).toHaveText("Aghiad.");
  await expect(page.locator(".project-card")).toHaveCount(3);
  await expect(page.locator("body")).not.toContainText(
    /مهارات|شهادات|مبرمج محترف|سنوات من الخبرة/,
  );
  await expect(
    page.locator('a[href^="mailto:"], a[href^="tel:"], form'),
  ).toHaveCount(0);

  for (const [index, project] of expectedProjects.entries()) {
    const card = page.locator(".project-card").nth(index);
    await expect(card.locator("h3")).toHaveText(project.name);
    await expect(card).toHaveAttribute("href", project.url);
    await expect(card).toHaveAttribute("target", "_blank");
    await expect(card).toHaveAttribute("rel", "noopener noreferrer");
    await card.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        card
          .locator("img")
          .evaluate(
            (image: HTMLImageElement) =>
              image.complete && image.naturalWidth > 0,
          ),
      )
      .toBe(true);
  }
  expect(errors).toEqual([]);
});

test("desktop navigation, calls to action and back-to-top work", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "استكشف مشاريعي", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.locator('.desktop-nav a[href="#projects"]'),
  ).toHaveAttribute("aria-current", "location");
  await page.getByRole("link", { name: "العودة للأعلى", exact: true }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.getByRole("link", { name: "تعرّف عليّ", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator('.desktop-nav a[href="#about"]')).toHaveAttribute(
    "aria-current",
    "location",
  );
});

test("mobile menu opens, navigates and closes with escape or backdrop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".mobile-nav")).toBeVisible();
  await page.locator('.mobile-nav a[href="#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".mobile-nav")).toHaveCount(0);
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.locator(".menu-backdrop").click({ position: { x: 20, y: 600 } });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

for (const [index, project] of expectedProjects.entries()) {
  test(`project ${index + 1} opens its unchanged live URL`, async ({
    page,
  }) => {
    await page.goto("/");
    const opened = page.waitForEvent("popup");
    await page.locator(".project-card").nth(index).click();
    const popup = await opened;
    await popup.waitForLoadState("domcontentloaded");
    expect(popup.url()).toBe(project.url);
    expect(await popup.title()).toContain(project.name);
    await popup.close();
  });
}

test("responsive layouts have no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 520, 768, 820, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator(".project-card")).toHaveCount(3);
  }
});

test("keyboard users can skip navigation and motion preferences are respected", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("desktop and mobile menu pass WCAG A and AA automated checks", async ({
  page,
}) => {
  await page.goto("/");
  for (const target of [
    "#about-heading",
    "#projects-heading",
    ".projects-grid",
  ])
    await page.locator(target).scrollIntoViewIfNeeded();
  let audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator(".menu-toggle").click();
  audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
});
```
