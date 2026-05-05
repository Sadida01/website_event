import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Megaphone, PlusCircle, Pencil, Trash2,
    Eye, EyeOff, Trophy, RefreshCw,
    AlertTriangle, Info, ChevronLeft, ChevronRight,
    CalendarDays
} from 'lucide-react';

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Panel ── */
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

  /* ── Table ── */
  .kc-table { width: 100%; border-collapse: collapse; font-family: 'DM Sans', sans-serif; }
  .kc-table th {
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a;
    padding: 12px 20px; text-align: left;
    border-bottom: 1px solid #e8e4de;
    background: #faf8f5;
  }
  .kc-table td {
    padding: 16px 20px;
    border-bottom: 1px solid #f5f1eb;
    vertical-align: middle;
  }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  /* ── Type Badge ── */
  .kc-type-badge {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; border: 1px solid;
    padding: 3px 10px;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-type-winner  { color: #b45309; border-color: #fcd34d; background: #fffbeb; }
  .kc-type-update  { color: #1d4ed8; border-color: #93c5fd; background: #eff6ff; }
  .kc-type-warning { color: #b91c1c; border-color: #fca5a5; background: #fff5f5; }
  .kc-type-info    { color: #4338ca; border-color: #c7d2fe; background: #eef2ff; }

  /* ── Publish Badge ── */
  .kc-badge-published {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; padding: 3px 10px; border: 1px solid;
    font-family: 'DM Sans', sans-serif;
    color: #065f46; border-color: #6ee7b7; background: #ecfdf5;
  }
  .kc-badge-draft {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; padding: 3px 10px; border: 1px solid;
    font-family: 'DM Sans', sans-serif;
    color: #6b6b6b; border-color: #e8e4de; background: #faf8f5;
  }
  .kc-dot {
    width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
  }

  /* ── Action Buttons ── */
  .kc-btn-edit {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 7px 14px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    text-decoration: none;
  }
  .kc-btn-edit:hover { background: #c9a84c; color: #1a1a1a; }

  .kc-btn-toggle {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: transparent;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 6px 14px; border: 1px solid; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .kc-btn-toggle-publish {
    color: #065f46; border-color: #6ee7b7;
  }
  .kc-btn-toggle-publish:hover { background: #065f46; color: #fff; border-color: #065f46; }
  .kc-btn-toggle-hide {
    color: #b45309; border-color: #fcd34d;
  }
  .kc-btn-toggle-hide:hover { background: #b45309; color: #fff; border-color: #b45309; }

  .kc-btn-delete {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: transparent; color: #ef4444;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 6px 12px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .kc-btn-delete:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  /* ── New Announcement Button ── */
  .kc-btn-new {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 7px;
    background: #c9a84c; color: #1a1a1a;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase;
    padding: 10px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    text-decoration: none;
  }
  .kc-btn-new:hover { background: #b8963e; }

  /* ── Mobile Card ── */
  .kc-ann-card {
    border: 1px solid #e8e4de;
    padding: 20px; background: #fff;
    transition: border-color 0.2s;
    margin-bottom: 1px;
  }
  .kc-ann-card:hover { border-color: #c9a84c; }

  /* ── Pagination ── */
  .kc-page-btn {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: #fff; color: #4a4a4a;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 8px 16px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
    text-decoration: none;
  }
  .kc-page-btn:hover { border-color: #c9a84c; color: #1a1a1a; }

  /* ── Empty State ── */
  .kc-empty {
    text-align: center;
    padding: 64px 24px;
  }
`;

/* ─── Animations ─────────────────────────────────────────────────────────── */
const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

/* ─── Type Config ────────────────────────────────────────────────────────── */
const TYPE_CFG = {
    winner:  { label: 'Pemenang',   icon: Trophy,        cls: 'kc-type-winner'  },
    update:  { label: 'Update',     icon: RefreshCw,     cls: 'kc-type-update'  },
    warning: { label: 'Peringatan', icon: AlertTriangle, cls: 'kc-type-warning' },
    info:    { label: 'Info',       icon: Info,          cls: 'kc-type-info'    },
};

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function AnnouncementsIndex({ announcements }) {

    function togglePublish(ann) {
        const action = ann.is_published ? 'sembunyikan' : 'tayangkan';
        if (confirm(`${action} pengumuman ini?`)) {
            router.patch(
                ann.is_published
                    ? route('admin.announcements.unpublish', ann.id)
                    : route('admin.announcements.publish',   ann.id)
            );
        }
    }

    function destroy(id) {
        if (confirm('Hapus pengumuman ini?')) {
            router.delete(route('admin.announcements.destroy', id));
        }
    }

    return (
        <AdminLayout header="Pengumuman">
            <Head title="Pengumuman" />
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
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Manajemen <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Pengumuman</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Total <span style={{ color: '#c9a84c', fontWeight: 500 }}>{announcements.total}</span> pengumuman terdaftar.
                        </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}>
                        <motion.div
                            animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="hidden md:block"
                            style={{ fontSize: 56 }}>
                            📢
                        </motion.div>
                        <Link href={route('admin.announcements.create')} className="kc-btn-new">
                            <PlusCircle size={13} />
                            Buat Pengumuman
                        </Link>
                    </div>
                </motion.div>

                {/* ── Table Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Daftar
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Semua Pengumuman
                            </h2>
                        </div>
                        <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                            {announcements.total} ditampilkan
                        </span>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        {announcements.data.length === 0 ? (
                            <EmptyState />
                        ) : (
                            <table className="kc-table">
                                <thead>
                                    <tr>
                                        <th>Judul</th>
                                        <th>Event</th>
                                        <th>Tipe</th>
                                        <th>Status</th>
                                        <th>Tanggal</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {announcements.data.map((ann, i) => (
                                            <AnnRow
                                                key={ann.id}
                                                ann={ann}
                                                index={i}
                                                onToggle={() => togglePublish(ann)}
                                                onDelete={() => destroy(ann.id)}
                                            />
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        )}
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px 0' }}>
                        {announcements.data.length === 0 ? (
                            <EmptyState />
                        ) : (
                            <AnimatePresence>
                                {announcements.data.map((ann, i) => (
                                    <AnnMobileCard
                                        key={ann.id}
                                        ann={ann}
                                        index={i}
                                        onToggle={() => togglePublish(ann)}
                                        onDelete={() => destroy(ann.id)}
                                    />
                                ))}
                            </AnimatePresence>
                        )}
                    </div>

                    {/* Pagination */}
                    {announcements.last_page > 1 && (
                        <div style={{
                            padding: '16px 24px',
                            borderTop: '1px solid #f5f1eb',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 12,
                        }}>
                            <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                Halaman <span style={{ color: '#1a1a1a', fontWeight: 500 }}>{announcements.current_page}</span>
                                {' '}dari <span style={{ color: '#1a1a1a', fontWeight: 500 }}>{announcements.last_page}</span>
                            </p>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {announcements.prev_page_url && (
                                    <Link href={announcements.prev_page_url} className="kc-page-btn">
                                        <ChevronLeft size={11} /> Sebelumnya
                                    </Link>
                                )}
                                {announcements.next_page_url && (
                                    <Link href={announcements.next_page_url} className="kc-page-btn">
                                        Selanjutnya <ChevronRight size={11} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </motion.div>

            </div>
        </AdminLayout>
    );
}

/* ─── Desktop Row ────────────────────────────────────────────────────────── */
function AnnRow({ ann, index, onToggle, onDelete }) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}>

            {/* Judul */}
            <td style={{ maxWidth: 220 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ann.title}
                </p>
                <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ann.content}
                </p>
            </td>

            {/* Event */}
            <td>
                <span style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 300 }}>
                    {ann.event?.title ?? <span style={{ color: '#d4d0ca' }}>—</span>}
                </span>
            </td>

            {/* Tipe */}
            <td><TypeBadge type={ann.type} /></td>

            {/* Status */}
            <td><PublishBadge published={ann.is_published} /></td>

            {/* Tanggal */}
            <td>
                <span style={{ fontSize: 12, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em' }}>
                    {ann.published_at
                        ? new Date(ann.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                        : <span style={{ color: '#d4d0ca' }}>—</span>}
                </span>
            </td>

            {/* Aksi */}
            <td>
                <div style={{ display: 'flex', gap: 6 }}>
                    <Link href={route('admin.announcements.edit', ann.id)} className="kc-btn-edit">
                        <Pencil size={11} /> Edit
                    </Link>
                    <button
                        onClick={onToggle}
                        className={`kc-btn-toggle ${ann.is_published ? 'kc-btn-toggle-hide' : 'kc-btn-toggle-publish'}`}>
                        {ann.is_published
                            ? <><EyeOff size={11} /> Sembunyikan</>
                            : <><Eye size={11} /> Tayangkan</>}
                    </button>
                    <button onClick={onDelete} className="kc-btn-delete">
                        <Trash2 size={11} />
                    </button>
                </div>
            </td>
        </motion.tr>
    );
}

/* ─── Mobile Card ────────────────────────────────────────────────────────── */
function AnnMobileCard({ ann, index, onToggle, onDelete }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="kc-ann-card">

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {ann.title}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {ann.content}
                    </p>
                </div>
                <PublishBadge published={ann.is_published} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center' }}>
                <TypeBadge type={ann.type} />
                {ann.event?.title && (
                    <span style={{ fontSize: 11, color: '#6b6b6b', fontWeight: 300, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CalendarDays size={11} color="#c9a84c" />
                        {ann.event.title}
                    </span>
                )}
                {ann.published_at && (
                    <span style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300, letterSpacing: '0.04em' }}>
                        {new Date(ann.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                )}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
                <Link href={route('admin.announcements.edit', ann.id)} className="kc-btn-edit" style={{ flex: 1, justifyContent: 'center' }}>
                    <Pencil size={11} /> Edit
                </Link>
                <button
                    onClick={onToggle}
                    className={`kc-btn-toggle ${ann.is_published ? 'kc-btn-toggle-hide' : 'kc-btn-toggle-publish'}`}
                    style={{ flex: 1, justifyContent: 'center' }}>
                    {ann.is_published
                        ? <><EyeOff size={11} /> Sembunyikan</>
                        : <><Eye size={11} /> Tayangkan</>}
                </button>
                <button onClick={onDelete} className="kc-btn-delete">
                    <Trash2 size={11} />
                </button>
            </div>
        </motion.div>
    );
}

/* ─── Type Badge ─────────────────────────────────────────────────────────── */
function TypeBadge({ type }) {
    const cfg  = TYPE_CFG[type] ?? TYPE_CFG.info;
    const Icon = cfg.icon;
    return (
        <span className={`kc-type-badge ${cfg.cls}`}>
            <Icon size={10} />
            {cfg.label}
        </span>
    );
}

/* ─── Publish Badge ──────────────────────────────────────────────────────── */
function PublishBadge({ published }) {
    return published ? (
        <span className="kc-badge-published">
            <span className="kc-dot" style={{ background: '#10b981' }} />
            Tayang
        </span>
    ) : (
        <span className="kc-badge-draft">
            <span className="kc-dot" style={{ background: '#c0bbb4' }} />
            Draft
        </span>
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
                Belum ada pengumuman.
            </p>
        </div>
    );
}