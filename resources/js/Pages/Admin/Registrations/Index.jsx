import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ClipboardList, Filter, CheckCircle2, XCircle,
    ChevronLeft, ChevronRight, Users, Tag,
    CalendarDays, Info, X, AlertTriangle, Search, Swords
} from 'lucide-react';

/* ══════════════════════════════════════════
   Shared style tokens  (mirrors Dashboard)
══════════════════════════════════════════ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* Panel */
  .kc-panel { background: #fff; border: 1px solid #e8e4de; overflow: hidden; }
  .kc-panel-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 28px; border-bottom: 1px solid #e8e4de;
  }

  /* Table */
  .kc-table { width: 100%; border-collapse: collapse; font-family: 'DM Sans', sans-serif; }
  .kc-table th {
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a; padding: 12px 20px;
    text-align: left; border-bottom: 1px solid #e8e4de; background: #faf8f5;
  }
  .kc-table td { padding: 16px 20px; border-bottom: 1px solid #f5f1eb; vertical-align: middle; }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  /* Avatar */
  .kc-avatar {
    width: 36px; height: 36px; background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; font-size: 13px; font-weight: 500;
    flex-shrink: 0; font-family: 'DM Sans', sans-serif; letter-spacing: 0.04em;
  }

  /* Status badges */
  .kc-status {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; padding: 4px 10px; border: 1px solid;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-status-dot { width: 5px; height: 5px; border-radius: 50%; }
  .kc-status-pending  { color: #c9a84c; border-color: #c9a84c; background: rgba(201,168,76,0.07); }
  .kc-status-approved { color: #10b981; border-color: #10b981; background: rgba(16,185,129,0.07); }
  .kc-status-rejected { color: #ef4444; border-color: #ef4444; background: rgba(239,68,68,0.07); }
  .kc-dot-pending  { background: #c9a84c; }
  .kc-dot-approved { background: #10b981; }
  .kc-dot-rejected { background: #ef4444; }

  /* Category tag */
  .kc-tag {
    display: inline-block; font-size: 9px; letter-spacing: 0.14em;
    text-transform: uppercase; font-weight: 500; color: #6b6b6b;
    border: 1px solid #e8e4de; padding: 3px 10px; background: #faf8f5;
    font-family: 'DM Sans', sans-serif;
  }

  /* Input */
  .kc-input {
    width: 100%; font-family: 'DM Sans', sans-serif; font-size: 12px;
    font-weight: 300; color: #1a1a1a; border: 1px solid #e8e4de;
    background: #fff; padding: 9px 14px; outline: none;
    border-radius: 0; transition: border-color 0.2s;
  }
  .kc-input:focus { border-color: #c9a84c; }
  .kc-label {
    display: block; font-family: 'DM Sans', sans-serif; font-size: 9px;
    letter-spacing: 0.16em; text-transform: uppercase; font-weight: 500;
    color: #9a9a9a; margin-bottom: 6px;
  }

  /* Buttons */
  .kc-btn-apply {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 6px;
    background: #1a1a1a; color: #fff; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 10px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0; white-space: nowrap;
  }
  .kc-btn-apply:hover { background: #c9a84c; color: #1a1a1a; }

  .kc-btn-approve {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 6px;
    background: #1a1a1a; color: #fff; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 8px 14px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
  }
  .kc-btn-approve:hover:not(:disabled) { background: #10b981; }
  .kc-btn-approve:disabled { opacity: 0.5; cursor: not-allowed; }

  .kc-btn-reject {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 6px;
    background: transparent; color: #ef4444; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 7px 14px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .kc-btn-reject:hover:not(:disabled) { background: #ef4444; color: #fff; border-color: #ef4444; }
  .kc-btn-reject:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Pagination */
  .kc-page-btn {
    font-family: 'DM Sans', sans-serif; font-size: 11px;
    display: inline-flex; align-items: center; gap: 5px;
    padding: 7px 14px; border: 1px solid #e8e4de;
    background: #fff; color: #6b6b6b; cursor: pointer;
    transition: all 0.15s; border-radius: 0; text-decoration: none;
  }
  .kc-page-btn:hover { border-color: #c9a84c; color: #1a1a1a; }

  /* Mobile card */
  .kc-mobile-card {
    border: 1px solid #e8e4de; padding: 20px; background: #fff;
    transition: border-color 0.2s; margin-bottom: 1px;
  }
  .kc-mobile-card:hover { border-color: #c9a84c; }

  /* Modal overlay */
  .kc-modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    z-index: 50; padding: 16px;
  }
  .kc-modal {
    background: #fff; width: 100%; max-width: 460px;
    border: 1px solid #e8e4de; position: relative; overflow: hidden;
  }
  .kc-modal::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0;
    height: 2px; background: #ef4444;
  }
  .kc-modal-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 28px; border-bottom: 1px solid #e8e4de;
  }
  .kc-modal-body { padding: 28px; }
  .kc-modal-footer {
    display: flex; gap: 10px; padding: 0 28px 28px;
  }
  .kc-textarea {
    width: 100%; font-family: 'DM Sans', sans-serif; font-size: 12px;
    font-weight: 300; color: #1a1a1a; border: 1px solid #e8e4de;
    background: #faf8f5; padding: 12px 14px; outline: none;
    resize: none; transition: border-color 0.2s;
  }
  .kc-textarea:focus { border-color: #ef4444; background: #fff; }
  .kc-btn-cancel {
    flex: 1; font-family: 'DM Sans', sans-serif; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    background: transparent; color: #9a9a9a;
    padding: 11px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0; display: flex; align-items: center;
    justify-content: center; gap: 6px;
  }
  .kc-btn-cancel:hover { border-color: #1a1a1a; color: #1a1a1a; }
  .kc-btn-confirm-reject {
    flex: 1; font-family: 'DM Sans', sans-serif; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    background: #ef4444; color: #fff;
    padding: 11px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0; display: flex; align-items: center;
    justify-content: center; gap: 6px;
  }
  .kc-btn-confirm-reject:hover:not(:disabled) { background: #dc2626; }
  .kc-btn-confirm-reject:disabled { opacity: 0.4; cursor: not-allowed; }

  @keyframes spin { to { transform: rotate(360deg); } }
`;

const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const STATUS_CFG = {
    pending:  { label: 'Menunggu',  cls: 'kc-status-pending',  dot: 'kc-dot-pending'  },
    approved: { label: 'Disetujui', cls: 'kc-status-approved', dot: 'kc-dot-approved' },
    rejected: { label: 'Ditolak',   cls: 'kc-status-rejected', dot: 'kc-dot-rejected' },
};

/* ══════════════════════════════════════════
   Page Component
══════════════════════════════════════════ */
export default function RegistrationsIndex({ registrations, events, filters }) {
    const [eventFilter,  setEventFilter]  = useState(filters?.event_id ?? '');
    const [statusFilter, setStatusFilter] = useState(filters?.status   ?? '');
    const [rejectModal,  setRejectModal]  = useState(null);  // { id, name }

    const total = registrations?.total ?? 0;

    function applyFilter() {
        router.get(
            route('admin.registrations.index'),
            { event_id: eventFilter, status: statusFilter },
            { preserveState: true, preserveScroll: true }
        );
    }

    function approve(id) {
        if (confirm('Setujui pendaftaran ini?')) {
            router.patch(route('admin.registrations.approve', id), {}, { preserveScroll: true });
        }
    }

    return (
        <AdminLayout header="Manajemen Pendaftaran">
            <Head title="Pendaftaran" />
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
                        backgroundSize: '200px',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Manajemen <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Pendaftaran</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Total <strong style={{ color: '#c9a84c' }}>{total}</strong> data pendaftaran ditemukan.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        📋
                    </motion.div>
                </motion.div>

                {/* ── Filter Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="kc-panel"
                    style={{ marginBottom: 1 }}>

                    <div className="kc-panel-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <Filter size={14} color="#c9a84c" />
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                Filter
                            </span>
                        </div>
                        <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a' }}>
                            Saring Pendaftaran
                        </h2>
                    </div>

                    <div style={{ padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <label className="kc-label">Filter Event</label>
                            <select className="kc-input" value={eventFilter} onChange={e => setEventFilter(e.target.value)}>
                                <option value="">Semua Event</option>
                                {events?.map(ev => (
                                    <option key={ev.id} value={ev.id}>{ev.title}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ minWidth: 160 }}>
                            <label className="kc-label">Status</label>
                            <select className="kc-input" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                                <option value="">Semua Status</option>
                                <option value="pending">Menunggu</option>
                                <option value="approved">Disetujui</option>
                                <option value="rejected">Ditolak</option>
                            </select>
                        </div>

                        <button className="kc-btn-apply" onClick={applyFilter}>
                            <Filter size={11} />
                            Terapkan
                        </button>
                    </div>
                </motion.div>

                {/* ── Table Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Data Pendaftaran
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Daftar Pendaftaran
                            </h2>
                        </div>
                        <div style={{
                            background: '#1a1a1a', color: '#c9a84c',
                            fontSize: 11, fontWeight: 500,
                            letterSpacing: '0.1em', textTransform: 'uppercase',
                            padding: '5px 14px', fontFamily: "'DM Sans', sans-serif",
                        }}>
                            {total} data
                        </div>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        <table className="kc-table">
                            <thead>
                                <tr>
                                    {['Peserta', 'Event', 'Kategori', 'Tim', 'Tanggal Daftar', 'Status', 'Aksi'].map(h => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {registrations?.data?.length === 0 && (
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'center', padding: '56px 24px' }}>
                                            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: 40, marginBottom: 12 }}>📭</motion.div>
                                            <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>Tidak ada data pendaftaran.</p>
                                        </td>
                                    </tr>
                                )}
                                <AnimatePresence>
                                    {registrations?.data?.map((reg, i) => (
                                        <RegRow
                                            key={reg.id} reg={reg} index={i}
                                            onApprove={approve}
                                            onReject={() => setRejectModal({ id: reg.id, name: reg.user?.name })}
                                        />
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px 24px' }}>
                        {registrations?.data?.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '48px 0' }}>
                                <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
                                <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>Tidak ada data pendaftaran.</p>
                            </div>
                        )}
                        <AnimatePresence>
                            {registrations?.data?.map((reg, i) => (
                                <RegMobileCard
                                    key={reg.id} reg={reg} index={i}
                                    onApprove={approve}
                                    onReject={() => setRejectModal({ id: reg.id, name: reg.user?.name })}
                                />
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Pagination */}
                    {registrations?.last_page > 1 && (
                        <div style={{
                            padding: '16px 28px', borderTop: '1px solid #e8e4de',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
                        }}>
                            <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                Halaman <strong style={{ color: '#1a1a1a' }}>{registrations.current_page}</strong> dari <strong style={{ color: '#1a1a1a' }}>{registrations.last_page}</strong>
                            </span>
                            <div style={{ display: 'flex', gap: 4 }}>
                                {registrations.prev_page_url && (
                                    <Link href={registrations.prev_page_url} className="kc-page-btn">
                                        <ChevronLeft size={12} /> Sebelumnya
                                    </Link>
                                )}
                                {registrations.next_page_url && (
                                    <Link href={registrations.next_page_url} className="kc-page-btn">
                                        Selanjutnya <ChevronRight size={12} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </motion.div>

            </div>

            {/* ── Reject Modal ── */}
            <AnimatePresence>
                {rejectModal && (
                    <RejectModal
                        name={rejectModal.name}
                        onConfirm={reason => {
                            router.patch(
                                route('admin.registrations.reject', rejectModal.id),
                                { reason },
                                { onSuccess: () => setRejectModal(null) }
                            );
                        }}
                        onClose={() => setRejectModal(null)}
                    />
                )}
            </AnimatePresence>
        </AdminLayout>
    );
}

/* ══════════════════════════════════════════
   Desktop Row
══════════════════════════════════════════ */
function RegRow({ reg, index, onApprove, onReject }) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}>

            {/* Peserta */}
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="kc-avatar">{reg.user?.name?.charAt(0).toUpperCase()}</div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>{reg.user?.name}</p>
                        <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>{reg.user?.email}</p>
                    </div>
                </div>
            </td>

            {/* Event */}
            <td>
                <p style={{ fontSize: 12, color: '#4a4a4a', fontWeight: 300, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {reg.event?.title}
                </p>
            </td>

            {/* Kategori */}
            <td><span className="kc-tag">{reg.category?.name}</span></td>

            {/* Tim */}
            <td>
                <span style={{ fontSize: 12, color: reg.team_name ? '#4a4a4a' : '#c0bbb4', fontWeight: 300 }}>
                    {reg.team_name ?? '—'}
                </span>
            </td>

            {/* Tanggal */}
            <td>
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em', fontFamily: "'DM Sans', sans-serif" }}>
                    {new Date(reg.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
            </td>

            {/* Status */}
            <td><StatusBadge status={reg.status} /></td>

            {/* Aksi */}
            <td><ActionCell reg={reg} onApprove={onApprove} onReject={onReject} /></td>
        </motion.tr>
    );
}

/* ══════════════════════════════════════════
   Mobile Card
══════════════════════════════════════════ */
function RegMobileCard({ reg, index, onApprove, onReject }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="kc-mobile-card">

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div className="kc-avatar">{reg.user?.name?.charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>{reg.user?.name}</p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{reg.user?.email}</p>
                </div>
                <StatusBadge status={reg.status} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: 4 }}>
                    <CalendarDays size={11} /> {reg.event?.title}
                </span>
                <span className="kc-tag">{reg.category?.name}</span>
                {reg.team_name && (
                    <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Swords size={11} /> {reg.team_name}
                    </span>
                )}
            </div>

            <p style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300, letterSpacing: '0.04em', marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
                {new Date(reg.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <ActionCell reg={reg} onApprove={onApprove} onReject={onReject} mobile />
        </motion.div>
    );
}

/* ══════════════════════════════════════════
   Action Cell
══════════════════════════════════════════ */
function ActionCell({ reg, onApprove, onReject, mobile }) {
    if (reg.status === 'pending') {
        return (
            <div style={{ display: 'flex', gap: 8, width: mobile ? '100%' : undefined }}>
                <button
                    className="kc-btn-approve"
                    style={{ flex: mobile ? 1 : 'none', justifyContent: mobile ? 'center' : undefined }}
                    onClick={() => onApprove(reg.id)}>
                    <CheckCircle2 size={12} /> Setujui
                </button>
                <button
                    className="kc-btn-reject"
                    style={{ flex: mobile ? 1 : 'none', justifyContent: mobile ? 'center' : undefined }}
                    onClick={onReject}>
                    <XCircle size={12} /> Tolak
                </button>
            </div>
        );
    }

    if (reg.status === 'rejected' && reg.rejection_reason) {
        return (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, maxWidth: 180 }}>
                <Info size={12} color="#ef4444" style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontStyle: 'italic', fontFamily: "'DM Sans', sans-serif", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {reg.rejection_reason}
                </span>
            </div>
        );
    }

    return null;
}

/* ══════════════════════════════════════════
   Status Badge
══════════════════════════════════════════ */
function StatusBadge({ status }) {
    const cfg = STATUS_CFG[status] ?? STATUS_CFG.pending;
    return (
        <span className={`kc-status ${cfg.cls}`}>
            <span className={`kc-status-dot ${cfg.dot}`} />
            {cfg.label}
        </span>
    );
}

/* ══════════════════════════════════════════
   Reject Modal
══════════════════════════════════════════ */
function RejectModal({ name, onConfirm, onClose }) {
    const [reason, setReason] = useState('');

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="kc-modal-overlay"
            onClick={e => e.target === e.currentTarget && onClose()}>

            <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="kc-modal">

                {/* Header */}
                <div className="kc-modal-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 36, height: 36, background: '#fef2f2', border: '1px solid #fca5a5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <AlertTriangle size={16} color="#ef4444" />
                        </div>
                        <div>
                            <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#ef4444', fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>
                                Konfirmasi
                            </span>
                            <h3 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a', marginTop: 1 }}>
                                Tolak Pendaftaran
                            </h3>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        style={{ width: 32, height: 32, border: '1px solid #e8e4de', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9a9a9a', transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#1a1a1a'; e.currentTarget.style.color = '#1a1a1a'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8e4de'; e.currentTarget.style.color = '#9a9a9a'; }}>
                        <X size={14} />
                    </button>
                </div>

                {/* Body */}
                <div className="kc-modal-body">
                    <p style={{ fontSize: 13, color: '#6b6b6b', fontWeight: 300, marginBottom: 20, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
                        Pendaftaran dari <strong style={{ color: '#1a1a1a', fontWeight: 500 }}>{name}</strong> akan ditolak. Berikan alasan yang jelas untuk peserta.
                    </p>
                    <label className="kc-label">Alasan Penolakan *</label>
                    <textarea
                        className="kc-textarea"
                        rows={4}
                        value={reason}
                        onChange={e => setReason(e.target.value)}
                        placeholder="Jelaskan alasan penolakan kepada peserta..."
                        autoFocus
                    />
                </div>

                {/* Footer */}
                <div className="kc-modal-footer">
                    <button className="kc-btn-cancel" onClick={onClose}>
                        <X size={11} /> Batal
                    </button>
                    <button
                        className="kc-btn-confirm-reject"
                        disabled={!reason.trim()}
                        onClick={() => onConfirm(reason)}>
                        <XCircle size={11} /> Konfirmasi Tolak
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}