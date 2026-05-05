import { Link, Head } from '@inertiajs/react';
<<<<<<< HEAD
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
    ArrowRight, Star, CheckCircle, Trophy, Zap, Eye,
    Users, Layers, PenTool, Monitor, Award
=======
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';
import {
    Palette, Scale, Trophy, Globe, Sparkles, Rocket,
    Wind, Star, ArrowRight, ChevronDown, Play,
    Zap, Shield, Users, Award
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
} from "lucide-react";
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import Logo from '@/Assets/logo.png';

<<<<<<< HEAD
/* ─── IMAGE POOL ─── */
const IMGS = [
    "https://infopublik.id/resources/album/september-2021/20210907164444_IMG_0825_compressed.JPG",
    "https://down-id.img.susercontent.com/file/sg-11134201-7rbk0-lm5vmmsxn3h67e.webp",
    "https://img2.djawanews.com/rNHPYZR1byKn0lZxgvg9ZC0B6o7iqXeUvGEj4C_6dak/rs:fill:600:338:1/g:no/aHR0cHM6Ly9kamF3YW5ld3MuY29tLy9waG90b3Mvc2VyYmEtc2VyYmkvNWY5ODQ3NzNlNzJlMS5qcGc.jpg",
    "https://infopublik.id/resources/album/ikm-ukm-umkm/Motif_Layang-Layang_compressed.jpg",
    "https://jateng.disway.id/upload/cde2992ba194027154d2aa39ac1cd963.jpg",
    "https://img.antarafoto.com/cache/1200x797/2022/08/28/festival-layang-layang-di-boyolali-11rkx-dom.webp",
];

/* ─── CSS ─── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

:root {
  --ink:    #0d0d0d;
  --cream:  #f4f0e6;
  --gold:   #c9a84c;
  --gold2:  #e8c87a;
  --white:  #ffffff;
  --muted:  #6b6560;
  --border: #ddd8cc;
}

body { background: var(--cream); }

.wc { font-family: 'Outfit', sans-serif; color: var(--ink); overflow-x: hidden; }
.serif { font-family: 'Playfair Display', serif; }

.cursor-dot {
  position: fixed; top: 0; left: 0;
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--gold); pointer-events: none; z-index: 9999;
  transform: translate(-50%,-50%);
  transition: transform 0.1s, opacity 0.3s;
}
.cursor-ring {
  position: fixed; top: 0; left: 0;
  width: 36px; height: 36px; border-radius: 50%;
  border: 1px solid var(--gold); pointer-events: none; z-index: 9998;
  transform: translate(-50%,-50%);
  transition: transform 0.25s ease, width 0.3s, height 0.3s, opacity 0.3s;
}

@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
.mq-track { display: flex; width: max-content; animation: marquee 28s linear infinite; }
.mq-track:hover { animation-play-state: paused; }

.nav-link {
  font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--muted); text-decoration: none; font-weight: 500;
  transition: color 0.2s; cursor: pointer;
}
.nav-link:hover { color: var(--ink); }

.btn-dark {
  display: inline-flex; align-items: center; gap: 10px;
  background: var(--ink); color: #fff;
  font-family: 'Outfit', sans-serif;
  font-size: 10px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
  padding: 14px 32px; border: none; cursor: pointer; text-decoration: none;
  transition: background 0.25s, transform 0.2s;
}
.btn-dark:hover { background: var(--gold); color: var(--ink); transform: translateY(-2px); }

.btn-gold {
  display: inline-flex; align-items: center; gap: 10px;
  background: var(--gold); color: var(--ink);
  font-family: 'Outfit', sans-serif;
  font-size: 10px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
  padding: 14px 32px; border: none; cursor: pointer; text-decoration: none;
  transition: all 0.25s;
}
.btn-gold:hover { background: var(--ink); color: #fff; transform: translateY(-2px); }

.btn-ghost-inv {
  display: inline-flex; align-items: center; gap: 10px;
  background: transparent; color: #fff;
  font-family: 'Outfit', sans-serif;
  font-size: 10px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
  padding: 13px 32px; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; text-decoration: none;
  transition: all 0.25s;
}
.btn-ghost-inv:hover { border-color: var(--gold); color: var(--gold); }

.eyebrow {
  font-size: 9px; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--gold); font-weight: 600; font-family: 'Outfit', sans-serif;
}

.h-huge {
  font-family: 'Playfair Display', serif;
  font-size: clamp(56px, 8vw, 120px);
  font-weight: 900; line-height: 0.9; letter-spacing: -0.03em; color: var(--ink);
}
.h-xl {
  font-family: 'Playfair Display', serif;
  font-size: clamp(40px, 5vw, 72px);
  font-weight: 700; line-height: 1.0; letter-spacing: -0.02em;
}

.feat-card {
  position: relative; border: 1px solid var(--border);
  padding: 40px 32px; background: var(--white);
  transition: all 0.35s; overflow: hidden; cursor: default;
}
.feat-card::before {
  content: ''; position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px; background: var(--gold);
  transform: scaleY(0); transform-origin: bottom; transition: transform 0.35s ease;
}
.feat-card:hover { background: var(--ink); }
.feat-card:hover h3, .feat-card:hover p { color: #fff; }
.feat-card:hover .feat-icon { color: var(--gold); }
.feat-card:hover::before { transform: scaleY(1); }

.kite-img { overflow: hidden; cursor: pointer; position: relative; }
.kite-img img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transition: transform 0.8s cubic-bezier(0.22,1,0.36,1); filter: grayscale(20%);
}
.kite-img:hover img { transform: scale(1.08); filter: grayscale(0%); }
.kite-img-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(13,13,13,0.8) 0%, transparent 50%);
  opacity: 0; transition: opacity 0.4s;
  display: flex; align-items: flex-end; padding: 20px;
}
.kite-img:hover .kite-img-overlay { opacity: 1; }

.testi {
  padding: 48px 40px; border: 1px solid var(--border);
  background: var(--white); position: relative; transition: all 0.3s;
}
.testi::after {
  content: '"'; font-family: 'Playfair Display', serif;
  font-size: 160px; font-weight: 900; color: var(--gold); opacity: 0.08;
  position: absolute; top: -20px; right: 20px; line-height: 1; pointer-events: none;
}
.testi:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.1); }

.grain {
  position: absolute; inset: 0; pointer-events: none; opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px; z-index: 1;
}

.stat-block { border-left: 1px solid var(--border); padding: 24px 28px; }

.stamp {
  font-family: 'Playfair Display', serif;
  font-size: clamp(100px, 14vw, 200px); font-weight: 900;
  color: transparent; -webkit-text-stroke: 1px rgba(201,168,76,0.15);
  line-height: 1; user-select: none; position: absolute; pointer-events: none;
}

.f-link { font-size: 12px; color: #4a4a4a; text-decoration: none; font-weight: 300; transition: color 0.2s; }
.f-link:hover { color: var(--gold); }

.social-btn {
  width: 36px; height: 36px; border: 1px solid rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: center;
  color: #555; cursor: pointer; transition: all 0.2s; background: none;
}
.social-btn:hover { border-color: var(--gold); color: var(--gold); }

@keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(8px)} }
.scroll-dot { animation: bounce 2s ease-in-out infinite; }

@media (max-width: 768px) {
  .hide-mobile { display: none !important; }
  .mob-col { flex-direction: column !important; }
  .mob-pad { padding-left: 24px !important; padding-right: 24px !important; }
}
`;

const FEATS = [
    { icon: PenTool,  title: "Desain Visual",          desc: "Karya poster, branding, dan ilustrasi dinilai oleh para praktisi desain grafis berpengalaman dari industri kreatif." },
    { icon: Monitor,  title: "UI/UX Digital",          desc: "Tampilkan keahlian antarmuka — dari wireframe hingga prototype yang siap dipresentasikan di hadapan juri profesional." },
    { icon: Layers,   title: "Branding & Identitas",   desc: "Ciptakan sistem visual yang kohesif: logo, palet warna, tipografi, dan panduan merek dalam satu portofolio utuh." },
    { icon: Zap,      title: "Proses Cepat & Digital", desc: "Upload karya, pantau progres, dan terima feedback langsung — sepenuhnya dalam satu platform tanpa proses manual." },
    { icon: Award,    title: "Penghargaan Bergengsi",   desc: "Sertifikat, trofi, dan hadiah untuk pemenang di setiap kategori. Rekam jejak berharga untuk portofolio siswa." },
    { icon: Users,    title: "Semua Jurusan",           desc: "DKV, Multimedia, Animasi, RPL hingga Fotografi — setiap jurusan kreatif punya kategori kompetisi tersendiri." },
];

const STEPS = [
    { n: "01", t: "Buat Akun",       d: "Daftarkan diri dengan akun sekolah. Proses verifikasi cepat, langsung bisa mengakses semua fitur platform." },
    { n: "02", t: "Pilih Kategori",  d: "Pilih bidang yang sesuai kemampuanmu — poster, UI/UX, branding, animasi, atau fotografi digital." },
    { n: "03", t: "Upload Karya",    d: "Kirim file karya dalam format yang ditentukan. Juri mulai memberikan penilaian secara transparan dan terstruktur." },
    { n: "04", t: "Raih Prestasi",   d: "Pantau skormu secara real-time, lihat feedback juri, dan raih penghargaan sebagai kreator terbaik angkatanmu." },
];

const TESTIS = [
    { name: "Alya Ramadhani",  role: "Juara 1 — Desain Poster", city: "XI DKV",  av: "AR", text: "Platform ini mengubah cara saya melihat kompetisi desain. Feedbacknya sangat membangun dan membuat karya saya berkembang pesat." },
    { name: "Bagas Pratama",   role: "Terbaik — UI/UX Design",  city: "XII RPL", av: "BP", text: "Akhirnya ada event sekolah yang serius dan profesional. Sistemnya rapi, juri kompeten, dan hasilnya langsung bisa masuk portofolio." },
    { name: "Nadia Kusuma",    role: "Juara 2 — Branding",      city: "XI DKV",  av: "NK", text: "Awalnya grogi ikut kompetisi, tapi ternyata proses penilaiannya adil dan transparan. Kini saya makin percaya diri untuk terus berkarya." },
];

export default function Welcome({ auth = { user: null } }) {
    const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
    const [navBg, setNavBg] = useState(false);
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll();
    const progressBar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    useEffect(() => {
        const move = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', move);
        return () => window.removeEventListener('mousemove', move);
    }, []);

    useEffect(() => {
        const onScroll = () => setNavBg(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const dashRoute =
        auth.user?.role === 'admin' ? 'admin.dashboard' :
        auth.user?.role === 'jury'  ? 'jury.dashboard'  : 'user.dashboard';

    return (
        <>
            <Head title="Creative Fest 2025 — SMKN 1 Wonosobo" />
            <style>{CSS}</style>

            <div className="cursor-dot hide-mobile" style={{ left: cursorPos.x, top: cursorPos.y }} />
            <div className="cursor-ring hide-mobile" style={{ left: cursorPos.x, top: cursorPos.y }} />

            <motion.div style={{
                position: 'fixed', top: 0, left: 0, height: 2,
                background: 'var(--gold)', width: progressBar, zIndex: 200, transformOrigin: 'left',
            }} />

            <div className="wc">

                {/* ══ NAVBAR ══ */}
                <motion.header
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                        background: navBg ? 'rgba(244,240,230,0.97)' : 'transparent',
                        backdropFilter: navBg ? 'blur(20px)' : 'none',
                        borderBottom: navBg ? '1px solid var(--border)' : '1px solid transparent',
                        transition: 'all 0.4s ease',
                    }}>
                    <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <motion.img src={Logo} whileHover={{ rotate: 12 }} style={{ width: 32, height: 32, objectFit: 'contain' }} />
                            <div>
                                <p className="serif" style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.1 }}>Creative Fest</p>
                                <p className="eyebrow" style={{ fontSize: 8 }}>SMKN 1 Wonosobo · 2025</p>
