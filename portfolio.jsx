import { useState, useEffect, useRef, useCallback } from "react";

const portfolioSections = [
  {
    id: "motion",
    label: "Motion",
    accent: "#a78bfa",
    videos: [
      { id: "m1", thumb: null, title: "Brand Motion Reel" },
      { id: "m2", thumb: null, title: "Product Showcase" },
      { id: "m3", thumb: null, title: "Cinematic Opener" },
      { id: "m4", thumb: null, title: "Logo Animation" },
    ],
  },
  {
    id: "talking-head",
    label: "Talking Head",
    accent: "#34d399",
    videos: [
      { id: "th1", thumb: null, title: "Creator Cut" },
      { id: "th2", thumb: null, title: "Podcast Clip" },
      { id: "th3", thumb: null, title: "Interview Edit" },
      { id: "th4", thumb: null, title: "Vlog Style" },
    ],
  },
  {
    id: "review-reels",
    label: "Review Reels",
    accent: "#f472b6",
    videos: [
      { id: "rr1", thumb: null, title: "Tech Review" },
      { id: "rr2", thumb: null, title: "Beauty Review" },
      { id: "rr3", thumb: null, title: "App Walkthrough" },
      { id: "rr4", thumb: null, title: "Unboxing Reel" },
    ],
  },
  {
    id: "info-talking",
    label: "Info Talking",
    accent: "#fb923c",
    videos: [
      { id: "it1", thumb: null, title: "Educational Clip" },
      { id: "it2", thumb: null, title: "Explainer Short" },
      { id: "it3", thumb: null, title: "Tips & Tricks" },
      { id: "it4", thumb: null, title: "Story Format" },
    ],
  },
  {
    id: "info-motion",
    label: "Info Motion",
    accent: "#38bdf8",
    videos: [
      { id: "im1", thumb: null, title: "Data Viz Reel" },
      { id: "im2", thumb: null, title: "Infographic Cut" },
      { id: "im3", thumb: null, title: "Stats Story" },
      { id: "im4", thumb: null, title: "Timeline Edit" },
    ],
  },
];

function VideoCard({ video, accent, onClick }) {
  const [hovered, setHovered] = useState(false);

  const gradients = {
    "#a78bfa": "from-violet-900/60 via-purple-800/40 to-violet-950/80",
    "#34d399": "from-emerald-900/60 via-green-800/40 to-emerald-950/80",
    "#f472b6": "from-pink-900/60 via-rose-800/40 to-pink-950/80",
    "#fb923c": "from-orange-900/60 via-amber-800/40 to-orange-950/80",
    "#38bdf8": "from-sky-900/60 via-blue-800/40 to-sky-950/80",
  };

  const bg = gradients[accent] || gradients["#a78bfa"];

  return (
    <div
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{
        aspectRatio: "9/16",
        background: "#0a0a0a",
        border: `1px solid ${hovered ? accent : "rgba(255,255,255,0.06)"}`,
        transition: "border-color 0.35s ease, transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s ease",
        transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 24px 60px -10px ${accent}40` : "0 4px 24px rgba(0,0,0,0.5)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(video, accent)}
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bg} opacity-80`} />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Fake film grain lines */}
      <div className="absolute inset-0 opacity-10"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)"
        }}
      />

      {/* Play icon */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transition: "opacity 0.3s ease",
          opacity: hovered ? 1 : 0.4,
        }}
      >
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: 40,
            height: 40,
            background: `${accent}20`,
            border: `1.5px solid ${accent}80`,
            backdropFilter: "blur(8px)",
            transition: "transform 0.3s ease, background 0.3s ease",
            transform: hovered ? "scale(1.1)" : "scale(1)",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill={accent}>
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      {/* Bottom title */}
      <div
        className="absolute bottom-0 left-0 right-0 px-2.5 py-3"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
        }}
      >
        <p className="text-white/90 text-[9px] font-medium tracking-widest uppercase">{video.title}</p>
        <div
          className="mt-1.5 h-px w-8"
          style={{
            background: accent,
            transition: "width 0.4s ease",
            width: hovered ? 40 : 24,
          }}
        />
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
        style={{ background: accent, opacity: hovered ? 1 : 0.4 }}
      />
    </div>
  );
}

