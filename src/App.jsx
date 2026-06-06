/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║       NAVEEN KUMAR — PORTFOLIO  (Vite + React.js)           ║
 * ╠══════════════════════════════════════════════════════════════╣
 * ║  Install:  npm install gsap                                 ║
 * ║  Resume :  Place at  /public/Naveen_Kumar_Resume.pdf        ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const ROLES = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Developer",
  "Java Developer",
];

const SKILLS = {
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Three.js",
    "Framer Motion",
    "JavaScript (ES6+)",
    "HTML5 / CSS3",
    "Bootstrap",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "REST API",
    "WebSocket / Socket.io",
    "SpringBoot",
  ],
  Database: ["MongoDB", "SQL", "MySQL"],
  Tools: [
    "Git / GitHub",
    "Firebase",
    "VSCode",
    "Java",
    "Python",
    "Postman",
    "IntelliJ IDEA",
    "Vercel",
    "Netlify",
    "MongoDB Atlas",
  ],
};

const MINI_PROJECTS = [
  {
    title: "WeatherAI-App",
    subtitle: "Real-Time Weather Tracker",
    year: "2025",
    stack: ["React.js", "OpenWeather API", "CSS3", "JavaScript"],
    points: [
      "Live weather via OpenWeather API with location search and auto-detect geolocation",
      "Displays temp, humidity, wind speed & 5-day forecast with animated weather icons",
    ],
    color: "#00f0ff",
    icon: "🌤️",
    github: "https://github.com/naveenkashyap2/WeatherAI1",
    demo: "https://weather-ai-uxbg.vercel.app/",
  },
  {
    title: "AI-Integreted Todo",
    subtitle: "Task Management App",
    year: "2025-26",
    stack: ["React.js", "LocalStorage", "Tailwind CSS", "JavaScript"],
    points: [
      "Full CRUD task manager with priority levels, due dates, and category filters",
      "Persistent state via LocalStorage; smooth animations for add/delete/complete",
    ],
    color: "#00ff88",
    icon: "✅",
    github: "https://github.com/naveenkashyap2/modern-todo",
    demo: "https://novatodo2.netlify.app/",
  },
  {
    title: "Neon-Chat App",
    subtitle: "Real-Time Messaging",
    year: "2025-26",
    stack: ["React.js", "Socket.io", "Node.js", "Express.js"],
    points: [
      "Real-time bi-directional messaging using Socket.io with room-based chat support",
      "Online user indicators, typing status, message timestamps and emoji support",
    ],
    color: "#bf00ff",
    icon: "💬",
    github: "https://github.com/naveenkashyap2",
    demo: "https://neon-chat-3.onrender.com/",
  },
  {
    title: "Mini E-Commerce",
    subtitle: "Shopping Store UI",
    year: "2025",
    stack: ["React.js", "Tailwind CSS", "Context API", "JavaScript"],
    points: [
      "Product listing, search, filter by category & price range with cart functionality",
      "Context API for global cart state; responsive grid layout with product detail modal",
    ],
    color: "#ff6b00",
    icon: "🛍️",
    github: "https://github.com/naveenkashyap2",
    demo: "#",
  },
  {
  title: "Resumify AI",
  subtitle: "AI Resume Builder Platform",
  year: "2026",
  stack: [
    "React.js",
    "Tailwind CSS",
    "Framer Motion",
    "Canva",
    "JavaScript"
  ],
  points: [
    "AI-powered ATS Resume Builder with live preview",
    "Responsive UI, smooth animations & modern templates",
    "PDF export, real-time editing & seamless UX"
  ],
  color: "#00C2FF",
  icon: "📄",
  github: "https://github.com/naveenkashyap2/Resume-builder",
  demo: "https://resume-builder-74fb.vercel.app/",
},
  {
    title: "DashFlow",
    subtitle: "Modern Admin Dashboard",
    year: "2026",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    points: [
      "Responsive admin dashboard with analytics and user management.",
      "Smooth animations, dark mode, and modern UI components.",
    ],
    color: "#ffd700",
    icon: "📊",
    github: "https://github.com/naveenkashyap2/user-dash",
    demo: "https://user-dash-orcin.vercel.app/",
  },
];

const MAJOR_PROJECTS = [
  {
    title: "Streamify",
    subtitle: "Video & Chat Calling App",
    year: "2026",
    stack: [
      "React.js",
      "Node.js",
      "MongoDB",
      "WebRTC",
      "Socket.io",
      "TailwindCSS",
      "JWT Auth",
      "Express.js",
    ],
    points: [
      "Full-stack real-time video & chat platform using MERN + WebRTC for peer-to-peer streaming",
      "JWT auth, MongoDB-backed user profiles & call history, responsive Tailwind CSS UI",
    ],
    color: "#00f0ff",
    icon: "📡",
    github: "https://github.com/naveenkashyap2/streamify-video-call",
    demo: "https://neon-chat-3.onrender.com/",
  },
  {
    title: "AI Code Generator",
    subtitle: "OpenAI-Powered Dev Tool",
    year: "2026",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API"],
    points: [
      "AI-powered code generation tool — generate, preview, and copy production-ready code",
      "User history dashboard with MongoDB; Express.js API routes handled prompt pipelines",
    ],
    color: "#bf00ff",
    icon: "🤖",
    github: "https://github.com/naveenkashyap2",
    demo: "#",
  },
  {
    title: "E-Commerce Platform",
    subtitle: "Next.js Full-Stack Store",
    year: "2025–26",
    stack: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    points: [
      "SSR/SSG for SEO, product listing, cart, secure multi-step checkout with payment gateway",
      "90+ Google Lighthouse score via lazy loading, Next.js Image optimization, code splitting",
    ],
    color: "#ff6b00",
    icon: "🛒",
    github: "https://github.com/naveenkashyap2",
    demo: "#",
  },
];

