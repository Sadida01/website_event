import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CalendarDays, Users, Clock, FileUp,
    CheckCircle2, XCircle,
} from 'lucide-react';
import { useState } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── STAT CARDS ── */
  .kc-stat-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1px;
    background: #e8e4de;
    margin-bottom: 20px;
  }
  @media (min-width: 1024px) {
    .kc-stat-grid {
      grid-template-columns: repeat(4, 1fr);
      margin-bottom: 32px;
    }
  }

  .kc-stat-card {
    background: #fff;
    border: 1px solid #e8e4de;
    padding: 18px 16px;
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

  .kc-stat-value {
    font-size: 36px;
    font-weight: 300;
    color: #1a1a1a;
    line-height: 1;
  }
  @media (min-width: 768px) {
    .kc-stat-value { font-size: 48px; }
  }

  /* ── PANEL ── */
  .kc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
  }

  .kc-panel-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 20px;
    border-bottom: 1px solid #e8e4de;
  }
  @media (min-width: 768px) {
    .kc-panel-header {
      align-items: center;
      padding: 20px 28px;
    }
  }

  /* ── TABLE (Desktop) ── */
  .kc-table {
    width: 100%;
    border-collapse: collapse;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-table th {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    color: #9a9a9a;
    padding: 12px 20px;
    text-align: left;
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

  /* ── AVATAR ── */
  .kc-avatar {
    width: 34px; height: 34px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    font-size: 13px; font-weight: 500;
    flex-shrink: 0;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.04em;
  }
  @media (min-width: 768px) {
    .kc-avatar { width: 36px; height: 36px; }
  }

  /* ── TAG ── */
  .kc-tag {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    color: #6b6b6b;
    border: 1px solid #e8e4de;
    padding: 3px 8px;
    background: #faf8f5;
    font-family: 'DM Sans', sans-serif;
    white-space: nowrap;
    max-width: 100px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── BUTTONS ── */
  .kc-btn-approve {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 8px 14px; border: none; cursor: pointer;
    transition: background 0.2s;
  }
  .kc-btn-approve:hover:not(:disabled) { background: #10b981; }
  .kc-btn-approve:disabled { opacity: 0.5; cursor: not-allowed; }

  .kc-btn-reject {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    background: transparent; color: #ef4444;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 7px 14px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.2s;
  }
  .kc-btn-reject:hover:not(:disabled) { background: #ef4444; color: #fff; border-color: #ef4444; }
  .kc-btn-reject:disabled { opacity: 0.5; cursor: not-allowed; }

  /* ── MOBILE CARD ── */
  .kc-mobile-card {
    background: #fff;
    border-bottom: 1px solid #f0ece6;
    padding: 16px 20px;
    transition: background 0.15s;
  }
  .kc-mobile-card:last-child { border-bottom: none; }
  .kc-mobile-card:active { background: #faf8f5; }

  /* ── HERO ── */
  .kc-hero {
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
    .kc-hero {
      padding: 40px 40px;
      margin-bottom: 32px;
    }
  }

  .kc-hero-title {
    font-size: 28px;
    font-weight: 300;
    color: #fff;
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin: 6px 0 4px;
  }
  @media (min-width: 768px) {
    .kc-hero-title { font-size: 40px; margin: 8px 0 6px; }
  }

  .kc-hero-sub {
    font-size: 12px;
    color: #5a5a5a;
    font-weight: 300;
  }

  .kc-hero-emoji {
    font-size: 40px;
    flex-shrink: 0;
    margin-left: 16px;
  }
  @media (min-width: 768px) {
    .kc-hero-emoji { font-size: 64px; }
  }

  /* ── SPINNER ── */
  @keyframes spin { to { transform: rotate(360deg); } }
  .kc-spin {
    width: 10px; height: 10px;
    border-radius: 50%;
    border: 2px solid currentColor;
    border-top-color: transparent;
    display: inline-block;
    animation: spin 0.6s linear infinite;
  }

  /* ── PENDING BADGE ── */
  .kc-pending-badge {
    background: #c9a84c; color: #1a1a1a;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 4px 12px;
    font-family: 'DM Sans', sans-serif;
    flex-shrink: 0;
    white-space: nowrap;
  }
`;

const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export default function Dashboard({ stats, recentEvents, pendingRegistrations }) {
    const statCards = [
        { label: 'Total Event',      value: stats.events,      icon: CalendarDays, accent: '#6366f1' },
        { label: 'Total Peserta',    value: stats.users,       icon: Users,        accent: '#10b981' },
        { label: 'Menunggu Approve', value: stats.pending,     icon: Clock,        accent: '#c9a84c' },
        { label: 'Karya Dikirim',    value: stats.submissions, icon: FileUp,       accent: '#8b5cf6' },
    ];

    return (
        <AdminLayout header="Dashboard Admin">
            <Head title="Admin Dashboard" />
            <style>{styles}</style>

            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

                {/* ── Hero Banner ── */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="kc-hero">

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
                        <h1 className="kc-display kc-hero-title">
                            Dashboard <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Admin</em>
                        </h1>
                        <p className="kc-hero-sub">
                            Kelola event, peserta, dan karya dari satu tempat.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="kc-hero-emoji"
                        style={{ position: 'relative', zIndex: 1 }}>
                        🛡️
                    </motion.div>
                </motion.div>

                {/* ── Stat Cards ── */}
                <motion.div
                    initial="hidden" animate="show" variants={stagger}
                    className="kc-stat-grid">
                    {statCards.map((s, i) => (
                        <motion.div key={i} variants={fadeUp} className="kc-stat-card">
                            <div className="kc-display" style={{
                                position: 'absolute', top: -8, right: 10,
                                fontSize: 56, fontWeight: 300, color: '#f5f1eb',
                                lineHeight: 1, userSelect: 'none', pointerEvents: 'none'
                            }}>{s.value}</div>

                            <s.icon size={16} color={s.accent} style={{ marginBottom: 12 }} />
                            <div className="kc-display kc-stat-value">{s.value}</div>
                            <div style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9a9a9a', marginTop: 6, fontWeight: 500 }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Pending Registrations ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div style={{ minWidth: 0 }}>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Perlu Tindakan
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 2, lineHeight: 1.3 }}>
                                Pendaftaran Menunggu Persetujuan
                            </h2>
                        </div>
                        {pendingRegistrations.length > 0 && (
                            <div className="kc-pending-badge">
                                {pendingRegistrations.length} menunggu
                            </div>
                        )}
                    </div>

                    <div>
                        {pendingRegistrations.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ textAlign: 'center', padding: '48px 24px' }}>
                                <motion.div
                                    animate={{ y: [0, -8, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    style={{ fontSize: 36, marginBottom: 12 }}>✅</motion.div>
                                <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>
                                    Semua pendaftaran sudah ditangani.
                                </p>
                            </motion.div>
                        ) : (
                            <>
                                {/* Desktop Table */}
                                <div className="hidden md:block">
                                    <table className="kc-table">
                                        <thead>
                                            <tr>
                                                <th>Peserta</th>
                                                <th>Event</th>
                                                <th>Kategori</th>
                                                <th>Tanggal Daftar</th>
                                                <th>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <AnimatePresence>
                                                {pendingRegistrations.map((reg, i) => (
                                                    <TableRow key={reg.id} reg={reg} index={i} />
                                                ))}
                                            </AnimatePresence>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile Cards */}
                                <div className="md:hidden">
                                    {pendingRegistrations.map((reg, i) => (
                                        <MobileRegCard key={reg.id} reg={reg} index={i} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

            </div>
        </AdminLayout>
    );
}

/* ── Table Row (Desktop) ── */
function TableRow({ reg, index }) {
    const [loading, setLoading] = useState(null);

    function approve() {
        setLoading('approve');
        router.patch(route('admin.registrations.approve', reg.id), {}, { onFinish: () => setLoading(null) });
    }

    function reject() {
        const reason = prompt('Alasan penolakan?');
        if (!reason) return;
        setLoading('reject');
        router.patch(route('admin.registrations.reject', reg.id), { reason }, { onFinish: () => setLoading(null) });
    }

    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.06 }}>
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="kc-avatar">{reg.user.name.charAt(0).toUpperCase()}</div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a' }}>{reg.user.name}</span>
                </div>
            </td>
            <td>
                <p style={{ fontSize: 13, color: '#4a4a4a', fontWeight: 300, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {reg.event.title}
                </p>
            </td>
            <td><span className="kc-tag">{reg.category.name}</span></td>
            <td>
                <span style={{ fontSize: 12, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em' }}>
                    {new Date(reg.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
            </td>
            <td>
                <div style={{ display: 'flex', gap: 8 }}>
                    <ActionButton onClick={approve} loading={loading === 'approve'} variant="approve" label="Approve" icon={CheckCircle2} />
                    <ActionButton onClick={reject}  loading={loading === 'reject'}  variant="reject"  label="Tolak"   icon={XCircle} />
                </div>
            </td>
        </motion.tr>
    );
}

/* ── Mobile Card ── */
function MobileRegCard({ reg, index }) {
    const [loading, setLoading] = useState(null);

    function approve() {
        setLoading('approve');
        router.patch(route('admin.registrations.approve', reg.id), {}, { onFinish: () => setLoading(null) });
    }

    function reject() {
        const reason = prompt('Alasan penolakan?');
        if (!reason) return;
        setLoading('reject');
        router.patch(route('admin.registrations.reject', reg.id), { reason }, { onFinish: () => setLoading(null) });
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="kc-mobile-card">

            {/* Header row: avatar + name + tag */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div className="kc-avatar">{reg.user.name.charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {reg.user.name}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {reg.event.title}
                    </p>
                </div>
                <span className="kc-tag">{reg.category.name}</span>
            </div>

            {/* Date */}
            <p style={{ fontSize: 10, color: '#c0bbb4', fontWeight: 300, letterSpacing: '0.04em', marginBottom: 12 }}>
                {new Date(reg.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            {/* Action buttons — full width split */}
            <div style={{ display: 'flex', gap: 8 }}>
                <ActionButton onClick={approve} loading={loading === 'approve'} variant="approve" label="Approve" icon={CheckCircle2} full />
                <ActionButton onClick={reject}  loading={loading === 'reject'}  variant="reject"  label="Tolak"   icon={XCircle} full />
            </div>
        </motion.div>
    );
}

/* ── Reusable Action Button ── */
function ActionButton({ onClick, loading, variant, label, icon: Icon, full }) {
    return (
        <button
            onClick={onClick}
            disabled={!!loading}
            className={variant === 'approve' ? 'kc-btn-approve' : 'kc-btn-reject'}
            style={{ flex: full ? 1 : 'none' }}>
            {loading ? <span className="kc-spin" /> : <Icon size={12} />}
            {label}
        </button>
    );
}