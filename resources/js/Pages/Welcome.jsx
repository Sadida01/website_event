import { Link, Head } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
    ArrowRight, Star, CheckCircle, Trophy, Zap, Eye,
    Users, Layers, PenTool, Monitor, Award, Menu, X
} from "lucide-react";
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import Logo from '@/Assets/logo.png';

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

/* ── CURSOR (desktop only) ── */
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

/* ── MARQUEE ── */
@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
.mq-track { display: flex; width: max-content; animation: marquee 28s linear infinite; }
.mq-track:hover { animation-play-state: paused; }

/* ── NAV ── */
.nav-link {
  font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--muted); text-decoration: none; font-weight: 500;
  transition: color 0.2s; cursor: pointer;
}
.nav-link:hover { color: var(--ink); }

/* ── BUTTONS ── */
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

/* ── TYPOGRAPHY ── */
.eyebrow {
  font-size: 9px; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--gold); font-weight: 600; font-family: 'Outfit', sans-serif;
}

.h-huge {
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 8vw, 120px);
  font-weight: 900; line-height: 0.9; letter-spacing: -0.03em; color: var(--ink);
}
.h-xl {
  font-family: 'Playfair Display', serif;
  font-size: clamp(36px, 5vw, 72px);
  font-weight: 700; line-height: 1.0; letter-spacing: -0.02em;
}

/* ── CARDS ── */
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

/* ── GALLERY ── */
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

/* ── TESTIMONIALS ── */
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

/* ── MISC ── */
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

/* ── MOBILE MENU ── */
.mobile-menu {
  position: fixed; inset: 0; background: var(--ink); z-index: 999;
  display: flex; flex-direction: column; padding: 24px;
}

/* ══════════════════════════════
   MOBILE RESPONSIVE OVERRIDES
   ══════════════════════════════ */
@media (max-width: 768px) {

  /* Hide desktop-only elements */
  .hide-mobile { display: none !important; }

  /* ── Navbar ── */
  .nav-mobile-wrap {
    padding: 0 20px !important;
    height: 60px !important;
  }

  /* ── Hero ── */
  .hero-content {
    padding: 0 20px !important;
    padding-top: 90px !important;
    padding-bottom: 80px !important;
  }
  .h-huge {
    font-size: clamp(42px, 11vw, 72px) !important;
  }
  .hero-bottom {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 32px !important;
  }
  .hero-desc { max-width: 100% !important; }
  .hero-desc p { font-size: 14px !important; }
  .hero-btns { flex-direction: column !important; gap: 10px !important; width: 100% !important; }
  .hero-btns a, .hero-btns button {
    width: 100% !important; justify-content: center !important;
  }
  .hero-stats {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 0 !important;
    width: 100% !important;
  }
  .hero-stat-item {
    border-left: 1px solid rgba(255,255,255,0.1) !important;
    border-bottom: 1px solid rgba(255,255,255,0.1) !important;
    padding: 16px 16px !important;
  }
  .hero-stat-item:nth-child(odd) {
    border-left: none !important;
  }
  .hero-stat-item .serif { font-size: 28px !important; }

  /* ── About section ── */
  .about-section {
    padding: 80px 20px !important;
  }
  .about-grid {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
  .about-images {
    grid-template-columns: 1fr 1fr !important;
    grid-template-rows: 200px 160px !important;
    gap: 4px !important;
  }
  .about-img-tall { grid-row: span 2 !important; }
  .about-text { padding: 0 !important; }
  .about-stats { margin-top: 28px !important; }
  .about-stats > div { padding: 16px 12px !important; }
  .about-stats .serif { font-size: 24px !important; }

  /* ── How To section ── */
  .howto-section {
    padding: 80px 20px !important;
  }
  .howto-grid {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
  .howto-sticky { position: static !important; }
  .howto-step { padding: 28px 0 !important; }
  .step-num { font-size: 44px !important; width: 56px !important; }
  .step-title { font-size: 20px !important; }

  /* ── Features section ── */
  .features-section {
    padding: 80px 20px !important;
  }
  .features-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 16px !important;
    margin-bottom: 40px !important;
  }
  .features-grid {
    grid-template-columns: 1fr !important;
    gap: 1px !important;
  }
  .feat-card { padding: 28px 24px !important; }

  /* ── Gallery section ── */
  .gallery-section { padding-top: 80px !important; }
  .gallery-header { padding: 0 20px !important; margin-bottom: 32px !important; }
  .gallery-header > div { flex-direction: column !important; align-items: flex-start !important; gap: 12px !important; }
  .gallery-header p { text-align: left !important; }
  .gallery-grid {
    grid-template-columns: 1fr 1fr !important;
    grid-template-rows: 200px 200px !important;
    height: auto !important;
  }
  .gallery-grid > div:first-child {
    grid-column: span 2 !important;
    height: 240px !important;
  }

  /* ── Testimonials ── */
  .testi-section { padding: 80px 20px !important; }
  .testi-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 16px !important;
    margin-bottom: 32px !important;
  }
  .testi-grid {
    grid-template-columns: 1fr !important;
    gap: 4px !important;
  }
  .testi { padding: 32px 24px !important; }

  /* ── CTA section ── */
  .cta-section { padding: 100px 20px !important; }
  .cta-btns {
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 12px !important;
    padding: 0 0 !important;
  }
  .cta-btns a { justify-content: center !important; }

  /* ── Footer ── */
  .footer-inner { padding: 56px 20px 32px !important; }
  .footer-grid {
    grid-template-columns: 1fr 1fr !important;
    gap: 36px !important;
  }
  .footer-brand { grid-column: span 2 !important; }
  .footer-bottom {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 8px !important;
  }

  /* ── General spacing ── */
  .stamp { display: none !important; }
}