/* ══════════════════════════════════════════════════════
   TOUCH / CLICK RIPPLE HOOK
══════════════════════════════════════════════════════ */
function useTouchRipple() {
  useEffect(() => {
    const COLORS = ["#00f0ff", "#bf00ff", "#ff6b00", "#00ff88", "#ffd700"];

    const burst = (cx, cy) => {
      const col = COLORS[Math.floor(Math.random() * COLORS.length)];
      const col2 = COLORS[Math.floor(Math.random() * COLORS.length)];

      const r1 = document.createElement("div");
      r1.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
        transform:translate(-50%,-50%);width:8px;height:8px;
        border:2px solid ${col};border-radius:50%;pointer-events:none;
        z-index:9999;box-shadow:0 0 10px ${col},inset 0 0 6px ${col}66;`;
      document.body.appendChild(r1);
      gsap.to(r1, {
        width: 140,
        height: 140,
        opacity: 0,
        duration: 0.75,
        ease: "expo.out",
        onComplete: () => r1.remove(),
      });

      const r2 = document.createElement("div");
      r2.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
        transform:translate(-50%,-50%);width:4px;height:4px;
        border:1px solid ${col2}99;border-radius:50%;pointer-events:none;z-index:9998;`;
      document.body.appendChild(r2);
      gsap.to(r2, {
        width: 70,
        height: 70,
        opacity: 0,
        duration: 0.55,
        delay: 0.08,
        ease: "expo.out",
        onComplete: () => r2.remove(),
      });

      const fl = document.createElement("div");
      fl.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
        transform:translate(-50%,-50%);width:18px;height:18px;
        background:radial-gradient(circle,${col}dd,transparent);
        border-radius:50%;pointer-events:none;z-index:9999;`;
      document.body.appendChild(fl);
      gsap.to(fl, {
        width: 0,
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power3.in",
        onComplete: () => fl.remove(),
      });

      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 45 + Math.random() * 55;
        const sz = 2 + Math.random() * 3.5;
        const dc = COLORS[Math.floor(Math.random() * COLORS.length)];
        const dot = document.createElement("div");
        dot.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
          transform:translate(-50%,-50%);width:${sz}px;height:${sz}px;
          background:${dc};border-radius:50%;pointer-events:none;
          z-index:9997;box-shadow:0 0 ${sz * 2}px ${dc};`;
        document.body.appendChild(dot);
        gsap.to(dot, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          opacity: 0,
          scale: 0,
          duration: 0.5 + Math.random() * 0.35,
          ease: "power2.out",
          onComplete: () => dot.remove(),
        });
      }

      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 30 + Math.random() * 40;
        const str = document.createElement("div");
        const sc = COLORS[Math.floor(Math.random() * COLORS.length)];
        str.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
          transform:translate(-50%,-50%) rotate(${angle}rad);
          width:${len}px;height:1.5px;
          background:linear-gradient(90deg,${sc},transparent);
          pointer-events:none;z-index:9996;border-radius:999px;`;
        document.body.appendChild(str);
        gsap.fromTo(
          str,
          { scaleX: 0, opacity: 1 },
          {
            scaleX: 1,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
            onComplete: () => str.remove(),
          },
        );
      }
    };

    const handler = (e) => {
      const src = e.changedTouches ? e.changedTouches[0] : e;
      if (src) burst(src.clientX, src.clientY);
    };

    window.addEventListener("click", handler);
    window.addEventListener("touchend", handler, { passive: true });
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchend", handler);
    };
  }, []);
}

/* ══════════════════════════════════════════════════════
   PARTICLE CANVAS
══════════════════════════════════════════════════════ */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const COLS = ["#00f0ff", "#bf00ff", "#ff6b00", "#00ff88", "#ffd700"];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const pts = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.6 + 0.2,
      c: COLS[Math.floor(Math.random() * COLS.length)],
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j],
            d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 95) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = p.c;
            ctx.globalAlpha = (1 - d / 95) * 0.14;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}

/* ══════════════════════════════════════════════════════
   ANIMATED NAVEEN.DEV LOGO
══════════════════════════════════════════════════════ */
function AnimatedLogo({ onClick }) {
  const naveenRefs = useRef([]);
  const dotRef = useRef(null);
  const devRefs = useRef([]);
  const wrapRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      naveenRefs.current,
      { opacity: 0, y: -18, rotationX: -90, scale: 0.6 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        scale: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: "back.out(2.2)",
        delay: 0.25,
      },
    );
    gsap.fromTo(
      dotRef.current,
      { opacity: 0, scale: 0, rotation: -180 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.4,
        ease: "back.out(3)",
        delay: 0.88,
      },
    );
    gsap.fromTo(
      devRefs.current,
      { opacity: 0, x: -8 },
      {
        opacity: 1,
        x: 0,
        duration: 0.18,
        stagger: 0.1,
        ease: "none",
        delay: 0.95,
      },
    );
  }, []);

  const handleHover = () => {
    gsap.to(naveenRefs.current, {
      y: -3,
      color: "#fff",
      duration: 0.2,
      stagger: 0.04,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
    });
  };

  return (
    <button
      ref={wrapRef}
      onClick={onClick}
      onMouseEnter={handleHover}
      style={{
        fontFamily: "'Orbitron',sans-serif",
        fontWeight: 900,
        fontSize: "clamp(0.9rem,2.5vw,1.15rem)",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
        display: "flex",
        alignItems: "center",
        gap: 0,
        perspective: "400px",
      }}
    >
      {"Naveen".split("").map((l, i) => (
        <span
          key={i}
          ref={(el) => {
            if (el) naveenRefs.current[i] = el;
          }}
          style={{
            display: "inline-block",
            background:
              "linear-gradient(135deg,#00f0ff 0%,#a78bfa 50%,#ff6b00 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            transformOrigin: "center bottom",
          }}
        >
          {l}
        </span>
      ))}
      <span
        ref={dotRef}
        style={{
          display: "inline-block",
          color: "#00f0ff",
          textShadow: "0 0 12px #00f0ff",
          fontSize: "1.2em",
          lineHeight: 1,
          marginBottom: ".05em",
        }}
      >
        .
      </span>
      {"dev".split("").map((l, i) => (
        <span
          key={i}
          ref={(el) => {
            if (el) devRefs.current[i] = el;
          }}
          className="dev-letter"
          style={{
            display: "inline-block",
            color: "#00f0ff",
            textShadow: "0 0 10px #00f0ff, 0 0 20px #00f0ff55",
          }}
        >
          {l}
        </span>
      ))}
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   GSAP ROLE CYCLER
══════════════════════════════════════════════════════ */
function RoleCycler() {
  const ref = useRef(null);
  const idxRef = useRef(0);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.textContent = ROLES[0];
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
    );
    const tick = () => {
      if (!ref.current) return;
      gsap.to(ref.current, {
        opacity: 0,
        y: -28,
        skewX: 6,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          if (!ref.current) return;
          idxRef.current = (idxRef.current + 1) % ROLES.length;
          ref.current.textContent = ROLES[idxRef.current];
          gsap.fromTo(
            ref.current,
            { opacity: 0, y: 28, skewX: -6 },
            { opacity: 1, y: 0, skewX: 0, duration: 0.45, ease: "power2.out" },
          );
        },
      });
    };
    const id = setInterval(tick, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      ref={ref}
      style={{
        display: "inline-block",
        background: "linear-gradient(135deg,#00f0ff,#bf00ff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        fontFamily: "'Orbitron',sans-serif",
        fontWeight: 700,
        fontSize: "clamp(.85rem,2.5vw,1.15rem)",
        letterSpacing: ".03em",
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════
   3-D TILT CARD
══════════════════════════════════════════════════════ */
function TiltCard({ children, glowColor = "#00f0ff", className = "" }) {
  const ref = useRef(null);
  const isMobile = () => window.matchMedia("(pointer:coarse)").matches;

  const onMove = (e) => {
    if (isMobile()) return;
    const el = ref.current,
      r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      rotationY: x * 16,
      rotationX: -y * 16,
      scale: 1.025,
      boxShadow: `0 0 30px ${glowColor}55, ${-x * 18}px ${-y * 18}px 35px ${glowColor}22`,
      duration: 0.2,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };
  const onLeave = () => {
    gsap.to(ref.current, {
      rotationY: 0,
      rotationX: 0,
      scale: 1,
      boxShadow: `0 0 18px ${glowColor}33`,
      duration: 0.4,
      ease: "elastic.out(1,.7)",
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{
        willChange: "transform",
        boxShadow: `0 0 18px ${glowColor}33`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   GLITCH TEXT
══════════════════════════════════════════════════════ */
function GlitchText({ text, className = "" }) {
  return (
    <span className={`glitch-wrap ${className}`} data-text={text}>
      {text}
    </span>
  );
}

/* ══════════════════════════════════════════════════════
   SECTION TITLE
══════════════════════════════════════════════════════ */
function SectionTitle({ label, title }) {
  return (
    <div style={{ marginBottom: "3rem", textAlign: "center" }}>
      <p
        style={{
          color: "#00f0ff",
          fontFamily: "'Space Mono',monospace",
          fontSize: "clamp(.65rem,1.5vw,.75rem)",
          letterSpacing: ".3em",
          textTransform: "uppercase",
          marginBottom: ".75rem",
        }}
      >
        {label}
      </p>
      <h2
        style={{
          fontSize: "clamp(1.6rem,4vw,2.8rem)",
          fontFamily: "'Orbitron',sans-serif",
          fontWeight: 900,
          color: "#fff",
          lineHeight: 1.1,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: "60px",
          height: "3px",
          background: "linear-gradient(90deg,#00f0ff,#bf00ff)",
          margin: "1rem auto 0",
        }}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PROJECT CARD
══════════════════════════════════════════════════════ */
function ProjectCard({ p, badge }) {
  return (
    <TiltCard glowColor={p.color}>
      <div
        className="glass"
        style={{
          padding: "clamp(1.2rem,3vw,1.75rem)",
          height: "100%",
          borderRadius: "16px",
          borderTop: `2px solid ${p.color}`,
          display: "flex",
          flexDirection: "column",
          gap: ".85rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {badge && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              fontFamily: "'Space Mono',monospace",
              fontSize: "clamp(.42rem,1vw,.52rem)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              padding: ".18rem .55rem",
              borderRadius: "999px",
              background: `${p.color}22`,
              color: p.color,
              border: `1px solid ${p.color}55`,
            }}
          >
            {badge}
          </div>
        )}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            background: `radial-gradient(circle,${p.color}18,transparent)`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: "clamp(1.4rem,3vw,2rem)" }}>{p.icon}</span>
          <span
            style={{
              fontFamily: "'Space Mono',monospace",
              fontSize: ".58rem",
              color: "rgba(255,255,255,.3)",
              letterSpacing: ".1em",
              marginRight: badge ? "5rem" : "0",
            }}
          >
            {p.year}
          </span>
        </div>
        <div>
          <h3
            style={{
              fontFamily: "'Orbitron',sans-serif",
              fontWeight: 700,
              fontSize: "clamp(.85rem,2vw,1rem)",
              color: "#fff",
              marginBottom: ".2rem",
            }}
          >
            {p.title}
          </h3>
          <p
            style={{
              fontFamily: "'Space Mono',monospace",
              fontSize: "clamp(.55rem,1.2vw,.62rem)",
              color: p.color,
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            {p.subtitle}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem" }}>
          {p.stack.map((s) => (
            <span
              key={s}
              style={{
                fontFamily: "'Space Mono',monospace",
                fontSize: "clamp(.5rem,1vw,.58rem)",
                padding: ".18rem .45rem",
                borderRadius: "3px",
                border: `1px solid ${p.color}33`,
                color: p.color,
                background: `${p.color}08`,
              }}
            >
              {s}
            </span>
          ))}
        </div>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: ".45rem",
            flex: 1,
          }}
        >
          {p.points.map((pt, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: ".5rem",
                color: "rgba(255,255,255,.55)",
                fontSize: "clamp(.72rem,1.5vw,.8rem)",
                lineHeight: 1.5,
              }}
            >
              <span style={{ color: p.color, flexShrink: 0, marginTop: "2px" }}>
                ▸
              </span>
              {pt}
            </li>
          ))}
        </ul>
        <div
          style={{
            paddingTop: ".7rem",
            borderTop: "1px solid rgba(255,255,255,.06)",
            display: "flex",
            gap: ".6rem",
          }}
        >
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", flex: 1 }}
          >
            <button
              style={{
                width: "100%",
                padding: ".38rem .6rem",
                fontSize: "clamp(.5rem,.9vw,.58rem)",
                background: "transparent",
                color: p.color,
                border: `1px solid ${p.color}66`,
                borderRadius: "4px",
                cursor: "pointer",
                fontFamily: "'Space Mono',monospace",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                transition: "all .2s",
              }}
            >
              ↗ GitHub
            </button>
          </a>
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", flex: 1 }}
          >
            <button
              style={{
                width: "100%",
                padding: ".38rem .6rem",
                fontSize: "clamp(.5rem,.9vw,.58rem)",
                background: p.color,
                color: "#000",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: 700,
                fontFamily: "'Space Mono',monospace",
                letterSpacing: ".1em",
                textTransform: "uppercase",
              }}
            >
              Live →
            </button>
          </a>
        </div>
      </div>
    </TiltCard>
  );
}

/* ══════════════════════════════════════════════════════
   DIVIDER LABEL
══════════════════════════════════════════════════════ */
function DividerLabel({ emoji, label, color = "#00f0ff" }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1.75rem",
      }}
    >
      <div
        style={{
          flex: 1,
          height: "1px",
          background: `linear-gradient(90deg,transparent,${color}44)`,
        }}
      />
      <span
        style={{
          fontFamily: "'Space Mono',monospace",
          fontSize: "clamp(.55rem,1.2vw,.65rem)",
          letterSpacing: ".25em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,.4)",
          whiteSpace: "nowrap",
        }}
      >
        {emoji} {label}
      </span>
      <div
        style={{
          flex: 1,
          height: "1px",
          background: `linear-gradient(90deg,${color}44,transparent)`,
        }}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   CUSTOM CURSOR (desktop only)
══════════════════════════════════════════════════════ */
function CursorDots() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(dot, { x: mx, y: my, duration: 0.05, ease: "none" });
    };
    const tick = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(ring, { x: rx, y: ry });
    };
    const id = gsap.ticker.add(tick);
    window.addEventListener("mousemove", onMove);

    const grow = () =>
      gsap.to(ring, { width: 50, height: 50, opacity: 0.4, duration: 0.2 });
    const shrink = () =>
      gsap.to(ring, { width: 32, height: 32, opacity: 0.6, duration: 0.2 });
    document.querySelectorAll("button,a,[role=button]").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN APP COMPONENT  ← replaces Portfolio() for Vite
══════════════════════════════════════════════════════ */
export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useTouchRipple();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const downloadResume = () => {
    const a = document.createElement("a");
    a.href = "/Naveen_Kumar_Resume.pdf";
    a.download = "Naveen_Kumar_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const NAV = ["home", "about", "skills", "projects", "experience", "contact"];

  return (
    <>
      {/* ════════════════ GLOBAL STYLES ════════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');

        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

        :root{
          --cyan:#00f0ff;--purple:#bf00ff;--orange:#ff6b00;
          --green:#00ff88;--gold:#ffd700;
          --bg:#030712;--bg2:#0a0f1e;
          --card:rgba(255,255,255,.03);--border:rgba(255,255,255,.08);
          --sp-xs:.5rem;--sp-sm:1rem;--sp-md:1.5rem;--sp-lg:3rem;--sp-xl:6rem;
        }
        html{scroll-behavior:smooth}
        body{background:var(--bg);color:#e2e8f0;font-family:'Syne',sans-serif;overflow-x:hidden;cursor:none}

        .cursor-dot{
          width:8px;height:8px;border-radius:50%;background:var(--cyan);
          position:fixed;pointer-events:none;z-index:99999;
          transform:translate(-50%,-50%);box-shadow:0 0 10px var(--cyan);transition:none;
        }
        .cursor-ring{
          width:32px;height:32px;border-radius:50%;border:1.5px solid rgba(0,240,255,.5);
          position:fixed;pointer-events:none;z-index:99998;
          transform:translate(-50%,-50%);transition:width .2s,height .2s,opacity .2s;
        }
        @media(pointer:coarse){.cursor-dot,.cursor-ring{display:none}}

        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:var(--bg)}
        ::-webkit-scrollbar-thumb{background:linear-gradient(var(--cyan),var(--purple));border-radius:2px}

        .glitch-wrap{position:relative;display:inline-block;animation:glitch-main 4s infinite}
        .glitch-wrap::before,.glitch-wrap::after{content:attr(data-text);position:absolute;inset:0;background:var(--bg)}
        .glitch-wrap::before{color:var(--cyan);animation:glitch-a 4s infinite;clip-path:polygon(0 0,100% 0,100% 40%,0 40%)}
        .glitch-wrap::after{color:var(--purple);animation:glitch-b 4s infinite;clip-path:polygon(0 60%,100% 60%,100% 100%,0 100%)}
        @keyframes glitch-main{0%,88%,100%{opacity:1}89%,91%{opacity:.85}}
        @keyframes glitch-a{0%,85%,100%{transform:none;opacity:0}86%{transform:translate(-3px,1px);opacity:.8}88%{transform:translate(3px,-1px);opacity:.8}90%{opacity:0}}
        @keyframes glitch-b{0%,87%,100%{transform:none;opacity:0}88%{transform:translate(3px,2px);opacity:.8}90%{transform:translate(-2px,-1px);opacity:.8}92%{opacity:0}}

        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes ring-pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.7);opacity:0}}
        @keyframes scanline{0%{top:-4%}100%{top:104%}}
        @keyframes dev-pulse{0%,100%{text-shadow:0 0 10px #00f0ff,0 0 20px #00f0ff55}50%{text-shadow:0 0 18px #00f0ff,0 0 35px #00f0ff,0 0 50px #00f0ff66}}
        @keyframes fadeSlideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}

        .dev-letter{animation:dev-pulse 2s ease-in-out infinite}

        .glass{background:rgba(10,15,30,.82);backdrop-filter:blur(18px);border:1px solid var(--border);border-radius:16px}
        .grad-text{background:linear-gradient(135deg,var(--cyan) 0%,var(--purple) 50%,var(--orange) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .hex-bg{background-image:radial-gradient(circle at 1px 1px,rgba(0,240,255,.07) 1px,transparent 0);background-size:40px 40px}

        .neon-btn{font-family:'Space Mono',monospace;font-size:clamp(.6rem,1.2vw,.72rem);letter-spacing:.15em;
          text-transform:uppercase;padding:.75rem 1.75rem;border-radius:4px;cursor:pointer;
          transition:all .3s;position:relative;overflow:hidden}
        .neon-btn::before{content:'';position:absolute;inset:0;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent);
          transform:translateX(-100%);transition:transform .5s}
        .neon-btn:hover::before{transform:translateX(100%)}
        .neon-btn-primary{background:linear-gradient(135deg,var(--cyan),var(--purple));color:#000;
          border:none;font-weight:700;box-shadow:0 0 20px rgba(0,240,255,.4)}
        .neon-btn-primary:hover{box-shadow:0 0 40px rgba(0,240,255,.7);transform:translateY(-2px)}
        .neon-btn-outline{background:transparent;color:var(--cyan);border:1px solid var(--cyan)}
        .neon-btn-outline:hover{background:rgba(0,240,255,.08);box-shadow:0 0 20px rgba(0,240,255,.3);transform:translateY(-2px)}

        .nav-link{position:relative;font-family:'Space Mono',monospace;font-size:.7rem;
          letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,.5);
          text-decoration:none;transition:color .3s;cursor:pointer;background:none;border:none;padding:.25rem 0}
        .nav-link::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;
          background:linear-gradient(90deg,var(--cyan),var(--purple));transition:width .3s}
        .nav-link:hover,.nav-link.active{color:#fff}
        .nav-link:hover::after,.nav-link.active::after{width:100%}

        .skill-tag{font-family:'Space Mono',monospace;font-size:clamp(.55rem,1vw,.65rem);
          letter-spacing:.06em;padding:.28rem .65rem;border-radius:4px;
          border:1px solid rgba(0,240,255,.2);color:var(--cyan);
          background:rgba(0,240,255,.06);white-space:nowrap}

        .timeline-dot{width:14px;height:14px;border-radius:50%;
          background:linear-gradient(135deg,var(--cyan),var(--purple));
          box-shadow:0 0 12px var(--cyan);flex-shrink:0;position:relative;z-index:1}

        .mobile-menu{display:none;position:fixed;top:0;left:0;right:0;bottom:0;
          background:rgba(3,7,18,.97);z-index:200;flex-direction:column;
          align-items:center;justify-content:center;gap:2rem;
          animation:fadeSlideDown .3s ease;backdrop-filter:blur(20px)}
        .mobile-menu.open{display:flex}
        .mob-nav-btn{font-family:'Orbitron',sans-serif;font-size:clamp(1rem,5vw,1.4rem);
          font-weight:700;color:rgba(255,255,255,.65);background:none;border:none;
          cursor:pointer;transition:color .2s,text-shadow .2s;padding:.4rem 1rem;
          letter-spacing:.05em;text-transform:uppercase}
        .mob-nav-btn:hover,.mob-nav-btn.active{color:var(--cyan);text-shadow:0 0 20px var(--cyan)}

        .hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;
          background:none;border:none;padding:4px;z-index:300;flex-shrink:0}
        .hamburger span{display:block;width:22px;height:2px;background:#fff;
          border-radius:2px;transition:all .3s}
        .hamburger.open span:nth-child(1){transform:rotate(45deg) translate(5px,5px)}
        .hamburger.open span:nth-child(2){opacity:0;transform:translateX(-8px)}
        .hamburger.open span:nth-child(3){transform:rotate(-45deg) translate(5px,-5px)}

        @media(max-width:320px){
          .desktop-nav{display:none!important}.hamburger{display:flex!important}.hire-btn{display:none!important}
          .hero-title{font-size:2rem!important}.stats-row{flex-direction:column!important;gap:1rem!important;align-items:center!important}
          .cta-row{flex-direction:column!important;align-items:center!important}.cta-row .neon-btn{width:90%!important;text-align:center}
          .about-grid{grid-template-columns:1fr!important}.skills-grid{grid-template-columns:1fr!important}
          .mini-grid,.major-grid{grid-template-columns:1fr!important}.contact-btns{flex-direction:column!important;gap:.5rem!important}
          .tl-dot{left:-1.4rem!important}.tl-wrap{padding-left:1.8rem!important}.tl-line{left:8px!important}
          section.sec{padding:3rem 1rem!important}.footer-p{font-size:.5rem!important}
        }
        @media(min-width:321px) and (max-width:480px){
          .desktop-nav{display:none!important}.hamburger{display:flex!important}.hire-btn{display:none!important}
          .about-grid{grid-template-columns:1fr!important}.skills-grid{grid-template-columns:1fr!important}
          .mini-grid,.major-grid{grid-template-columns:1fr!important}
          .stats-row{flex-direction:column!important;gap:1.25rem!important;align-items:center!important}
          .cta-row{flex-direction:column!important;align-items:center!important}.cta-row .neon-btn{width:85%!important;text-align:center}
          .contact-btns{flex-direction:column!important}.tl-dot{left:-1.6rem!important}
          .tl-wrap{padding-left:2rem!important}.tl-line{left:10px!important}
          section.sec{padding:4rem 1.25rem!important}
        }
        @media(min-width:481px) and (max-width:768px){
          .desktop-nav{display:none!important}.hamburger{display:flex!important}.hire-btn{display:none!important}
          .about-grid{grid-template-columns:1fr!important}.skills-grid{grid-template-columns:1fr 1fr!important}
          .mini-grid{grid-template-columns:1fr 1fr!important}.major-grid{grid-template-columns:1fr!important}
          .contact-btns{flex-direction:column!important}section.sec{padding:5rem 1.5rem!important}
        }
        @media(min-width:769px) and (max-width:1024px){
          .desktop-nav{display:none!important}.hamburger{display:flex!important}
          .hire-btn{padding:.5rem 1rem!important;font-size:.6rem!important}
          .about-grid{grid-template-columns:1fr 1fr!important}.skills-grid{grid-template-columns:1fr 1fr!important}
          .mini-grid{grid-template-columns:repeat(2,1fr)!important}.major-grid{grid-template-columns:repeat(2,1fr)!important}
          section.sec{padding:5rem 2rem!important}
        }
        @media(min-width:1025px){
          .hamburger{display:none!important}.mobile-menu{display:none!important}.desktop-nav{display:flex!important}
        }
        @media(min-width:1440px){
          .mini-grid{grid-template-columns:repeat(3,1fr)!important}.major-grid{grid-template-columns:repeat(3,1fr)!important}
          section.sec{padding:7rem 3rem!important}
        }
        @media(min-width:2560px){
          :root{font-size:20px}.mini-grid{grid-template-columns:repeat(3,1fr)!important}
          .major-grid{grid-template-columns:repeat(3,1fr)!important}
          section.sec{padding:9rem 5rem!important;max-width:2200px!important}
          .hero-section{padding:10rem 4rem 6rem!important}.hero-title{font-size:clamp(5rem,8vw,10rem)!important}
          .stats-row{gap:6rem!important}.stat-val{font-size:2.8rem!important}
          .nav-link{font-size:.85rem!important}.skill-tag{font-size:.75rem!important;padding:.4rem .9rem!important}
        }
      `}</style>

      <CursorDots />
      <ParticleCanvas />

      {/* ════ MOBILE MENU ════ */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.5rem",
            background: "none",
            border: "none",
            color: "rgba(255,255,255,.5)",
            fontSize: "1.4rem",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        {NAV.map((n) => (
          <button
            key={n}
            className={`mob-nav-btn ${activeSection === n ? "active" : ""}`}
            onClick={() => scrollTo(n)}
          >
            {n}
          </button>
        ))}
        <button
          className="neon-btn neon-btn-primary"
          style={{ marginTop: "1rem" }}
          onClick={() => scrollTo("contact")}
        >
          Hire Me
        </button>
      </div>

      {/* ════ NAVBAR ════ */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "clamp(.75rem,2vw,1rem) clamp(1rem,3vw,2rem)",
          background: scrolled ? "rgba(3,7,18,.94)" : "transparent",
          backdropFilter: scrolled ? "blur(22px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,.05)" : "none",
          transition: "all .4s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <AnimatedLogo onClick={() => scrollTo("home")} />
        <nav
          className="desktop-nav"
          style={{
            display: "flex",
            gap: "clamp(1rem,2.5vw,2rem)",
            alignItems: "center",
          }}
        >
          {NAV.map((n) => (
            <button
              key={n}
              className={`nav-link ${activeSection === n ? "active" : ""}`}
              onClick={() => scrollTo(n)}
            >
              {n}
            </button>
          ))}
        </nav>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: ".75rem",
            flexShrink: 0,
          }}
        >
          <button
            className="neon-btn neon-btn-primary hire-btn"
            style={{ fontSize: ".62rem", padding: ".55rem 1.1rem" }}
            onClick={() => scrollTo("contact")}
          >
            Hire Me
          </button>
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main style={{ position: "relative", zIndex: 1 }}>
        {/* ════ HERO ════ */}
        <section
          id="home"
          className="sec hero-section"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(6rem,10vw,8rem) clamp(1rem,4vw,2rem) 4rem",
            textAlign: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                height: "2px",
                background:
                  "linear-gradient(90deg,transparent,rgba(0,240,255,.15),transparent)",
                animation: "scanline 7s linear infinite",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "min(520px,90vw)",
              height: "min(520px,90vw)",
              transform: "translate(-50%,-50%)",
              pointerEvents: "none",
            }}
          >
            {[1, 0.76, 0.5].map((s, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: `${s * 100}%`,
                  height: `${s * 100}%`,
                  border: `1px solid rgba(0,240,255,${0.06 - i * 0.015})`,
                  borderRadius: "50%",
                  transform: `translate(-50%,-50%) rotateX(${60 + i * 10}deg)`,
                }}
              />
            ))}
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: "950px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: ".5rem",
                padding: ".4rem 1rem",
                border: "1px solid rgba(0,240,255,.3)",
                borderRadius: "999px",
                marginBottom: "2rem",
                background: "rgba(0,240,255,.06)",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#00ff88",
                  boxShadow: "0 0 6px #00ff88",
                  animation: "ring-pulse 1.5s ease-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "'Space Mono',monospace",
                  fontSize: "clamp(.5rem,1.5vw,.65rem)",
                  letterSpacing: ".18em",
                  color: "rgba(255,255,255,.6)",
                  textTransform: "uppercase",
                }}
              >
                Open to Work · Final Year B.Tech CSE
              </span>
            </div>

            <h1
              className="hero-title"
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.8rem,10vw,7rem)",
                lineHeight: 0.9,
                marginBottom: "1.25rem",
                letterSpacing: "-.02em",
              }}
            >
              <GlitchText text="NAVEEN" className="grad-text" />
            </h1>
            <h2
              style={{
                fontFamily: "'Orbitron',sans-serif",
                fontWeight: 900,
                fontSize: "clamp(1.2rem,4vw,2.5rem)",
                lineHeight: 0.9,
                marginBottom: "1.5rem",
                letterSpacing: "-.01em",
                color: "rgba(255,255,255,.18)",
              }}
            >
              KUMAR
            </h2>

            <div
              style={{
                marginBottom: "1.5rem",
                minHeight: "2.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RoleCycler />
            </div>

            <p
              style={{
                fontSize: "clamp(.88rem,2vw,1.05rem)",
                color: "rgba(255,255,255,.52)",
                maxWidth: "560px",
                margin: "0 auto 2.5rem",
                lineHeight: 1.75,
                fontFamily: "'Syne',sans-serif",
              }}
            >
              Building scalable, responsive web applications with a passion for
              AI-powered features and exceptional user experiences.
            </p>

            <div
              className="cta-row"
              style={{
                display: "flex",
                gap: ".85rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="neon-btn neon-btn-primary"
                onClick={() => scrollTo("projects")}
              >
                View Projects
              </button>
              <button
                className="neon-btn neon-btn-outline"
                onClick={() => scrollTo("contact")}
              >
                Get In Touch
              </button>
              <button
                className="neon-btn"
                onClick={downloadResume}
                style={{
                  background: "transparent",
                  color: "var(--gold)",
                  border: "1px solid var(--gold)66",
                  boxShadow: "0 0 15px var(--gold)33",
                }}
              >
                ⬇ Download CV
              </button>
            </div>

            <div
              className="stats-row"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "clamp(1.5rem,5vw,4rem)",
                marginTop: "4rem",
                flexWrap: "wrap",
              }}
            >
              {[
                { val: "1+", label: "Year Experience" },
                { val: "8+", label: "Projects Built" },
                { val: "7.2", label: "CGPA / 10.0" },
                { val: "Top 5%", label: "Class Rank" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div
                    className="stat-val"
                    style={{
                      fontFamily: "'Orbitron',sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(1.4rem,3vw,1.9rem)",
                      color: "var(--cyan)",
                      textShadow: "0 0 20px var(--cyan)",
                    }}
                  >
                    {s.val}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Space Mono',monospace",
                      fontSize: "clamp(.5rem,1vw,.6rem)",
                      letterSpacing: ".15em",
                      color: "rgba(255,255,255,.35)",
                      textTransform: "uppercase",
                      marginTop: ".25rem",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════ ABOUT ════ */}
        <section
          id="about"
          className="sec"
          style={{
            padding: "6rem clamp(1rem,4vw,2rem)",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <SectionTitle label="Who I Am" title="ABOUT ME" />
          <div
            className="about-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(1.5rem,4vw,3rem)",
              alignItems: "center",
            }}
          >
            <TiltCard glowColor="#00f0ff">
              <div
                className="glass"
                style={{
                  padding: "clamp(1.5rem,4vw,2.75rem)",
                  textAlign: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-30px",
                    right: "-30px",
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle,rgba(0,240,255,.12),transparent)",
                  }}
                />
                <div
                  style={{
                    width: "clamp(80px,15vw,115px)",
                    height: "clamp(80px,15vw,115px)",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#00f0ff22,#bf00ff22)",
                    border: "2px solid rgba(0,240,255,.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.5rem",
                    fontSize: "clamp(2rem,5vw,3rem)",
                    animation: "float 4s ease-in-out infinite",
                    boxShadow: "0 0 40px rgba(0,240,255,.2)",
                  }}
                >
                  👨‍💻
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(1rem,2.5vw,1.3rem)",
                    color: "#fff",
                    marginBottom: ".4rem",
                  }}
                >
                  Naveen Kumar
                </h3>
                <p
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: "clamp(.58rem,1vw,.65rem)",
                    color: "var(--cyan)",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    marginBottom: "1.5rem",
                  }}
                >
                  Full-Stack Developer
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".5rem",
                  }}
                >
                  {[
                    { icon: "📍", text: "Kanpur, India" },
                    { icon: "🎓", text: "B.Tech CSE · AIT Kanpur (2026)" },
                    { icon: "📧", text: "nk1910479@gmail.com" },
                    { icon: "📱", text: "+91 8467817027" },
                  ].map((i) => (
                    <div
                      key={i.text}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: ".75rem",
                        padding: ".45rem .7rem",
                        background: "rgba(255,255,255,.03)",
                        borderRadius: "8px",
                        border: "1px solid rgba(255,255,255,.05)",
                      }}
                    >
                      <span style={{ fontSize: ".85rem", flexShrink: 0 }}>
                        {i.icon}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Space Mono',monospace",
                          fontSize: "clamp(.55rem,1vw,.62rem)",
                          color: "rgba(255,255,255,.6)",
                          wordBreak: "break-all",
                        }}
                      >
                        {i.text}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: ".45rem",
                    justifyContent: "center",
                    marginTop: "1.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    {
                      label: "LinkedIn",
                      color: "#0077b5",
                      link: "https://www.linkedin.com/in/naveen-kashyap08/",
                    },
                    {
                      label: "GitHub",
                      color: "#fff",
                      link: "https://github.com/naveenkashyap2",
                    },
                    {
                      label: "LeetCode",
                      color: "#ffa116",
                      link: "https://leetcode.com/naveenkyp854",
                    },
                    {
                      label: "YouTube",
                      color: "#ff0000",
                      link: "https://www.youtube.com/@naveen08vlog",
                    },
                    {
                      label: "Instagram",
                      color: "#e1306c",
                      link: "https://www.instagram.com/naveenkashyap2130",
                    },
                  ].map((l) => (
                    <a
                      key={l.label}
                      href={l.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <span
                        style={{
                          fontFamily: "'Space Mono',monospace",
                          fontSize: "clamp(.52rem,.9vw,.6rem)",
                          color: l.color,
                          border: `1px solid ${l.color}44`,
                          padding: ".22rem .5rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                          display: "block",
                          transition: ".3s",
                        }}
                      >
                        {l.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </TiltCard>
            <div>
              <p
                style={{
                  color: "rgba(255,255,255,.65)",
                  lineHeight: 1.85,
                  fontSize: "clamp(.9rem,2vw,1rem)",
                  marginBottom: "1.5rem",
                }}
              >
                Motivated{" "}
                <span style={{ color: "var(--cyan)", fontWeight: 700 }}>
                  Full Stack Developer
                </span>{" "}
                and final-year B.Tech Computer Science student with{" "}
                <span style={{ color: "var(--purple)", fontWeight: 700 }}>
                  1 year of internship experience
                </span>{" "}
                in frontend and backend development.
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,.52)",
                  lineHeight: 1.85,
                  fontSize: "clamp(.82rem,1.8vw,.95rem)",
                  marginBottom: "2rem",
                }}
              >
                Proficient in building scalable, responsive web applications
                using the{" "}
                <span style={{ color: "var(--orange)" }}> MERN stack</span>.
                Experienced in REST API development, Agile workflows, and
                AI-powered feature integration. Ranked in{" "}
                <strong style={{ color: "var(--green)" }}>Top 5%</strong> of
                class.
              </p>
              <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
                {[
                  "☁️ Microsoft Azure Fundamentals",
                  "🏏 Best Performer · Cricket AIT",
                ].map((c) => (
                  <div
                    key={c}
                    className="glass"
                    style={{
                      padding: ".5rem 1rem",
                      borderRadius: "8px",
                      fontFamily: "'Space Mono',monospace",
                      fontSize: "clamp(.55rem,.9vw,.65rem)",
                      color: "rgba(255,255,255,.6)",
                      border: "1px solid rgba(0,240,255,.15)",
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════ SKILLS ════ */}
        <section
          id="skills"
          className="sec"
          style={{
            padding: "6rem clamp(1rem,4vw,2rem)",
            background: "rgba(10,15,30,.5)",
          }}
        >
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <SectionTitle label="What I Know" title="TECHNICAL SKILLS" />
            <div
              className="skills-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
                gap: "1.5rem",
              }}
            >
              {Object.entries(SKILLS).map(([cat, tags], i) => {
                const cols = ["#00f0ff", "#bf00ff", "#ff6b00", "#00ff88"];
                const col = cols[i % 4];
                return (
                  <TiltCard key={cat} glowColor={col}>
                    <div
                      className="glass"
                      style={{
                        padding: "1.75rem",
                        height: "100%",
                        borderRadius: "16px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: ".75rem",
                          marginBottom: "1.25rem",
                        }}
                      >
                        <div
                          style={{
                            width: "8px",
                            height: "28px",
                            borderRadius: "4px",
                            background: `linear-gradient(180deg,${col},transparent)`,
                          }}
                        />
                        <h3
                          style={{
                            fontFamily: "'Orbitron',sans-serif",
                            fontWeight: 700,
                            fontSize: "clamp(.75rem,1.5vw,.85rem)",
                            color: col,
                            letterSpacing: ".1em",
                            textTransform: "uppercase",
                          }}
                        >
                          {cat}
                        </h3>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: ".45rem",
                        }}
                      >
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="skill-tag"
                            style={{
                              borderColor: `${col}33`,
                              color: col,
                              background: `${col}08`,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════ PROJECTS ════ */}
        <section
          id="projects"
          className="sec"
          style={{ padding: "6rem clamp(1rem,4vw,2rem)" }}
        >
          <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
            <SectionTitle label="What I've Built" title="FEATURED PROJECTS" />
            <DividerLabel emoji="🔧" label="Mini Projects" color="#00f0ff" />
            <div
              className="mini-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill,minmax(min(100%,280px),1fr))",
                gap: "1.5rem",
                marginBottom: "3.5rem",
              }}
            >
              {MINI_PROJECTS.map((p) => (
                <ProjectCard key={p.title} p={p} badge="Mini" />
              ))}
            </div>
            <DividerLabel emoji="🚀" label="Major Projects" color="#bf00ff" />
            <div
              className="major-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill,minmax(min(100%,310px),1fr))",
                gap: "2rem",
              }}
            >
              {MAJOR_PROJECTS.map((p) => (
                <ProjectCard key={p.title} p={p} badge="Major" />
              ))}
            </div>
          </div>
        </section>

        {/* ════ EXPERIENCE ════ */}
        <section
          id="experience"
          className="sec"
          style={{
            padding: "6rem clamp(1rem,4vw,2rem)",
            background: "rgba(10,15,30,.5)",
          }}
        >
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <SectionTitle label="My Journey" title="EXPERIENCE & EDUCATION" />
            <div style={{ position: "relative" }}>
              <div
                className="tl-line"
                style={{
                  position: "absolute",
                  left: "20px",
                  top: 0,
                  bottom: 0,
                  width: "1px",
                  background:
                    "linear-gradient(180deg,var(--cyan),var(--purple),transparent)",
                }}
              />
              <div
                className="tl-wrap"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2.5rem",
                  paddingLeft: "3rem",
                }}
              >
                {/* Internship */}
                <div style={{ position: "relative" }}>
                  <div
                    className="tl-dot timeline-dot"
                    style={{
                      position: "absolute",
                      left: "-2.3rem",
                      top: ".2rem",
                    }}
                  />
                  <TiltCard glowColor="#00f0ff">
                    <div
                      className="glass"
                      style={{
                        padding: "clamp(1.2rem,3vw,1.75rem)",
                        borderRadius: "16px",
                        borderLeft: "2px solid var(--cyan)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: ".5rem",
                          marginBottom: ".75rem",
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              fontFamily: "'Orbitron',sans-serif",
                              fontWeight: 700,
                              fontSize: "clamp(.85rem,2vw,1rem)",
                              color: "#fff",
                              marginBottom: ".3rem",
                            }}
                          >
                            Frontend Developer Intern
                          </h3>
                          <p
                            style={{
                              fontFamily: "'Space Mono',monospace",
                              fontSize: "clamp(.6rem,1.2vw,.7rem)",
                              color: "var(--cyan)",
                            }}
                          >
                            CODEXINTERN
                          </p>
                        </div>
                        <span
                          style={{
                            fontFamily: "'Space Mono',monospace",
                            fontSize: "clamp(.55rem,1vw,.65rem)",
                            color: "rgba(255,255,255,.4)",
                            padding: ".3rem .75rem",
                            border: "1px solid rgba(255,255,255,.1)",
                            borderRadius: "999px",
                            whiteSpace: "nowrap",
                            alignSelf: "flex-start",
                          }}
                        >
                          May 2025 – Sep 2025
                        </span>
                      </div>
                      <ul
                        style={{
                          listStyle: "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: ".55rem",
                        }}
                      >
                        {[
                          "Developed responsive web apps using React.js, Tailwind CSS, Bootstrap, and JavaScript (ES6+) across 5+ projects including Todo App, E-Commerce Site, Movie Website, Twitter Clone & Weather App.",
                          "Integrated REST APIs and handled dynamic data rendering in React; gained hands-on Node.js, Express.js & MongoDB backend experience.",
                          "Implemented Framer Motion animations and followed Agile sprint cycles with best practices in component-based architecture.",
                        ].map((pt, i) => (
                          <li
                            key={i}
                            style={{
                              display: "flex",
                              gap: ".5rem",
                              color: "rgba(255,255,255,.55)",
                              fontSize: "clamp(.72rem,1.4vw,.82rem)",
                              lineHeight: 1.55,
                            }}
                          >
                            <span
                              style={{
                                color: "var(--cyan)",
                                flexShrink: 0,
                                marginTop: "2px",
                              }}
                            >
                              ▸
                            </span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </div>
                {/* Education */}
                <div style={{ position: "relative" }}>
                  <div
                    className="tl-dot timeline-dot"
                    style={{
                      position: "absolute",
                      left: "-2.3rem",
                      top: ".2rem",
                    }}
                  />
                  <TiltCard glowColor="#bf00ff">
                    <div
                      className="glass"
                      style={{
                        padding: "clamp(1.2rem,3vw,1.75rem)",
                        borderRadius: "16px",
                        borderLeft: "2px solid var(--purple)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: ".5rem",
                          marginBottom: ".75rem",
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              fontFamily: "'Orbitron',sans-serif",
                              fontWeight: 700,
                              fontSize: "clamp(.85rem,2vw,1rem)",
                              color: "#fff",
                              marginBottom: ".3rem",
                            }}
                          >
                            B.Tech – Computer Science & Engineering
                          </h3>
                          <p
                            style={{
                              fontFamily: "'Space Mono',monospace",
                              fontSize: "clamp(.6rem,1.2vw,.7rem)",
                              color: "var(--purple)",
                            }}
                          >
                            Apollo Institute of Technology (AIT), Kanpur
                          </p>
                        </div>
                        <span
                          style={{
                            fontFamily: "'Space Mono',monospace",
                            fontSize: "clamp(.55rem,1vw,.65rem)",
                            color: "rgba(255,255,255,.4)",
                            padding: ".3rem .75rem",
                            border: "1px solid rgba(255,255,255,.1)",
                            borderRadius: "999px",
                            whiteSpace: "nowrap",
                            alignSelf: "flex-start",
                          }}
                        >
                          Sep 2022 – Sep 2026
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: "2rem",
                          flexWrap: "wrap",
                        }}
                      >
                        {[
                          { l: "CGPA", v: "7.2 / 10.0", c: "var(--green)" },
                          { l: "Class Rank", v: "Top 5%", c: "var(--orange)" },
                        ].map((x) => (
                          <div key={x.l}>
                            <p
                              style={{
                                fontFamily: "'Space Mono',monospace",
                                fontSize: ".6rem",
                                color: "rgba(255,255,255,.35)",
                                textTransform: "uppercase",
                                letterSpacing: ".1em",
                                marginBottom: ".25rem",
                              }}
                            >
                              {x.l}
                            </p>
                            <p
                              style={{
                                fontFamily: "'Orbitron',sans-serif",
                                fontWeight: 700,
                                fontSize: "clamp(1.1rem,2.5vw,1.4rem)",
                                color: x.c,
                                textShadow: `0 0 15px ${x.c}`,
                              }}
                            >
                              {x.v}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p
                        style={{
                          marginTop: ".75rem",
                          color: "rgba(255,255,255,.4)",
                          fontFamily: "'Space Mono',monospace",
                          fontSize: "clamp(.58rem,1vw,.65rem)",
                        }}
                      >
                        Active participant in technical clubs and inter-college
                        coding contests
                      </p>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════ CONTACT ════ */}
        <section
          id="contact"
          className="sec"
          style={{ padding: "6rem clamp(1rem,4vw,2rem)" }}
        >
          <div
            style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
          >
            <SectionTitle label="Get In Touch" title="CONTACT" />
            <TiltCard glowColor="#bf00ff">
              <div
                className="glass hex-bg"
                style={{
                  padding: "clamp(1.5rem,5vw,3rem)",
                  borderRadius: "20px",
                }}
              >
                <p
                  style={{
                    color: "rgba(255,255,255,.55)",
                    fontSize: "clamp(.88rem,2vw,1rem)",
                    lineHeight: 1.75,
                    marginBottom: "2rem",
                  }}
                >
                  Looking for a{" "}
                  <span style={{ color: "var(--cyan)", fontWeight: 700 }}>
                    Full Stack Developer
                  </span>
                  ? I'm actively seeking opportunities! Let's build something
                  amazing together.
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".85rem",
                    marginBottom: "2rem",
                  }}
                >
                  {[
                    {
                      icon: "📧",
                      label: "Email",
                      val: "nk1910479@gmail.com",
                      color: "var(--cyan)",
                    },
                    {
                      icon: "📱",
                      label: "Phone",
                      val: "+91 8467817027",
                      color: "var(--purple)",
                    },
                    {
                      icon: "📍",
                      label: "Location",
                      val: "Kanpur, Uttar Pradesh, India",
                      color: "var(--orange)",
                    },
                  ].map((c) => (
                    <div
                      key={c.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        padding: ".85rem 1.1rem",
                        background: "rgba(255,255,255,.03)",
                        borderRadius: "10px",
                        border: "1px solid rgba(255,255,255,.06)",
                        textAlign: "left",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "clamp(1rem,2.5vw,1.25rem)",
                          flexShrink: 0,
                        }}
                      >
                        {c.icon}
                      </span>
                      <div style={{ overflow: "hidden" }}>
                        <p
                          style={{
                            fontFamily: "'Space Mono',monospace",
                            fontSize: "clamp(.52rem,.9vw,.6rem)",
                            color: "rgba(255,255,255,.3)",
                            textTransform: "uppercase",
                            letterSpacing: ".15em",
                            marginBottom: ".15rem",
                          }}
                        >
                          {c.label}
                        </p>
                        <p
                          style={{
                            fontFamily: "'Space Mono',monospace",
                            fontSize: "clamp(.7rem,1.5vw,.82rem)",
                            color: c.color,
                            wordBreak: "break-all",
                          }}
                        >
                          {c.val}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="contact-btns"
                  style={{
                    display: "flex",
                    gap: ".85rem",
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    className="neon-btn neon-btn-primary"
                    onClick={() =>
                      (window.location.href = "mailto:nk1910479@gmail.com")
                    }
                  >
                    Send Email
                  </button>
                  <a href="/Naveen_Kumar_Resume.pdf" download>
                    <button className="neon-btn neon-btn-outline">
                      ⬇ Download CV
                    </button>
                  </a>

            




                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: ".65rem",
                    marginTop: "2rem",
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    {
                      label: "LinkedIn",
                      color: "#0077b5",
                      link: "https://www.linkedin.com/in/naveen-kashyap08/",
                    },
                    {
                      label: "GitHub",
                      color: "#fff",
                      link: "https://github.com/naveenkashyap2",
                    },
                    {
                      label: "LeetCode",
                      color: "#ffa116",
                      link: "https://leetcode.com/naveenkyp854",
                    },
                    {
                      label: "YouTube",
                      color: "#ff0000",
                      link: "https://www.youtube.com/@naveen08vlog",
                    },
                    {
                      label: "Instagram",
                      color: "#e1306c",
                      link: "https://www.instagram.com/naveenkashyap2130",
                    },
                  ].map((l) => (
                    <a
                      key={l.label}
                      href={l.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <button
                        style={{
                          fontFamily: "'Space Mono',monospace",
                          fontSize: "clamp(.55rem,1vw,.62rem)",
                          color: l.color,
                          border: `1px solid ${l.color}44`,
                          padding: ".45rem .9rem",
                          borderRadius: "6px",
                          cursor: "pointer",
                          background: "transparent",
                          letterSpacing: ".1em",
                          textTransform: "uppercase",
                          transition: "all .2s",
                        }}
                      >
                        ↗ {l.label}
                      </button>
                    </a>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* ════ FOOTER ════ */}
        <footer
          style={{
            padding: "2rem clamp(1rem,4vw,2rem)",
            textAlign: "center",
            borderTop: "1px solid rgba(255,255,255,.05)",
            background: "rgba(3,7,18,.85)",
          }}
        >
          <p
            className="footer-p"
            style={{
              fontFamily: "'Space Mono',monospace",
              fontSize: "clamp(.52rem,1vw,.65rem)",
              color: "rgba(255,255,255,.2)",
              letterSpacing: ".12em",
            }}
          >
            © 2026 NAVEEN KUMAR · BUILT WITH
            <span style={{ color: "var(--cyan)", margin: "0 .3em" }}>
              REACT.JS
            </span>
            +
            <span style={{ color: "var(--purple)", margin: "0 .3em" }}>
              GSAP
            </span>
            +
            <span style={{ color: "var(--orange)", margin: "0 .3em" }}>
              LOVE
            </span>
            · ALL RIGHTS RESERVED
          </p>
        </footer>
      </main>
    </>
  );
}