function Modal({ video, accent, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          width: "min(360px, 90vw)",
          aspectRatio: "9/16",
          background: "#111",
          border: `1px solid ${accent}40`,
          boxShadow: `0 40px 120px -20px ${accent}50`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{
            background: `linear-gradient(135deg, ${accent}15 0%, #000 100%)`,
          }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: `${accent}20`, border: `1.5px solid ${accent}60` }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={accent}>
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="text-white/60 text-sm tracking-widest uppercase">{video.title}</p>
          <p className="text-white/30 text-xs">Video preview placeholder</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Section({ section, index }) {
  const [modal, setModal] = useState(null);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="mb-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* Section header */}
      <div
        className="mb-10 flex items-center gap-5"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${index * 0.1}s`,
        }}
      >
        <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${section.accent}60, transparent)` }} />
        <span
          className="text-xs font-semibold tracking-[0.3em] uppercase"
          style={{ color: section.accent }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2
          className="text-2xl sm:text-3xl font-light tracking-tight text-white"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif", letterSpacing: "-0.02em" }}
        >
          {section.label}
        </h2>
      </div>

      {/* Video grid */}
      <div
        className="grid grid-cols-4 gap-2 sm:gap-3"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: `opacity 0.8s ease ${index * 0.1 + 0.15}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${index * 0.1 + 0.15}s`,
        }}
      >
        {section.videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            accent={section.accent}
            onClick={(v, a) => setModal({ video: v, accent: a })}
          />
        ))}
      </div>

      {modal && (
        <Modal video={modal.video} accent={modal.accent} onClose={() => setModal(null)} />
      )}
    </section>
  );
}

const clients = [
  {
    name: "Alex Turner",
    handle: "@alexcreates",
    role: "YouTube Creator",
    avatar: "AT",
    color: "#a78bfa",
    text: "Absolute game changer. My reels went from 2K to 80K views after working with this editor. The cuts, pacing, and captions are next level. Highly recommend!",
    stars: 5,
  },
  {
    name: "Sofia Reyes",
    handle: "@sofialifestyle",
    role: "Lifestyle Influencer",
    avatar: "SR",
    color: "#f472b6",
    text: "Fast, professional, and genuinely talented. Delivered 10 videos in 3 days and every single one looked cinematic. My engagement literally doubled.",
    stars: 5,
  },
  {
    name: "Marcus Lee",
    handle: "@marcusfitness",
    role: "Fitness Coach",
    avatar: "ML",
    color: "#34d399",
    text: "I've worked with 5 editors before and none came close. The attention to music sync, color grading, and transitions is incredible. My clients keep asking who edits my content.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    handle: "@priyabeauty",
    role: "Beauty Brand Owner",
    avatar: "PN",
    color: "#fb923c",
    text: "Our brand's TikTok went from 0 to 12K followers in one month. The edits are clean, on-trend, and perfectly match our aesthetic. Worth every penny.",
    stars: 5,
  },
  {
    name: "James Okafor",
    handle: "@jamesbizadvice",
    role: "Business Coach",
    avatar: "JO",
    color: "#38bdf8",
    text: "Professional, communicative, and fast. He understood my brand immediately and delivered videos that actually convert. My lead generation tripled.",
    stars: 5,
  },
  {
    name: "Nina Kovalev",
    handle: "@ninatravels",
    role: "Travel Creator",
    avatar: "NK",
    color: "#a78bfa",
    text: "I send raw footage and get back pure gold. Every video feels like a mini-documentary. My audience growth has been unreal since we started working together.",
    stars: 5,
  },
  {
    name: "Daniel Cruz",
    handle: "@danieltech",
    role: "Tech Reviewer",
    avatar: "DC",
    color: "#34d399",
    text: "Sharp edits, perfect pacing, and always on time. My YouTube Shorts blew up after just two videos. This editor knows exactly what the algorithm wants.",
    stars: 5,
  },
  {
    name: "Amara Diallo",
    handle: "@amarastyle",
    role: "Fashion Creator",
    avatar: "AD",
    color: "#f472b6",
    text: "The transitions and color work are stunning. My Instagram reels now consistently hit 100K+ views. I won't work with anyone else. A true creative partner.",
    stars: 5,
  },
  {
    name: "Ryan Patel",
    handle: "@ryanfoodvlogs",
    role: "Food Content Creator",
    avatar: "RP",
    color: "#fb923c",
    text: "Responsive, creative, and delivers way beyond expectations. My food videos now have this cinematic quality that makes people stop scrolling. Insane talent.",
    stars: 5,
  },
  {
    name: "Layla Hassan",
    handle: "@laylaeducates",
    role: "Online Educator",
    avatar: "LH",
    color: "#38bdf8",
    text: "My course promo shorts went viral on TikTok. The captions, pacing, and hooks are expertly crafted. Enrollment went up 40% from short-form content alone.",
    stars: 5,
  },
  {
    name: "Carlos Mendez",
    handle: "@carlosmusic",
    role: "Music Artist",
    avatar: "CM",
    color: "#a78bfa",
    text: "Every music clip he edits looks like an official MV. The sync to the beat is flawless and the visual storytelling is on another level. My fans are obsessed.",
    stars: 5,
  },
  {
    name: "Yuki Tanaka",
    handle: "@yukiminimalist",
    role: "Lifestyle & Wellness",
    avatar: "YT",
    color: "#34d399",
    text: "Clean, minimal, and beautifully crafted edits that perfectly reflect my brand. Turnaround is incredibly fast and the quality never drops. My go-to editor forever.",
    stars: 5,
  },
];