/* Tablet (768–1024px) */
@media (min-width: 769px) and (max-width: 1024px) {
  .h-huge { font-size: clamp(52px, 7vw, 90px); }
  .features-grid { grid-template-columns: repeat(2, 1fr) !important; }
  .about-grid { gap: 40px !important; }
  .testi-grid { grid-template-columns: 1fr !important; }
  .footer-grid { grid-template-columns: 1.5fr 1fr 1fr !important; }
  .footer-brand { grid-column: span 3 !important; }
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
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileMenuOpen]);

    const dashRoute =
        auth.user?.role === 'admin' ? 'admin.dashboard' :
        auth.user?.role === 'jury'  ? 'jury.dashboard'  : 'user.dashboard';

    return (
        <>
            <Head title="Creative Fest 2025 — SMKN 1 Wonosobo" />
            <style>{CSS}</style>

            {/* Custom cursor (desktop only) */}
            <div className="cursor-dot hide-mobile" style={{ left: cursorPos.x, top: cursorPos.y }} />
            <div className="cursor-ring hide-mobile" style={{ left: cursorPos.x, top: cursorPos.y }} />

            {/* Scroll progress bar */}
            <motion.div style={{
                position: 'fixed', top: 0, left: 0, height: 2,
                background: 'var(--gold)', width: progressBar, zIndex: 200, transformOrigin: 'left',
            }} />

            {/* ── MOBILE MENU OVERLAY ── */}
            {mobileMenuOpen && (
                <motion.div
                    className="mobile-menu"
                    initial={{ x: '100%' }} animate={{ x: 0 }}
                    exit={{ x: '100%' }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img src={Logo} style={{ width: 28, height: 28, objectFit: 'contain' }} alt="" />
                            <p className="serif" style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Creative Fest</p>
                        </div>
                        <button onClick={() => setMobileMenuOpen(false)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', padding: 4 }}>
                            <X size={24} />
                        </button>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {[['#cara', 'Cara Ikut'], ['#kategori', 'Kategori'], ['#karya', 'Galeri Karya'], ['#testimoni', 'Testimoni']].map(([href, label]) => (
                            <a key={label} href={href}
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                    fontSize: 28, fontFamily: "'Playfair Display', serif", fontWeight: 700,
                                    color: '#fff', textDecoration: 'none', padding: '12px 0',
                                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                                    transition: 'color 0.2s',
                                }}>
                                {label}
                            </a>
                        ))}
                    </nav>

                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {auth.user ? (
                            <Link href={route(dashRoute)} className="btn-gold" style={{ justifyContent: 'center' }}>
                                Dashboard <ArrowRight size={12} />
                            </Link>
                        ) : (
                            <>
                                <Link href={route('register')} className="btn-gold" style={{ justifyContent: 'center' }}
                                    onClick={() => setMobileMenuOpen(false)}>
                                    Daftar Sekarang <ArrowRight size={12} />
                                </Link>
                                <Link href={route('login')} className="btn-ghost-inv" style={{ justifyContent: 'center' }}
                                    onClick={() => setMobileMenuOpen(false)}>
                                    Masuk
                                </Link>
                            </>
                        )}
                    </div>

                    <p className="eyebrow" style={{ marginTop: 24, color: 'rgba(255,255,255,0.2)' }}>SMKN 1 Wonosobo · 2025</p>
                </motion.div>
            )}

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
                    <div className="nav-mobile-wrap" style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {/* Logo */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <motion.img src={Logo} whileHover={{ rotate: 12 }} style={{ width: 32, height: 32, objectFit: 'contain' }} />
                            <div>
                                <p className="serif" style={{ fontSize: 15, fontWeight: 700, color: navBg ? 'var(--ink)' : '#fff', lineHeight: 1.1, transition: 'color 0.4s' }}>Creative Fest</p>
                                <p className="eyebrow" style={{ fontSize: 8 }}>SMKN 1 Wonosobo · 2025</p>
                            </div>
                        </div>

                        {/* Desktop nav */}
                        <nav className="hide-mobile" style={{ display: 'flex', gap: 48 }}>
                            {[['#cara', 'Cara Ikut'], ['#kategori', 'Kategori'], ['#karya', 'Galeri Karya'], ['#testimoni', 'Testimoni']].map(([href, label]) => (
                                <a key={label} href={href} className="nav-link">{label}</a>
                            ))}
                        </nav>

                        {/* Desktop CTA */}
                        <div className="hide-mobile" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            {auth.user ? (
                                <Link href={route(dashRoute)} className="btn-dark">Dashboard <ArrowRight size={12} /></Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="nav-link">Masuk</Link>
                                    <Link href={route('register')} className="btn-dark">Daftar Sekarang</Link>
                                </>
                            )}
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            style={{
                                display: 'none', background: 'none', border: 'none',
                                cursor: 'pointer', color: navBg ? 'var(--ink)' : '#fff',
                                padding: 4, transition: 'color 0.4s',
                            }}
                            className="show-mobile-flex">
                            <Menu size={22} />
                        </button>
                    </div>
                </motion.header>

                {/* Show hamburger on mobile via inline style override */}
                <style>{`
                  @media (max-width: 768px) {
                    .show-mobile-flex { display: flex !important; }
                  }
                `}</style>


                {/* ══ HERO ══ */}
                <section ref={heroRef} style={{ position: 'relative', minHeight: '100vh', background: 'var(--ink)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div className="grain" />
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--gold)', zIndex: 10 }} />

                    <div style={{ position: 'absolute', inset: 0 }}>
                        <img src={IMGS[5]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, filter: 'grayscale(60%)' }} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,13,0.7) 0%, rgba(13,13,13,0.4) 50%, rgba(13,13,13,0.95) 100%)' }} />
                    </div>

                    <div className="hero-content" style={{ position: 'relative', zIndex: 5, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 48px', paddingTop: 120 }}>

                        <motion.div
                            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40, flexWrap: 'wrap' }}>
                            <div style={{ width: 32, height: 1, background: 'var(--gold)', flexShrink: 0 }} />
                            <span className="eyebrow" style={{ fontSize: 8 }}>Kompetisi Desain Digital · SMKN 1 Wonosobo · 2025</span>
                            <div className="hide-mobile" style={{ width: 40, height: 1, background: 'var(--gold)' }} />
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
                        <div style={{ overflow: 'hidden', marginBottom: 40 }}>
                            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}>
                                <h1 className="h-huge" style={{ color: 'var(--gold)' }}>KREATOR<br />TERDEPAN.</h1>
                            </motion.div>
                        </div>

                        <motion.div
                            className="hero-bottom"
                            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32, paddingBottom: 60 }}>

                            <div className="hero-desc" style={{ maxWidth: 400 }}>
                                <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontWeight: 300, marginBottom: 28 }}>
                                    Platform kompetisi desain digital resmi SMKN 1 Wonosobo. Tampilkan karya terbaikmu — poster, branding, UI/UX, dan animasi — di hadapan juri profesional dari industri kreatif.
                                </p>
                                <div className="hero-btns" style={{ display: 'flex', gap: 12 }}>
                                    <Link href={route('register')} className="btn-gold">Ikut Kompetisi <ArrowRight size={12} /></Link>
                                    <a href="#cara" className="btn-ghost-inv">Pelajari</a>
                                </div>
                            </div>

                            {/* Stats: desktop = flex row, mobile = 2x2 grid via class */}
                            <div className="hero-stats" style={{ display: 'flex', gap: 0 }}>
                                {[
                                    { v: '6+',   l: 'Kategori Lomba' },
                                    { v: '300+', l: 'Peserta' },
                                    { v: '12',   l: 'Juri Profesional' },
                                    { v: '48+',  l: 'Karya Masuk' },
                                ].map((s, i) => (
                                    <div key={i} className="hero-stat-item" style={{
                                        borderColor: 'rgba(255,255,255,0.1)',
                                        paddingLeft: i === 0 ? 0 : 20,
                                        borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                        padding: '20px 20px',
                                    }}>
                                        <div className="serif" style={{ fontSize: 36, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{s.v}</div>
                                        <div style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: 6, fontWeight: 500 }}>{s.l}</div>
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
                                    display: 'inline-block', padding: '0 28px',
                                    fontSize: 10, fontWeight: 600, letterSpacing: '0.18em',
                                    textTransform: 'uppercase', color: 'var(--ink)', whiteSpace: 'nowrap',
                                }}>
                                    {t} <span style={{ opacity: 0.3, margin: '0 4px' }}>✦</span>
                                </span>
                            ))
                        )}
                    </div>
                </div>


                {/* ══ ABOUT ══ */}
                <section className="about-section" style={{ background: 'var(--cream)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="stamp" style={{ right: -60, top: -20 }}>01</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto' }}>

                        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} style={{ marginBottom: 64 }}>
                            <span className="eyebrow" style={{ display: 'block', marginBottom: 24 }}>Tentang Event</span>
                            <h2 className="h-huge" style={{ maxWidth: 900, lineHeight: 0.92 }}>
                                Kreativitas<br />
                                <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Tanpa</em><br />
                                Batas,<br />
                                <em style={{ fontStyle: 'italic', WebkitTextStroke: '1px rgba(13,13,13,0.2)', color: 'transparent' }}>Dampak Nyata.</em>
                            </h2>
                        </motion.div>

                        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                            <motion.div className="about-images" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '320px 220px', gap: 4 }}>
                                <div className="kite-img about-img-tall" style={{ gridRow: 'span 2' }}>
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

                            <motion.div className="about-text" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}
                                style={{ padding: '40px 0 40px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ width: 40, height: 1, background: 'var(--gold)', marginBottom: 28 }} />
                                <p style={{ fontSize: 17, fontWeight: 300, color: 'var(--ink)', lineHeight: 1.8, marginBottom: 20 }}>
                                    Creative Fest adalah ajang kompetisi desain digital resmi SMKN 1 Wonosobo — ruang bagi para siswa untuk menampilkan karya kreatif terbaik mereka di hadapan juri dari industri.
                                </p>
                                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, fontWeight: 300, marginBottom: 32 }}>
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

                                <div className="about-stats" style={{ display: 'flex', marginTop: 40, gap: 1, background: 'var(--border)' }}>
                                    {[{ v: '96%', l: 'Kepuasan' }, { v: '6+', l: 'Kategori' }, { v: '300+', l: 'Peserta' }].map((s, i) => (
                                        <div key={i} style={{ flex: 1, background: 'var(--white)', padding: '20px 16px' }}>
                                            <div className="serif" style={{ fontSize: 28, fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>{s.v}</div>
                                            <div style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 6, fontWeight: 500 }}>{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>


                {/* ══ CARA IKUT ══ */}
                <section id="cara" className="howto-section" style={{ background: 'var(--white)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="stamp" style={{ left: -60, bottom: -20 }}>02</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto' }}>
                        <div className="howto-grid" style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 80, alignItems: 'start' }}>

                            <motion.div className="howto-sticky" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ position: 'sticky', top: 100 }}>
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
                                        className="howto-step"
                                        initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ display: 'flex', gap: 20, alignItems: 'flex-start', padding: '40px 0', borderBottom: i < STEPS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                                        <div className="step-num serif" style={{ fontSize: 64, fontWeight: 900, color: 'var(--gold)', lineHeight: 1, opacity: 0.2, flexShrink: 0, width: 72, textAlign: 'right' }}>
                                            {step.n}
                                        </div>
                                        <div style={{ paddingTop: 8 }}>
                                            <h3 className="step-title" style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)', marginBottom: 10, letterSpacing: '-0.01em' }}>{step.t}</h3>
                                            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, fontWeight: 300 }}>{step.d}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* ══ KATEGORI / FEATURES ══ */}
                <section id="kategori" className="features-section" style={{ background: 'var(--ink)', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
                    <div className="grain" />
                    <div className="stamp" style={{ right: -40, top: -20, WebkitTextStroke: '1px rgba(201,168,76,0.1)' }}>03</div>
                    <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 2 }}>
                        <div className="features-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 72, flexWrap: 'wrap', gap: 24 }}>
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
                            </motion.p>
                        </div>

                        <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(255,255,255,0.04)' }}>
                            {FEATS.map((f, i) => (
                                <motion.div key={i} className="feat-card"
                                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                    transition={{ delay: i * 0.07, duration: 0.7 }}
                                    style={{ background: '#0d0d0d', borderColor: 'rgba(255,255,255,0.05)' }}>
                                    <f.icon size={22} color="var(--gold)" className="feat-icon" style={{ marginBottom: 20 }} />
                                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#fff', marginBottom: 10, letterSpacing: '-0.01em', transition: 'color 0.3s' }}>{f.title}</h3>
                                    <p style={{ fontSize: 13, color: '#4a4a4a', lineHeight: 1.75, fontWeight: 300, transition: 'color 0.3s' }}>{f.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* ══ GALLERY ══ */}
                <section id="karya" className="gallery-section" style={{ background: 'var(--cream)', padding: '120px 0 0', overflow: 'hidden' }}>
                    <div className="gallery-header" style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px', marginBottom: 56 }}>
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

                    <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1.4fr', height: 500, gap: 4 }}>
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


                {/* ══ TESTIMONIALS ══ */}
                <section id="testimoni" className="testi-section" style={{ background: 'var(--cream)', padding: '120px 48px' }}>
                    <div style={{ maxWidth: 1440, margin: '0 auto' }}>
                        <div className="testi-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, flexWrap: 'wrap', gap: 24 }}>
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                                <span className="eyebrow" style={{ display: 'block', marginBottom: 20 }}>Suara Peserta</span>
                                <h2 className="h-xl">Mereka<br /><em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Sudah</em><br />Merasakannya</h2>
                            </motion.div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="var(--gold)" color="var(--gold)" />)}
                                <span style={{ fontSize: 13, color: 'var(--muted)', marginLeft: 8, fontWeight: 300 }}>4.9 / 5.0</span>
                            </div>
                        </div>

                        <div className="testi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
                            {TESTIS.map((t, i) => (
                                <motion.div key={i} className="testi"
                                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.7 }}>
                                    <p style={{ fontSize: 14, color: 'var(--ink)', lineHeight: 1.75, fontWeight: 300, marginBottom: 28, fontStyle: 'italic', position: 'relative', zIndex: 1 }}>
                                        "{t.text}"
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <div style={{ width: 40, height: 40, background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                                            {t.av}
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.2 }}>{t.name}</p>
                                            <p style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 500, marginTop: 3 }}>{t.role}</p>
                                        </div>
                                        <div style={{ flexShrink: 0, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>{t.city}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* ══ CTA ══ */}
                <section className="cta-section" style={{ background: 'var(--ink)', padding: '140px 48px', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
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
                            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, fontWeight: 300, maxWidth: 480, margin: '0 auto 48px' }}>
                                Bergabung dengan ratusan siswa SMKN 1 Wonosobo. Daftarkan dirimu, tampilkan karya terbaikmu, dan jadilah kreator yang diakui.
                            </p>
                            <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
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
                    <div className="footer-inner" style={{ maxWidth: 1440, margin: '0 auto', padding: '72px 48px 40px' }}>
                        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr', gap: 60, paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div className="footer-brand">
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
                                    ))}
                                </div>
                            </div>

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

                        <div className="footer-bottom" style={{ paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                            <p style={{ fontSize: 10, color: '#2a2a2a', letterSpacing: '0.06em' }}>© {new Date().getFullYear()} Creative Fest · SMKN 1 Wonosobo. All rights reserved.</p>
                            <p style={{ fontSize: 10, color: '#2a2a2a', letterSpacing: '0.06em' }}>Dibuat dengan ❤ untuk para kreator muda Wonosobo</p>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}