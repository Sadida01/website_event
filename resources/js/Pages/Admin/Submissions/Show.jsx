import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FileImage, User, CalendarDays, Tag,
    Star, MessageSquare, ExternalLink,
    FileText, Video, ChevronLeft, BarChart3
} from 'lucide-react';

/* ══════════════════════════════════════════
   Shared style tokens  (mirrors Dashboard)
══════════════════════════════════════════ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Section Card ── */
  .kc-card { background: #fff; border: 1px solid #e8e4de; overflow: hidden; }
  .kc-card-header {
    display: flex; align-items: center; gap: 12px;
    padding: 18px 28px; border-bottom: 1px solid #e8e4de;
  }
  .kc-card-icon {
    width: 32px; height: 32px; border: 1px solid #e8e4de;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .kc-card-body { padding: 28px; }

  /* ── Status badge ── */
  .kc-status {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; padding: 4px 12px; border: 1px solid;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-status-dot { width: 5px; height: 5px; border-radius: 50%; }
  .kc-status-draft     { color: #9a9a9a; border-color: #e8e4de; background: #faf8f5; }
  .kc-status-submitted { color: #6366f1; border-color: #a5b4fc; background: rgba(99,102,241,0.06); }
  .kc-status-approved  { color: #10b981; border-color: #10b981; background: rgba(16,185,129,0.07); }
  .kc-status-rejected  { color: #ef4444; border-color: #ef4444; background: rgba(239,68,68,0.07); }
  .kc-dot-draft     { background: #9a9a9a; }
  .kc-dot-submitted { background: #6366f1; }
  .kc-dot-approved  { background: #10b981; }
  .kc-dot-rejected  { background: #ef4444; }

  /* ── Meta chip ── */
  .kc-chip {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'DM Sans', sans-serif; font-size: 10px; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    border: 1px solid #e8e4de; padding: 4px 12px; color: #4a4a4a; background: #faf8f5;
  }

  /* ── File link button ── */
  .kc-file-btn {
    display: inline-flex; align-items: center; gap: 7px;
    font-family: 'DM Sans', sans-serif; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    border: 1px solid #e8e4de; padding: 8px 16px; color: #4a4a4a; background: #fff;
    text-decoration: none; transition: all 0.2s; cursor: pointer;
  }
  .kc-file-btn:hover { border-color: #c9a84c; color: #1a1a1a; }
  .kc-file-btn-video { border-color: #fca5a5; color: #ef4444; }
  .kc-file-btn-video:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  /* ── Score summary box ── */
  .kc-score-summary {
    display: flex; align-items: center; gap: 20px;
    padding: 20px 24px; border: 1px solid #e8e4de; background: #faf8f5; margin-bottom: 28px;
  }
  .kc-score-big {
    font-family: 'Cormorant Garamond', serif;
    font-size: 52px; font-weight: 300; color: #1a1a1a; line-height: 1;
    border-right: 1px solid #e8e4de; padding-right: 20px; flex-shrink: 0;
  }
  .kc-score-big span {
    font-size: 16px; font-family: 'DM Sans', sans-serif;
    font-weight: 300; color: #9a9a9a; display: block; margin-top: 4px;
  }

  /* ── Kriteria block ── */
  .kc-kriteria { border: 1px solid #e8e4de; margin-bottom: 1px; overflow: hidden; }
  .kc-kriteria-header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 14px 20px; background: #faf8f5; border-bottom: 1px solid #e8e4de;
  }
  .kc-progress-track {
    height: 2px; background: #e8e4de; overflow: hidden;
  }
  .kc-progress-fill {
    height: 2px; background: #c9a84c;
  }

  /* ── Jury score row ── */
  .kc-jury-row {
    display: flex; align-items: flex-start; gap: 12px;
    padding: 12px 20px; border-bottom: 1px solid #f5f1eb; font-family: 'DM Sans', sans-serif;
  }
  .kc-jury-row:last-child { border-bottom: none; }
  .kc-jury-avatar {
    width: 28px; height: 28px; background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; font-size: 11px; font-weight: 500; flex-shrink: 0;
  }
  .kc-jury-score {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 300; color: #1a1a1a; flex-shrink: 0; line-height: 1;
  }
  .kc-jury-comment {
    font-size: 11px; color: #9a9a9a; font-weight: 300; font-style: italic; margin-top: 2px;
  }

  /* ── Back button ── */
  .kc-btn-back {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    border: 1px solid #e8e4de; padding: 10px 20px; color: #6b6b6b; background: #fff;
    text-decoration: none; transition: all 0.2s;
  }
  .kc-btn-back:hover { border-color: #1a1a1a; color: #1a1a1a; }

  /* ── Photo ── */
  .kc-photo {
    width: 100%; max-width: 220px; height: 160px; object-fit: cover;
    border: 1px solid #e8e4de; flex-shrink: 0;
    transition: opacity 0.2s;
  }
  .kc-photo:hover { opacity: 0.88; }
`;

const STATUS_CFG = {
    draft:     { label: 'Draft',     cls: 'kc-status-draft',     dot: 'kc-dot-draft'     },
    submitted: { label: 'Dikirim',   cls: 'kc-status-submitted', dot: 'kc-dot-submitted' },
    approved:  { label: 'Disetujui', cls: 'kc-status-approved',  dot: 'kc-dot-approved'  },
    rejected:  { label: 'Ditolak',   cls: 'kc-status-rejected',  dot: 'kc-dot-rejected'  },
};

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/* ══════════════════════════════════════════
   Status Badge
══════════════════════════════════════════ */
function StatusBadge({ status }) {
    const cfg = STATUS_CFG[status] ?? STATUS_CFG.draft;
    return (
        <span className={`kc-status ${cfg.cls}`}>
            <span className={`kc-status-dot ${cfg.dot}`} />
            {cfg.label}
        </span>
    );
}

/* ══════════════════════════════════════════
   Section Card wrapper
══════════════════════════════════════════ */
function SectionCard({ icon: Icon, iconColor, label, title, children, delay = 0 }) {
    return (
        <motion.div
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ delay }}
            className="kc-card">
            <div className="kc-card-header">
                <div className="kc-card-icon">
                    <Icon size={14} color={iconColor} />
                </div>
                <div>
                    <span style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: iconColor, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>
                        {label}
                    </span>
                    <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 1 }}>
                        {title}
                    </h2>
                </div>
            </div>
            <div className="kc-card-body">{children}</div>
        </motion.div>
    );
}

/* ══════════════════════════════════════════
   Page Component
══════════════════════════════════════════ */
export default function SubmissionsShow({ submission }) {
    const reg    = submission.registration;
    const scores = submission.scores ?? [];

    const byKriteria = scores.reduce((acc, s) => {
        const name = s.criteria?.name ?? 'Lainnya';
        if (!acc[name]) acc[name] = [];
        acc[name].push(s);
        return acc;
    }, {});

    const totalAvg = Object.keys(byKriteria).length > 0
        ? (Object.entries(byKriteria).reduce((sum, [, list]) => {
            return sum + list.reduce((a, b) => a + b.score, 0) / list.length;
        }, 0) / Object.keys(byKriteria).length).toFixed(1)
        : null;

    return (
        <AdminLayout header="Detail Karya">
            <Head title="Detail Karya" />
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
                    {/* Gold left accent */}
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#c9a84c' }} />
                    {/* Grain */}
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Detail Karya
                        </span>
                        <h1 className="kc-display" style={{
                            fontSize: 36, fontWeight: 300, color: '#fff', lineHeight: 1.1,
                            letterSpacing: '-0.02em', margin: '8px 0 6px',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '60vw',
                        }}>
                            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>{submission.title}</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            oleh <strong style={{ color: '#9a9a9a', fontWeight: 400 }}>{submission.user.name}</strong>
                            {' '}— {reg?.event?.title}
                        </p>
                    </div>

                    <div className="hidden md:block" style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
                        <StatusBadge status={submission.status} />
                    </div>
                </motion.div>

                <div style={{ maxWidth: 900, display: 'flex', flexDirection: 'column', gap: 1 }}>

                    {/* ── Informasi Karya ── */}
                    <SectionCard
                        icon={FileImage} iconColor="#8b5cf6" label="Berkas"
                        title="Informasi Karya" delay={0.1}>

                        <div style={{ display: 'flex', flexDirection: 'row', gap: 28, flexWrap: 'wrap' }}>
                            {/* Photo */}
                            {submission.photo_url && (
                                <a href={`/storage/${submission.photo_url}`} target="_blank" rel="noreferrer" style={{ flexShrink: 0 }}>
                                    <img src={`/storage/${submission.photo_url}`} alt="Foto karya" className="kc-photo" />
                                </a>
                            )}

                            <div style={{ flex: 1, minWidth: 0 }}>
                                {/* Meta chips */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                                    <span className="kc-chip"><User size={10} /> {submission.user.name}</span>
                                    <span className="kc-chip"><CalendarDays size={10} /> {reg?.event?.title}</span>
                                    <span className="kc-chip"><Tag size={10} /> {reg?.category?.name}</span>
                                    <div className="md:hidden" style={{ marginTop: 2 }}>
                                        <StatusBadge status={submission.status} />
                                    </div>
                                </div>

                                {/* Description */}
                                {submission.description && (
                                    <p style={{ fontSize: 13, color: '#4a4a4a', fontWeight: 300, lineHeight: 1.75, marginBottom: 20 }}>
                                        {submission.description}
                                    </p>
                                )}

                                {/* File links */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {submission.design_file && (
                                        <a href={`/storage/${submission.design_file}`} target="_blank" rel="noreferrer" className="kc-file-btn">
                                            <FileText size={11} />
                                            File Desain
                                            <ExternalLink size={10} />
                                        </a>
                                    )}
                                    {submission.video_url && (
                                        <a href={submission.video_url} target="_blank" rel="noreferrer" className="kc-file-btn kc-file-btn-video">
                                            <Video size={11} />
                                            Lihat Video
                                            <ExternalLink size={10} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </SectionCard>

                    {/* ── Rekapitulasi Skor ── */}
                    <SectionCard
                        icon={BarChart3} iconColor="#c9a84c" label="Juri"
                        title={`Rekapitulasi Penilaian (${scores.length} penilaian)`} delay={0.18}>

                        {/* Overall average */}
                        {totalAvg && (
                            <div className="kc-score-summary">
                                <div className="kc-score-big">
                                    {totalAvg}
                                    <span>rata-rata</span>
                                </div>
                                <div>
                                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 4 }}>
                                        Rata-rata Keseluruhan
                                    </p>
                                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                                        Dari {Object.keys(byKriteria).length} kriteria penilaian
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Empty state */}
                        {Object.keys(byKriteria).length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '48px 0' }}>
                                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: 36, marginBottom: 12 }}>⭐</motion.div>
                                <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>Belum ada penilaian dari juri.</p>
                            </div>
                        ) : (
                            <div>
                                {Object.entries(byKriteria).map(([kriteria, list]) => {
                                    const avg = (list.reduce((a, b) => a + b.score, 0) / list.length).toFixed(1);
                                    const pct = Math.min((parseFloat(avg) / 100) * 100, 100);
                                    return (
                                        <div key={kriteria} className="kc-kriteria">
                                            {/* Kriteria header */}
                                            <div className="kc-kriteria-header">
                                                <span style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', display: 'flex', alignItems: 'center', gap: 7, fontFamily: "'DM Sans', sans-serif" }}>
                                                    <Star size={11} color="#c9a84c" fill="#c9a84c" />
                                                    {kriteria}
                                                </span>
                                                <span className="kc-display" style={{ fontSize: 22, fontWeight: 300, color: '#1a1a1a' }}>
                                                    {avg} <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>/ 100</span>
                                                </span>
                                            </div>

                                            {/* Progress bar */}
                                            <div className="kc-progress-track">
                                                <motion.div
                                                    className="kc-progress-fill"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${pct}%` }}
                                                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
                                                />
                                            </div>

                                            {/* Per-jury rows */}
                                            {list.map((s, i) => (
                                                <div key={i} className="kc-jury-row">
                                                    <div className="kc-jury-avatar">
                                                        {s.jury?.name?.charAt(0).toUpperCase() ?? 'J'}
                                                    </div>
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <p style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
                                                            {s.jury?.name ?? 'Juri'}
                                                        </p>
                                                        {s.comment && (
                                                            <p className="kc-jury-comment">
                                                                <MessageSquare size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                                                                {s.comment}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <span className="kc-jury-score">{s.score}</span>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </SectionCard>

                    {/* ── Back Button ── */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                        style={{ paddingTop: 8 }}>
                        <Link href={route('admin.submissions.index')} className="kc-btn-back">
                            <ChevronLeft size={13} />
                            Kembali ke Daftar Karya
                        </Link>
                    </motion.div>

                </div>
            </div>
        </AdminLayout>
    );
}