=======
/* ══════════════════════════════════════
   3D CARD
══════════════════════════════════════ */
function Card3D({ children, className = '', intensity = 15 }) {
    const cardRef = useRef(null);
    const rotateX = useSpring(0, { stiffness: 200, damping: 25 });
    const rotateY = useSpring(0, { stiffness: 200, damping: 25 });
    const glowX   = useMotionValue(50);
    const glowY   = useMotionValue(50);

    const handleMouseMove = useCallback((e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const dx   = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
        const dy   = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
        rotateX.set(-dy * intensity);
        rotateY.set( dx * intensity);
        glowX.set(((e.clientX - rect.left) / rect.width)  * 100);
        glowY.set(((e.clientY - rect.top)  / rect.height) * 100);
    }, [intensity]);

    const handleMouseLeave = useCallback(() => {
        rotateX.set(0);
        rotateY.set(0);
    }, []);

    return (
        <motion.div ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
            className={`relative ${className}`}>
            <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none z-10 opacity-0
                           group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(99,102,241,0.15) 0%, transparent 60%)` }}
            />
            {children}
        </motion.div>
    );
}

/* ══════════════════════════════════════
   SVG KITE 3D
══════════════════════════════════════ */
function Kite3D({ size = 120, color1 = '#6366f1', color2 = '#3b82f6', delay = 0, className = '' }) {
    return (
        <motion.div className={`relative ${className}`}
            style={{ width: size, height: size * 1.2 }}
            animate={{ y: [0, -20, 0], rotate: [0, 4, -3, 0] }}
            transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}>
            <svg width={size} height={size * 1.2} viewBox="0 0 100 120" fill="none">
                <defs>
                    <linearGradient id={`kg${delay}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={color1} />
                        <stop offset="100%" stopColor={color2} />
                    </linearGradient>
                    <filter id={`ks${delay}`}>
                        <feDropShadow dx="0" dy="6" stdDeviation="8"
                            floodColor={color1} floodOpacity="0.5" />
                    </filter>
                </defs>
                <polygon points="50,5 95,50 50,85 5,50"
                    fill={`url(#kg${delay})`} filter={`url(#ks${delay})`} />
                <line x1="50" y1="5" x2="50" y2="85"
                    stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                <line x1="5" y1="50" x2="95" y2="50"
                    stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                <polygon points="50,5 95,50 50,50 5,50"
                    fill="rgba(255,255,255,0.1)" />
                <path d="M50 85 Q45 95 50 105 Q55 115 50 118"
                    stroke={color2} strokeWidth="2.5" strokeLinecap="round" fill="none" />
                {[93, 100, 107].map((y, i) => (
                    <circle key={i} cx={50 + (i % 2 === 0 ? -4 : 4)} cy={y}
                        r="2.5" fill={color1} opacity="0.7" />
                ))}
            </svg>
        </motion.div>
    );
}

/* ══════════════════════════════════════
   PARTICLES — pre-computed untuk SSR
══════════════════════════════════════ */
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    width:  (i % 4) + 1,
    height: (i % 4) + 1,
    color:  ['#818cf8','#60a5fa','#a78bfa','#34d399'][i % 4],
    left:   `${(i * 337) % 100}%`,
    top:    `${(i * 271) % 100}%`,
    dur:    3 + (i % 5),
    delay:  (i % 4) * 0.8,
    rise:   20 + (i % 4) * 10,
}));