function StarRow() {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#facc15">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ClientsSection({ heroVisible }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // Split into 2 rows for marquee
  const row1 = clients.slice(0, 6);
  const row2 = clients.slice(6, 12);

  return (
    <section ref={ref} className="mb-24 overflow-hidden">
      {/* Section header */}
      <div
        className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-10"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <div className="flex items-center gap-5">
          <div className="h-px flex-1" style={{ background: "linear-gradient(to right, rgba(167,139,250,0.4), transparent)" }} />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: "#a78bfa" }}>
            Social Proof
          </span>
          <h2
            className="text-2xl sm:text-3xl font-light tracking-tight text-white"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif", letterSpacing: "-0.02em" }}
          >
            Happy Clients
          </h2>
        </div>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, marginTop: 10, letterSpacing: "0.04em" }}>
          10+ creators & brands · Real results · Real feedback
        </p>
      </div>

      {/* Marquee rows */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-track-left {
          display: flex;
          width: max-content;
          animation: marquee-left 40s linear infinite;
        }
        .marquee-track-right {
          display: flex;
          width: max-content;
          animation: marquee-right 45s linear infinite;
        }
        .marquee-track-left:hover,
        .marquee-track-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.9s ease 0.2s",
        }}
      >
        {/* Row 1 — scrolls left */}
        <div style={{ overflow: "hidden", marginBottom: 14 }}>
          <div className="marquee-track-left">
            {[...row1, ...row1].map((client, i) => (
              <ClientCard key={`r1-${i}`} client={client} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div style={{ overflow: "hidden" }}>
          <div className="marquee-track-right">
            {[...row2, ...row2].map((client, i) => (
              <ClientCard key={`r2-${i}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientCard({ client }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: 300,
        marginRight: 14,
        background: hovered ? "#111" : "#0c0c0c",
        border: `1px solid ${hovered ? client.color + "40" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 18,
        padding: "20px 22px",
        cursor: "default",
        transition: "border-color 0.3s ease, background 0.3s ease, transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 16px 40px -10px ${client.color}25` : "none",
      }}
    >
      {/* Stars */}
      <div style={{ marginBottom: 10 }}>
        <StarRow />
      </div>

      {/* Quote */}
      <p style={{
        fontSize: 13,
        color: "rgba(255,255,255,0.65)",
        lineHeight: 1.7,
        marginBottom: 16,
        fontWeight: 300,
      }}>
        "{client.text}"
      </p>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: `${client.color}20`,
            border: `1.5px solid ${client.color}50`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 600,
            color: client.color,
            letterSpacing: "0.05em",
            flexShrink: 0,
          }}
        >
          {client.avatar}
        </div>
        <div>
          <p style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,0.85)", lineHeight: 1.3 }}>{client.name}</p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.03em" }}>{client.role} · {client.handle}</p>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);

  const fadeIn = (delay = 0, extra = {}) => ({
    opacity: heroVisible ? 1 : 0,
    transform: heroVisible ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.9s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.9s cubic-bezier(.22,1,.36,1) ${delay}s`,
    ...extra,
  });

  return (
    <div
      style={{
        background: "#050505",
        minHeight: "100vh",
        color: "white",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }

        .btn-discord {
          background: linear-gradient(135deg, #5865F2, #7c3aed);
          border: 1px solid rgba(88,101,242,0.4);
          color: white;
          padding: 14px 28px;
          border-radius: 100px;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease, filter 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          font-family: inherit;
        }
        .btn-discord:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 40px -8px rgba(88,101,242,0.55);
          filter: brightness(1.1);
        }

        .btn-whatsapp {
          background: rgba(37,211,102,0.08);
          border: 1px solid rgba(37,211,102,0.3);
          color: #25d366;
          padding: 14px 28px;
          border-radius: 100px;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease, background 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          font-family: inherit;
        }
        .btn-whatsapp:hover {
          transform: translateY(-3px);
          background: rgba(37,211,102,0.15);
          box-shadow: 0 16px 40px -8px rgba(37,211,102,0.35);
        }

        .nav-link {
          color: rgba(255,255,255,0.45);
          font-size: 12.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-link:hover { color: rgba(255,255,255,0.9); }
      `}</style>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5"
        style={{
          background: scrolled ? "rgba(5,5,5,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 18,
            letterSpacing: "-0.01em",
            color: "white",
          }}
        >
          folio<span style={{ color: "#a78bfa" }}>.</span>
        </span>
        <div className="hidden sm:flex items-center gap-8">
          {["Motion", "Talking Head", "Reviews", "Info"].map((l) => (
            <a key={l} href="#work" className="nav-link">{l}</a>
          ))}
        </div>
        <a href="https://discord.com" className="btn-discord" style={{ padding: "9px 18px", fontSize: 12 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.037.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
          </svg>
          Hire Me
        </a>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        style={{ minHeight: "100vh", paddingTop: 100, paddingBottom: 80 }}>

        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute rounded-full"
            style={{
              width: 600,
              height: 600,
              top: "10%",
              left: "50%",
              transform: "translateX(-50%)",
              background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              bottom: "10%",
              left: "20%",
              background: "radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
        </div>

        {/* Eyebrow */}
        <div style={fadeIn(0.1)}>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-widest uppercase mb-8"
            style={{
              background: "rgba(167,139,250,0.08)",
              border: "1px solid rgba(167,139,250,0.2)",
              color: "#a78bfa",
              fontWeight: 500,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Available for work
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            ...fadeIn(0.25),
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "clamp(36px, 7vw, 82px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            fontWeight: 400,
            maxWidth: 820,
            marginBottom: "1.2rem",
          }}
        >
          Your Go‑To{" "}
          <span style={{ fontStyle: "italic", color: "rgba(255,255,255,0.55)" }}>
            Short Form
          </span>
          <br />
          Video Editor
        </h1>

        {/* Sub */}
        <p
          style={{
            ...fadeIn(0.4),
            fontSize: "clamp(14px, 2vw, 17px)",
            color: "rgba(255,255,255,0.45)",
            maxWidth: 520,
            lineHeight: 1.75,
            fontWeight: 300,
            letterSpacing: "0.01em",
            marginBottom: "2.8rem",
          }}
        >
          I create engaging short‑form content that helps{" "}
          <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 400 }}>
            brands, creators, and businesses
          </span>{" "}
          stand out.
        </p>

        {/* CTAs */}
        <div
          style={{ ...fadeIn(0.55), display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}
        >
          <a href="https://discord.com" className="btn-discord">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.037.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            Message on Discord
          </a>
          <a href="https://wa.me/" className="btn-whatsapp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Me
          </a>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            ...fadeIn(0.8),
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 10, letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>Scroll</span>
          <div
            style={{
              width: 1,
              height: 32,
              background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)",
              animation: "pulse 2s infinite",
            }}
          />
        </div>
      </section>

      {/* Stats bar */}
      <div
        className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto mb-24"
        style={{ opacity: heroVisible ? 1 : 0, transition: "opacity 1s ease 0.9s" }}
      >
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {[
            { num: "200+", label: "Videos Edited" },
            { num: "10+", label: "Happy Clients" },
            { num: "3+", label: "Years Experience" },
            { num: "5★", label: "Avg. Rating" },
          ].map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-7 px-4"
              style={{ background: "#0a0a0a" }}
            >
              <span
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: "clamp(24px, 4vw, 36px)",
                  letterSpacing: "-0.03em",
                  color: "white",
                }}
              >
                {s.num}
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Happy Clients Section */}
      <ClientsSection heroVisible={heroVisible} />

      {/* Portfolio sections */}
      <div id="work">
        {portfolioSections.map((section, i) => (
          <Section key={section.id} section={section} index={i} />
        ))}
      </div>

      {/* Footer */}
      <footer
        className="relative mt-8 px-6 sm:px-10 py-16 text-center overflow-hidden"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(167,139,250,0.05) 0%, transparent 100%)",
          }}
        />

        <div className="relative max-w-2xl mx-auto">
          <p
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: "clamp(26px, 5vw, 48px)",
              letterSpacing: "-0.025em",
              marginBottom: "1.2rem",
              lineHeight: 1.1,
            }}
          >
            Let's make something{" "}
            <span style={{ fontStyle: "italic", color: "rgba(255,255,255,0.4)" }}>remarkable.</span>
          </p>

          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, marginBottom: "2.5rem", lineHeight: 1.7 }}>
            Available for freelance work · Fast turnaround · International clients welcome
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a href="https://discord.com" className="btn-discord">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.037.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
              </svg>
              Discord
            </a>
            <a href="https://wa.me/" className="btn-whatsapp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Discord username */}
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-10"
            style={{
              background: "rgba(88,101,242,0.08)",
              border: "1px solid rgba(88,101,242,0.2)",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#5865F2">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.037.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            <span style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em" }}>
              yourname<span style={{ color: "#5865F2" }}>#0000</span>
            </span>
          </div>

          <div
            className="flex items-center justify-center gap-3"
            style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}
          >
            <span>© 2025</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
            <span>Short Form Video Editor</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
            <span>All rights reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
