import { useState, useEffect } from "react";
import {
  FiCode,
  FiSmartphone,
  FiPenTool,
  FiDatabase,
  FiGitBranch,
  FiCheckSquare,
  FiStar,
  FiTarget,
  FiZap,
  FiAward,
  FiUsers,
  FiMail,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

const C = {
  bg: "#03010a",
  surface: "#0c0820",
  surface2: "#110c26",
  blue: "#00d4ff",
  purple: "#8b5cf6",
  purpleLight: "#c084fc",
  cyan: "#06b6d4",
  text: "#e2e8f0",
  muted: "#94a3b8",
  dim: "#475569",
};

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;900&family=Syne:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #03010a; color: #e2e8f0; font-family: 'Syne', sans-serif; overflow-x: hidden; }

  @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-22px)} }
  @keyframes floatB { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-14px)} }
  @keyframes fade-in { from{opacity:0;transform:translateY(36px)} to{opacity:1;transform:translateY(0)} }
  @keyframes grid-drift { from{transform:translateY(0)} to{transform:translateY(64px)} }
  @keyframes pulse-glow { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
  @keyframes shimmer-slide { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes bar-in { from{width:0} to{width:100%} }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .hero-grid {
    position:absolute; inset:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(139,92,246,0.12) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139,92,246,0.12) 1px, transparent 1px);
    background-size:64px 64px;
    animation:grid-drift 10s linear infinite;
  }
  .hero-grid::after {
    content:''; position:absolute; inset:0;
    background:radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, #03010a 100%);
  }

  .glow-text {
    background: linear-gradient(135deg, #00d4ff 0%, #8b5cf6 50%, #c084fc 100%);
    background-size:200% auto;
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text;
    animation: shimmer-slide 4s linear infinite;
  }

  .nx-card {
    position:relative; background:rgba(12,8,32,0.85);
    border:1px solid rgba(139,92,246,0.25); border-radius:18px;
    transition:all 0.35s cubic-bezier(.4,0,.2,1); overflow:hidden;
  }
  .nx-card::before {
    content:''; position:absolute; inset:0; opacity:0;
    background:linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06));
    transition:opacity 0.35s;
  }
  .nx-card:hover { border-color:rgba(0,212,255,0.55); transform:translateY(-5px);
    box-shadow:0 24px 60px rgba(0,212,255,0.12), 0 0 0 1px rgba(0,212,255,0.15); }
  .nx-card:hover::before { opacity:1; }

  .btn-prime {
    display:inline-block; text-decoration:none;
    background:linear-gradient(135deg, #00d4ff, #8b5cf6);
    color:#fff; border:none; padding:13px 30px; border-radius:50px;
    font-family:'Syne',sans-serif; font-size:14px; font-weight:700;
    cursor:pointer; transition:all 0.3s ease; letter-spacing:.5px;
    box-shadow:0 0 28px rgba(0,212,255,0.3);
  }
  .btn-prime:hover { transform:scale(1.05); box-shadow:0 0 48px rgba(0,212,255,0.5); }

  .btn-ghost {
    display:inline-block; text-decoration:none;
    background:transparent; color:#00d4ff;
    border:1px solid rgba(0,212,255,0.45); padding:13px 30px; border-radius:50px;
    font-family:'Syne',sans-serif; font-size:14px; font-weight:700;
    cursor:pointer; transition:all 0.3s ease; letter-spacing:.5px;
  }
  .btn-ghost:hover { background:rgba(0,212,255,0.1); border-color:#00d4ff; box-shadow:0 0 28px rgba(0,212,255,0.2); }

  .tag-pill {
    display:inline-block;
    background:rgba(139,92,246,0.12); border:1px solid rgba(139,92,246,0.35);
    color:#c084fc; padding:5px 16px; border-radius:50px;
    font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  }

  .nav-a { color:#64748b; text-decoration:none; font-size:14px; font-weight:500; letter-spacing:.4px; transition:color .25s; }
  .nav-a:hover { color:#00d4ff; }

  .ai { opacity:0; transform:translateY(32px); transition:opacity .75s ease, transform .75s ease; }
  .ai.vis { opacity:1; transform:translateY(0); }

  input, textarea {
    width:100%; background:rgba(8,5,20,0.9);
    border:1px solid rgba(139,92,246,0.25); border-radius:12px;
    color:#e2e8f0; padding:13px 18px;
    font-family:'Syne',sans-serif; font-size:14px;
    outline:none; transition:border-color .3s, box-shadow .3s;
  }
  input:focus, textarea:focus { border-color:#00d4ff; box-shadow:0 0 22px rgba(0,212,255,0.15); }
  input::placeholder, textarea::placeholder { color:#334155; }
  textarea { resize:vertical; }

  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:#03010a; }
  ::-webkit-scrollbar-thumb { background:linear-gradient(#8b5cf6,#00d4ff); border-radius:3px; }

  @media (max-width:768px) {
    .desktop-nav { display:none !important; }
    .hero-h1 { font-size:42px !important; }
    .two-col { grid-template-columns:1fr !important; gap:40px !important; }
    .three-col { grid-template-columns:1fr !important; }
    .stats-row { gap:32px !important; flex-wrap:wrap; justify-content:center; }
    .hero-stats-val { font-size:24px !important; }
  }
`;

const NAV = [
  { href: "#about", l: "About" },
  { href: "#team", l: "Team" },
  { href: "#services", l: "Services" },
  { href: "#projects", l: "Projects" },
  { href: "#reviews", l: "Reviews" },
  { href: "#contact", l: "Contact" },
];

const SERVICES = [
  {
    icon: FiCode,
    t: "Web Development",
    d: "Modern, scalable web applications crafted with cutting-edge technologies tailored precisely to your goals.",
  },
  {
    icon: FiSmartphone,
    t: "Mobile Apps",
    d: "Native and cross-platform mobile experiences that delight users seamlessly on every device.",
  },
  {
    icon: FiPenTool,
    t: "UI/UX Design",
    d: "Human-centered design systems that make complex products feel intuitive, elegant, and memorable.",
  },
  {
    icon: FiDatabase,
    t: "Data Engineering",
    d: "Robust data pipelines, analytics infrastructure, and intelligent data transformation solutions.",
  },
  {
    icon: FiGitBranch,
    t: "Software Architecture",
    d: "Scalable, maintainable system design that grows with your ambitions and withstands real-world demands.",
  },
  {
    icon: FiCheckSquare,
    t: "QA & Testing",
    d: "Comprehensive quality assurance ensuring reliable, polished, bug-free software on every release.",
  },
];

const TEAM = [
  {
    name: "Bourguig Leila Serine",
    role: "Project Manager",
    dept: "Leadership",
    desc: "Coordination · Planning · Validation",
    c: "#00d4ff",
  },
  {
    name: "Daoui Kaoutar",
    role: "Financial Analyst",
    dept: "Finance",
    desc: "Budget Manager & Financial Strategy",
    c: "#8b5cf6",
  },
  {
    name: "Kermouni Serradj Hadjer",
    role: "Growth & Marketing",
    dept: "Finance",
    desc: "Sales Strategy & Business Development",
    c: "#8b5cf6",
  },
  {
    name: "Ouchefoune Maroua",
    role: "Software Architect",
    dept: "Technical",
    desc: "System Design & Technical Leadership",
    c: "#06b6d4",
  },
  {
    name: "Benatia Hanane",
    role: "Data Engineer",
    dept: "Technical",
    desc: "Data Pipelines & Infrastructure",
    c: "#06b6d4",
  },
  {
    name: "Gherbi Hadjer Mimi",
    role: "Software Engineer",
    dept: "Technical",
    desc: "Full-Stack Development",
    c: "#06b6d4",
  },
  {
    name: "Kadri Hind",
    role: "UI/UX Designer",
    dept: "Design",
    desc: "User Experience & Visual Design",
    c: "#c084fc",
  },
  {
    name: "Ghomari Fatima Zahra",
    role: "QA Engineer",
    dept: "Design",
    desc: "Test & Quality Assurance",
    c: "#c084fc",
  },
];

const PROJECTS = [
  {
    id: "unimeal",
    name: "UniMeal",
    client: "UNOU — Université d'Ouargla",
    tag: "Student Restaurant Platform",
    desc: "A comprehensive digital dining solution built for Algerian university students. UniMeal modernizes the campus cafeteria experience with digital meal cards, real-time menu boards, nutritional tracking, and automated attendance — transforming daily student life at UNOU.",
    tags: ["React Native", "Node.js", "PostgreSQL", "Mobile", "University"],
    c: "#00d4ff",
    featured: true,
    menu: [
      ["Couscous Berbère", "450 DA"],
      ["Lentille Végé", "320 DA"],
      ["Poulet Rôti", "520 DA"],
      ["Salade Fraîche", "180 DA"],
    ],
    stats: [
      ["5K+", "Students"],
      ["2K+", "Meals / Day"],
      ["96%", "Satisfaction"],
    ],
  },
  {
    id: "nexpay",
    name: "NexPay",
    client: "FinTech",
    tag: "Digital Payment Gateway",
    c: "#8b5cf6",
    desc: "A secure, lightweight payment gateway for Algerian SMEs — enabling digital transactions, invoicing, and financial reporting in one unified platform.",
    tags: ["FinTech", "Security", "REST API", "Node.js"],
  },
  {
    id: "campuslink",
    name: "CampusLink",
    client: "Higher Education",
    tag: "Academic Management System",
    c: "#c084fc",
    desc: "A full academic management platform tracking student progress, grades, attendance, and facilitating seamless teacher-student communication across faculties.",
    tags: ["EdTech", "Dashboard", "Analytics", "React"],
  },
  {
    id: "algoinsights",
    name: "AlgoInsights",
    client: "Enterprise",
    tag: "Business Intelligence Platform",
    c: "#06b6d4",
    desc: "Real-time analytics powered by intelligent data processing — helping businesses make data-driven decisions with beautiful, interactive visualizations.",
    tags: ["Analytics", "Data Viz", "Python", "AI"],
  },
];

const REVIEWS = [
  {
    name: "Dr. Amina Khelil",
    role: "University Director, UNOU",
    text: "UniMeal completely transformed our campus restaurant operations. Students love the seamless digital experience, and our management team has never been more efficient. Nexora delivered something truly extraordinary.",
    r: 5,
  },
  {
    name: "Karim Benali",
    role: "CEO, AlgTech Solutions",
    text: "Nexora's team understood our vision from day one. The architecture they proposed was elegant, scalable, and delivered ahead of schedule. A genuinely world-class studio right here in Algeria.",
    r: 5,
  },
  {
    name: "Sarah Moussa",
    role: "Product Manager, StartDZ",
    text: "The attention to detail in their UI/UX work is remarkable. User retention increased 40% after Nexora redesigned our product. They don't just build software — they craft experiences.",
    r: 5,
  },
  {
    name: "Yacine Ould-Ali",
    role: "CTO, DataAlgeria",
    text: "Benatia and the data engineering team built us a pipeline that processes 10× our previous volume with zero downtime. Clean, robust, and beautifully documented.",
    r: 5,
  },
];

function initials(n) {
  return n
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export default function NexoraWebsite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;900&family=Syne:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    // CSS
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);

    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll);

    // Scroll animations
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("vis");
        }),
      { threshold: 0.12 },
    );
    setTimeout(() => {
      document.querySelectorAll(".ai").forEach((el) => obs.observe(el));
    }, 120);

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        background: C.bg,
        color: C.text,
        minHeight: "100vh",
        fontFamily: "'Syne',sans-serif",
      }}
    >
      {/* ─── NAVBAR ─── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          padding: "0 48px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(3,1,10,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(139,92,246,0.18)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            height: 50,
          }}
        >
          <img
            src="/images/logo.png"
            alt="Nexora Logo"
            style={{
              height: 50,
              maxHeight: 50,
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
        </a>

        {/* Desktop nav */}
        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 36 }}
        >
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="nav-a">
              {l.l}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-prime"
            style={{ padding: "9px 24px", fontSize: 13 }}
          >
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid rgba(139,92,246,0.4)",
            borderRadius: 8,
            padding: "6px 10px",
            color: C.muted,
            cursor: "pointer",
            fontSize: 18,
          }}
          className="mobile-menu-btn"
        >
          ☰
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 68,
            left: 0,
            right: 0,
            zIndex: 9998,
            background: "rgba(3,1,10,0.98)",
            borderBottom: "1px solid rgba(139,92,246,0.2)",
            padding: "20px 32px 28px",
          }}
        >
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                color: C.muted,
                textDecoration: "none",
                fontSize: 16,
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {l.l}
            </a>
          ))}
        </div>
      )}

      {/* ─── HERO ─── */}
      <section
        id="home"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          padding: "80px 40px 0 40px",
        }}
      >
        <div className="hero-grid" />

        {/* Radial center glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 900,
            height: 900,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse, rgba(139,92,246,0.22) 0%, rgba(0,212,255,0.08) 45%, transparent 70%)",
            animation: "pulse-glow 6s ease-in-out infinite",
          }}
        />

        {/* Floating orbs */}
        <div
          style={{
            position: "absolute",
            top: "18%",
            left: "8%",
            width: 320,
            height: 320,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse, rgba(0,212,255,0.18), transparent 70%)",
            animation: "float 9s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            right: "6%",
            width: 260,
            height: 260,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse, rgba(139,92,246,0.22), transparent 70%)",
            animation: "floatB 11s ease-in-out infinite 1.5s",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "60%",
            left: "4%",
            width: 140,
            height: 140,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse, rgba(192,132,252,0.15), transparent 70%)",
            animation: "float 7s ease-in-out infinite 3s",
          }}
        />

        {/* Corner decorative rings */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 80,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: "1px solid rgba(139,92,246,0.15)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 100,
            right: 100,
            width: 160,
            height: 160,
            borderRadius: "50%",
            border: "1px solid rgba(0,212,255,0.1)",
            pointerEvents: "none",
          }}
        />

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            maxWidth: 940,
          }}
        >
          <div
            className="tag-pill"
            style={{ animation: "fade-in 0.7s ease both", marginBottom: 28 }}
          >
            Algeria's Future Studio · Next is Now
          </div>

          <h1
            className="hero-h1"
            style={{
              fontFamily: "'Orbitron',sans-serif",
              fontWeight: 900,
              fontSize: "clamp(44px, 8.5vw, 92px)",
              lineHeight: 1.07,
              letterSpacing: "-1.5px",
              marginBottom: 28,
              animation: "fade-in 1s ease 0.2s both",
            }}
          >
            <span style={{ color: C.text }}>We Build</span>
            <br />
            <span className="glow-text">Digital Futures</span>
            <br />
            <span style={{ color: C.text }}>That Matter</span>
          </h1>

          <p
            style={{
              fontSize: 17,
              color: C.muted,
              maxWidth: 580,
              margin: "0 auto 44px",
              lineHeight: 1.8,
              animation: "fade-in 1s ease 0.4s both",
            }}
          >
            Nexora is a software development studio from Algeria — crafting
            intelligent, beautiful, and scalable digital solutions for
            institutions, startups, and enterprises.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
              animation: "fade-in 1s ease 0.6s both",
            }}
          >
            <a href="#projects" className="btn-prime">
              Explore Our Work
            </a>
            <a href="#about" className="btn-ghost">
              Who We Are
            </a>
          </div>

          {/* Metrics */}
          <div
            className="stats-row"
            style={{
              display: "flex",
              gap: 64,
              justifyContent: "center",
              marginTop: 88,
              animation: "fade-in 1s ease 0.85s both",
            }}
          >
            {[
              ["8+", "Specialists"],
              ["4+", "Live Projects"],
              ["2+", "Industries"],
              ["100%", "Passion"],
            ].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div
                  className="hero-stats-val glow-text"
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: 34,
                    fontWeight: 900,
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#475569",
                    marginTop: 6,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: 0.4,
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(to bottom, transparent, #8b5cf6)",
            }}
          />
          <div
            style={{
              fontSize: 10,
              letterSpacing: 2,
              color: C.dim,
              textTransform: "uppercase",
            }}
          >
            Scroll
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" style={{ padding: "128px 48px" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
          className="two-col"
        >
          {/* Left */}
          <div>
            <div className="tag-pill ai">About Us</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,46px)",
                fontWeight: 700,
                lineHeight: 1.2,
                margin: "16px 0 24px",
              }}
            >
              Crafting Software
              <br />
              <span className="glow-text">With Purpose</span>
            </h2>
            <p
              className="ai"
              style={{
                color: C.muted,
                lineHeight: 1.85,
                marginBottom: 18,
                fontSize: 15,
              }}
            >
              Nexora is a forward-thinking software development studio born and
              built in Algeria. We combine rigorous engineering with genuine
              creative ambition to craft solutions that don't just work — they
              inspire.
            </p>
            <p
              className="ai"
              style={{
                color: C.muted,
                lineHeight: 1.85,
                marginBottom: 36,
                fontSize: 15,
              }}
            >
              From smart university restaurant platforms to enterprise analytics
              tools, we bring the same obsessive quality and innovation to every
              project. Our team of 8 specialists covers the full product
              lifecycle — from architecture to design to deployment.
            </p>
            <div
              className="ai"
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <a href="#projects" className="btn-prime">
                Our Projects
              </a>
              <a href="#contact" className="btn-ghost">
                Work With Us
              </a>
            </div>
          </div>

          {/* Right — value cards */}
          <div
            className="ai"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}
          >
            {[
              {
                icon: FiTarget,
                t: "Mission",
                d: "Making world-class software accessible to Algerian institutions and businesses of every size.",
              },
              {
                icon: FiZap,
                t: "Vision",
                d: "Becoming the leading studio shaping Algeria's digital transformation decade by decade.",
              },
              {
                icon: FiAward,
                t: "Innovation",
                d: "We don't follow trends — we combine bold ideas with battle-tested engineering principles.",
              },
              {
                icon: FiUsers,
                t: "Partnership",
                d: "Every client relationship is a long-term partnership built on radical transparency and results.",
              },
            ].map((item) => (
              <div key={item.t} className="nx-card" style={{ padding: 26 }}>
                <div
                  style={{ fontSize: 26, marginBottom: 14, color: "#00d4ff" }}
                >
                  <item.icon />
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: C.text,
                    letterSpacing: 1,
                    marginBottom: 10,
                  }}
                >
                  {item.t}
                </h3>
                <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.75 }}>
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section
        id="team"
        style={{ padding: "128px 48px", background: "rgba(8,5,20,0.6)" }}
      >
        <div style={{ maxWidth: 1220, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <div className="tag-pill ai">Who Are We?</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,48px)",
                fontWeight: 700,
                margin: "16px 0 14px",
              }}
            >
              The <span className="glow-text">Nexora</span> Team
            </h2>
            <p
              className="ai"
              style={{
                color: "#475569",
                fontSize: 15,
                maxWidth: 480,
                margin: "0 auto",
              }}
            >
              8 specialists across 3 focused teams — united by one obsession:
              excellent software.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(268px,1fr))",
              gap: 22,
            }}
          >
            {TEAM.map((m, i) => (
              <div
                key={m.name}
                className="nx-card ai"
                style={{ padding: 30, transitionDelay: `${i * 0.07}s` }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: "50%",
                    marginBottom: 18,
                    background: `linear-gradient(135deg, ${m.c}25, ${m.c}50)`,
                    border: `2px solid ${m.c}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Orbitron',sans-serif",
                    fontWeight: 700,
                    fontSize: 17,
                    color: m.c,
                  }}
                >
                  {initials(m.name)}
                </div>

                {/* Dept badge */}
                <div
                  style={{
                    display: "inline-block",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    padding: "3px 11px",
                    borderRadius: 50,
                    marginBottom: 12,
                    background: `${m.c}12`,
                    color: m.c,
                    border: `1px solid ${m.c}35`,
                    textTransform: "uppercase",
                  }}
                >
                  {m.dept}
                </div>

                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: C.text,
                    letterSpacing: 0.5,
                    marginBottom: 5,
                  }}
                >
                  {m.name}
                </h3>
                <p
                  style={{
                    color: m.c,
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 9,
                  }}
                >
                  {m.role}
                </p>
                <p
                  style={{ color: "#475569", fontSize: 12.5, lineHeight: 1.65 }}
                >
                  {m.desc}
                </p>

                {/* Bottom accent */}
                <div
                  style={{
                    marginTop: 20,
                    height: 1.5,
                    borderRadius: 1,
                    background: `linear-gradient(90deg, ${m.c}, transparent)`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ padding: "128px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <div className="tag-pill ai">Services</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,48px)",
                fontWeight: 700,
                margin: "16px 0 14px",
              }}
            >
              What We <span className="glow-text">Build</span>
            </h2>
            <p
              className="ai"
              style={{
                color: "#475569",
                fontSize: 15,
                maxWidth: 460,
                margin: "0 auto",
              }}
            >
              End-to-end digital solutions from strategy through deployment —
              all under one roof.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px,1fr))",
              gap: 26,
            }}
          >
            {SERVICES.map((s, i) => (
              <div
                key={s.t}
                className="nx-card ai"
                style={{ padding: 36, transitionDelay: `${i * 0.08}s` }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 15,
                    marginBottom: 22,
                    background:
                      "linear-gradient(135deg, rgba(0,212,255,0.12), rgba(139,92,246,0.12))",
                    border: "1px solid rgba(139,92,246,0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    color: "#00d4ff",
                  }}
                >
                  <s.icon />
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: C.text,
                    letterSpacing: 0.5,
                    marginBottom: 13,
                  }}
                >
                  {s.t}
                </h3>
                <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.8 }}>
                  {s.d}
                </p>
                <div
                  style={{
                    marginTop: 22,
                    height: 2,
                    borderRadius: 1,
                    background:
                      "linear-gradient(90deg, #00d4ff, #8b5cf6, transparent)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section
        id="projects"
        style={{ padding: "128px 48px", background: "rgba(8,5,20,0.6)" }}
      >
        <div style={{ maxWidth: 1220, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <div className="tag-pill ai">Our Projects</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,48px)",
                fontWeight: 700,
                margin: "16px 0",
              }}
            >
              Work That <span className="glow-text">Speaks</span>
            </h2>
          </div>

          {/* ── UniMeal Featured ── */}
          <div
            className="ai"
            style={{
              position: "relative",
              marginBottom: 36,
              borderRadius: 26,
              overflow: "hidden",
              background: "rgba(10,6,26,0.95)",
              border: "1px solid rgba(0,212,255,0.38)",
              padding: "52px 52px",
              boxShadow:
                "0 0 80px rgba(0,212,255,0.08), inset 0 0 100px rgba(0,212,255,0.03)",
            }}
          >
            {/* Featured label */}
            <div
              style={{
                position: "absolute",
                top: 26,
                right: 26,
                background: "linear-gradient(135deg,#00d4ff,#8b5cf6)",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.5,
                padding: "5px 16px",
                borderRadius: 50,
                textTransform: "uppercase",
              }}
            >
              ⭐ Featured Project
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 56,
                alignItems: "center",
              }}
              className="two-col"
            >
              {/* Left info */}
              <div>
                <div
                  style={{
                    color: "#00d4ff",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Client — {PROJECTS[0].client}
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: "clamp(36px,5vw,56px)",
                    fontWeight: 900,
                    color: C.text,
                    letterSpacing: "-1.5px",
                    marginBottom: 8,
                  }}
                >
                  UniMeal
                </h3>
                <p
                  style={{
                    color: "#00d4ff",
                    fontWeight: 600,
                    fontSize: 15,
                    marginBottom: 22,
                  }}
                >
                  Student Restaurant Platform
                </p>
                <p
                  style={{
                    color: C.muted,
                    lineHeight: 1.85,
                    fontSize: 14.5,
                    marginBottom: 30,
                  }}
                >
                  {PROJECTS[0].desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    marginBottom: 32,
                  }}
                >
                  {PROJECTS[0].tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "4px 14px",
                        borderRadius: 50,
                        fontSize: 11.5,
                        fontWeight: 600,
                        background: "rgba(0,212,255,0.1)",
                        color: "#00d4ff",
                        border: "1px solid rgba(0,212,255,0.28)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {/* Stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 14,
                  }}
                >
                  {PROJECTS[0].stats.map(([v, l]) => (
                    <div
                      key={l}
                      style={{
                        background: "rgba(0,212,255,0.07)",
                        border: "1px solid rgba(0,212,255,0.18)",
                        borderRadius: 14,
                        padding: "16px 10px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Orbitron',sans-serif",
                          fontWeight: 900,
                          color: "#00d4ff",
                          fontSize: 20,
                        }}
                      >
                        {v}
                      </div>
                      <div
                        style={{
                          color: "#475569",
                          fontSize: 11,
                          marginTop: 5,
                          letterSpacing: 0.5,
                        }}
                      >
                        {l}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — app mockup */}
              <div
                style={{
                  background: "rgba(0,0,0,0.55)",
                  borderRadius: 22,
                  padding: 26,
                  border: "1px solid rgba(0,212,255,0.18)",
                }}
              >
                {/* App bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 22,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 9 }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        background: "linear-gradient(135deg,#00d4ff,#0284c7)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "'Orbitron',sans-serif",
                        fontWeight: 900,
                        fontSize: 12,
                        color: "#fff",
                      }}
                    >
                      U
                    </div>
                    <span
                      style={{
                        fontFamily: "'Orbitron',sans-serif",
                        fontWeight: 700,
                        color: "#00d4ff",
                        fontSize: 14,
                      }}
                    >
                      UniMeal
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#334155",
                      background: "rgba(255,255,255,0.04)",
                      padding: "3px 10px",
                      borderRadius: 50,
                    }}
                  >
                    UNOU · Ouargla
                  </div>
                </div>

                {/* Welcome */}
                <div
                  style={{
                    background:
                      "linear-gradient(135deg,rgba(0,212,255,0.1),rgba(139,92,246,0.1))",
                    borderRadius: 14,
                    padding: "16px 18px",
                    marginBottom: 18,
                    border: "1px solid rgba(0,212,255,0.15)",
                  }}
                >
                  <div
                    style={{ fontSize: 12, color: "#475569", marginBottom: 4 }}
                  >
                    Good morning,
                  </div>
                  <div style={{ fontWeight: 700, color: C.text, fontSize: 15 }}>
                    Amina · ID 2023-4872
                  </div>
                  <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
                    <div>
                      <div
                        style={{
                          color: "#00d4ff",
                          fontWeight: 700,
                          fontSize: 16,
                          fontFamily: "'Orbitron',sans-serif",
                        }}
                      >
                        12
                      </div>
                      <div style={{ color: "#334155", fontSize: 10 }}>
                        Meals Left
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          color: "#8b5cf6",
                          fontWeight: 700,
                          fontSize: 16,
                          fontFamily: "'Orbitron',sans-serif",
                        }}
                      >
                        3
                      </div>
                      <div style={{ color: "#334155", fontSize: 10 }}>
                        Days Streak
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          color: "#c084fc",
                          fontWeight: 700,
                          fontSize: 16,
                          fontFamily: "'Orbitron',sans-serif",
                        }}
                      >
                        A+
                      </div>
                      <div style={{ color: "#334155", fontSize: 10 }}>
                        Nutrition
                      </div>
                    </div>
                  </div>
                </div>

                {/* Today's menu */}
                <div style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#c084fc",
                      fontWeight: 700,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      marginBottom: 12,
                    }}
                  >
                    Today's Menu — Lunch
                  </div>
                  {PROJECTS[0].menu.map(([item, price]) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "9px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                        fontSize: 13,
                      }}
                    >
                      <span style={{ color: C.text }}>{item}</span>
                      <span
                        style={{
                          color: "#8b5cf6",
                          fontWeight: 700,
                          fontFamily: "'Orbitron',sans-serif",
                          fontSize: 12,
                        }}
                      >
                        {price}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="btn-prime"
                  style={{
                    width: "100%",
                    marginTop: 16,
                    textAlign: "center",
                    fontSize: 13,
                    padding: "10px",
                  }}
                >
                  Scan Meal Card ✦
                </button>
              </div>
            </div>
          </div>

          {/* Other projects */}
          <div
            className="three-col"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 22,
            }}
          >
            {PROJECTS.filter((p) => !p.featured).map((p, i) => (
              <div
                key={p.id}
                className="nx-card ai"
                style={{ padding: 32, transitionDelay: `${i * 0.1}s` }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    marginBottom: 20,
                    background: `${p.c}12`,
                    border: `1px solid ${p.c}35`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Orbitron',sans-serif",
                    fontWeight: 900,
                    fontSize: 20,
                    color: p.c,
                  }}
                >
                  {p.name[0]}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: p.c,
                    textTransform: "uppercase",
                    marginBottom: 9,
                  }}
                >
                  {p.client}
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: C.text,
                    marginBottom: 6,
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    color: p.c,
                    fontWeight: 600,
                    fontSize: 12.5,
                    marginBottom: 14,
                  }}
                >
                  {p.tag}
                </p>
                <p
                  style={{
                    color: "#475569",
                    fontSize: 13,
                    lineHeight: 1.75,
                    marginBottom: 20,
                  }}
                >
                  {p.desc}
                </p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "3px 10px",
                        borderRadius: 50,
                        fontSize: 10.5,
                        fontWeight: 600,
                        background: `${p.c}10`,
                        color: p.c,
                        border: `1px solid ${p.c}28`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section id="reviews" style={{ padding: "128px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <div className="tag-pill ai">Reviews</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,48px)",
                fontWeight: 700,
                margin: "16px 0 14px",
              }}
            >
              Clients <span className="glow-text">Love</span> What We Build
            </h2>
            <p className="ai" style={{ color: "#475569", fontSize: 15 }}>
              Real feedback from the people we've built for.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 26,
            }}
            className="two-col"
          >
            {REVIEWS.map((r, i) => (
              <div
                key={r.name}
                className="nx-card ai"
                style={{ padding: 36, transitionDelay: `${i * 0.1}s` }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
                  {Array(r.r)
                    .fill(0)
                    .map((_, j) => (
                      <span key={j} style={{ color: "#f59e0b", fontSize: 17 }}>
                        <FiStar fill="#f59e0b" />
                      </span>
                    ))}
                </div>
                {/* Big quote */}
                <div
                  style={{
                    fontSize: 52,
                    color: "rgba(139,92,246,0.5)",
                    lineHeight: 0.8,
                    marginBottom: 10,
                    fontFamily: "Georgia,serif",
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    color: C.muted,
                    fontSize: 14.5,
                    lineHeight: 1.85,
                    marginBottom: 28,
                    fontStyle: "italic",
                  }}
                >
                  {r.text}
                </p>
                {/* Author */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    borderTop: "1px solid rgba(139,92,246,0.18)",
                    paddingTop: 22,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: "50%",
                      flexShrink: 0,
                      background:
                        "linear-gradient(135deg, rgba(0,212,255,0.28), rgba(139,92,246,0.28))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Orbitron',sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      color: C.text,
                    }}
                  >
                    {initials(r.name)}
                  </div>
                  <div>
                    <div
                      style={{ fontWeight: 700, color: C.text, fontSize: 14 }}
                    >
                      {r.name}
                    </div>
                    <div
                      style={{ color: "#475569", fontSize: 12, marginTop: 3 }}
                    >
                      {r.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section
        id="contact"
        style={{ padding: "128px 48px", background: "rgba(8,5,20,0.6)" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <div className="tag-pill ai">Contact Us</div>
            <h2
              className="ai"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontSize: "clamp(30px,4vw,48px)",
                fontWeight: 700,
                margin: "16px 0 14px",
              }}
            >
              Let's Build <span className="glow-text">Together</span>
            </h2>
            <p className="ai" style={{ color: "#475569", fontSize: 15 }}>
              Have a project in mind? We're ready to make it real.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr",
              gap: 64,
              alignItems: "start",
            }}
            className="two-col"
          >
            {/* Info side */}
            <div className="ai">
              <h3
                style={{
                  fontFamily: "'Orbitron',sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: 12,
                }}
              >
                Start a conversation
              </h3>
              <p
                style={{
                  color: "#475569",
                  lineHeight: 1.85,
                  fontSize: 14.5,
                  marginBottom: 36,
                }}
              >
                Whether you have a complete brief or just a spark of an idea,
                our team is excited to explore what we can build together.
              </p>

              {[
                { icon: FiMail, l: "Email", v: "hello@nexora.dz" },
                { icon: FiMapPin, l: "Location", v: "Algeria" },
                {
                  icon: FiZap,
                  l: "Status",
                  v: "Open for new projects",
                },
                {
                  icon: FiClock,
                  l: "Response time",
                  v: "Within 24 hours",
                },
              ].map((item) => (
                <div
                  key={item.l}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 22,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      flexShrink: 0,
                      background: "rgba(0,212,255,0.08)",
                      border: "1px solid rgba(0,212,255,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#00d4ff",
                      fontSize: 20,
                    }}
                  >
                    <item.icon />
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#475569",
                        fontSize: 11,
                        letterSpacing: 0.5,
                        marginBottom: 2,
                        textTransform: "uppercase",
                      }}
                    >
                      {item.l}
                    </div>
                    <div
                      style={{ color: C.text, fontWeight: 600, fontSize: 14 }}
                    >
                      {item.v}
                    </div>
                  </div>
                </div>
              ))}

              {/* Brand card */}
              <div
                style={{
                  marginTop: 32,
                  padding: 28,
                  borderRadius: 18,
                  background:
                    "linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06))",
                  border: "1px solid rgba(139,92,246,0.18)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <img
                    src="/images/logo.png"
                    alt="Nexora Logo"
                    style={{
                      height: 32,
                      maxHeight: 32,
                      objectFit: "contain",
                      flexShrink: 0,
                    }}
                  />
                </div>
                <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.7 }}>
                  Building digital futures for Algeria and beyond. <br />
                  <em style={{ color: "#334155" }}>Next is Now.</em>
                </p>
              </div>
            </div>

            {/* Form side */}
            <div className="nx-card ai" style={{ padding: 42 }}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                  }}
                >
                  <div>
                    <label
                      style={{
                        color: "#475569",
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: 0.5,
                        display: "block",
                        marginBottom: 9,
                      }}
                    >
                      First Name
                    </label>
                    <input placeholder="Amina" />
                  </div>
                  <div>
                    <label
                      style={{
                        color: "#475569",
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: 0.5,
                        display: "block",
                        marginBottom: 9,
                      }}
                    >
                      Last Name
                    </label>
                    <input placeholder="Khelil" />
                  </div>
                </div>
                <div>
                  <label
                    style={{
                      color: "#475569",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      display: "block",
                      marginBottom: 9,
                    }}
                  >
                    Email
                  </label>
                  <input type="email" placeholder="you@company.com" />
                </div>
                <div>
                  <label
                    style={{
                      color: "#475569",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      display: "block",
                      marginBottom: 9,
                    }}
                  >
                    Organization
                  </label>
                  <input placeholder="Your company or university" />
                </div>
                <div>
                  <label
                    style={{
                      color: "#475569",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      display: "block",
                      marginBottom: 9,
                    }}
                  >
                    Project Type
                  </label>
                  <input placeholder="Web App, Mobile App, Data Platform…" />
                </div>
                <div>
                  <label
                    style={{
                      color: "#475569",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      display: "block",
                      marginBottom: 9,
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project, goals, and timeline…"
                  />
                </div>
                <button
                  className="btn-prime"
                  style={{
                    width: "100%",
                    fontSize: 15,
                    padding: "15px",
                    marginTop: 4,
                  }}
                >
                  Send Message ✦
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        style={{
          padding: "48px",
          borderTop: "1px solid rgba(139,92,246,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src="/images/logo.png"
              alt="Nexora Logo"
              style={{
                height: 40,
                maxHeight: 40,
                objectFit: "contain",
                flexShrink: 0,
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-a"
                style={{ fontSize: 13 }}
              >
                {l.l}
              </a>
            ))}
          </div>

          <p style={{ color: "#1e293b", fontSize: 12 }}>
            © 2025 Nexora · Next is Now · Algeria 🇩🇿
          </p>
        </div>
      </footer>
    </div>
  );
}
