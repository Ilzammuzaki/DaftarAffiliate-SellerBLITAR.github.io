import { useState, useEffect, useRef } from "react";
import {
  MapPin, ChevronDown, Copy, Check, Zap, TrendingUp, Users,
  Package, Star, ArrowRight, MessageCircle, ShieldCheck,
  Lightbulb, BarChart2, Boxes, Handshake, ChevronRight,
  Phone, CheckCircle2, Sparkles, Target, Clock
} from "lucide-react";

const WA_NUMBER = "6282327072829";
const WA_AFFILIATE = `https://wa.me/${WA_NUMBER}?text=Halo%20kak%2C%20saya%20mau%20ikut%20affiliate%20Blitar.%20Boleh%20tahu%20informasi%20lebih%20lanjut%20ya%20%F0%9F%98%8A%F0%9F%99%8F%F0%9F%8F%BC`;
const WA_SELLER = `https://wa.me/${WA_NUMBER}?text=Halo%20kak%2C%20saya%20mau%20ikut%20seller%20Blitar.%20Boleh%20tahu%20informasi%20lebih%20lanjut%20ya%20%F0%9F%98%8A%F0%9F%99%8F%F0%9F%8F%BC`;
const REKENING = "901830080795";

// Inject Google Fonts
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap";
document.head.appendChild(fontLink);

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #080b0f; color: #f0f0f0; }
  :root {
    --emerald: #10b981;
    --emerald-bright: #34d399;
    --emerald-dim: #064e3b;
    --orange: #f97316;
    --orange-bright: #fb923c;
    --orange-dim: #431407;
    --bg: #080b0f;
    --bg2: #0d1117;
    --bg3: #111827;
    --glass: rgba(255,255,255,0.04);
    --glass-border: rgba(255,255,255,0.08);
  }
  .font-display { font-family: 'Syne', sans-serif; }
  
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
  @keyframes pulse-glow { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:0.9;transform:scale(1.08)} }
  @keyframes slide-up { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fade-in { from{opacity:0} to{opacity:1} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes border-flow {
    0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%}
  }

  .animate-float { animation: float 6s ease-in-out infinite; }
  .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
  .animate-slide-up { animation: slide-up 0.7s ease forwards; }
  .animate-fade-in { animation: fade-in 1s ease forwards; }
  .animate-spin-slow { animation: spin-slow 20s linear infinite; }

  .shimmer-text {
    background: linear-gradient(90deg, var(--emerald-bright), #fff, var(--orange-bright), var(--emerald-bright));
    background-size: 300% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }

  .glow-emerald { box-shadow: 0 0 32px rgba(16,185,129,0.35), 0 0 64px rgba(16,185,129,0.15); }
  .glow-orange { box-shadow: 0 0 32px rgba(249,115,22,0.35), 0 0 64px rgba(249,115,22,0.15); }
  .glow-text-emerald { text-shadow: 0 0 24px rgba(52,211,153,0.7); }
  .glow-text-orange { text-shadow: 0 0 24px rgba(251,146,60,0.7); }

  .glass-card {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 20px;
    transition: all 0.3s ease;
  }
  .glass-card:hover { background: rgba(255,255,255,0.07); border-color: rgba(16,185,129,0.3); }

  .btn-emerald {
    background: linear-gradient(135deg, #059669, #10b981);
    color: white;
    border: none;
    border-radius: 14px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-emerald::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #10b981, #34d399);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .btn-emerald:hover::before { opacity: 1; }
  .btn-emerald:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(16,185,129,0.5); }
  .btn-emerald span { position: relative; z-index: 1; }

  .btn-orange {
    background: linear-gradient(135deg, #ea580c, #f97316);
    color: white;
    border: none;
    border-radius: 14px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-orange::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #f97316, #fb923c);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .btn-orange:hover::before { opacity: 1; }
  .btn-orange:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(249,115,22,0.5); }
  .btn-orange span { position: relative; z-index: 1; }

  .btn-outline-emerald {
    background: transparent;
    color: var(--emerald-bright);
    border: 1.5px solid var(--emerald);
    border-radius: 14px;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .btn-outline-emerald:hover {
    background: rgba(16,185,129,0.12);
    border-color: var(--emerald-bright);
    box-shadow: 0 0 20px rgba(16,185,129,0.3);
  }

  .role-card {
    border-radius: 20px;
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.35s cubic-bezier(.4,0,.2,1);
    position: relative;
    overflow: hidden;
  }
  .role-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 18px;
    padding: 2px;
    background: linear-gradient(135deg, transparent, transparent);
    transition: background 0.3s;
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }
  .role-card.affiliate.active::before { background: linear-gradient(135deg, var(--emerald), var(--emerald-bright)); }
  .role-card.seller.active::before { background: linear-gradient(135deg, var(--orange), var(--orange-bright)); }
  .role-card.affiliate.active { box-shadow: 0 0 40px rgba(16,185,129,0.25); background: rgba(16,185,129,0.06); }
  .role-card.seller.active { box-shadow: 0 0 40px rgba(249,115,22,0.25); background: rgba(249,115,22,0.06); }

  .step-line {
    position: absolute;
    top: 24px;
    left: calc(50% + 24px);
    width: calc(100% - 48px);
    height: 1px;
    background: linear-gradient(90deg, var(--emerald-dim), transparent);
  }

  .faq-item { border-bottom: 1px solid rgba(255,255,255,0.07); }
  .faq-answer { overflow: hidden; transition: max-height 0.4s ease, opacity 0.3s ease; }

  .sticky-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 12px 16px 20px;
    background: linear-gradient(to top, rgba(8,11,15,0.98) 80%, transparent);
    backdrop-filter: blur(8px);
    display: flex;
    gap: 10px;
  }

  .noise-bg {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    animation: pulse-glow 6s ease-in-out infinite;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    border-radius: 99px;
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  .grid-dots {
    background-image: radial-gradient(circle, rgba(16,185,129,0.12) 1px, transparent 1px);
    background-size: 28px 28px;
  }

  @media (min-width: 768px) { .sticky-bar { display: none; } }

  html { scroll-behavior: smooth; }
`;

function inject() {
  const el = document.createElement("style");
  el.textContent = styles;
  document.head.appendChild(el);
}
inject();

// ---- Zona Winner Logo SVG ----
function ZonaWinnerLogo({ size = 220 }) {
  return (
    <svg
      width={size}
      height={size * 0.88}
      viewBox="0 0 300 264"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <defs>
        {/* Gold gradient */}
        <linearGradient id="goldMain" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE97A"/>
          <stop offset="30%" stopColor="#F5C518"/>
          <stop offset="60%" stopColor="#D4A017"/>
          <stop offset="100%" stopColor="#8B6914"/>
        </linearGradient>
        <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5AA"/>
          <stop offset="40%" stopColor="#F5C518"/>
          <stop offset="100%" stopColor="#A07820"/>
        </linearGradient>
        <linearGradient id="goldLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBC8"/>
          <stop offset="50%" stopColor="#F5C518"/>
          <stop offset="100%" stopColor="#C49010"/>
        </linearGradient>
        {/* Silver gradient */}
        <linearGradient id="silverMain" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF"/>
          <stop offset="30%" stopColor="#E8E8E8"/>
          <stop offset="70%" stopColor="#A0A0A0"/>
          <stop offset="100%" stopColor="#686868"/>
        </linearGradient>
        {/* Trophy body gradient */}
        <linearGradient id="trophyBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8C0"/>
          <stop offset="25%" stopColor="#F5C518"/>
          <stop offset="60%" stopColor="#D4940A"/>
          <stop offset="100%" stopColor="#8B5E0A"/>
        </linearGradient>
        {/* Glow filter */}
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.5"/>
        </filter>
      </defs>

      {/* ── LAUREL / WHEAT BRANCHES ── */}
      {/* Left branch */}
      <g transform="translate(150,72) rotate(-10)" filter="url(#softShadow)">
        {[-55,-42,-30,-18,-8].map((x, i) => (
          <g key={i} transform={`translate(${x - 60}, ${-18 + i * 5})`}>
            <ellipse cx="0" cy="0" rx="10" ry="5" transform={`rotate(${-30 + i * 8})`} fill="url(#goldMain)" opacity={0.85 - i * 0.05}/>
          </g>
        ))}
        {/* Stem */}
        <path d="M-115,15 Q-80,-5 -50,-10" stroke="url(#goldShine)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </g>
      {/* Right branch */}
      <g transform="translate(150,72) scale(-1,1) rotate(-10)" filter="url(#softShadow)">
        {[-55,-42,-30,-18,-8].map((x, i) => (
          <g key={i} transform={`translate(${x - 60}, ${-18 + i * 5})`}>
            <ellipse cx="0" cy="0" rx="10" ry="5" transform={`rotate(${-30 + i * 8})`} fill="url(#goldMain)" opacity={0.85 - i * 0.05}/>
          </g>
        ))}
        <path d="M-115,15 Q-80,-5 -50,-10" stroke="url(#goldShine)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </g>

      {/* ── TROPHY CUP ── */}
      {/* Base plate */}
      <rect x="128" y="75" width="44" height="7" rx="2" fill="url(#goldMain)" filter="url(#softShadow)"/>
      {/* Stem */}
      <path d="M143,56 L144,75 L156,75 L157,56 Z" fill="url(#goldShine)"/>
      {/* Cup body */}
      <path d="M118,10 L115,50 Q115,64 150,66 Q185,64 185,50 L182,10 Z"
        fill="url(#trophyBody)" filter="url(#goldGlow)"/>
      {/* Cup highlight */}
      <path d="M125,12 L123,46 Q123,55 138,58 L136,12 Z" fill="rgba(255,255,200,0.25)" rx="4"/>
      {/* Cup rim */}
      <path d="M116,12 L184,12" stroke="url(#goldLight)" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Handles */}
      <path d="M118,22 Q104,22 104,36 Q104,50 118,50" stroke="url(#goldMain)" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M182,22 Q196,22 196,36 Q196,50 182,50" stroke="url(#goldMain)" strokeWidth="5" fill="none" strokeLinecap="round"/>
      {/* Star on cup */}
      <polygon points="150,22 153,31 162,31 155,37 158,46 150,40 142,46 145,37 138,31 147,31"
        fill="url(#goldLight)" filter="url(#starGlow)"/>

      {/* ── SPARKLE STARS ── */}
      {/* Top sparkle */}
      <g transform="translate(184,8)" filter="url(#starGlow)">
        <polygon points="0,-9 2,-2 9,-2 4,2 6,9 0,5 -6,9 -4,2 -9,-2 -2,-2" fill="#FFF5AA" opacity="0.95"/>
      </g>
      {/* Left sparkle */}
      <g transform="translate(96,54)" filter="url(#starGlow)">
        <polygon points="0,-6 1.5,-1.5 6,-1.5 3,1.5 4,6 0,3.5 -4,6 -3,1.5 -6,-1.5 -1.5,-1.5" fill="#FFF5AA" opacity="0.8"/>
      </g>
      {/* Bottom right sparkle */}
      <g transform="translate(200,58)" filter="url(#starGlow)">
        <line x1="0" y1="-7" x2="0" y2="7" stroke="#FFE97A" strokeWidth="1.5"/>
        <line x1="-7" y1="0" x2="7" y2="0" stroke="#FFE97A" strokeWidth="1.5"/>
        <line x1="-5" y1="-5" x2="5" y2="5" stroke="#FFE97A" strokeWidth="1" opacity="0.6"/>
        <line x1="5" y1="-5" x2="-5" y2="5" stroke="#FFE97A" strokeWidth="1" opacity="0.6"/>
      </g>
      {/* Tiny dots sparkle */}
      <circle cx="108" cy="16" r="2.5" fill="#FFF5AA" opacity="0.7" filter="url(#starGlow)"/>
      <circle cx="194" cy="30" r="1.8" fill="#FFF5AA" opacity="0.6"/>
      <circle cx="100" cy="78" r="1.5" fill="#FFE97A" opacity="0.5"/>

      {/* ── ZW MONOGRAM ── */}
      {/* Arc swoosh under ZW */}
      <path d="M88,130 Q150,118 212,130" stroke="url(#goldShine)" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8"/>
      <path d="M92,134 Q150,122 208,134" stroke="url(#goldMain)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>

      {/* ZW background glow */}
      <ellipse cx="150" cy="113" rx="64" ry="24" fill="rgba(212,160,23,0.08)"/>

      {/* Z letter */}
      <text x="96" y="128" fontFamily="'Arial Black', sans-serif" fontSize="44" fontWeight="900"
        fill="url(#goldShine)" filter="url(#goldGlow)" letterSpacing="-2">Z</text>
      {/* W letter */}
      <text x="145" y="128" fontFamily="'Arial Black', sans-serif" fontSize="44" fontWeight="900"
        fill="url(#goldShine)" filter="url(#goldGlow)" letterSpacing="-2">W</text>

      {/* ZW outline stroke */}
      <text x="96" y="128" fontFamily="'Arial Black', sans-serif" fontSize="44" fontWeight="900"
        fill="none" stroke="rgba(255,240,100,0.3)" strokeWidth="1" letterSpacing="-2">ZW</text>

      {/* ── ZONA WINNER TEXT ── */}
      {/* Separator lines */}
      <line x1="52" y1="153" x2="112" y2="153" stroke="url(#goldMain)" strokeWidth="1.2" opacity="0.7"/>
      <line x1="188" y1="153" x2="248" y2="153" stroke="url(#goldMain)" strokeWidth="1.2" opacity="0.7"/>

      {/* ZONA - silver */}
      <text x="150" y="158" fontFamily="'Arial Black', sans-serif" fontSize="28" fontWeight="900"
        fill="url(#silverMain)" textAnchor="middle" letterSpacing="4" filter="url(#softShadow)">ZONA</text>

      {/* WINNER - gold */}
      <text x="150" y="187" fontFamily="'Arial Black', sans-serif" fontSize="32" fontWeight="900"
        fill="url(#goldLight)" textAnchor="middle" letterSpacing="4" filter="url(#goldGlow)">WINNER</text>

      {/* ── WIN ENTREPRENEUR tagline ── */}
      {/* Left dash */}
      <line x1="46" y1="204" x2="86" y2="204" stroke="url(#goldMain)" strokeWidth="1" opacity="0.6"/>
      {/* Right dash */}
      <line x1="214" y1="204" x2="254" y2="204" stroke="url(#goldMain)" strokeWidth="1" opacity="0.6"/>

      <text x="150" y="208" fontFamily="Georgia, serif" fontSize="13" fontStyle="italic"
        fill="url(#goldMain)" textAnchor="middle" letterSpacing="1.5" opacity="0.9">Win Entrepreneur</text>
    </svg>
  );
}

// ---- Sub-components ----

function GlowOrb({ color, size, top, left, right, bottom, opacity = 1, delay = "0s" }) {
  return (
    <div
      className="orb"
      style={{
        width: size, height: size,
        background: color,
        top, left, right, bottom,
        opacity,
        animationDelay: delay,
      }}
    />
  );
}

function Badge({ children, color = "emerald" }) {
  const styles = color === "emerald"
    ? { background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#34d399" }
    : { background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#fb923c" };
  return <span className="badge" style={styles}>{children}</span>;
}

function FeatureChip({ icon: Icon, text, color = "emerald" }) {
  const c = color === "emerald" ? "#34d399" : "#fb923c";
  const bg = color === "emerald" ? "rgba(16,185,129,0.08)" : "rgba(249,115,22,0.08)";
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "10px",
      padding: "12px 16px", borderRadius: "12px",
      background: bg, border: `1px solid ${color === "emerald" ? "rgba(16,185,129,0.15)" : "rgba(249,115,22,0.15)"}`,
    }}>
      <Icon size={16} color={c} />
      <span style={{ fontSize: "14px", color: "#e2e8f0", fontWeight: 500 }}>{text}</span>
    </div>
  );
}

// ---- Main Component ----

export default function AffiliateJoinBlitar() {
  const [role, setRole] = useState(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [visible, setVisible] = useState({});

  const sectionRefs = {
    role: useRef(null),
    payment: useRef(null),
    area: useRef(null),
    steps: useRef(null),
    faq: useRef(null),
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.dataset.id]: true }));
        });
      },
      { threshold: 0.15 }
    );
    Object.entries(sectionRefs).forEach(([id, ref]) => {
      if (ref.current) { ref.current.dataset.id = id; obs.observe(ref.current); }
    });
    return () => obs.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(REKENING);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const faqs = [
    {
      q: "Apa bedanya Affiliate & Seller?",
      a: "Affiliate fokus pada promosi dan konten — kamu cukup share dan dapat komisi. Seller bisa langsung berjualan, mendapat info stok & harga, cocok untuk yang serius membangun bisnis."
    },
    {
      q: "Bisa langsung daftar sekarang?",
      a: "Bisa! Cukup klik tombol Join di atas, kamu akan langsung terhubung ke admin via WhatsApp. Admin akan membantu proses pendaftaran dan memberikan arahan selanjutnya."
    },
    {
      q: "Area mana saja yang tersedia?",
      a: "Program ini terbuka untuk area Kota Blitar, Kabupaten Blitar, Kota Tulungagung, dan Kabupaten Tulungagung. Untuk area luar wilayah tersebut, silakan hubungi admin untuk informasi lebih lanjut."
    },
    {
      q: "Apakah ada biaya pendaftaran?",
      a: "Hubungi admin melalui WhatsApp untuk informasi detail biaya dan keuntungan program. Admin siap menjawab semua pertanyaanmu."
    },
  ];

  const sectionStyle = (id) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(36px)",
    transition: "opacity 0.7s ease, transform 0.7s ease",
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", overflowX: "hidden", paddingBottom: "80px" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 20px 60px", overflow: "hidden" }}>
        <div className="noise-bg" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="grid-dots" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
        <GlowOrb color="rgba(16,185,129,0.18)" size="520px" top="-80px" left="-120px" />
        <GlowOrb color="rgba(249,115,22,0.12)" size="400px" bottom="-100px" right="-80px" delay="2s" />
        <GlowOrb color="rgba(16,185,129,0.08)" size="300px" top="40%" left="50%" delay="4s" />
        <GlowOrb color="rgba(212,160,23,0.1)" size="360px" top="5%" left="30%" delay="1s" />

        {/* Floating ring */}
        <div className="animate-spin-slow" style={{
          position: "absolute", top: "10%", right: "5%",
          width: "200px", height: "200px",
          border: "1px solid rgba(16,185,129,0.15)",
          borderRadius: "50%",
          background: "transparent",
        }} />
        <div style={{
          position: "absolute", top: "calc(10% + 30px)", right: "calc(5% + 30px)",
          width: "140px", height: "140px",
          border: "1px solid rgba(249,115,22,0.1)",
          borderRadius: "50%",
        }} />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "800px", width: "100%" }}>

          {/* ── ZONA WINNER LOGO ── */}
          <div className="animate-slide-up" style={{ animationDelay: "0s", opacity: 0, marginBottom: "4px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div style={{
                position: "absolute", inset: "-24px",
                background: "radial-gradient(ellipse, rgba(212,160,23,0.2) 0%, transparent 70%)",
                borderRadius: "50%", filter: "blur(16px)",
                animation: "pulse-glow 4s ease-in-out infinite",
              }}/>
              <div className="animate-float" style={{ animationDuration: "5s", position: "relative" }}>
                <ZonaWinnerLogo size={200} />
              </div>
            </div>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: "0.12s", opacity: 0, marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
              <div style={{ height: "1px", width: "52px", background: "linear-gradient(to right, transparent, rgba(212,160,23,0.45))" }}/>
              <div style={{ display: "flex", gap: "8px" }}>
                <Badge color="emerald"><Sparkles size={12} /> Area Blitar</Badge>
                <Badge color="orange"><Zap size={12} /> Open Rekrutmen</Badge>
              </div>
              <div style={{ height: "1px", width: "52px", background: "linear-gradient(to left, transparent, rgba(212,160,23,0.45))" }}/>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.1s", opacity: 0 }}>
            <div style={{ marginBottom: "0" }} />
          </div>

          <div className="animate-slide-up font-display" style={{ animationDelay: "0.25s", opacity: 0, marginBottom: "16px" }}>
            <h1 style={{
              fontSize: "clamp(38px, 9vw, 88px)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#fff",
            }}>
              AFFILIATE<br />
              <span className="shimmer-text">JOIN BLITAR</span>
            </h1>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0, marginBottom: "36px" }}>
            <p style={{ fontSize: "clamp(16px, 3vw, 20px)", color: "rgba(255,255,255,0.55)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
              Gabung jadi <span style={{ color: "#34d399", fontWeight: 600 }}>Affiliate</span> atau <span style={{ color: "#fb923c", fontWeight: 600 }}>Seller</span> dalam satu halaman. Mudah, cepat, dan langsung terhubung ke admin.
            </p>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.55s", opacity: 0 }}>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={WA_AFFILIATE} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button className="btn-emerald glow-emerald" style={{ padding: "15px 32px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <TrendingUp size={18} />
                    Join Affiliate
                    <ArrowRight size={16} />
                  </span>
                </button>
              </a>
              <a href={WA_SELLER} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button className="btn-orange glow-orange" style={{ padding: "15px 32px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Package size={18} />
                    Join Seller
                    <ArrowRight size={16} />
                  </span>
                </button>
              </a>
            </div>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: "1.2s", opacity: 0, marginTop: "52px" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
              {[
                { label: "Pendaftar Aktif", value: "50+", color: "#34d399" },
                { label: "Area Blitar", value: "2 Zona", color: "#fb923c" },
                { label: "Support Admin", value: "Fast Resp", color: "#34d399" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div className="font-display" style={{ fontSize: "22px", fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", opacity: 0.35 }}>
          <span style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll</span>
          <ChevronDown size={16} />
        </div>
      </section>

      {/* ── ROLE PICKER ── */}
      <section ref={sectionRefs.role} style={{ padding: "80px 20px", maxWidth: "900px", margin: "0 auto", ...sectionStyle("role") }}>
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <Badge color="emerald"><Users size={12} /> Pilih Peranmu</Badge>
          <h2 className="font-display" style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginTop: "16px", letterSpacing: "-0.02em" }}>
            Kamu mau jadi <span style={{ color: "#34d399" }}>apa</span>?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", marginTop: "10px", fontSize: "15px" }}>Klik salah satu kartu untuk lihat detail program</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          {/* Affiliate card */}
          <div
            className={`role-card affiliate glass-card ${role === "affiliate" ? "active" : ""}`}
            onClick={() => setRole(role === "affiliate" ? null : "affiliate")}
            style={{ padding: "32px", cursor: "pointer", background: role === "affiliate" ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.03)" }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <TrendingUp size={24} color="#34d399" />
              </div>
              <div style={{
                width: "22px", height: "22px", borderRadius: "50%",
                border: `2px solid ${role === "affiliate" ? "#10b981" : "rgba(255,255,255,0.2)"}`,
                background: role === "affiliate" ? "#10b981" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.3s"
              }}>
                {role === "affiliate" && <Check size={12} color="#fff" />}
              </div>
            </div>
            <h3 className="font-display" style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px", color: role === "affiliate" ? "#34d399" : "#fff" }}>Affiliate</h3>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>Promosi produk lewat konten & sosmed. Tanpa stok, tanpa ribet.</p>

            {role === "affiliate" && (
              <div style={{ marginTop: "24px", display: "grid", gap: "10px", animation: "slide-up 0.4s ease" }}>
                <FeatureChip icon={Lightbulb} text="Fokus promosi & konten" color="emerald" />
                <FeatureChip icon={BarChart2} text="Dapat arahan strategi jualan" color="emerald" />
                <FeatureChip icon={Star} text="Cocok untuk pemula" color="emerald" />
                <FeatureChip icon={Handshake} text="Support & follow up aktif" color="emerald" />
                <a href={WA_AFFILIATE} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", marginTop: "8px" }}>
                  <button className="btn-emerald" style={{ width: "100%", padding: "14px", fontSize: "14px" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                      <MessageCircle size={16} /> Chat Admin Sekarang <ArrowRight size={14} />
                    </span>
                  </button>
                </a>
              </div>
            )}
          </div>

          {/* Seller card */}
          <div
            className={`role-card seller glass-card ${role === "seller" ? "active" : ""}`}
            onClick={() => setRole(role === "seller" ? null : "seller")}
            style={{ padding: "32px", cursor: "pointer", background: role === "seller" ? "rgba(249,115,22,0.06)" : "rgba(255,255,255,0.03)" }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Package size={24} color="#fb923c" />
              </div>
              <div style={{
                width: "22px", height: "22px", borderRadius: "50%",
                border: `2px solid ${role === "seller" ? "#f97316" : "rgba(255,255,255,0.2)"}`,
                background: role === "seller" ? "#f97316" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.3s"
              }}>
                {role === "seller" && <Check size={12} color="#fff" />}
              </div>
            </div>
            <h3 className="font-display" style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px", color: role === "seller" ? "#fb923c" : "#fff" }}>Seller</h3>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>Jual langsung, dapat stok & harga terbaik. Bangun bisnis serius.</p>

            {role === "seller" && (
              <div style={{ marginTop: "24px", display: "grid", gap: "10px", animation: "slide-up 0.4s ease" }}>
                <FeatureChip icon={Boxes} text="Bisa jual langsung" color="orange" />
                <FeatureChip icon={Target} text="Dapat info stok & harga" color="orange" />
                <FeatureChip icon={ShieldCheck} text="Support penjualan penuh" color="orange" />
                <FeatureChip icon={BarChart2} text="Cocok bangun bisnis serius" color="orange" />
                <a href={WA_SELLER} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", marginTop: "8px" }}>
                  <button className="btn-orange" style={{ width: "100%", padding: "14px", fontSize: "14px" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                      <MessageCircle size={16} /> Chat Admin Sekarang <ArrowRight size={14} />
                    </span>
                  </button>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* CTA if no selection */}
        {!role && (
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: "14px", marginTop: "8px" }}>
            ↑ Klik kartu di atas untuk melihat keuntungan masing-masing program
          </p>
        )}
      </section>

      {/* ── STEPS ── */}
      <section ref={sectionRefs.steps} style={{ padding: "80px 20px", background: "rgba(255,255,255,0.015)", ...sectionStyle("steps") }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <Badge color="emerald"><Clock size={12} /> Cara Gabung</Badge>
            <h2 className="font-display" style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: 800, marginTop: "16px", letterSpacing: "-0.02em" }}>
              3 Langkah <span style={{ color: "#34d399" }}>Mudah</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {[
              { step: "01", title: "Pilih Role", desc: "Tentukan kamu mau jadi Affiliate atau Seller sesuai tujuanmu", icon: Users, color: "#34d399" },
              { step: "02", title: "Klik Join WhatsApp", desc: "Tombol join langsung membuka chat WhatsApp ke admin kami", icon: MessageCircle, color: "#fb923c" },
              { step: "03", title: "Dapat Arahan Lengkap", desc: "Admin akan memberi info lengkap dan panduan langkah selanjutnya", icon: CheckCircle2, color: "#34d399" },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: "28px 24px", position: "relative" }}>
                <div style={{
                  fontSize: "11px", fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  letterSpacing: "0.1em", color: "rgba(255,255,255,0.2)", marginBottom: "16px"
                }}>STEP {s.step}</div>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px", marginBottom: "16px",
                  background: `${s.color}15`, border: `1px solid ${s.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <h3 className="font-display" style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>{s.title}</h3>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{s.desc}</p>
                {i < 2 && (
                  <div style={{
                    position: "absolute", top: "28px", right: "-10px",
                    width: "20px", height: "1px",
                    background: "rgba(16,185,129,0.3)",
                    display: "none"
                  }} className="desktop-only" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAYMENT ── */}
      <section ref={sectionRefs.payment} style={{ padding: "80px 20px", maxWidth: "600px", margin: "0 auto", ...sectionStyle("payment") }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Badge color="orange"><ShieldCheck size={12} /> Info Pembayaran</Badge>
          <h2 className="font-display" style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 800, marginTop: "16px", letterSpacing: "-0.02em" }}>
            Rekening <span style={{ color: "#fb923c" }}>Resmi</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", marginTop: "10px", fontSize: "14px" }}>Gunakan rekening berikut untuk pembayaran</p>
        </div>

        <div className="glass-card" style={{
          padding: "32px",
          border: "1px solid rgba(249,115,22,0.2)",
          background: "rgba(249,115,22,0.04)",
          boxShadow: "0 0 48px rgba(249,115,22,0.08)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px", paddingBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "14px",
              background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <Phone size={22} color="#fb923c" />
            </div>
            <div>
              <div style={{ fontSize: "18px", fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "#fb923c" }}>SeaBank</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Bank Digital Terpercaya</div>
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: "6px" }}>Atas Nama</div>
            <div className="font-display" style={{ fontSize: "20px", fontWeight: 700, color: "#fff" }}>ILZAM MUZAKI</div>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: "10px" }}>Nomor Rekening</div>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: "rgba(0,0,0,0.3)", borderRadius: "12px",
              border: "1px solid rgba(249,115,22,0.2)", padding: "14px 16px"
            }}>
              <span className="font-display" style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.08em", color: "#fff" }}>{REKENING}</span>
              <button
                onClick={handleCopy}
                style={{
                  background: copied ? "rgba(16,185,129,0.15)" : "rgba(249,115,22,0.12)",
                  border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(249,115,22,0.25)"}`,
                  borderRadius: "8px", padding: "8px 14px", cursor: "pointer",
                  color: copied ? "#34d399" : "#fb923c",
                  display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.3s",
                }}
              >
                {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
              </button>
            </div>
          </div>

          <div style={{
            background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)",
            borderRadius: "10px", padding: "12px 16px",
            display: "flex", alignItems: "center", gap: "10px"
          }}>
            <ShieldCheck size={16} color="#34d399" />
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>Rekening resmi & terverifikasi program</span>
          </div>
        </div>
      </section>

      {/* ── AREA ── */}
      <section ref={sectionRefs.area} style={{ padding: "80px 20px", background: "rgba(255,255,255,0.015)", ...sectionStyle("area") }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <Badge color="emerald"><MapPin size={12} /> Target Area</Badge>
          <h2 className="font-display" style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 800, marginTop: "16px", letterSpacing: "-0.02em" }}>
            Area <span style={{ color: "#34d399" }}>Blitar</span> & <span style={{ color: "#fb923c" }}>Tulungagung</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", marginTop: "10px", fontSize: "14px", marginBottom: "40px" }}>Program ini terbuka untuk 4 wilayah berikut</p>

          {/* Region group labels */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>

            {/* Blitar group */}
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                marginBottom: "14px", padding: "5px 14px", borderRadius: "99px",
                background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
                fontSize: "12px", fontWeight: 700, color: "#34d399", fontFamily: "'Syne',sans-serif",
                letterSpacing: "0.07em", textTransform: "uppercase"
              }}>
                <MapPin size={11} /> Blitar
              </div>
              <div style={{ display: "grid", gap: "12px" }}>
                {["Kota Blitar", "Kab. Blitar"].map((area) => (
                  <div key={area} className="glass-card" style={{
                    padding: "22px 18px", textAlign: "center",
                    border: "1px solid rgba(16,185,129,0.2)",
                    background: "rgba(16,185,129,0.04)",
                  }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "50%",
                      background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 12px"
                    }}>
                      <MapPin size={20} color="#34d399" />
                    </div>
                    <div className="font-display" style={{ fontSize: "15px", fontWeight: 700, color: "#34d399" }}>{area}</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "4px" }}>Jawa Timur</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tulungagung group */}
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                marginBottom: "14px", padding: "5px 14px", borderRadius: "99px",
                background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)",
                fontSize: "12px", fontWeight: 700, color: "#fb923c", fontFamily: "'Syne',sans-serif",
                letterSpacing: "0.07em", textTransform: "uppercase"
              }}>
                <MapPin size={11} /> Tulungagung
              </div>
              <div style={{ display: "grid", gap: "12px" }}>
                {["Kota Tulungagung", "Kab. Tulungagung"].map((area) => (
                  <div key={area} className="glass-card" style={{
                    padding: "22px 18px", textAlign: "center",
                    border: "1px solid rgba(249,115,22,0.2)",
                    background: "rgba(249,115,22,0.04)",
                  }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "50%",
                      background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 12px"
                    }}>
                      <MapPin size={20} color="#fb923c" />
                    </div>
                    <div className="font-display" style={{ fontSize: "15px", fontWeight: 700, color: "#fb923c" }}>{area}</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "4px" }}>Jawa Timur</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom note */}
          <div style={{
            marginTop: "28px", padding: "14px 20px", borderRadius: "12px",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
          }}>
            <MapPin size={14} color="rgba(255,255,255,0.3)" />
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
              Area lain? Hubungi admin untuk info ketersediaan wilayahmu
            </span>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section ref={sectionRefs.faq} style={{ padding: "80px 20px", maxWidth: "680px", margin: "0 auto", ...sectionStyle("faq") }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <Badge color="orange"><Lightbulb size={12} /> FAQ</Badge>
          <h2 className="font-display" style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 800, marginTop: "16px", letterSpacing: "-0.02em" }}>
            Pertanyaan <span style={{ color: "#fb923c" }}>Umum</span>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item" style={{ paddingBottom: "4px" }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: "100%", background: "none", border: "none",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "20px 4px", cursor: "pointer",
                  textAlign: "left", gap: "16px"
                }}
              >
                <span className="font-display" style={{ fontSize: "16px", fontWeight: 600, color: openFaq === i ? "#34d399" : "#e2e8f0", transition: "color 0.3s" }}>
                  {faq.q}
                </span>
                <div style={{
                  width: "28px", height: "28px", borderRadius: "8px",
                  background: openFaq === i ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${openFaq === i ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  transition: "all 0.3s",
                }}>
                  <ChevronRight
                    size={14}
                    color={openFaq === i ? "#34d399" : "#888"}
                    style={{ transform: openFaq === i ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.3s" }}
                  />
                </div>
              </button>
              <div style={{
                maxHeight: openFaq === i ? "200px" : "0",
                opacity: openFaq === i ? 1 : 0,
                overflow: "hidden",
                transition: "max-height 0.4s ease, opacity 0.3s ease",
                paddingBottom: openFaq === i ? "20px" : "0",
                paddingLeft: "4px",
              }}>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "80px 20px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <GlowOrb color="rgba(16,185,129,0.12)" size="400px" top="0" left="50%" style={{ transform: "translateX(-50%)" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "560px", margin: "0 auto" }}>
          <h2 className="font-display shimmer-text" style={{ fontSize: "clamp(30px, 6vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "16px" }}>
            Siap Bergabung?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "16px", marginBottom: "36px", lineHeight: 1.7 }}>
            Tinggal pilih programmu dan langsung terhubung ke WhatsApp admin. Cepat, mudah, tanpa ribet.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={WA_AFFILIATE} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button className="btn-emerald glow-emerald" style={{ padding: "16px 36px", fontSize: "15px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <TrendingUp size={18} /> Join Affiliate
                </span>
              </button>
            </a>
            <a href={WA_SELLER} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button className="btn-orange glow-orange" style={{ padding: "16px 36px", fontSize: "15px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Package size={18} /> Join Seller
                </span>
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 20px",
        textAlign: "center",
        background: "rgba(0,0,0,0.3)"
      }}>
        <p className="font-display" style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.01em" }}>
          Tinggal klik join dan langsung terhubung ke WhatsApp admin.
        </p>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.2)", marginTop: "10px" }}>
          © 2025 Affiliate Join Blitar · Kota & Kab. Blitar, Jawa Timur
        </p>
      </footer>

      {/* ── STICKY BAR (mobile) ── */}
      <div className="sticky-bar">
        <a href={WA_AFFILIATE} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", flex: 1 }}>
          <button className="btn-emerald" style={{ width: "100%", padding: "14px 8px", fontSize: "14px" }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
              <TrendingUp size={16} /> Affiliate
            </span>
          </button>
        </a>
        <a href={WA_SELLER} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", flex: 1 }}>
          <button className="btn-orange" style={{ width: "100%", padding: "14px 8px", fontSize: "14px" }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
              <Package size={16} /> Seller
            </span>
          </button>
        </a>
      </div>
    </div>
  );
}
