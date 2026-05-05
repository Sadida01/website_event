import JuryLayout from '@/Layouts/JuryLayout';
import { Head, Link } from '@inertiajs/react';
<<<<<<< HEAD
import { ClipboardCheck, Star, Tag, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  .kc-stat-card {
    background: #fff;
    border: 1px solid #e8e4de;
    padding: 24px 24px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.25s, transform 0.25s;
    cursor: default;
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
    padding: 18px 24px;
    border-bottom: 1px solid #e8e4de;
  }

  .kc-event-row {
    border-bottom: 1px solid #f5f1eb;
    padding: 20px 24px;
    transition: background 0.15s;
  }
  .kc-event-row:last-child { border-bottom: none; }
  .kc-event-row:hover { background: #faf8f5; }

  .kc-progress-bar-track {
    width: 100%;
    height: 2px;
    background: #e8e4de;
    margin-top: 10px;
    overflow: hidden;
  }

  .kc-btn-nilai {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 8px 16px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    text-decoration: none; flex-shrink: 0;
  }
  .kc-btn-nilai:hover { background: #c9a84c; color: #1a1a1a; }

  .kc-tag-small {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    color: #6b6b6b;
    border: 1px solid #e8e4de;
    padding: 3px 9px;
    background: #faf8f5;
    display: inline-flex; align-items: center; gap: 4px;
  }

  .kc-complete-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: #0d9488;
    border: 1px solid #99f6e4;
    background: #f0fdfa;
    padding: 3px 10px;
    display: inline-flex; align-items: center; gap: 5px;
    margin-top: 8px;
  }

  .kc-stat-icon {
    width: 36px; height: 36px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    flex-shrink: 0;
  }

  .kc-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: #e8e4de;
    margin-bottom: 24px;
  }
  @media (max-width: 640px) {
    .kc-grid-2 { grid-template-columns: 1fr; }
  }
`;

const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export default function JuryDashboard({ assignments, scoredThisMonth, totalScores }) {
    const statCards = [
        { label: 'Karya Dinilai Bulan Ini', value: scoredThisMonth, icon: ClipboardCheck, accent: '#0d9488' },
        { label: 'Total Penilaian Diberikan', value: totalScores,    icon: Star,           accent: '#c9a84c' },
=======
import { ClipboardCheck, Star, Zap, Trophy, ChevronRight, TrendingUp } from 'lucide-react';
import {
    motion, AnimatePresence,
    useMotionValue, useSpring, useTransform
} from 'framer-motion';
import { useRef, useState, useCallback } from 'react';

/* ══ 3D TILT CARD ══ */
function TiltCard({ children, className = '', intensity = 12 }) {
    const ref   = useRef(null);
    const rotX  = useSpring(0, { stiffness: 250, damping: 28 });
    const rotY  = useSpring(0, { stiffness: 250, damping: 28 });
    const shine = useMotionValue(50);
    const onMove = useCallback((e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        rotX.set(-((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * intensity);
        rotY.set( ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) * intensity);
        shine.set(((e.clientX - r.left) / r.width) * 100);
    }, [intensity]);
    const onLeave = useCallback(() => { rotX.set(0); rotY.set(0); }, []);
    const shimmerBg = useTransform(shine, [0, 100],
        ['rgba(20,184,166,0)', 'rgba(20,184,166,0.10)']);
    return (
        <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d', perspective: 700 }}
            className={`relative ${className}`}>
            <motion.div style={{ background: shimmerBg }}
                className="absolute inset-0 rounded-2xl pointer-events-none z-10
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {children}
        </motion.div>
    );
}

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
    id: i, left: `${(i * 337) % 100}%`, top: `${(i * 271) % 100}%`,
    dur: 2.5 + (i % 4), delay: (i % 5) * 0.6, size: 2 + (i % 3),
    color: ['#2dd4bf','#67e8f9','#34d399','#a5f3fc','#5eead4'][i % 5],
}));

const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

export default function JuryDashboard({ assignments, scoredThisMonth, totalScores }) {
    const [hoveredCard, setHoveredCard] = useState(null);

    const stats = [
        {
            label: 'Karya Dinilai Bulan Ini', value: scoredThisMonth,
            icon: ClipboardCheck, grad: 'from-teal-400 to-cyan-500',
            shadow: 'shadow-teal-200', glow: 'rgba(45,212,191,0.25)',
            emoji: '📋',
        },
        {
            label: 'Total Penilaian Diberikan', value: totalScores,
            icon: Star, grad: 'from-cyan-400 to-teal-500',
            shadow: 'shadow-cyan-200', glow: 'rgba(103,232,249,0.25)',
            emoji: '⭐',
        },
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
    ];

    return (
        <JuryLayout header="Dastam dasboard">
            <Head title="Jury Dashboard" />
            <style>{styles}</style>

<<<<<<< HEAD
            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

                {/* ── Hero Banner ── */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        background: '#0e0e0e',
                        padding: '40px 40px',
                        marginBottom: 32,
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}>

                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#c9a84c' }} />
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px'
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Juri
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Dashboard <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Juri</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Pantau penugasan dan progres penilaian karya.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        👨‍⚖️
                    </motion.div>
                </motion.div>

                {/* ── Stat Cards ── */}
                <motion.div
                    initial="hidden" animate="show" variants={stagger}
                    className="kc-grid-2">
                    {statCards.map((s, i) => (
                        <motion.div key={i} variants={fadeUp} className="kc-stat-card">
                            {/* Decorative large number */}
                            <div className="kc-display" style={{
                                position: 'absolute', top: -8, right: 12,
                                fontSize: 72, fontWeight: 300, color: '#f5f1eb',
                                lineHeight: 1, userSelect: 'none', pointerEvents: 'none'
                            }}>{s.value}</div>

                            <div className="kc-stat-icon" style={{ marginBottom: 16 }}>
                                <s.icon size={16} />
                            </div>
                            <div className="kc-display" style={{ fontSize: 48, fontWeight: 300, color: '#1a1a1a', lineHeight: 1 }}>
                                {s.value}
                            </div>
                            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9a9a9a', marginTop: 8, fontWeight: 500 }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Event List ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Penugasan
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Event yang Anda Tangani
                            </h2>
                        </div>
                        {assignments.length > 0 && (
                            <div style={{
                                background: '#faf8f5', border: '1px solid #e8e4de',
                                fontSize: 11, fontWeight: 500, color: '#9a9a9a',
                                letterSpacing: '0.1em', textTransform: 'uppercase',
                                padding: '5px 14px',
                                fontFamily: "'DM Sans', sans-serif",
                            }}>
                                {assignments.length} event
                            </div>
                        )}
                    </div>

                    {assignments.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', padding: '56px 24px' }}>
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                style={{ fontSize: 40, marginBottom: 12 }}>📋</motion.div>
                            <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>
                                Belum ada penugasan event.
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div initial="hidden" animate="show" variants={stagger}>
                            {assignments.map((a, i) => (
                                <motion.div key={a.id} variants={fadeUp} className="kc-event-row">
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>

                                        {/* Info */}
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <p style={{ fontSize: 14, fontWeight: 500, color: '#1a1a1a', marginBottom: 6 }}>
                                                {a.event.title}
                                            </p>
                                            {a.category && (
                                                <span className="kc-tag-small">
                                                    <Tag size={8} />
                                                    {a.category.name}
                                                </span>
                                            )}

                                            {/* Progress */}
                                            {a.progress && (
                                                <div style={{ marginTop: 12 }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                        <span style={{ fontSize: 10, color: '#9a9a9a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
                                                            Progres
                                                        </span>
                                                        <span style={{ fontSize: 11, color: '#4a4a4a', fontWeight: 500 }}>
                                                            {a.progress.scored_submissions}/{a.progress.total_submissions} karya
                                                            <span style={{ color: '#c9a84c', marginLeft: 4 }}>({a.progress.percentage}%)</span>
                                                        </span>
                                                    </div>
                                                    <div className="kc-progress-bar-track">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${a.progress.percentage}%` }}
                                                            transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.1 }}
                                                            style={{ height: '100%', background: '#c9a84c' }}
                                                        />
                                                    </div>
                                                    {a.progress.is_complete && (
                                                        <span className="kc-complete-badge">
                                                            ✓ Penilaian selesai
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* Button */}
                                        <Link
                                            href={route('jury.submissions.index', a.event.id)}
                                            className="kc-btn-nilai">
                                            <ChevronRight size={11} />
                                            Nilai
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </motion.div>

            </div>
        </JuryLayout>
=======
            {/* ── HERO BANNER ── */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-3xl mb-8
                           bg-gradient-to-br from-slate-900 via-teal-950 to-cyan-950
                           p-7 text-white shadow-2xl shadow-teal-950/40">

                {/* Grid */}
                <div className="absolute inset-0 opacity-[0.08]" style={{
                    backgroundImage: `linear-gradient(rgba(45,212,191,0.5) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(45,212,191,0.5) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }} />

                {/* Orbs */}
                <motion.div className="absolute w-72 h-72 rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, #2dd4bf 0%, transparent 70%)', top: '-20%', right: '-5%', opacity: 0.18 }}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
                <motion.div className="absolute w-48 h-48 rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, #67e8f9 0%, transparent 70%)', bottom: '-15%', left: '5%', opacity: 0.15 }}
                    animate={{ scale: [1.2, 1, 1.2] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />

                {/* Particles */}
                {PARTICLES.map(p => (
                    <motion.div key={p.id} className="absolute rounded-full pointer-events-none"
                        style={{ width: p.size, height: p.size, background: p.color, left: p.left, top: p.top }}
                        animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: p.dur, repeat: Infinity, delay: p.delay }} />
                ))}

                <div className="relative z-10 flex justify-between items-center gap-5">
                    <div>
                        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30
                                       text-teal-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
                            <Zap className="w-3 h-3 text-yellow-300" />
                            Panel Juri
                        </motion.div>
                        <motion.h1 initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                            className="text-2xl font-black text-white tracking-tight">
                            Dashboard Juri ⚖️
                        </motion.h1>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                            className="text-slate-300 text-sm mt-1">
                            Nilai karya peserta dengan adil dan profesional.
                        </motion.p>
                    </div>

                    {/* SVG Scale / Balance decoration */}
                    <motion.div
                        animate={{ rotate: [0, 5, -3, 0], y: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden sm:block shrink-0 text-6xl">
                        ⚖️
                    </motion.div>
                </div>
            </motion.div>

            {/* ── STAT CARDS ── */}
            <motion.div initial="hidden" animate="show" variants={stagger}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {stats.map((s, i) => (
                    <motion.div key={i} variants={fadeUp}>
                        <TiltCard className="group" intensity={14}>
                            <motion.div
                                onHoverStart={() => setHoveredCard(i)}
                                onHoverEnd={() => setHoveredCard(null)}
                                whileHover={{ y: -6 }}
                                className={`relative bg-white rounded-2xl p-6 shadow-lg ${s.shadow}
                                            border border-gray-100 flex items-center gap-5 overflow-hidden`}>

                                {/* Glow */}
                                <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                                    animate={{ opacity: hoveredCard === i ? 1 : 0 }}
                                    style={{ background: `radial-gradient(circle at 50% 50%, ${s.glow} 0%, transparent 70%)` }}
                                    transition={{ duration: 0.3 }} />

                                <motion.div
                                    whileHover={{ rotateY: 360 }}
                                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                    className={`w-14 h-14 bg-gradient-to-br ${s.grad} rounded-2xl
                                                flex items-center justify-center shadow-lg shrink-0`}>
                                    <s.icon size={24} className="text-white" />
                                </motion.div>

                                <div>
                                    <motion.p className="text-3xl font-black text-gray-800 tabular-nums"
                                        key={s.value}
                                        initial={{ scale: 1.3, color: '#0d9488' }}
                                        animate={{ scale: 1, color: '#1f2937' }}
                                        transition={{ duration: 0.4 }}>
                                        {s.value}
                                    </motion.p>
                                    <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
                                </div>

                                {/* Corner emoji */}
                                <motion.span
                                    animate={hoveredCard === i
                                        ? { opacity: 1, scale: 1, rotate: 10 }
                                        : { opacity: 0, scale: 0.6, rotate: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="absolute top-3 right-3 text-2xl pointer-events-none">
                                    {s.emoji}
                                </motion.span>

                                {/* Corner decoration */}
                                <div className={`absolute -bottom-4 -right-4 w-20 h-20
                                                 bg-gradient-to-br ${s.grad} opacity-5 rounded-full`} />
                            </motion.div>
                        </TiltCard>
                    </motion.div>
                ))}
            </motion.div>

            {/* ── EVENT LIST ── */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

                {/* Card Header */}
                <div className="relative overflow-hidden px-6 py-5 border-b border-gray-100
                                bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-500">
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                                          linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                        backgroundSize: '28px 28px',
                    }} />
                    <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <motion.div animate={{ rotate: [0, 10, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}
                                className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-white" />
                            </motion.div>
                            <div>
                                <h2 className="font-black text-white text-base">Event yang Anda Tangani</h2>
                                <p className="text-teal-200 text-xs">Klik tombol Nilai untuk mulai penilaian</p>
                            </div>
                        </div>
                        <motion.span animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2, repeat: Infinity }}
                            className="inline-flex items-center gap-1.5 bg-white/20 border border-white/30
                                       text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            {assignments.length} Event
                        </motion.span>
                    </div>
                </div>

                <div className="p-6">
                    {assignments.length === 0 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="flex flex-col items-center py-16 text-gray-400">
                            <motion.div animate={{ y: [0, -8, 0], rotate: [0, 5, -3, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="text-6xl mb-4">⚖️</motion.div>
                            <p className="font-semibold text-gray-500 mb-1">Belum Ada Penugasan</p>
                            <p className="text-sm text-gray-400">Admin belum menugaskan event untuk Anda.</p>
                        </motion.div>
                    ) : (
                        <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
                            {assignments.map((a, i) => (
                                <AssignmentCard key={a.id} assignment={a} index={i} />
                            ))}
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </JuryLayout>
    );
}

function AssignmentCard({ assignment: a, index }) {
    const [hovered, setHovered] = useState(false);
    const pct = a.progress?.percentage ?? 0;
    const isComplete = a.progress?.is_complete ?? false;

    return (
        <motion.div
            variants={fadeUp}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -3 }}
            className={`relative rounded-2xl border-2 overflow-hidden transition-all duration-300
                        ${hovered ? 'border-teal-200 shadow-lg shadow-teal-100' : 'border-gray-100 shadow-sm'}`}>

            {/* Top accent */}
            <div className={`h-1 w-full bg-gradient-to-r transition-all duration-500
                             ${isComplete
                                 ? 'from-emerald-400 to-teal-500'
                                 : 'from-teal-400 to-cyan-500'}`} />

            <div className="p-5 bg-white">
                <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-800 text-sm leading-tight">{a.event?.title}</p>
                        {a.category && (
                            <span className="inline-flex items-center gap-1 mt-1.5 text-xs
                                             bg-teal-50 text-teal-700 border border-teal-100
                                             px-2.5 py-0.5 rounded-full font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                                {a.category.name}
                            </span>
                        )}
                    </div>

                    <motion.div whileHover={{ scale: 1.05, y: -1 }} whileTap={{ scale: 0.96 }}>
                        <Link href={route('jury.submissions.index', a.event.id)}
                            className="flex items-center gap-1.5 bg-gradient-to-r from-teal-500
                                       to-cyan-500 text-white text-xs font-bold px-4 py-2.5
                                       rounded-xl shadow-md shadow-teal-200 hover:shadow-teal-300
                                       transition-all duration-200 shrink-0">
                            Nilai
                            <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                    </motion.div>
                </div>

                {/* Progress */}
                {a.progress && (
                    <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-2">
                            <span className="font-medium">Progres Penilaian</span>
                            <span className={`font-bold ${isComplete ? 'text-emerald-600' : 'text-teal-600'}`}>
                                {a.progress.scored_submissions}/{a.progress.total_submissions} karya
                                &nbsp;· {pct}%
                            </span>
                        </div>

                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                                className={`h-2.5 rounded-full bg-gradient-to-r
                                            ${isComplete
                                                ? 'from-emerald-400 to-teal-500'
                                                : 'from-teal-400 to-cyan-500'}`} />
                        </div>

                        <AnimatePresence>
                            {isComplete && (
                                <motion.p
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-1.5 text-xs text-emerald-600
                                               font-bold mt-2">
                                    <motion.span
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                        className="w-4 h-4 bg-emerald-500 rounded-full flex items-center
                                                   justify-center text-white text-[10px]">
                                        ✓
                                    </motion.span>
                                    Semua karya sudah dinilai! 🎉
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
    );
}