export default function Welcome({ auth = { user: null } }) {
    const [mousePos, setMousePos]   = useState({ x: 0, y: 0 });
    const [activeFeature, setActive] = useState(null);
    const [count, setCount]          = useState({ events: 0, participants: 0, winners: 0 });
    const [activeTestimonial, setTesti] = useState(0);
    const heroRef  = useRef(null);
    const { scrollY } = useScroll();
    const heroY   = useTransform(scrollY, [0, 600], [0, -160]);
    const heroOpa = useTransform(scrollY, [0, 400],  [1, 0]);

    useEffect(() => {
        const h = (e) => setMousePos({
            x: (e.clientX / window.innerWidth  - 0.5) * 40,
            y: (e.clientY / window.innerHeight - 0.5) * 40,
        });
        window.addEventListener('mousemove', h);
        return () => window.removeEventListener('mousemove', h);
    }, []);

    useEffect(() => {
        const targets = { events: 48, participants: 1200, winners: 144 };
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const ease = 1 - Math.pow(1 - step / 80, 3);
            setCount({
                events:       Math.round(targets.events       * ease),
                participants: Math.round(targets.participants * ease),
                winners:      Math.round(targets.winners      * ease),
            });
            if (step >= 80) clearInterval(timer);
        }, 2000 / 80);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const t = setInterval(() => setTesti(p => (p + 1) % 3), 4000);
        return () => clearInterval(t);
    }, []);

    const features = [
        { icon: Palette, title: "Desain Kreatif",      desc: "Eksplorasi desain layangan tanpa batas dengan tools modern dan intuitif.",       color: "from-violet-500 to-purple-600", bg: "bg-violet-50",  shadow: "shadow-violet-200"  },
        { icon: Scale,   title: "Penilaian Adil",       desc: "Sistem scoring transparan dan objektif oleh juri berpengalaman di bidangnya.",   color: "from-blue-500 to-cyan-600",    bg: "bg-blue-50",    shadow: "shadow-blue-200"    },
        { icon: Trophy,  title: "Kompetisi Bergengsi",  desc: "Raih penghargaan dan pengakuan dari komunitas layangan nasional Indonesia.",     color: "from-amber-500 to-orange-600", bg: "bg-amber-50",   shadow: "shadow-amber-200"   },
        { icon: Globe,   title: "Skala Nasional",       desc: "Bersaing dengan peserta terbaik dari 34 kota di seluruh penjuru Indonesia.",     color: "from-emerald-500 to-teal-600", bg: "bg-emerald-50", shadow: "shadow-emerald-200" },
        { icon: Zap,     title: "Real-time Scoring",   desc: "Pantau hasil penilaian secara langsung, tanpa harus menunggu lama.",             color: "from-pink-500 to-rose-600",    bg: "bg-pink-50",    shadow: "shadow-pink-200"    },
        { icon: Shield,  title: "Aman & Terpercaya",   desc: "Platform terverifikasi dengan sistem keamanan data peserta tingkat enterprise.",  color: "from-indigo-500 to-blue-600",  bg: "bg-indigo-50",  shadow: "shadow-indigo-200"  },
    ];

    const kiteImages = [
        "https://images.unsplash.com/photo-1705332096769-0142c80da4ad?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1571849291280-89f81a772893?q=80&w=1074&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1558641930-072bd59556f0?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1650788998536-a77a54b2a43e?q=80&w=1174&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1715173674824-8199185aa2d2?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1646812281105-6f20622792e6?q=80&w=1173&auto=format&fit=crop",
    ];

    const testimonials = [
        { name: "Andi Pratama",  role: "Juara 1 Kategori Senior",  text: "Platform ini mengubah cara saya berkompetisi. Sistem penilaiannya sangat transparan dan juri memberikan feedback yang membangun!", avatar: "A", color: "from-indigo-500 to-blue-600"    },
        { name: "Dewi Lestari",  role: "Peserta Terbaik 2024",      text: "Pengalaman yang luar biasa! Bisa melihat breakdown nilai per kriteria langsung dari juri profesional. Sangat memotivasi!",          avatar: "D", color: "from-violet-500 to-purple-600" },
        { name: "Rizky Fauzan",  role: "Juara 2 Kategori Junior",   text: "Desain platformnya keren dan mudah digunakan. Upload karya semudah 3 langkah. Tidak sabar untuk ikut kompetisi selanjutnya!",       avatar: "R", color: "from-teal-500 to-emerald-600"   },
    ];

    const stagger = { show: { transition: { staggerChildren: 0.1 } } };
    const fadeUp  = {
        hidden: { opacity: 0, y: 40 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    return (
        <>
            <Head title="Kite Competition — Terbangkan Kreativitasmu" />
            <div className="min-h-screen bg-white overflow-x-hidden">

                {/* ════════════════════════════════════════
                    NAVBAR  — max-w-6xl + px-6 agar sama dgn konten
                ════════════════════════════════════════ */}
                <motion.header
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed top-0 left-0 right-0 z-50">
                    <div className="px-6 mt-4">
                        <div className="max-w-6xl mx-auto bg-white/85 backdrop-blur-xl
                                        rounded-2xl border border-white/60 shadow-lg shadow-black/8
                                        px-6 py-3 flex justify-between items-center">

                            {/* Logo */}
                            <div className="flex items-center gap-3">
                                <motion.img src={Logo} className="w-10 h-10 object-contain"
                                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                    transition={{ duration: 0.4 }} />
                                <div>
                                    <p className="font-black text-gray-900 leading-none text-sm">
                                        Kite Competition
                                    </p>
                                    <p className="text-[10px] text-indigo-500 font-medium">
                                        Design • Fly • Compete
                                    </p>
                                </div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                            </div>
                        </div>

<<<<<<< HEAD
                        <nav className="hide-mobile" style={{ display: 'flex', gap: 48 }}>
                            {[['#cara', 'Cara Ikut'], ['#kategori', 'Kategori'], ['#karya', 'Galeri Karya']].map(([href, label]) => (
                                <a key={label} href={href} className="nav-link">{label}</a>
                            ))}
                        </nav>

                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            {auth.user ? (
                                <Link href={route(dashRoute)} className="btn-dark">Dashboard <ArrowRight size={12} /></Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="nav-link">Masuk</Link>
                                    <Link href={route('register')} className="btn-dark">Daftar Sekarang</Link>
                                </>
                            )}
=======
                            {/* Nav links */}
                            <nav className="hidden md:flex items-center gap-1">
                                {[
                                    { label: 'Tentang',   href: '#tentang'   },
                                    { label: 'Fitur',     href: '#fitur'     },
                                    { label: 'Galeri',    href: '#galeri'    },
                                    { label: 'Testimoni', href: '#testimoni' },
                                ].map(item => (
                                    <a key={item.label} href={item.href}
                                        className="px-4 py-2 text-sm text-gray-600 hover:text-indigo-600
                                                   hover:bg-indigo-50 rounded-xl transition-all duration-200
                                                   font-medium">
                                        {item.label}
                                    </a>
                                ))}
                            </nav>

                            {/* Auth buttons */}
                            <div className="flex items-center gap-2">
                                {auth.user ? (
                                    <Link href={
                                        auth.user.role === 'admin' ? route('admin.dashboard') :
                                        auth.user.role === 'jury'  ? route('jury.dashboard')  :
                                                                     route('user.dashboard')
                                    }
                                        className="group flex items-center gap-2 bg-gradient-to-r
                                                   from-indigo-600 to-blue-600 text-white text-sm
                                                   font-semibold px-5 py-2.5 rounded-xl shadow-md
                                                   shadow-indigo-300 hover:shadow-indigo-400
                                                   hover:-translate-y-0.5 transition-all duration-300">
                                        Dashboard
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5
                                                               transition-transform" />
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={route('login')}
                                            className="px-4 py-2 text-sm font-semibold text-gray-700
                                                       hover:text-indigo-600 hover:bg-indigo-50
                                                       rounded-xl transition-all duration-200">
                                            Masuk
                                        </Link>
                                        <Link href={route('register')}
                                            className="flex items-center gap-1.5 bg-gradient-to-r
                                                       from-indigo-600 to-blue-600 text-white text-sm
                                                       font-semibold px-5 py-2.5 rounded-xl shadow-md
                                                       shadow-indigo-300 hover:shadow-indigo-400
                                                       hover:-translate-y-0.5 transition-all duration-300">
                                            Daftar Gratis
                                        </Link>
                                    </>
                                )}
                            </div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                        </div>
                    </div>
                </motion.header>

<<<<<<< HEAD

                {/* ══ HERO ══ */}
                <section ref={heroRef} style={{ position: 'relative', minHeight: '100vh', background: 'var(--ink)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div className="grain" />
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--gold)', zIndex: 10 }} />

                    <div style={{ position: 'absolute', inset: 0 }}>
                        <img src={IMGS[5]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, filter: 'grayscale(60%)' }} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,13,0.7) 0%, rgba(13,13,13,0.4) 50%, rgba(13,13,13,0.95) 100%)' }} />
                    </div>

                    <div style={{ position: 'relative', zIndex: 5, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 1440, margin: '0 auto', padding: '0 48px', paddingTop: 120 }}>

                        <motion.div
                            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
                            <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
                            <span className="eyebrow">Kompetisi Desain Digital · SMKN 1 Wonosobo · 2025</span>
                            <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
                        </motion.div>

                        {[
                            { text: 'KARYA', style: { color: '#fff' } },
                            { text: 'TERBAIK,', style: { color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.3)', fontStyle: 'italic' } },
                        ].map((line, i) => (
                            <div key={i} style={{ overflow: 'hidden', marginBottom: 8 }}>
                                <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.1 }}>
                                    <h1 className="h-huge" style={{ lineHeight: 0.9, ...line.style }}>{line.text}</h1>
                                </motion.div>
                            </div>
                        ))}
                        <div style={{ overflow: 'hidden', marginBottom: 48 }}>
                            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}>
                                <h1 className="h-huge" style={{ color: 'var(--gold)' }}>KREATOR<br />TERDEPAN.</h1>
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32, paddingBottom: 60 }}>

                            <div style={{ maxWidth: 400 }}>
                                <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontWeight: 300, marginBottom: 28 }}>
                                    Platform kompetisi desain digital resmi SMKN 1 Wonosobo. Tampilkan karya terbaikmu — poster, branding, UI/UX, dan animasi — di hadapan juri profesional dari industri kreatif.
                                </p>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    <Link href={route('register')} className="btn-gold">Ikut Kompetisi <ArrowRight size={12} /></Link>
                                    <a href="#cara" className="btn-ghost-inv">Pelajari</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 0 }}>
                                {[
                                    { v: '6+',   l: 'Kategori Lomba' },
                                    { v: '300+', l: 'Peserta' },
                                    { v: '12',   l: 'Juri Profesional' },
                                    { v: '48+',  l: 'Karya Masuk' },
                                ].map((s, i) => (
                                    <div key={i} className="stat-block" style={{ borderColor: 'rgba(255,255,255,0.1)', paddingLeft: i === 0 ? 0 : 28, borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
                                        <div className="serif" style={{ fontSize: 40, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{s.v}</div>
                                        <div style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: 6, fontWeight: 500 }}>{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
                        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 8, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Scroll</span>
                        <div className="scroll-dot" style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
                    </motion.div>
                </section>


                {/* ══ MARQUEE ══ */}
                <div style={{ background: 'var(--gold)', padding: '12px 0', overflow: 'hidden' }}>
                    <div className="mq-track">
                        {[...Array(6)].map((_, rep) =>
                            ['Desain Visual', 'Poster Digital', 'Branding & Identitas', 'UI/UX Design', 'Animasi Kreatif', 'Fotografi Digital'].map((t, i) => (
                                <span key={`${rep}-${i}`} style={{
                                    display: 'inline-block', padding: '0 36px',
                                    fontSize: 10, fontWeight: 600, letterSpacing: '0.2em',
                                    textTransform: 'uppercase', color: 'var(--ink)', whiteSpace: 'nowrap',
                                }}>
                                    {t} <span style={{ opacity: 0.3, margin: '0 6px' }}>✦</span>
                                </span>
                            ))
                        )}
                    </div>
                </div>


                {/* ══ ABOUT ══ */}
                <section style={{ background: 'var(--cream)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="stamp" style={{ right: -60, top: -20 }}>01</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto' }}>

                        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} style={{ marginBottom: 80 }}>
                            <span className="eyebrow" style={{ display: 'block', marginBottom: 24 }}>Tentang Event</span>
                            <h2 className="h-huge" style={{ maxWidth: 900, lineHeight: 0.92 }}>
                                Kreativitas<br />
                                <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Tanpa</em><br />
                                Batas,<br />
                                <em style={{ fontStyle: 'italic', WebkitTextStroke: '1px rgba(13,13,13,0.2)', color: 'transparent' }}>Dampak Nyata.</em>
                            </h2>
                        </motion.div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '320px 220px', gap: 4 }}>
                                <div className="kite-img" style={{ gridRow: 'span 2' }}>
                                    <img src={IMGS[1]} alt="" style={{ height: '100%' }} />
                                    <div className="kite-img-overlay"><span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', fontWeight: 500 }}>Karya Poster</span></div>
                                </div>
                                <div className="kite-img">
                                    <img src={IMGS[4]} alt="" style={{ height: '100%' }} />
                                    <div className="kite-img-overlay"><span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', fontWeight: 500 }}>Desain UI</span></div>
                                </div>
                                <div className="kite-img">
                                    <img src={IMGS[2]} alt="" style={{ height: '100%' }} />
                                    <div className="kite-img-overlay"><span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', fontWeight: 500 }}>Branding Visual</span></div>
                                </div>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}
                                style={{ padding: '40px 0 40px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ width: 40, height: 1, background: 'var(--gold)', marginBottom: 28 }} />
                                <p style={{ fontSize: 18, fontWeight: 300, color: 'var(--ink)', lineHeight: 1.8, marginBottom: 20 }}>
                                    Creative Fest adalah ajang kompetisi desain digital resmi SMKN 1 Wonosobo — ruang bagi para siswa untuk menampilkan karya kreatif terbaik mereka di hadapan juri dari industri.
                                </p>
                                <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.85, fontWeight: 300, marginBottom: 36 }}>
                                    Dengan sistem penilaian terstruktur dan feedback langsung dari praktisi, setiap karya mendapat evaluasi objektif, transparan, dan berorientasi pada pengembangan nyata siswa.
                                </p>

                                {[
                                    '12 juri aktif dari industri desain & kreatif',
                                    'Penilaian real-time, transparan, dan terbuka',
                                    'Kategori: Poster, UI/UX, Branding, Animasi, Foto',
                                    'Sertifikat, trofi, dan hadiah untuk pemenang',
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                                        <div style={{ width: 18, height: 18, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                                            <CheckCircle size={10} color="var(--ink)" strokeWidth={3} />
                                        </div>
                                        <span style={{ fontSize: 13, color: 'var(--ink)', fontWeight: 400, lineHeight: 1.5 }}>{item}</span>
                                    </div>
                                ))}

                                <div style={{ display: 'flex', marginTop: 40, gap: 1, background: 'var(--border)' }}>
                                    {[{ v: '96%', l: 'Kepuasan' }, { v: '6+', l: 'Kategori' }, { v: '300+', l: 'Peserta' }].map((s, i) => (
                                        <div key={i} style={{ flex: 1, background: 'var(--white)', padding: '20px 16px' }}>
                                            <div className="serif" style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>{s.v}</div>
                                            <div style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 6, fontWeight: 500 }}>{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>


                {/* ══ CARA IKUT ══ */}
                <section id="cara" style={{ background: 'var(--white)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="stamp" style={{ left: -60, bottom: -20 }}>02</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 80, alignItems: 'start' }}>

                            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ position: 'sticky', top: 100 }}>
                                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Cara Ikut</span>
                                <h2 className="h-xl" style={{ marginBottom: 20, lineHeight: 1 }}>
                                    Empat<br />
                                    <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Langkah</em><br />
                                    Menuju Podium
                                </h2>
                                <div style={{ width: 36, height: 1, background: 'var(--gold)', marginBottom: 20 }} />
                                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300, marginBottom: 32 }}>
                                    Proses pendaftaran cepat, seluruhnya digital, dan dirancang agar kamu bisa fokus pada yang paling penting: berkarya.
                                </p>
                                <Link href={route('register')} className="btn-dark">Daftar Sekarang <ArrowRight size={12} /></Link>
                            </motion.div>

                            <div>
                                {STEPS.map((step, i) => (
                                    <motion.div key={i}
                                        initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ display: 'flex', gap: 28, alignItems: 'flex-start', padding: '40px 0', borderBottom: i < STEPS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                                        <div className="serif" style={{ fontSize: 64, fontWeight: 900, color: 'var(--gold)', lineHeight: 1, opacity: 0.2, flexShrink: 0, width: 80, textAlign: 'right' }}>
                                            {step.n}
                                        </div>
                                        <div style={{ paddingTop: 8 }}>
                                            <h3 style={{ fontSize: 24, fontWeight: 600, color: 'var(--ink)', marginBottom: 10, letterSpacing: '-0.01em' }}>{step.t}</h3>
                                            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, fontWeight: 300 }}>{step.d}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
=======
                {/* ════════════════════════════════════════
                    HERO  — max-w-6xl + px-6 = sejajar navbar
                ════════════════════════════════════════ */}
                <section ref={heroRef}
                    className="relative min-h-screen flex items-center overflow-hidden pt-28">

                    {/* Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950
                                    via-indigo-950 to-blue-950" />

                    {/* Grid */}
                    <div className="absolute inset-0 opacity-[0.15]"
                        style={{
                            backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px),
                                              linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
                            backgroundSize: '60px 60px',
                        }} />

                    {/* Orbs */}
                    <motion.div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', top: '5%', left: '5%' }}
                        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
                    <motion.div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)', bottom: '5%', right: '5%' }}
                        animate={{ scale: [1.3, 1, 1.3], opacity: [0.4, 0.7, 0.4] }}
                        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
                    <motion.div className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)', top: '50%', left: '50%' }}
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }} />

                    {/* Particles */}
                    {PARTICLES.map(p => (
                        <motion.div key={p.id}
                            className="absolute rounded-full pointer-events-none"
                            style={{ width: p.width, height: p.height, background: p.color, left: p.left, top: p.top }}
                            animate={{ y: [0, -p.rise, 0], opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: p.dur, repeat: Infinity, delay: p.delay }}
                        />
                    ))}

                    {/* Floating kites — right side, mouse parallax */}
                    <div className="absolute right-0 top-1/2 hidden xl:flex flex-col gap-6
                                    items-center pointer-events-none"
                        style={{
                            transform: `translate(${mousePos.x * 0.3}px, calc(-50% + ${mousePos.y * 0.3}px))`,
                            paddingRight: '4rem',
                        }}>
                        <Kite3D size={150} color1="#6366f1" color2="#3b82f6" delay={0} />
                        <Kite3D size={85}  color1="#8b5cf6" color2="#06b6d4" delay={1} />
                        <Kite3D size={65}  color1="#f59e0b" color2="#ef4444" delay={2} />
                    </div>

                    {/* ── Hero content — aligned with navbar ── */}
                    <motion.div style={{ y: heroY, opacity: heroOpa }}
                        className="relative z-10 w-full">
                        <div className="max-w-6xl mx-auto px-6">
                            <motion.div initial="hidden" animate="show" variants={stagger}
                                className="max-w-2xl">

                                {/* Badge */}
                                <motion.div variants={fadeUp}
                                    className="inline-flex items-center gap-2 bg-indigo-500/20
                                               border border-indigo-400/30 text-indigo-300
                                               text-sm font-medium px-4 py-2 rounded-full mb-6
                                               backdrop-blur-sm">
                                    <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
                                    Kompetisi Layangan Terpercaya #1 Indonesia
                                    <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
                                </motion.div>

                                {/* Heading */}
                                <motion.h1 variants={fadeUp}
                                    className="text-5xl md:text-6xl lg:text-7xl font-black
                                               text-white leading-[1.08] tracking-tight">
                                    Terbangkan{' '}
                                    <span className="relative inline-block">
                                        <span className="bg-gradient-to-r from-indigo-400 via-violet-400
                                                         to-cyan-400 bg-clip-text text-transparent">
                                            Kreativitasmu
                                        </span>
                                        <motion.div
                                            className="absolute -bottom-2 left-0 right-0 h-[3px]
                                                       bg-gradient-to-r from-indigo-400 via-violet-400
                                                       to-cyan-400 rounded-full"
                                            initial={{ scaleX: 0, originX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    </span>
                                    {' '}Lebih Tinggi
                                </motion.h1>

                                {/* Subtext */}
                                <motion.p variants={fadeUp}
                                    className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                                    Platform kompetisi layangan modern dengan sistem penilaian
                                    profesional, real-time, dan transparan. Dari desain hingga
                                    performa — semua terukur secara adil oleh juri terbaik.
                                </motion.p>

                                {/* CTAs */}
                                <motion.div variants={fadeUp}
                                    className="mt-8 flex flex-wrap gap-4">
                                    <Link href={route('register')}
                                        className="group relative flex items-center gap-2 overflow-hidden
                                                   bg-gradient-to-r from-indigo-500 to-blue-600
                                                   text-white font-bold px-8 py-4 rounded-2xl text-base
                                                   shadow-xl shadow-indigo-500/40 hover:shadow-indigo-500/60
                                                   hover:-translate-y-1 transition-all duration-300">
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent
                                                       via-white/20 to-transparent -skew-x-12"
                                            animate={{ x: ['-150%', '150%'] }}
                                            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }} />
                                        Mulai Sekarang
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1
                                                               transition-transform" />
                                    </Link>
                                    <a href="#tentang"
                                        className="flex items-center gap-2 bg-white/10 backdrop-blur-sm
                                                   border border-white/25 text-white font-semibold
                                                   px-8 py-4 rounded-2xl hover:bg-white/20
                                                   transition-all duration-300">
                                        <Play className="w-4 h-4" />
                                        Pelajari Lebih
                                    </a>
                                </motion.div>

                                {/* Stats */}
                                <motion.div variants={fadeUp}
                                    className="mt-12 flex gap-10">
                                    {[
                                        { value: count.events,       suffix: '+', label: 'Event'    },
                                        { value: count.participants, suffix: '+', label: 'Peserta'   },
                                        { value: count.winners,      suffix: '+', label: 'Pemenang'  },
                                    ].map((stat, i) => (
                                        <div key={i}>
                                            <div className="text-3xl font-black text-white tabular-nums">
                                                {stat.value.toLocaleString()}{stat.suffix}
                                            </div>
                                            <div className="text-sm text-slate-400 mt-0.5 font-medium">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.a href="#tentang"
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col
                                   items-center gap-2 text-slate-400 hover:text-white
                                   transition-colors cursor-pointer"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}>
                        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
                        <ChevronDown className="w-5 h-5" />
                    </motion.a>
                </section>

                {/* ════════════════════════════════════════
                    ABOUT
                ════════════════════════════════════════ */}
                <section id="tentang" className="py-28">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-16 items-center">

                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}>
                                <div className="inline-flex items-center gap-2 bg-indigo-100
                                                text-indigo-700 text-sm font-semibold px-4 py-2
                                                rounded-full mb-5">
                                    <Wind className="w-4 h-4" />
                                    Tentang Kompetisi
                                </div>
                                <h2 className="text-4xl font-black text-gray-900 leading-tight">
                                    Lebih dari Sekadar{' '}
                                    <span className="text-indigo-600">Kompetisi</span>
                                </h2>
                                <p className="mt-5 text-gray-600 leading-relaxed">
                                    Kite Competition hadir untuk mengembangkan kreativitas dalam
                                    dunia layangan, menggabungkan seni visual, teknik aerodinamika,
                                    dan inovasi desain dalam satu ekosistem digital yang modern.
                                </p>
                                <p className="mt-4 text-gray-600 leading-relaxed">
                                    Dengan sistem digital yang transparan, peserta dapat memantau
                                    hasil penilaian secara real-time dan mendapatkan feedback
                                    langsung dari juri berpengalaman di bidangnya.
                                </p>

                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    {[
                                        { icon: '🏆', label: 'Juri Profesional', value: '15+ Juri'  },
                                        { icon: '📅', label: 'Event Per Tahun',   value: '12+ Event' },
                                        { icon: '🎯', label: 'Tingkat Kepuasan',  value: '98%'       },
                                        { icon: '🌍', label: 'Kota Peserta',      value: '34 Kota'   },
                                    ].map((item, i) => (
                                        <Card3D key={i} intensity={8} className="group">
                                            <motion.div whileHover={{ scale: 1.03 }}
                                                className="bg-gradient-to-br from-indigo-50 to-blue-50
                                                           border border-indigo-100 rounded-2xl p-4
                                                           cursor-default h-full">
                                                <div className="text-2xl mb-1">{item.icon}</div>
                                                <div className="text-xl font-black text-indigo-700">{item.value}</div>
                                                <div className="text-sm text-gray-500">{item.label}</div>
                                            </motion.div>
                                        </Card3D>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Image collage */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="relative h-[500px]">
                                {[
                                    { src: kiteImages[1], cls: 'top-0 left-0 w-64 h-48',    rotate: -2 },
                                    { src: kiteImages[2], cls: 'top-8 right-0 w-52 h-44',   rotate:  2 },
                                    { src: kiteImages[3], cls: 'bottom-0 left-8 w-56 h-48', rotate:  1 },
                                    { src: kiteImages[4], cls: 'bottom-8 right-4 w-44 h-40',rotate: -1 },
                                ].map((img, i) => (
                                    <motion.img key={i} src={img.src}
                                        className={`absolute ${img.cls} object-cover rounded-3xl shadow-xl cursor-pointer`}
                                        style={{ rotate: img.rotate }}
                                        whileHover={{ scale: 1.07, rotate: 0, zIndex: 10, boxShadow: '0 25px 50px rgba(99,102,241,0.25)' }}
                                        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                                    />
                                ))}
                                <motion.div
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                                               bg-white rounded-2xl shadow-2xl p-4 text-center
                                               border border-indigo-100 z-10"
                                    animate={{ y: [0, -10, 0], rotate: [0, 2, -1, 0] }}
                                    transition={{ duration: 5, repeat: Infinity }}>
                                    <img src={Logo} className="w-10 h-10 object-contain mx-auto" />
                                    <div className="text-sm font-black text-indigo-700 mt-1">#1 Platform</div>
                                    <div className="text-xs text-gray-500">Layangan Indonesia</div>
                                </motion.div>
                            </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                        </div>
                    </div>
                </section>

<<<<<<< HEAD

                {/* ══ KATEGORI / FEATURES ══ */}
                <section id="kategori" style={{ background: 'var(--ink)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="grain" />
                    <div className="stamp" style={{ right: -40, top: -20, WebkitTextStroke: '1px rgba(201,168,76,0.1)' }}>03</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 2 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 72, flexWrap: 'wrap', gap: 24 }}>
                            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Kategori & Keunggulan</span>
                                <h2 className="h-xl" style={{ color: '#fff' }}>
                                    Satu Platform,<br />
                                    <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Banyak</em> Bidang
                                </h2>
                            </motion.div>
                            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                                style={{ fontSize: 14, color: '#4a4a4a', lineHeight: 1.8, maxWidth: 300, fontWeight: 300 }}>
                                Dirancang khusus untuk ekosistem desain digital sekolah — bukan platform generik yang dipaksakan.
=======
                {/* ════════════════════════════════════════
                    FEATURES
                ════════════════════════════════════════ */}
                <section id="fitur" className="py-24 bg-gradient-to-b from-slate-50 to-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div initial="hidden" whileInView="show"
                            viewport={{ once: true }} variants={stagger}
                            className="text-center mb-16">
                            <motion.div variants={fadeUp}
                                className="inline-flex items-center gap-2 bg-indigo-100
                                           text-indigo-700 text-sm font-semibold px-4 py-2
                                           rounded-full mb-4">
                                <Sparkles className="w-4 h-4" /> Fitur Unggulan
                            </motion.div>
                            <motion.h2 variants={fadeUp} className="text-4xl font-black text-gray-900">
                                Semua yang Kamu Butuhkan
                            </motion.h2>
                            <motion.p variants={fadeUp} className="mt-4 text-gray-500 max-w-xl mx-auto">
                                Platform lengkap untuk pengalaman kompetisi layangan terbaik.
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                            </motion.p>
                        </div>

<<<<<<< HEAD
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(255,255,255,0.04)' }}>
                            {FEATS.map((f, i) => (
                                <motion.div key={i} className="feat-card"
                                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                    transition={{ delay: i * 0.07, duration: 0.7 }}
                                    style={{ background: '#0d0d0d', borderColor: 'rgba(255,255,255,0.05)' }}>
                                    <f.icon size={22} color="var(--gold)" className="feat-icon" style={{ marginBottom: 24 }} />
                                    <h3 style={{ fontSize: 17, fontWeight: 600, color: '#fff', marginBottom: 10, letterSpacing: '-0.01em', transition: 'color 0.3s' }}>{f.title}</h3>
                                    <p style={{ fontSize: 13, color: '#4a4a4a', lineHeight: 1.75, fontWeight: 300, transition: 'color 0.3s' }}>{f.desc}</p>
=======
                        <motion.div initial="hidden" whileInView="show"
                            viewport={{ once: true }} variants={stagger}
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((f, i) => (
                                <motion.div key={i} variants={fadeUp}>
                                    <Card3D intensity={12} className="group h-full">
                                        <motion.div
                                            onHoverStart={() => setActive(i)}
                                            onHoverEnd={() => setActive(null)}
                                            whileHover={{ y: -6 }}
                                            className={`relative p-6 rounded-3xl border-2
                                                        transition-all duration-300 overflow-hidden
                                                        h-full bg-white cursor-default
                                                        ${activeFeature === i
                                                            ? 'border-indigo-300 shadow-2xl ' + f.shadow
                                                            : 'border-gray-100 shadow-md hover:border-indigo-200'}`}>
                                            <AnimatePresence>
                                                {activeFeature === i && (
                                                    <motion.div
                                                        className={`absolute inset-0 ${f.bg}`}
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 0.6 }}
                                                        exit={{ opacity: 0 }} />
                                                )}
                                            </AnimatePresence>
                                            <div className="relative z-10">
                                                <motion.div
                                                    className={`w-14 h-14 bg-gradient-to-br ${f.color}
                                                                 rounded-2xl flex items-center justify-center
                                                                 shadow-lg mb-4`}
                                                    whileHover={{ rotateY: 180, scale: 1.1 }}
                                                    transition={{ duration: 0.4 }}>
                                                    <f.icon className="w-6 h-6 text-white" />
                                                </motion.div>
                                                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                                                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                                            </div>
                                            <div className={`absolute -top-4 -right-4 w-24 h-24
                                                             bg-gradient-to-br ${f.color} opacity-[0.07] rounded-full`} />
                                        </motion.div>
                                    </Card3D>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* ════════════════════════════════════════
                    GALLERY
                ════════════════════════════════════════ */}
                <section id="galeri" className="py-24 bg-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div initial="hidden" whileInView="show"
                            viewport={{ once: true }} variants={stagger}
                            className="text-center mb-14">
                            <motion.div variants={fadeUp}
                                className="inline-flex items-center gap-2 bg-indigo-100
                                           text-indigo-700 text-sm font-semibold px-4 py-2
                                           rounded-full mb-4">
                                🖼️ Galeri
                            </motion.div>
                            <motion.h2 variants={fadeUp} className="text-4xl font-black text-gray-900">
                                Karya Terbaik Peserta
                            </motion.h2>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {kiteImages.map((img, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    whileHover={{ scale: 1.04, zIndex: 10, rotateZ: i % 2 === 0 ? 1 : -1 }}
                                    className={`relative overflow-hidden rounded-3xl shadow-lg cursor-pointer group
                                                ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                                    <img src={img}
                                        className={`w-full object-cover transition-transform duration-700
                                                    group-hover:scale-110
                                                    ${i === 0 ? 'h-72 md:h-full' : 'h-full  '}`}
                                        alt={`Galeri ${i + 1}`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70
                                                    via-transparent to-transparent opacity-0
                                                    group-hover:opacity-100 transition-opacity duration-300
                                                    flex items-end p-4">
                                        <div>
                                            <p className="text-white text-sm font-bold">Karya Peserta #{i + 1}</p>
                                            <p className="text-indigo-200 text-xs">Kite Competition 2025</p>
                                        </div>
                                    </div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

<<<<<<< HEAD

                {/* ══ GALLERY ══ */}
                <section id="karya" style={{ background: 'var(--cream)', padding: '120px 0 0', overflow: 'hidden' }}>
                    <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px', marginBottom: 56 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
                            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Galeri Karya</span>
                                <h2 className="h-xl">
                                    Karya<br />
                                    <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Inspiratif</em><br />
                                    Siswa Kami
                                </h2>
                            </motion.div>
                            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                                style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 300, maxWidth: 220, textAlign: 'right', lineHeight: 1.7 }}>
                                Sorotan karya terpilih dari peserta Creative Fest tahun-tahun sebelumnya.
                            </motion.p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1.4fr', height: 500, gap: 4 }}>
                        {IMGS.slice(0, 4).map((img, i) => (
                            <motion.div key={i} className="kite-img"
                                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.8 }}>
                                <img src={img} alt="" />
                                <div className="kite-img-overlay">
                                    <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#fff', fontWeight: 500 }}>
                                        {['Desain Poster', 'Branding Visual', 'Ilustrasi Digital', 'Fotografi Kreatif'][i]}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>


                


                {/* ══ CTA ══ */}
                <section style={{ background: 'var(--ink)', padding: '140px 48px', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
                    <div className="grain" />
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />

                    <div style={{ position: 'relative', zIndex: 2, maxWidth: 800, margin: '0 auto' }}>
                        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
                            <span className="eyebrow" style={{ display: 'block', marginBottom: 28 }}>Waktunya Berkarya</span>
                            <h2 className="h-huge" style={{ color: '#fff', marginBottom: 16 }}>
                                SIAP<br /><em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>BERKREASI?</em>
                            </h2>
                            <div style={{ width: 60, height: 1, background: 'var(--gold)', margin: '28px auto' }} />
                            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, fontWeight: 300, maxWidth: 480, margin: '0 auto 48px' }}>
                                Bergabung dengan ratusan siswa SMKN 1 Wonosobo. Daftarkan dirimu, tampilkan karya terbaikmu, dan jadilah kreator yang diakui.
                            </p>
                            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                                <Link href={route('register')} className="btn-gold" style={{ fontSize: 11, padding: '16px 40px' }}>
                                    Daftar Sekarang <ArrowRight size={13} />
                                </Link>
                                <Link href={route('login')} className="btn-ghost-inv" style={{ fontSize: 11, padding: '15px 40px' }}>
                                    Sudah Punya Akun
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>


                {/* ══ FOOTER ══ */}
                <footer style={{ background: '#080808', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ maxWidth: 1440, margin: '0 auto', padding: '72px 48px 40px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr', gap: 60, paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                                    <img src={Logo} style={{ width: 30, height: 30, objectFit: 'contain' }} alt="" />
                                    <div>
                                        <p className="serif" style={{ fontSize: 15, fontWeight: 700, color: '#fff', lineHeight: 1.1 }}>Creative Fest</p>
                                        <p className="eyebrow" style={{ fontSize: 8, color: 'var(--gold)', marginTop: 2 }}>SMKN 1 Wonosobo · 2025</p>
                                    </div>
                                </div>
                                <p style={{ fontSize: 13, color: '#3a3a3a', lineHeight: 1.8, maxWidth: 280, fontWeight: 300, marginBottom: 24 }}>
                                    Platform kompetisi desain digital resmi SMKN 1 Wonosobo — wadah kreativitas, kolaborasi, dan prestasi siswa.
                                </p>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    {[FaInstagram, FaYoutube].map((Icon, i) => (
                                        <button key={i} className="social-btn"><Icon size={12} /></button>
=======
                {/* ════════════════════════════════════════
                    TESTIMONIALS
                ════════════════════════════════════════ */}
                <section id="testimoni" className="py-24 bg-gradient-to-b from-slate-50 to-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div initial="hidden" whileInView="show"
                            viewport={{ once: true }} variants={stagger}
                            className="text-center mb-14">
                            <motion.div variants={fadeUp}
                                className="inline-flex items-center gap-2 bg-indigo-100
                                           text-indigo-700 text-sm font-semibold px-4 py-2
                                           rounded-full mb-4">
                                <Star className="w-4 h-4 fill-indigo-500" /> Testimoni
                            </motion.div>
                            <motion.h2 variants={fadeUp} className="text-4xl font-black text-gray-900">
                                Kata Mereka
                            </motion.h2>
                        </motion.div>

                        {/* Desktop */}
                        <div className="hidden md:grid md:grid-cols-3 gap-6">
                            {testimonials.map((t, i) => (
                                <Card3D key={i} intensity={10} className="group">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.12 }}
                                        whileHover={{ y: -8 }}
                                        className="bg-white rounded-3xl p-6 shadow-lg border
                                                   border-gray-100 relative overflow-hidden h-full">
                                        <div className="absolute top-3 right-5 text-7xl font-black
                                                        text-indigo-50 leading-none select-none">"</div>
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, j) => (
                                                <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-gray-600 text-sm leading-relaxed relative z-10 mb-5">
                                            "{t.text}"
                                        </p>
                                        <div className="flex items-center gap-3 mt-auto">
                                            <div className={`w-11 h-11 bg-gradient-to-br ${t.color}
                                                             rounded-full flex items-center justify-center
                                                             text-white font-black text-lg shadow-md`}>
                                                {t.avatar}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                                                <p className="text-xs text-indigo-500 font-medium">{t.role}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Card3D>
                            ))}
                        </div>

                        {/* Mobile carousel */}
                        <div className="md:hidden">
                            <AnimatePresence mode="wait">
                                <motion.div key={activeTestimonial}
                                    initial={{ opacity: 0, x: 60, rotateY: 20 }}
                                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                    exit={{ opacity: 0, x: -60, rotateY: -20 }}
                                    transition={{ duration: 0.45 }}
                                    className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(5)].map((_, j) => (
                                            <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                        "{testimonials[activeTestimonial].text}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-11 h-11 bg-gradient-to-br ${testimonials[activeTestimonial].color}
                                                         rounded-full flex items-center justify-center
                                                         text-white font-black text-lg`}>
                                            {testimonials[activeTestimonial].avatar}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">
                                                {testimonials[activeTestimonial].name}
                                            </p>
                                            <p className="text-xs text-indigo-500">
                                                {testimonials[activeTestimonial].role}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                            <div className="flex justify-center gap-2 mt-5">
                                {testimonials.map((_, i) => (
                                    <button key={i} onClick={() => setTesti(i)}
                                        className={`h-2.5 rounded-full transition-all duration-300
                                                    ${i === activeTestimonial
                                                        ? 'bg-indigo-600 w-8'
                                                        : 'bg-gray-200 w-2.5'}`} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ════════════════════════════════════════
                    CTA
                ════════════════════════════════════════ */}
                <section className="py-24 px-6">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="relative overflow-hidden rounded-3xl
                                       bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500
                                       p-12 md:p-16 text-center shadow-2xl shadow-indigo-300">

                            {/* Decorations */}
                            <motion.div className="absolute top-0 left-0 w-72 h-72 bg-white/10
                                                    rounded-full -translate-x-1/2 -translate-y-1/2"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 6, repeat: Infinity }} />
                            <motion.div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5
                                                    rounded-full translate-x-1/3 translate-y-1/3"
                                animate={{ scale: [1.2, 1, 1.2] }}
                                transition={{ duration: 8, repeat: Infinity }} />
                            <div className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                                                      linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                                    backgroundSize: '40px 40px',
                                }} />

                            <div className="relative z-10">
                                <motion.div className="flex justify-center mb-6"
                                    animate={{ rotate: [0, 8, -5, 0], y: [0, -8, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
                                    <img src={Logo} className="w-20 h-20 object-contain drop-shadow-2xl" />
                                </motion.div>
                                <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                    Siap Terbang Lebih Tinggi?
                                </h2>
                                <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                                    Bergabunglah dengan ribuan peserta dan tunjukkan kreativitas
                                    desain layangan terbaikmu kepada dunia.
                                </p>
                                <div className="flex flex-wrap gap-4 justify-center">
                                    <Link href={route('register')}
                                        className="group relative flex items-center gap-2 overflow-hidden
                                                   bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl
                                                   hover:shadow-xl hover:-translate-y-1 transition-all
                                                   duration-300 text-base">
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent
                                                       via-indigo-50 to-transparent -skew-x-12"
                                            animate={{ x: ['-150%', '150%'] }}
                                            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }} />
                                        Daftar Sekarang — Gratis
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <Link href={route('login')}
                                        className="flex items-center gap-2 border-2 border-white/40
                                                   text-white font-semibold px-8 py-4 rounded-2xl
                                                   hover:bg-white/15 transition-all duration-300">
                                        Sudah Punya Akun? Masuk
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ════════════════════════════════════════
                    FOOTER
                ════════════════════════════════════════ */}
                <footer className="bg-slate-950 text-white">
                    <div className="max-w-6xl mx-auto px-6 py-16">
                        <div className="grid md:grid-cols-4 gap-10 pb-10 border-b border-white/10">

                            <div className="md:col-span-2">
                                <div className="flex items-center gap-3 mb-4">
                                    <img src={Logo} className="w-10 h-10 object-contain rounded-xl" />
                                    <span className="font-black text-lg">Kite Competition</span>
                                </div>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                                    Platform kompetisi layangan digital terpercaya yang
                                    menggabungkan seni, teknologi, dan semangat berkompetisi.
                                </p>
                                <div className="flex gap-3 mt-5">
                                    {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                                        <motion.button key={i}
                                            whileHover={{ scale: 1.2, y: -3, rotate: 5 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="w-9 h-9 bg-white/10 hover:bg-indigo-600
                                                       rounded-xl flex items-center justify-center
                                                       transition-colors duration-200 border border-white/10">
                                            <Icon size={14} />
                                        </motion.button>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                    ))}
                                </div>
                            </div>

<<<<<<< HEAD
                            {[
                                { title: 'Event',  links: [['#cara','Cara Ikut'],['#kategori','Kategori'],['#karya','Galeri Karya'],['#testimoni','Testimoni']] },
                                { title: 'Akun',   links: [[route('login'),'Masuk'],[route('register'),'Daftar Sekarang']] },
                                { title: 'Kontak', links: [['mailto:info@smkn1wonosobo.sch.id','Email Sekolah'],['#','Wonosobo, Jawa Tengah']] },
                            ].map((col, i) => (
                                <div key={i}>
                                    <h5 style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3a3a3a', fontWeight: 600, marginBottom: 20 }}>{col.title}</h5>
                                    <ul style={{ listStyle: 'none' }}>
                                        {col.links.map(([href, label]) => (
                                            <li key={label} style={{ marginBottom: 12 }}>
                                                <a href={href} className="f-link">{label}</a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div style={{ paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                            <p style={{ fontSize: 10, color: '#2a2a2a', letterSpacing: '0.06em' }}>© {new Date().getFullYear()} Creative Fest · SMKN 1 Wonosobo. All rights reserved.</p>
                            <p style={{ fontSize: 10, color: '#2a2a2a', letterSpacing: '0.06em' }}>Dibuat dengan ❤ untuk para kreator muda Wonosobo</p>
=======
                            <div>
                                <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-400">
                                    Navigasi
                                </h4>
                                <ul className="space-y-2.5">
                                    {['Beranda', 'Tentang', 'Fitur', 'Galeri', 'Testimoni'].map(item => (
                                        <li key={item}>
                                            <a href={`#${item.toLowerCase()}`}
                                                className="text-slate-400 hover:text-white text-sm
                                                           transition-all duration-200 hover:translate-x-1
                                                           inline-flex items-center gap-1 group">
                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-400">
                                    Akun
                                </h4>
                                <ul className="space-y-2.5">
                                    {[
                                        { label: 'Masuk',  href: route('login')    },
                                        { label: 'Daftar', href: route('register') },
                                    ].map(item => (
                                        <li key={item.label}>
                                            <Link href={item.href}
                                                className="text-slate-400 hover:text-white text-sm
                                                           transition-colors duration-200
                                                           inline-flex items-center gap-1 group">
                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="pt-8 flex flex-col md:flex-row justify-between
                                        items-center gap-4 text-slate-500 text-sm">
                            <p>© {new Date().getFullYear()} Kite Competition. All rights reserved.</p>
                            <p>Made with ❤️ by Mas Mas RPL dan TKJ</p>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}