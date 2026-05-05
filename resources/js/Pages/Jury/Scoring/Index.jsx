import JuryLayout from '@/Layouts/JuryLayout';
<<<<<<< HEAD
import { Head, Link } from "@inertiajs/react";
import { motion } from 'framer-motion';
import { Tag, ChevronRight } from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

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
`;

const stagger = { show: { transition: { staggerChildren: 0.07 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};
=======
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import { ChevronRight, TrendingUp, Zap } from 'lucide-react';

/* ══ 3D TILT CARD ══ */
function TiltCard({ children, className = '', intensity = 10 }) {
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
    const shimmerBg = useTransform(shine, [0, 100], ['rgba(20,184,166,0)', 'rgba(20,184,166,0.08)']);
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

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
    id: i, left: `${(i * 337) % 100}%`, top: `${(i * 271) % 100}%`,
    dur: 2.5 + (i % 4), delay: (i % 5) * 0.6, size: 2 + (i % 3),
    color: ['#2dd4bf','#67e8f9','#34d399','#a5f3fc','#5eead4'][i % 5],
}));

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.06 } } };
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0

export default function Index({ assignments }) {
    return (
        <JuryLayout header="Penilaian Juri">
            <Head title="Penilaian Juri" />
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
                            Penilaian <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Karya</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Daftar event yang perlu dinilai.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        ⭐
                    </motion.div>
                </motion.div>

                {/* ── Event List Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Penugasan
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Event yang Perlu Dinilai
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
                                                {a.event?.title}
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
                                            href={route("jury.submissions.index", a.event.id)}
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
=======
            {/* ── HERO BANNER ── */}
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-3xl mb-8
                           bg-gradient-to-br from-slate-900 via-teal-950 to-cyan-950
                           p-7 text-white shadow-2xl shadow-teal-950/40">
                <div className="absolute inset-0 opacity-[0.08]" style={{
                    backgroundImage: `linear-gradient(rgba(45,212,191,0.5) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(45,212,191,0.5) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }} />
                <motion.div className="absolute w-64 h-64 rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, #2dd4bf 0%, transparent 70%)', top: '-20%', right: '-5%', opacity: 0.18 }}
                    animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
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
                            Event yang Perlu Dinilai 📋
                        </motion.h1>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                            className="text-slate-300 text-sm mt-1">
                            Pilih event untuk mulai memberikan penilaian karya.
                        </motion.p>
                    </div>
                    <motion.div animate={{ rotate: [0, 8, -4, 0], y: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden sm:block shrink-0 text-6xl">⚖️</motion.div>
                </div>
            </motion.div>

            {/* ── LIST CARD ── */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

                <div className="relative overflow-hidden px-6 py-5 border-b border-gray-100
                                bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-500">
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                                          linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                        backgroundSize: '28px 28px',
                    }} />
                    <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <motion.div animate={{ rotate: [0, 12, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}
                                className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-white" />
                            </motion.div>
                            <div>
                                <h2 className="font-black text-white text-base">Event Penugasan</h2>
                                <p className="text-teal-200 text-xs">Klik tombol Nilai untuk masuk ke halaman penilaian</p>
                            </div>
                        </div>
                        <motion.span animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}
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
                            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
                                className="text-6xl mb-4">⚖️</motion.div>
                            <p className="font-semibold text-gray-500 mb-1">Belum Ada Penugasan</p>
                            <p className="text-sm">Admin belum menugaskan event untuk Anda.</p>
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
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
        </JuryLayout>
    );
}

function AssignmentCard({ assignment: a, index }) {
    const [hovered, setHovered] = useState(false);
    const pct = a.progress?.percentage ?? 0;
    const isComplete = a.progress?.is_complete ?? false;

    return (
        <TiltCard className="group" intensity={8}>
            <motion.div
                variants={fadeUp}
                onHoverStart={() => setHovered(true)}
                onHoverEnd={() => setHovered(false)}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className={`relative rounded-2xl border-2 overflow-hidden transition-all duration-300 bg-white
                            ${hovered ? 'border-teal-200 shadow-lg shadow-teal-100' : 'border-gray-100 shadow-sm'}`}>

                <div className={`h-1 w-full bg-gradient-to-r transition-all duration-500
                                 ${isComplete ? 'from-emerald-400 to-teal-500' : 'from-teal-400 to-cyan-500'}`} />

                <div className="p-5">
                    <div className="flex justify-between items-start gap-4 mb-4">
                        <div className="flex-1 min-w-0">
                            {/* Hover emoji */}
                            <AnimatePresence>
                                {hovered && (
                                    <motion.span
                                        initial={{ opacity: 0, scale: 0.5, y: 4 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5 }}
                                        className="inline-block text-lg mb-1">
                                        ✨
                                    </motion.span>
                                )}
                            </AnimatePresence>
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

                        <motion.div whileHover={{ scale: 1.06, y: -1 }} whileTap={{ scale: 0.96 }}>
                            <Link href={route('jury.submissions.index', a.event.id)}
                                className="flex items-center gap-1.5 bg-gradient-to-r from-teal-500
                                           to-cyan-500 text-white text-xs font-bold px-4 py-2.5
                                           rounded-xl shadow-md shadow-teal-200 hover:shadow-teal-300
                                           transition-all duration-200 shrink-0">
                                Nilai <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </motion.div>
                    </div>

                    {a.progress && (
                        <div>
                            <div className="flex justify-between text-xs text-gray-400 mb-2">
                                <span className="font-medium">Progres Penilaian</span>
                                <span className={`font-bold ${isComplete ? 'text-emerald-600' : 'text-teal-600'}`}>
                                    {a.progress.scored_submissions}/{a.progress.total_submissions} · {pct}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                                    className={`h-2.5 rounded-full bg-gradient-to-r
                                                ${isComplete ? 'from-emerald-400 to-teal-500' : 'from-teal-400 to-cyan-500'}`} />
                            </div>
                            <AnimatePresence>
                                {isComplete && (
                                    <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-2">
                                        <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                                            className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[10px]">
                                            ✓
                                        </motion.span>
                                        Penilaian selesai! 🎉
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </motion.div>
        </TiltCard>
    );
}