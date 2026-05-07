import UserLayout from '@/Layouts/UserLayout';
import { Head, Link } from '@inertiajs/react';
import {
    motion, AnimatePresence,
} from 'framer-motion';
import { useState } from 'react';
import {
    CheckCircle2, Upload, Trophy,
    AlertTriangle, Info, ArrowRight,
    Calendar, Bell, CalendarPlus,
    UserCheck, FileUp, Star, Gift,
    ChevronRight, Clock,
} from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-dash * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }
  .kc-sans { font-family: 'DM Sans', sans-serif; }

  .kc-stat-card {
    background: #fff;
    border: 1px solid #e8e4de;
    padding: 20px 16px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.25s, transform 0.25s;
    cursor: default;
  }
  @media (min-width: 768px) {
    .kc-stat-card { padding: 28px 24px; }
  }
  .kc-stat-card:hover { border-color: #c9a84c; transform: translateY(-3px); }
  .kc-stat-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: #c9a84c;
    transform: scaleX(0);
    transition: transform 0.25s;
    transform-origin: left;
  }
  .kc-stat-card:hover::after { transform: scaleX(1); }

  .kc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
  }

  .kc-panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #e8e4de;
  }
  @media (min-width: 768px) {
    .kc-panel-header { padding: 20px 28px; }
  }

  .kc-reg-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 0;
    border-bottom: 1px solid #f0ece6;
    transition: all 0.2s;
  }
  .kc-reg-item:last-child { border-bottom: none; }

  .kc-ann-item {
    padding: 14px 0;
    border-bottom: 1px solid #f0ece6;
    transition: all 0.2s;
    cursor: default;
  }
  .kc-ann-item:last-child { border-bottom: none; }
  .kc-ann-item:hover { padding-left: 6px; }

  .kc-upload-btn {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #1a1a1a;
    color: #fff;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 6px 12px;
    border: none;
    cursor: pointer;
    transition: background 0.2s;
    text-decoration: none;
    white-space: nowrap;
  }
  .kc-upload-btn:hover { background: #c9a84c; color: #1a1a1a; }

  .kc-action-btn {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #c9a84c;
    color: #1a1a1a;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 8px 16px;
    border: none;
    cursor: pointer;
    transition: background 0.2s;
    text-decoration: none;
  }
  .kc-action-btn:hover { background: #b8943e; }

  .kc-view-all {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #c9a84c;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
    transition: color 0.2s;
    white-space: nowrap;
  }
  .kc-view-all:hover { color: #b8943e; }

  .kc-empty {
    text-align: center;
    padding: 40px 20px;
  }

  /* ── STAT GRID ── */
  .kc-stat-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1px;
    background: #e8e4de;
    margin-bottom: 20px;
  }
  @media (min-width: 768px) {
    .kc-stat-grid {
      grid-template-columns: repeat(4, 1fr);
      margin-bottom: 32px;
    }
  }

  /* ── BOTTOM PANELS ── */
  .kc-bottom-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1px;
    background: #e8e4de;
  }
  @media (min-width: 1024px) {
    .kc-bottom-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  /* ── STAT VALUE & LABEL ── */
  .kc-stat-value {
    font-size: 36px;
    font-weight: 300;
    color: #1a1a1a;
    line-height: 1;
  }
  @media (min-width: 768px) {
    .kc-stat-value { font-size: 48px; }
  }

  /* ── GREETING ── */
  .kc-greeting {
    background: #0e0e0e;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 28px 24px;
  }
  @media (min-width: 768px) {
    .kc-greeting {
      padding: 40px 40px;
      margin-bottom: 32px;
    }
  }

  .kc-greeting-title {
    font-size: 28px;
    font-weight: 300;
    color: #fff;
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin: 6px 0 4px;
  }
  @media (min-width: 768px) {
    .kc-greeting-title { font-size: 40px; margin: 8px 0 6px; }
  }

  .kc-greeting-sub {
    font-size: 12px;
    color: #5a5a5a;
    font-weight: 300;
  }

  .kc-emoji-float {
    font-size: 44px;
  }
  @media (min-width: 768px) {
    .kc-emoji-float { font-size: 64px; }
  }

  /* ── FLOW PANEL ── */
  .kc-flow-panel {
    margin-bottom: 20px;
  }
  @media (min-width: 768px) {
    .kc-flow-panel { margin-bottom: 32px; }
  }

  /* ── PANEL CONTENT PADDING ── */
  .kc-panel-body {
    padding: 8px 20px 20px;
  }
  @media (min-width: 768px) {
    .kc-panel-body { padding: 8px 28px 28px; }
  }

  /* ── MOBILE FLOW ── */
  .kc-mobile-flow {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 20px;
  }
  @media (min-width: 768px) {
    .kc-mobile-flow { display: none !important; }
  }

  /* ── DESKTOP FLOW ── */
  .kc-desktop-flow {
    display: none;
  }
  @media (min-width: 768px) {
    .kc-desktop-flow {
      display: flex;
      align-items: flex-start;
      gap: 0;
      padding: 32px 28px;
    }
  }

  /* ── REG ITEM TEXT ── */
  .kc-reg-title {
    font-size: 12px;
    font-weight: 500;
    color: #1a1a1a;
    margin-bottom: 2px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @media (min-width: 480px) {
    .kc-reg-title { font-size: 13px; }
  }

  /* ── ANNOUNCEMENT LEFT BORDER ── */
  .kc-ann-item { transition: padding-left 0.2s; }
`;

// ── Animation variants ──────────────────────────────────────────────────────
const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

// ── Competition flow steps ──────────────────────────────────────────────────
const FLOW_STEPS = [
    { step: 1, icon: CalendarPlus, label: 'Daftar Event',        desc: 'Pilih event & kategori',        userAction: true,  actionLabel: 'Daftar',  actionRoute: 'events.index' },
    { step: 2, icon: UserCheck,    label: 'Admin Approve',        desc: 'Tunggu konfirmasi 1–2 hari',    waiting: true },
    { step: 3, icon: FileUp,       label: 'Upload Karya',         desc: 'Unggah karya terbaikmu',        userAction: true,  actionLabel: 'Upload',  actionRoute: 'user.registrations.index' },
    { step: 4, icon: Star,         label: 'Juri Menilai',         desc: 'Penilaian profesional',         waiting: true },
    { step: 5, icon: Trophy,       label: 'Pengumuman',           desc: 'Pantau hasilnya',               highlight: true },
    { step: 6, icon: Gift,         label: 'Hadiah & Sertifikat',  desc: 'Pemenang mendapat hadiah',      highlight: true },
];

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
export default function Dashboard({ registrations, announcements }) {
    const stats = [
        { label: 'Pendaftaran',   value: registrations.length,                                          icon: Calendar,     accent: '#6366f1' },
        { label: 'Disetujui',     value: registrations.filter(r => r.status === 'approved').length,     icon: CheckCircle2, accent: '#10b981' },
        { label: 'Sudah Upload',  value: registrations.filter(r => r.submission).length,                icon: Upload,       accent: '#8b5cf6' },
        { label: 'Pengumuman',    value: announcements.length,                                           icon: Bell,         accent: '#c9a84c' },
    ];

    return (
        <UserLayout header="Dashboard">
            <Head title="Dashboard" />
            <style>{styles}</style>

            <div className="kc-dash" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

                {/* ══ GREETING BANNER ══ */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="kc-greeting">

                    {/* Gold left accent */}
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#c9a84c' }} />

                    {/* Grain texture */}
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px'
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Selamat Datang Kembali
                        </span>
                        <h1 className="kc-display kc-greeting-title">
                            Dashboard <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Peserta</em>
                        </h1>
                        <p className="kc-greeting-sub">
                            Pantau status pendaftaran dan karya kamu di sini.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        className="kc-emoji-float"
                        style={{ position: 'relative', zIndex: 1, flexShrink: 0, marginLeft: 16 }}>
                        🪁
                    </motion.div>
                </motion.div>

                {/* ══ STAT CARDS ══ */}
                <motion.div
                    initial="hidden" animate="show" variants={stagger}
                    className="kc-stat-grid">
                    {stats.map((s, i) => (
                        <motion.div key={i} variants={fadeUp} className="kc-stat-card">
                            {/* Large background number */}
                            <div className="kc-display" style={{
                                position: 'absolute', top: -8, right: 10,
                                fontSize: 56, fontWeight: 300,
                                color: '#f5f1eb', lineHeight: 1,
                                userSelect: 'none', pointerEvents: 'none'
                            }}>{s.value}</div>

                            <s.icon size={16} color={s.accent} style={{ marginBottom: 12 }} />
                            <div className="kc-display kc-stat-value">{s.value}</div>
                            <div style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9a9a9a', marginTop: 6, fontWeight: 500 }}>{s.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ══ COMPETITION FLOW ══ */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="kc-panel kc-flow-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Panduan Peserta
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Alur Kompetisi
                            </h2>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a84c' }} />
                            <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9a9a9a', fontWeight: 500 }}>Aktif</span>
                        </div>
                    </div>

                    {/* Desktop horizontal */}
                    <div className="kc-desktop-flow">
                        {FLOW_STEPS.map((s, i) => (
                            <FlowStep key={s.step} step={s} isLast={i === FLOW_STEPS.length - 1} index={i} />
                        ))}
                    </div>

                    {/* Mobile vertical — 2-column grid layout */}
                    <div className="kc-mobile-flow">
                        <FlowStepsMobileGrid steps={FLOW_STEPS} />
                    </div>
                </motion.div>

                {/* ══ PENDAFTARAN + PENGUMUMAN ══ */}
                <div className="kc-bottom-grid">

                    {/* PENDAFTARAN */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div style={{ minWidth: 0 }}>
                                <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>Aktifitas</span>
                                <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                    Pendaftaran Saya
                                </h2>
                            </div>
                            <Link href={route('user.registrations.index')} className="kc-view-all" style={{ flexShrink: 0, marginLeft: 12 }}>
                                Semua <ArrowRight size={11} />
                            </Link>
                        </div>

                        <div className="kc-panel-body">
                            {registrations.length === 0 ? (
                                <div className="kc-empty">
                                    <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
                                        style={{ fontSize: 36, marginBottom: 12 }}>📋</motion.div>
                                    <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300, marginBottom: 20 }}>
                                        Belum ada pendaftaran.
                                    </p>
                                    <Link href={route('events.index')} className="kc-action-btn">
                                        Lihat Event <ArrowRight size={12} />
                                    </Link>
                                </div>
                            ) : (
                                <AnimatePresence>
                                    {registrations.slice(0, 4).map((reg, i) => (
                                        <RegistrationItem key={reg.id} reg={reg} index={i} />
                                    ))}
                                </AnimatePresence>
                            )}
                            {registrations.length > 4 && (
                                <Link href={route('user.registrations.index')}
                                    style={{ fontSize: 12, color: '#c9a84c', textDecoration: 'none', display: 'block', textAlign: 'center', paddingTop: 14, letterSpacing: '0.08em' }}>
                                    +{registrations.length - 4} pendaftaran lainnya →
                                </Link>
                            )}
                        </div>
                    </motion.div>

                    {/* PENGUMUMAN */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div style={{ minWidth: 0 }}>
                                <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>Terbaru</span>
                                <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                    Pengumuman
                                </h2>
                            </div>
                            {announcements.length > 0 && (
                                <div style={{
                                    background: '#1a1a1a', color: '#fff',
                                    fontSize: 10, fontWeight: 500,
                                    letterSpacing: '0.1em',
                                    padding: '4px 10px',
                                    flexShrink: 0,
                                    marginLeft: 12,
                                }}>
                                    {announcements.length} baru
                                </div>
                            )}
                        </div>

                        <div className="kc-panel-body">
                            {announcements.length === 0 ? (
                                <div className="kc-empty">
                                    <motion.div animate={{ rotate: [0, 10, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}
                                        style={{ fontSize: 36, marginBottom: 12 }}>📢</motion.div>
                                    <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>
                                        Belum ada pengumuman terbaru.
                                    </p>
                                </div>
                            ) : (
                                announcements.map((a, i) => (
                                    <AnnouncementItem key={a.id} ann={a} index={i} />
                                ))
                            )}
                        </div>
                    </motion.div>
                </div>

            </div>
        </UserLayout>
    );
}

/* ══════════════════════════════
   FLOW STEPS — Mobile 2-col grid
══════════════════════════════ */
function FlowStepsMobileGrid({ steps }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                    <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.07, duration: 0.4 }}
                        style={{
                            background: step.userAction ? '#fdf8ec' : step.highlight ? '#f5f5f5' : '#fafafa',
                            border: `1px solid ${step.userAction ? '#c9a84c' : '#e8e4de'}`,
                            padding: '14px 12px',
                            position: 'relative',
                        }}>

                        {/* Step number badge */}
                        <div style={{
                            position: 'absolute', top: 8, right: 8,
                            width: 16, height: 16,
                            background: step.userAction ? '#c9a84c' : '#e8e4de',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 8, fontWeight: 600, color: step.userAction ? '#1a1a1a' : '#9a9a9a',
                            fontFamily: "'DM Sans', sans-serif",
                        }}>
                            {step.step}
                        </div>

                        {/* Icon */}
                        <div style={{
                            width: 34, height: 34,
                            background: step.userAction ? '#c9a84c' : step.highlight ? '#1a1a1a' : '#ede9e2',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: 10,
                        }}>
                            <Icon size={15} color={step.userAction ? '#1a1a1a' : step.highlight ? '#c9a84c' : '#6b6b6b'} />
                        </div>

                        <p style={{ fontSize: 11, fontWeight: 600, color: '#1a1a1a', marginBottom: 3, lineHeight: 1.3, letterSpacing: '0.01em' }}>
                            {step.label}
                        </p>
                        <p style={{ fontSize: 10, color: '#9a9a9a', fontWeight: 300, lineHeight: 1.5, marginBottom: 10 }}>
                            {step.desc}
                        </p>

                        {/* Badge / CTA */}
                        {step.userAction ? (
                            <Link href={route(step.actionRoute)}
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    background: '#1a1a1a', color: '#fff',
                                    fontSize: 9, fontWeight: 500, letterSpacing: '0.1em',
                                    textTransform: 'uppercase', padding: '5px 10px',
                                    textDecoration: 'none',
                                }}>
                                {step.actionLabel} <ChevronRight size={8} />
                            </Link>
                        ) : step.waiting ? (
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                background: '#f0ece6', color: '#b0aba3',
                                fontSize: 9, fontWeight: 500, letterSpacing: '0.1em',
                                textTransform: 'uppercase', padding: '5px 10px',
                            }}>
                                <Clock size={8} /> Tunggu
                            </span>
                        ) : (
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                background: '#1a1a1a', color: '#c9a84c',
                                fontSize: 9, fontWeight: 500, letterSpacing: '0.1em',
                                textTransform: 'uppercase', padding: '5px 10px',
                            }}>
                                <Trophy size={8} /> Pantau
                            </span>
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
}

/* ══════════════════════════════
   FLOW STEP — Desktop
══════════════════════════════ */
function FlowStep({ step, isLast, index }) {
    const Icon = step.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.45 }}
            style={{ display: 'flex', alignItems: 'flex-start', flex: 1, minWidth: 0 }}>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minWidth: 0, padding: '0 6px' }}>
                {/* Icon box */}
                <motion.div
                    whileHover={{ y: -4, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    style={{
                        position: 'relative',
                        width: 52, height: 52,
                        background: step.userAction ? '#c9a84c' : step.highlight ? '#1a1a1a' : '#f0ece6',
                        border: `1px solid ${step.userAction ? '#c9a84c' : step.waiting ? '#e8e4de' : '#1a1a1a'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: 10,
                        cursor: step.userAction ? 'pointer' : 'default',
                    }}>
                    <Icon size={20}
                        color={step.userAction ? '#1a1a1a' : step.highlight ? '#fff' : '#6b6b6b'} />

                    <span style={{
                        position: 'absolute', top: -8, right: -8,
                        width: 18, height: 18, background: '#fff',
                        border: '1px solid #e8e4de',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 9, fontWeight: 500, color: '#6b6b6b', letterSpacing: '0.05em',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>0{step.step}</span>

                    {step.waiting && (
                        <motion.span style={{
                            position: 'absolute', inset: -3,
                            border: '1px solid #e8e4de',
                        }}
                            animate={{ opacity: [0.5, 0], scale: [1, 1.15] }}
                            transition={{ duration: 1.8, repeat: Infinity }}
                        />
                    )}
                </motion.div>

                <p style={{ fontSize: 11, fontWeight: 500, color: '#1a1a1a', textAlign: 'center', marginBottom: 4, letterSpacing: '0.02em' }}>
                    {step.label}
                </p>
                <p style={{ fontSize: 10, color: '#9a9a9a', textAlign: 'center', lineHeight: 1.5, maxWidth: 80, fontWeight: 300 }}>
                    {step.desc}
                </p>

                <div style={{ marginTop: 8 }}>
                    {step.userAction ? (
                        <Link href={route(step.actionRoute)}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                background: '#c9a84c', color: '#1a1a1a',
                                fontSize: 9, fontWeight: 500, letterSpacing: '0.12em',
                                textTransform: 'uppercase', padding: '5px 10px',
                                textDecoration: 'none', transition: 'background 0.2s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#b8943e'}
                            onMouseLeave={e => e.currentTarget.style.background = '#c9a84c'}>
                            {step.actionLabel} <ChevronRight size={9} />
                        </Link>
                    ) : step.waiting ? (
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: '#f0ece6', color: '#9a9a9a',
                            fontSize: 9, fontWeight: 500, letterSpacing: '0.1em',
                            textTransform: 'uppercase', padding: '5px 10px',
                        }}>
                            <Clock size={9} /> Menunggu
                        </span>
                    ) : (
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: '#1a1a1a', color: '#c9a84c',
                            fontSize: 9, fontWeight: 500, letterSpacing: '0.1em',
                            textTransform: 'uppercase', padding: '5px 10px',
                        }}>
                            <Trophy size={9} /> Hasil
                        </span>
                    )}
                </div>
            </div>

            {!isLast && (
                <div style={{ display: 'flex', alignItems: 'center', paddingTop: 26, flexShrink: 0, margin: '0 2px' }}>
                    <div style={{ width: 16, height: 1, background: '#e8e4de' }} />
                    <ChevronRight size={10} color="#d0ccc6" style={{ marginLeft: -2 }} />
                </div>
            )}
        </motion.div>
    );
}

