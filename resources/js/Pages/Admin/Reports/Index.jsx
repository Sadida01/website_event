import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart3, CalendarDays, CheckCircle2,
    Trophy, Users, UserCog, TrendingUp, MapPin
} from 'lucide-react';

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Stat Cards Grid ── */
  .kc-stat-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: #e8e4de;
    margin-bottom: 32px;
  }
  @media (max-width: 640px) {
    .kc-stat-grid { grid-template-columns: 1fr; }
  }

  .kc-stat-card {
    background: #fff;
    border: 1px solid transparent;
    padding: 28px 24px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.25s, transform 0.25s;
    cursor: default;
  }
  .kc-stat-card:hover { border-color: #c9a84c; transform: translateY(-3px); }
  .kc-stat-card::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: #c9a84c;
    transform: scaleX(0); transition: transform 0.25s;
    transform-origin: left;
  }
  .kc-stat-card:hover::after { transform: scaleX(1); }

  /* ── Table Panel ── */
  .kc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
  }
  .kc-panel-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 28px;
    border-bottom: 1px solid #e8e4de;
  }

  .kc-table { width: 100%; border-collapse: collapse; font-family: 'DM Sans', sans-serif; }
  .kc-table th {
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a;
    padding: 12px 20px; text-align: left;
    border-bottom: 1px solid #e8e4de; background: #faf8f5;
  }
  .kc-table td {
    padding: 16px 20px;
    border-bottom: 1px solid #f5f1eb;
    vertical-align: middle;
  }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  /* ── Status Badge ── */
  .kc-status {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; border: 1px solid;
    padding: 3px 10px;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

  .kc-status-draft    { color: #6b6b6b; border-color: #e8e4de; background: #faf8f5; }
  .kc-status-open     { color: #065f46; border-color: #6ee7b7; background: #ecfdf5; }
  .kc-status-closed   { color: #b45309; border-color: #fcd34d; background: #fffbeb; }
  .kc-status-ongoing  { color: #1d4ed8; border-color: #93c5fd; background: #eff6ff; }
  .kc-status-finished { color: #5b21b6; border-color: #c4b5fd; background: #f5f3ff; }

  /* ── Counter chip ── */
  .kc-counter {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; font-weight: 500; color: #1a1a1a;
  }
  .kc-counter-icon {
    width: 24px; height: 24px;
    background: #faf8f5; border: 1px solid #e8e4de;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  /* ── Leaderboard Button ── */
  .kc-btn-leaderboard {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 8px 16px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    text-decoration: none; white-space: nowrap;
  }
  .kc-btn-leaderboard:hover { background: #c9a84c; color: #1a1a1a; }

  /* ── Mobile Card ── */
  .kc-event-card {
    border: 1px solid #e8e4de;
    padding: 20px; background: #fff;
    transition: border-color 0.2s;
    margin-bottom: 1px;
  }
  .kc-event-card:hover { border-color: #c9a84c; }

  /* ── Empty State ── */
  .kc-empty { text-align: center; padding: 64px 24px; }
`;

/* ─── Animations ─────────────────────────────────────────────────────────── */
const stagger = { show: { transition: { staggerChildren: 0.07 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

/* ─── Status Config ──────────────────────────────────────────────────────── */
const STATUS_CFG = {
    draft:    { label: 'Draft',    cls: 'kc-status-draft',    dot: '#9a9a9a'  },
    open:     { label: 'Open',     cls: 'kc-status-open',     dot: '#10b981'  },
    closed:   { label: 'Closed',   cls: 'kc-status-closed',   dot: '#f59e0b'  },
    ongoing:  { label: 'Ongoing',  cls: 'kc-status-ongoing',  dot: '#3b82f6'  },
    finished: { label: 'Finished', cls: 'kc-status-finished', dot: '#8b5cf6'  },
};

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function ReportsIndex({ events }) {
    const totalActive   = events.filter(e => e.status === 'open').length;
    const totalFinished = events.filter(e => e.status === 'finished').length;

    const statCards = [
        { label: 'Total Event',    value: events.length, icon: CalendarDays, accent: '#6366f1' },
        { label: 'Event Aktif',    value: totalActive,   icon: TrendingUp,   accent: '#10b981' },
        { label: 'Event Selesai',  value: totalFinished, icon: CheckCircle2, accent: '#8b5cf6' },
    ];

    return (
        <AdminLayout header="Laporan & Statistik">
            <Head title="Laporan" />
            <style>{styles}</style>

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
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Laporan <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>& Statistik</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Pantau performa semua event dalam satu tampilan.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        📊
                    </motion.div>
                </motion.div>

                {/* ── Stat Cards ── */}
                <motion.div
                    initial="hidden" animate="show" variants={stagger}
                    className="kc-stat-grid">
                    {statCards.map((s, i) => (
                        <motion.div key={i} variants={fadeUp} className="kc-stat-card">
                            {/* Decorative large number */}
                            <div className="kc-display" style={{
                                position: 'absolute', top: -8, right: 12,
                                fontSize: 72, fontWeight: 300, color: '#f5f1eb',
                                lineHeight: 1, userSelect: 'none', pointerEvents: 'none'
                            }}>{s.value}</div>

                            <s.icon size={18} color={s.accent} style={{ marginBottom: 16 }} />
                            <div className="kc-display" style={{ fontSize: 48, fontWeight: 300, color: '#1a1a1a', lineHeight: 1 }}>
                                {s.value}
                            </div>
                            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9a9a9a', marginTop: 8, fontWeight: 500 }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Table Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Daftar
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Event & Statistik
                            </h2>
                        </div>
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                            {events.length} event
                        </span>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        {events.length === 0 ? <EmptyState /> : (
                            <table className="kc-table">
                                <thead>
                                    <tr>
                                        <th>Event</th>
                                        <th>Status</th>
                                        <th>Peserta</th>
                                        <th>Juri</th>
                                        <th>Periode</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {events.map((event, i) => (
                                            <EventRow key={event.id} event={event} index={i} />
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        )}
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px 0' }}>
                        {events.length === 0 ? <EmptyState /> : (
                            <AnimatePresence>
                                {events.map((event, i) => (
                                    <EventMobileCard key={event.id} event={event} index={i} />
                                ))}
                            </AnimatePresence>
                        )}
                    </div>

                </motion.div>
            </div>
        </AdminLayout>
    );
}

/* ─── Status Badge ───────────────────────────────────────────────────────── */
function StatusBadge({ status }) {
    const cfg = STATUS_CFG[status] ?? STATUS_CFG.draft;
    return (
        <span className={`kc-status ${cfg.cls}`}>
            <span className="kc-dot" style={{ background: cfg.dot }} />
            {cfg.label}
        </span>
    );
}

/* ─── Desktop Row ────────────────────────────────────────────────────────── */
function EventRow({ event, index }) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}>

            {/* Event */}
            <td style={{ maxWidth: 220 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a' }}>{event.title}</p>
                <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={10} />
                    {event.location ?? 'Lokasi belum ditentukan'}
                </p>
            </td>

            {/* Status */}
            <td><StatusBadge status={event.status} /></td>

            {/* Peserta */}
            <td>
                <span className="kc-counter">
                    <span className="kc-counter-icon">
                        <Users size={11} color="#6366f1" />
                    </span>
                    <span style={{ fontWeight: 500 }}>{event.registrations_count}</span>
                    {event.max_participants && (
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                            / {event.max_participants}
                        </span>
                    )}
                </span>
            </td>

            {/* Juri */}
            <td>
                <span className="kc-counter">
                    <span className="kc-counter-icon">
                        <UserCog size={11} color="#8b5cf6" />
                    </span>
                    <span style={{ fontWeight: 500 }}>{event.jury_assignments_count}</span>
                </span>
            </td>

            {/* Periode */}
            <td>
                <p style={{ fontSize: 12, color: '#4a4a4a', fontWeight: 300, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <CalendarDays size={11} color="#c9a84c" />
                    {event.event_start}
                </p>
                <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginTop: 3, paddingLeft: 16 }}>
                    s/d {event.event_end}
                </p>
            </td>

            {/* Aksi */}
            <td>
                <Link href={route('admin.reports.leaderboard', event.id)} className="kc-btn-leaderboard">
                    <Trophy size={11} />
                    Leaderboard
                </Link>
            </td>
        </motion.tr>
    );
}

/* ─── Mobile Card ────────────────────────────────────────────────────────── */
function EventMobileCard({ event, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="kc-event-card">

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {event.title}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={10} />
                        {event.location ?? 'Lokasi belum ditentukan'}
                    </p>
                </div>
                <StatusBadge status={event.status} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 14, alignItems: 'center' }}>
                <span className="kc-counter">
                    <span className="kc-counter-icon"><Users size={11} color="#6366f1" /></span>
                    <span style={{ fontWeight: 500 }}>{event.registrations_count}</span>
                    {event.max_participants && (
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>/ {event.max_participants}</span>
                    )}
                    <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>peserta</span>
                </span>
                <span className="kc-counter">
                    <span className="kc-counter-icon"><UserCog size={11} color="#8b5cf6" /></span>
                    <span style={{ fontWeight: 500 }}>{event.jury_assignments_count}</span>
                    <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>juri</span>
                </span>
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <CalendarDays size={11} color="#c9a84c" />
                    {event.event_start} – {event.event_end}
                </span>
            </div>

            <Link
                href={route('admin.reports.leaderboard', event.id)}
                className="kc-btn-leaderboard"
                style={{ width: '100%', justifyContent: 'center' }}>
                <Trophy size={11} />
                Lihat Leaderboard
            </Link>
        </motion.div>
    );
}

/* ─── Empty State ────────────────────────────────────────────────────────── */
function EmptyState() {
    return (
        <div className="kc-empty">
            <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ fontSize: 40, marginBottom: 12 }}>
                📭
            </motion.div>
            <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                Belum ada event.
            </p>
        </div>
    );
}