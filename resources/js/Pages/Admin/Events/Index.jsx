import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CalendarDays, Users, PlusCircle, Pencil,
    Trophy, UserCog, Trash2, ChevronLeft,
    ChevronRight, ShieldCheck, Sparkles, LayoutList
} from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-ev * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  .kc-panel { background: #fff; border: 1px solid #e8e4de; overflow: hidden; }

  .kc-panel-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 28px; border-bottom: 1px solid #e8e4de;
  }

  .kc-table { width: 100%; border-collapse: collapse; font-family: 'DM Sans', sans-serif; }
  .kc-table th {
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a; padding: 12px 20px;
    text-align: left; border-bottom: 1px solid #e8e4de; background: #faf8f5;
  }
  .kc-table td { padding: 18px 20px; border-bottom: 1px solid #f5f1eb; vertical-align: middle; }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  .kc-btn-create {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
    background: #c9a84c; color: #1a1a1a;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 11px 20px; border: none; cursor: pointer;
    transition: background 0.2s; text-decoration: none; flex-shrink: 0;
  }
  .kc-btn-create:hover { background: #b8943e; }

  .kc-tag {
    display: inline-block; font-size: 9px; letter-spacing: 0.14em;
    text-transform: uppercase; font-weight: 500; color: #6b6b6b;
    border: 1px solid #e8e4de; padding: 3px 10px; background: #faf8f5;
    font-family: 'DM Sans', sans-serif;
  }

  .kc-status-select {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 5px 10px; border: 1px solid; cursor: pointer;
  }
  .kc-status-select select {
    background: transparent; border: 0; outline: none;
    cursor: pointer; font-weight: 500; font-size: 9px;
    letter-spacing: 0.12em; text-transform: uppercase;
    appearance: none; padding-right: 2px;
    font-family: 'DM Sans', sans-serif;
  }

  .kc-action-link {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 9px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 6px 12px; text-decoration: none; border: 1px solid;
    transition: all 0.18s; cursor: pointer; background: transparent;
  }

  .kc-action-edit   { color: #6366f1; border-color: #e0e0fb; }
  .kc-action-edit:hover   { background: #6366f1; color: #fff; border-color: #6366f1; }
  .kc-action-board  { color: #10b981; border-color: #d1fae5; }
  .kc-action-board:hover  { background: #10b981; color: #fff; border-color: #10b981; }
  .kc-action-jury   { color: #8b5cf6; border-color: #ede9fe; }
  .kc-action-jury:hover   { background: #8b5cf6; color: #fff; border-color: #8b5cf6; }
  .kc-action-delete { color: #ef4444; border-color: #fee2e2; }
  .kc-action-delete:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  .kc-mobile-card {
    border: 1px solid #e8e4de; padding: 20px; background: #fff;
    transition: border-color 0.2s; margin-bottom: 1px;
  }
  .kc-mobile-card:hover { border-color: #c9a84c; }

  .kc-pagination-btn {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 10px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 8px 16px; border: 1px solid #e8e4de; color: #6b6b6b;
    text-decoration: none; transition: all 0.18s; background: #fff;
  }
  .kc-pagination-btn:hover { border-color: #c9a84c; color: #c9a84c; }
`;

const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

const STATUS_CFG = {
    draft:    { label: 'Draft',    color: '#9a9a9a', border: '#e8e4de', bg: '#faf8f5', dot: '#bbb'     },
    open:     { label: 'Open',     color: '#10b981', border: '#a7f3d0', bg: '#f0fdf8', dot: '#10b981'  },
    closed:   { label: 'Closed',   color: '#c9a84c', border: '#fde68a', bg: '#fefce8', dot: '#c9a84c'  },
    ongoing:  { label: 'Ongoing',  color: '#6366f1', border: '#c7d2fe', bg: '#eef2ff', dot: '#6366f1'  },
    finished: { label: 'Finished', color: '#8b5cf6', border: '#ddd6fe', bg: '#f5f3ff', dot: '#8b5cf6'  },
};

const STATUSES = ['draft', 'open', 'closed', 'ongoing', 'finished'];

export default function EventsIndex({ events }) {
    function changeStatus(eventId, status) {
        router.patch(route('admin.events.status', eventId), { status });
    }

    return (
        <AdminLayout header="Manajemen Event">
            <Head title="Event" />
            <style>{styles}</style>

            <div className="kc-ev" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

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
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Manajemen <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Event</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Total <span style={{ color: '#fff', fontWeight: 500 }}>{events.total}</span> event terdaftar dalam sistem.
                        </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}>
                        <motion.div
                            animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="hidden md:block"
                            style={{ fontSize: 56 }}>📋</motion.div>
                        <Link href={route('admin.events.create')} className="kc-btn-create">
                            <PlusCircle size={13} /> Buat Event
                        </Link>
                    </div>
                </motion.div>

                {/* ── Table Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>Daftar</span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>Semua Event</h2>
                        </div>
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em' }}>
                            {events.data.length} ditampilkan
                        </span>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block" style={{ overflowX: 'auto' }}>
                        <table className="kc-table">
                            <thead>
                                <tr>
                                    <th>Event</th>
                                    <th>Periode</th>
                                    <th>Peserta</th>
                                    <th>Status</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <motion.tbody initial="hidden" animate="show" variants={stagger}>
                                <AnimatePresence>
                                    {events.data.map((event, i) => (
                                        <EventRow key={event.id} event={event} index={i} onStatusChange={changeStatus} />
                                    ))}
                                </AnimatePresence>
                            </motion.tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px' }}>
                        <AnimatePresence>
                            {events.data.map((event, i) => (
                                <EventMobileCard key={event.id} event={event} index={i} onStatusChange={changeStatus} />
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Pagination */}
                    <div style={{
                        padding: '16px 28px', borderTop: '1px solid #e8e4de',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12
                    }}>
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.06em' }}>
                            Halaman <span style={{ color: '#1a1a1a', fontWeight: 500 }}>{events.current_page}</span>
                            {' '}dari <span style={{ color: '#1a1a1a', fontWeight: 500 }}>{events.last_page}</span>
                        </span>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {events.prev_page_url && (
                                <Link href={events.prev_page_url} className="kc-pagination-btn">
                                    <ChevronLeft size={12} /> Sebelumnya
                                </Link>
                            )}
                            {events.next_page_url && (
                                <Link href={events.next_page_url} className="kc-pagination-btn">
                                    Selanjutnya <ChevronRight size={12} />
                                </Link>
                            )}
                        </div>
                    </div>
                </motion.div>

            </div>
        </AdminLayout>
    );
}

/* ── Desktop Table Row ── */
function EventRow({ event, index, onStatusChange }) {
    const cfg = STATUS_CFG[event.status] ?? STATUS_CFG.draft;

    return (
        <motion.tr variants={fadeUp}>
            <td>
                <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 3 }}>{event.title}</p>
                <p style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300 }}>oleh {event.creator?.name}</p>
            </td>
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <CalendarDays size={11} color="#c0bbb4" />
                    <span style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 300 }}>{event.event_start}</span>
                </div>
                <p style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300, paddingLeft: 17 }}>s/d {event.event_end}</p>
            </td>
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Users size={13} color="#c9a84c" />
                    <span style={{ fontSize: 14, fontWeight: 500, color: '#1a1a1a' }}>{event.registrations_count}</span>
                    {event.max_participants && (
                        <span style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300 }}>/ {event.max_participants}</span>
                    )}
                </div>
            </td>
            <td>
                <StatusSelect event={event} cfg={cfg} onChange={onStatusChange} />
            </td>
            <td>
                <ActionLinks event={event} />
            </td>
        </motion.tr>
    );
}

/* ── Mobile Card ── */
function EventMobileCard({ event, index, onStatusChange }) {
    const cfg = STATUS_CFG[event.status] ?? STATUS_CFG.draft;

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="kc-mobile-card">

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>{event.title}</p>
                    <p style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300 }}>oleh {event.creator?.name}</p>
                </div>
                <StatusSelect event={event} cfg={cfg} onChange={onStatusChange} />
            </div>

            <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                    <CalendarDays size={11} /> {event.event_start} – {event.event_end}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                    <Users size={11} /> {event.registrations_count}{event.max_participants ? `/${event.max_participants}` : ''}
                </span>
            </div>

            <ActionLinks event={event} mobile />
        </motion.div>
    );
}

/* ── Status Select ── */
function StatusSelect({ event, cfg, onChange }) {
    return (
        <div className="kc-status-select" style={{ color: cfg.color, borderColor: cfg.border, background: cfg.bg }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, flexShrink: 0, display: 'inline-block' }} />
            <select
                value={event.status}
                onChange={e => onChange(event.id, e.target.value)}
                style={{ color: cfg.color }}>
                {STATUSES.map(s => (
                    <option key={s} value={s}>{STATUS_CFG[s].label}</option>
                ))}
            </select>
        </div>
    );
}

/* ── Action Links ── */
function ActionLinks({ event, mobile }) {
    return (
        <div style={{ display: 'flex', gap: 6, flexWrap: mobile ? 'wrap' : 'nowrap' }}>
            <Link href={route('admin.events.edit', event.id)} className="kc-action-link kc-action-edit">
                <Pencil size={10} /> Edit
            </Link>
            <Link href={route('admin.reports.leaderboard', event.id)} className="kc-action-link kc-action-board">
                <Trophy size={10} /> {mobile ? 'Board' : 'Leaderboard'}
            </Link>
            <Link href={route('admin.jury.index', event.id)} className="kc-action-link kc-action-jury">
                <UserCog size={10} /> Juri
            </Link>
            <button
                className="kc-action-link kc-action-delete"
                onClick={() => {
                    if (confirm('Hapus event ini?')) {
                        router.delete(route('admin.events.destroy', event.id));
                    }
                }}>
                <Trash2 size={10} /> {mobile ? '' : 'Hapus'}
            </button>
        </div>
    );
}