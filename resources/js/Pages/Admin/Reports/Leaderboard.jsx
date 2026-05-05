import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
    Trophy, UserCog, Star, Download,
    BarChart3, Tag, ChevronDown, Medal, Users
} from 'lucide-react';

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Stat Grid ── */
  .kc-stat-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px; background: #e8e4de;
    margin-bottom: 32px;
  }
  @media (max-width: 768px) { .kc-stat-grid { grid-template-columns: repeat(2, 1fr); } }

  .kc-stat-card {
    background: #fff; padding: 24px 20px;
    position: relative; overflow: hidden;
    transition: border-color 0.25s, transform 0.25s;
    cursor: default; border: 1px solid transparent;
  }
  .kc-stat-card:hover { border-color: #c9a84c; transform: translateY(-3px); }
  .kc-stat-card::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: #c9a84c;
    transform: scaleX(0); transition: transform 0.25s; transform-origin: left;
  }
  .kc-stat-card:hover::after { transform: scaleX(1); }

  /* ── Category Tabs ── */
  .kc-tab {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase;
    font-weight: 500; border: 1px solid #e8e4de;
    padding: 8px 18px; cursor: pointer;
    transition: all 0.2s; border-radius: 0; background: #fff; color: #6b6b6b;
  }
  .kc-tab:hover { border-color: #c9a84c; color: #1a1a1a; }
  .kc-tab-active { background: #1a1a1a; color: #c9a84c; border-color: #1a1a1a; }

  .kc-tab-count {
    display: inline-flex; align-items: center; justify-content: center;
    width: 18px; height: 18px;
    font-size: 9px; font-weight: 500;
    background: rgba(201,168,76,0.15); color: #c9a84c;
  }
  .kc-tab-active .kc-tab-count { background: rgba(201,168,76,0.25); }

  /* ── Category Panel ── */
  .kc-cat-header {
    display: flex; align-items: center; justify-content: space-between;
    padding-bottom: 16px; border-bottom: 1px solid #e8e4de;
    margin-bottom: 24px;
  }
  .kc-cat-icon {
    width: 36px; height: 36px; background: #1a1a1a;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }

  /* ── Export Button ── */
  .kc-btn-export {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 7px;
    background: #c9a84c; color: #1a1a1a;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 9px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0; text-decoration: none;
  }
  .kc-btn-export:hover { background: #b8963e; }

  /* ── Podium ── */
  .kc-podium-wrap {
    background: #0e0e0e;
    border: 1px solid #2a2a2a;
    padding: 40px 32px 0;
    margin-bottom: 24px;
    position: relative; overflow: hidden;
  }
  .kc-podium-wrap::before {
    content: '';
    position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: #c9a84c;
  }

  /* ── Table Panel ── */
  .kc-table-panel {
    border: 1px solid #e8e4de;
    overflow: hidden; margin-bottom: 32px;
  }
  .kc-table-thead {
    display: grid; grid-template-columns: 48px 1fr 1fr repeat(3, 80px) 72px;
    align-items: center;
    background: #1a1a1a;
    padding: 10px 20px;
    gap: 8px;
  }
  .kc-th {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase;
    font-weight: 500; color: #c9a84c;
  }
  .kc-th-center { text-align: center; }

  .kc-table-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 20px;
    background: #faf8f5; border-top: 1px solid #e8e4de;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; color: #9a9a9a; font-weight: 300;
  }

  /* ── Row ── */
  .kc-lb-row {
    display: grid; grid-template-columns: 48px 1fr 1fr repeat(3, 80px) 72px;
    align-items: center; padding: 14px 20px; gap: 8px;
    border-bottom: 1px solid #f5f1eb;
    cursor: pointer; transition: background 0.15s;
    background: #fff;
  }
  .kc-lb-row:last-child { border-bottom: none; }
  .kc-lb-row:hover { background: #faf8f5; }
  .kc-lb-row-gold   { background: #fffdf5; }
  .kc-lb-row-silver { background: #fafafa; }
  .kc-lb-row-bronze { background: #fff9f5; }
  .kc-lb-row-gold:hover   { background: #fff8e0; }
  .kc-lb-row-silver:hover { background: #f5f5f5; }
  .kc-lb-row-bronze:hover { background: #fff4ed; }

  /* ── Avatar ── */
  .kc-lb-avatar {
    width: 32px; height: 32px; background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; font-size: 12px; font-weight: 500;
    font-family: 'DM Sans', sans-serif; flex-shrink: 0;
  }

  /* ── Rank badge ── */
  .kc-rank-badge {
    width: 28px; height: 28px; background: #faf8f5;
    border: 1px solid #e8e4de;
    display: flex; align-items: center; justify-content: center;
    font-family: 'DM Sans', sans-serif;
    font-size: 10px; font-weight: 500; color: #6b6b6b;
  }

  /* ── Score ── */
  .kc-score-gold   { color: #b45309; }
  .kc-score-silver { color: #6b6b6b; }
  .kc-score-bronze { color: #c2410c; }
  .kc-score-normal { color: #1a1a1a; }

  /* ── Expanded breakdown ── */
  .kc-breakdown {
    background: #faf8f5; border-top: 1px dashed #e8e4de;
    padding: 20px;
    overflow: hidden;
  }
  .kc-criteria-card {
    background: #fff; border: 1px solid #e8e4de;
    padding: 14px 16px;
  }
  .kc-bar-track {
    width: 100%; height: 3px; background: #f0ece5; margin: 8px 0 4px;
  }
  .kc-bar-fill { height: 3px; background: #c9a84c; }

  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ─── Animations ─────────────────────────────────────────────────────────── */
const stagger = { show: { transition: { staggerChildren: 0.07 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

/* ─── Podium config ──────────────────────────────────────────────────────── */
const MEDAL_CFG = [
    { emoji: '🥇', barH: 128, color: '#c9a84c', textColor: '#1a1a1a' },
    { emoji: '🥈', barH: 96,  color: '#9a9a9a', textColor: '#fff'    },
    { emoji: '🥉', barH: 72,  color: '#c2410c', textColor: '#fff'    },
];

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function Leaderboard({ event, leaderboard, criteria, jury_count }) {

    const grouped = leaderboard.reduce((acc, item) => {
        const key = item.category?.name ?? 'Umum';
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {});

    Object.keys(grouped).forEach(key => {
        grouped[key].sort((a, b) => b.final_score - a.final_score);
    });

    const categoryNames = Object.keys(grouped);
    const [activeTab, setActiveTab] = useState(categoryNames[0] ?? null);

    const statCards = [
        { label: 'Total Karya',        value: leaderboard.length,   icon: BarChart3, accent: '#6366f1' },
        { label: 'Total Kategori',     value: categoryNames.length, icon: Tag,       accent: '#8b5cf6' },
        { label: 'Jumlah Juri',        value: jury_count,           icon: UserCog,   accent: '#10b981' },
        { label: 'Kriteria Penilaian', value: criteria.length,      icon: Star,      accent: '#c9a84c' },
    ];

    return (
        <AdminLayout header={`Leaderboard: ${event.title}`}>
            <Head title="Leaderboard" />
            <style>{styles}</style>

            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

                {/* ── Hero Banner ── */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        background: '#0e0e0e', padding: '40px 40px', marginBottom: 32,
                        position: 'relative', overflow: 'hidden',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    }}>

                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#c9a84c' }} />
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px'
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Leaderboard Event
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Papan <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Peringkat</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, maxWidth: 440, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {event.title}
                        </p>
                        {/* Category chips */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                            {categoryNames.map(name => (
                                <span key={name} style={{
                                    fontFamily: "'DM Sans', sans-serif",
                                    fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase',
                                    fontWeight: 500, color: '#c9a84c',
                                    border: '1px solid rgba(201,168,76,0.35)',
                                    background: 'rgba(201,168,76,0.08)',
                                    padding: '3px 10px',
                                }}>
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        🏆
                    </motion.div>
                </motion.div>

                {/* ── Stat Cards ── */}
                <motion.div
                    initial="hidden" animate="show" variants={stagger}
                    className="kc-stat-grid">
                    {statCards.map((s, i) => (
                        <motion.div key={i} variants={fadeUp} className="kc-stat-card">
                            <div className="kc-display" style={{
                                position: 'absolute', top: -8, right: 12,
                                fontSize: 64, fontWeight: 300, color: '#f5f1eb',
                                lineHeight: 1, userSelect: 'none', pointerEvents: 'none'
                            }}>{s.value}</div>
                            <s.icon size={16} color={s.accent} style={{ marginBottom: 14 }} />
                            <div className="kc-display" style={{ fontSize: 44, fontWeight: 300, color: '#1a1a1a', lineHeight: 1 }}>
                                {s.value}
                            </div>
                            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9a9a9a', marginTop: 6, fontWeight: 500 }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Category Tabs ── */}
                {categoryNames.length > 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: 1, background: '#e8e4de', marginBottom: 32 }}>
                        {categoryNames.map(name => (
                            <button
                                key={name}
                                onClick={() => setActiveTab(name)}
                                className={`kc-tab ${activeTab === name ? 'kc-tab-active' : ''}`}>
                                <Tag size={10} />
                                {name}
                                <span className="kc-tab-count">{grouped[name].length}</span>
                            </button>
                        ))}
                    </motion.div>
                )}

                {/* ── Per-Category Leaderboard ── */}
                <AnimatePresence mode="wait">
                    {categoryNames.map((catName, catIdx) => {
                        if (catName !== activeTab && categoryNames.length > 1) return null;
                        const items = grouped[catName];

                        return (
                            <motion.div
                                key={catName}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.35 }}>

                                {/* Category header */}
                                <div className="kc-cat-header">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                        <div className="kc-cat-icon">
                                            <Medal size={16} color="#c9a84c" />
                                        </div>
                                        <div>
                                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                                ✦ Kategori
                                            </span>
                                            <h2 className="kc-display" style={{ fontSize: 26, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                                {catName}
                                            </h2>
                                            <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                                                {items.length} peserta · {criteria.length} kriteria penilaian
                                            </p>
                                        </div>
                                    </div>
                                    <a href={route('admin.reports.export', event.id)} className="kc-btn-export">
                                        <Download size={12} />
                                        Export Excel
                                    </a>
                                </div>

                                {/* Podium */}
                                {items.length >= 3 && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.97 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.1 }}
                                        className="kc-podium-wrap">

                                        <div style={{
                                            position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none',
                                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                                            backgroundSize: '200px'
                                        }} />

                                        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', marginBottom: 24 }}>
                                            <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                                ✦ Podium — {catName}
                                            </span>
                                        </div>

                                        {/* Podium bars: 2nd | 1st | 3rd */}
                                        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 24 }}>
                                            {[1, 0, 2].map(rank => {
                                                const cfg  = MEDAL_CFG[rank];
                                                const item = items[rank];
                                                if (!item) return null;
                                                return (
                                                    <motion.div
                                                        key={rank}
                                                        initial={{ opacity: 0, y: 30 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.15 + rank * 0.08 }}
                                                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 120 }}>

                                                        {/* Emoji + name */}
                                                        <motion.div
                                                            animate={rank === 0 ? { y: [0, -6, 0] } : {}}
                                                            transition={{ duration: 3, repeat: Infinity }}
                                                            style={{ fontSize: 36, marginBottom: 6 }}>
                                                            {cfg.emoji}
                                                        </motion.div>
                                                        <p style={{ fontSize: 11, fontWeight: rank === 0 ? 500 : 400, color: '#fff', textAlign: 'center', marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>
                                                            {item.user.name}
                                                        </p>
                                                        <p style={{ fontSize: 10, color: '#5a5a5a', fontWeight: 300, textAlign: 'center', marginBottom: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%', fontFamily: "'DM Sans', sans-serif" }}>
                                                            {item.title}
                                                        </p>

                                                        {/* Bar */}
                                                        <div style={{
                                                            width: '100%', height: cfg.barH,
                                                            background: cfg.color,
                                                            display: 'flex', flexDirection: 'column',
                                                            alignItems: 'center', justifyContent: 'flex-start',
                                                            paddingTop: 10,
                                                        }}>
                                                            <span className="kc-display" style={{ fontSize: 28, fontWeight: 400, color: cfg.textColor, lineHeight: 1 }}>
                                                                {item.final_score}
                                                            </span>
                                                            <span style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: cfg.textColor, opacity: 0.7, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>
                                                                poin
                                                            </span>
                                                        </div>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Full Table */}
                                <div className="kc-table-panel">
                                    {/* Table head */}
                                    <div className="kc-table-thead hidden md:grid">
                                        <span className="kc-th kc-th-center">#</span>
                                        <span className="kc-th">Peserta</span>
                                        <span className="kc-th">Karya</span>
                                        {criteria.slice(0, 3).map(c => (
                                            <span key={c.id} className="kc-th kc-th-center" title={c.name} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {c.name.split(' ')[0]}
                                            </span>
                                        ))}
                                        <span className="kc-th kc-th-center">Skor</span>
                                    </div>

                                    {/* Rows */}
                                    <AnimatePresence>
                                        {items.map((item, idx) => (
                                            <LeaderboardRow
                                                key={item.id}
                                                item={item}
                                                idx={idx}
                                                criteria={criteria}
                                            />
                                        ))}
                                    </AnimatePresence>

                                    {/* Footer */}
                                    <div className="kc-table-footer">
                                        <span>Total {items.length} peserta di kategori <strong style={{ color: '#1a1a1a' }}>{catName}</strong></span>
                                        <span>Rata-rata: <strong style={{ color: '#c9a84c' }}>
                                            {(items.reduce((s, i) => s + i.final_score, 0) / items.length).toFixed(2)}
                                        </strong></span>
                                    </div>
                                </div>

                            </motion.div>
                        );
                    })}
                </AnimatePresence>

            </div>
        </AdminLayout>
    );
}

/* ─── Leaderboard Row ────────────────────────────────────────────────────── */
function LeaderboardRow({ item, idx, criteria }) {
    const [expanded, setExpanded] = useState(false);

    const medals    = ['🥇', '🥈', '🥉'];
    const isTop3    = idx < 3;
    const rowCls    = idx === 0 ? 'kc-lb-row kc-lb-row-gold'
                    : idx === 1 ? 'kc-lb-row kc-lb-row-silver'
                    : idx === 2 ? 'kc-lb-row kc-lb-row-bronze'
                    : 'kc-lb-row';
    const scoreCls  = idx === 0 ? 'kc-score-gold'
                    : idx === 1 ? 'kc-score-silver'
                    : idx === 2 ? 'kc-score-bronze'
                    : 'kc-score-normal';

    return (
        <>
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`${rowCls} hidden md:grid`}
                onClick={() => setExpanded(!expanded)}>

                {/* Rank */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    {isTop3
                        ? <span style={{ fontSize: 20 }}>{medals[idx]}</span>
                        : <span className="kc-rank-badge">{idx + 1}</span>}
                </div>

                {/* Peserta */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="kc-lb-avatar">{item.user.name.charAt(0).toUpperCase()}</div>
                    <span style={{ fontSize: 12, fontWeight: isTop3 ? 500 : 400, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.user.name}
                    </span>
                </div>

                {/* Karya */}
                <div style={{ overflow: 'hidden' }}>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                    </p>
                </div>

                {/* Skor kriteria (3 pertama) */}
                {criteria.slice(0, 3).map(c => (
                    <div key={c.id} style={{ textAlign: 'center' }}>
                        <span style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 400 }}>
                            {item.score_per_criteria?.[c.name] ?? '—'}
                        </span>
                    </div>
                ))}

                {/* Final score + toggle */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <span className={`kc-display ${scoreCls}`} style={{ fontSize: 24, fontWeight: 400, lineHeight: 1 }}>
                        {item.final_score}
                    </span>
                    <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown size={14} color="#c0bbb4" />
                    </motion.div>
                </div>
            </motion.div>

            {/* Mobile Row */}
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`${rowCls} md:hidden`}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                onClick={() => setExpanded(!expanded)}>
                <div style={{ flexShrink: 0 }}>
                    {isTop3
                        ? <span style={{ fontSize: 20 }}>{medals[idx]}</span>
                        : <span className="kc-rank-badge">{idx + 1}</span>}
                </div>
                <div className="kc-lb-avatar">{item.user.name.charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.user.name}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                    </p>
                </div>
                <span className={`kc-display ${scoreCls}`} style={{ fontSize: 22, fontWeight: 400, lineHeight: 1, flexShrink: 0 }}>
                    {item.final_score}
                </span>
            </motion.div>

            {/* Expanded Breakdown */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="kc-breakdown">
                        <p style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9a9a9a', fontWeight: 500, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>
                            Breakdown Nilai per Kriteria
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8 }}>
                            {criteria.map(c => {
                                const score = item.score_per_criteria?.[c.name] ?? null;
                                const pct   = score !== null ? (score / c.max_score) * 100 : 0;
                                return (
                                    <div key={c.id} className="kc-criteria-card">
                                        <p style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9a9a9a', fontWeight: 500, fontFamily: "'DM Sans', sans-serif", marginBottom: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {c.name}
                                        </p>
                                        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 2 }}>
                                            <span className="kc-display" style={{ fontSize: 28, fontWeight: 400, color: '#c9a84c', lineHeight: 1 }}>
                                                {score ?? '—'}
                                            </span>
                                            <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                                / {c.max_score}
                                            </span>
                                        </div>
                                        <div className="kc-bar-track">
                                            <motion.div
                                                className="kc-bar-fill"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${pct}%` }}
                                                transition={{ duration: 0.6, ease: 'easeOut' }}
                                            />
                                        </div>
                                        <p style={{ fontSize: 10, color: '#c0bbb4', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                            Bobot: {c.weight}× · {pct.toFixed(0)}%
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}