/* ══════════════════════════════
   REGISTRATION ITEM
══════════════════════════════ */
function RegistrationItem({ reg, index }) {
    const hasSubmission = !!reg.submission;
    const isApproved    = reg.status === 'approved';
    const statusCfg = {
        pending:  { label: 'Menunggu',  color: '#c9a84c', bg: '#fdf8ec' },
        approved: { label: 'Disetujui', color: '#10b981', bg: '#ecfdf5' },
        rejected: { label: 'Ditolak',   color: '#ef4444', bg: '#fef2f2' },
    };
    const cfg = statusCfg[reg.status] ?? statusCfg.pending;

    return (
        <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.07 }}
            className="kc-reg-item">

            {/* Status dot */}
            <div style={{
                width: 7, height: 7, borderRadius: '50%',
                background: cfg.color, flexShrink: 0
            }} />

            <div style={{ flex: 1, minWidth: 0 }}>
                <p className="kc-reg-title">
                    {reg.event.title}
                </p>
                <p style={{ fontSize: 10, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {reg.category.name}
                </p>
            </div>

            <div style={{ flexShrink: 0 }}>
                {isApproved && !hasSubmission ? (
                    <Link href={route('user.submissions.create', reg.id)} className="kc-upload-btn">
                        <Upload size={10} /> Upload
                    </Link>
                ) : isApproved && hasSubmission ? (
                    <span style={{
                        fontSize: 10, color: '#10b981', fontWeight: 500,
                        letterSpacing: '0.06em', display: 'flex', alignItems: 'center', gap: 4
                    }}>
                        ✓ Done
                    </span>
                ) : (
                    <span style={{
                        fontSize: 10, color: cfg.color,
                        background: cfg.bg, padding: '4px 8px',
                        fontWeight: 500, letterSpacing: '0.06em',
                        whiteSpace: 'nowrap',
                    }}>
                        {cfg.label}
                    </span>
                )}
            </div>
        </motion.div>
    );
}

/* ══════════════════════════════
   ANNOUNCEMENT ITEM
══════════════════════════════ */
function AnnouncementItem({ ann, index }) {
    const typeCfg = {
        winner:  { icon: Trophy,        accent: '#c9a84c', label: 'Pemenang' },
        warning: { icon: AlertTriangle, accent: '#ef4444', label: 'Peringatan' },
        update:  { icon: Info,          accent: '#3b82f6', label: 'Update' },
        info:    { icon: Info,          accent: '#6366f1', label: 'Info' },
    };
    const cfg = typeCfg[ann.type] ?? typeCfg.info;
    const Icon = cfg.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="kc-ann-item"
            style={{ borderLeft: `2px solid ${cfg.accent}`, paddingLeft: 14 }}>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, flexWrap: 'wrap' }}>
                <Icon size={11} color={cfg.accent} />
                <span style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: cfg.accent, fontWeight: 500 }}>
                    {cfg.label}
                </span>
                {ann.event?.title && (
                    <span style={{ fontSize: 10, color: '#c0bbb4', fontWeight: 300 }}>— {ann.event.title}</span>
                )}
            </div>
            <p style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', marginBottom: 4, lineHeight: 1.5 }}>{ann.title}</p>
            <p style={{ fontSize: 10, color: '#c0bbb4', fontWeight: 300, letterSpacing: '0.04em' }}>
                {new Date(ann.published_at).toLocaleDateString('id-ID', {
                    day: 'numeric', month: 'long', year: 'numeric'
                })}
            </p>
        </motion.div>
    );
}