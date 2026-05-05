import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileImage, Filter, CheckCircle2, XCircle,
    ChevronLeft, ChevronRight, Eye, Star,
    AlertTriangle, X, Tag, Image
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
  .kc-table td { padding: 14px 20px; border-bottom: 1px solid #f5f1eb; vertical-align: middle; }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  /* Avatar */
  .kc-avatar {
    width: 32px; height: 32px; background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; font-size: 12px; font-weight: 500;
    flex-shrink: 0; font-family: 'DM Sans', sans-serif; letter-spacing: 0.04em;
  }

  /* Photo thumb */
  .kc-thumb {
    width: 56px; height: 40px; object-fit: cover;
    border: 1px solid #e8e4de; flex-shrink: 0;
  }
  .kc-thumb-placeholder {
    width: 56px; height: 40px; background: #faf8f5;
    border: 1px solid #e8e4de; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }

  /* Status badges */
  .kc-status {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; padding: 4px 10px; border: 1px solid;
    font-family: 'DM Sans', sans-serif; white-space: nowrap;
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

  /* Category tag */
  .kc-tag {
    display: inline-block; font-size: 9px; letter-spacing: 0.14em;
    text-transform: uppercase; font-weight: 500; color: #6b6b6b;
    border: 1px solid #e8e4de; padding: 3px 10px; background: #faf8f5;
    font-family: 'DM Sans', sans-serif;
  }

  /* Score chip */
  .kc-score {
    display: inline-flex; align-items: center; gap: 4px;
    font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500;
  }
  .kc-score-filled { color: #c9a84c; }
  .kc-score-empty  { color: #d1cdc7; }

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

  .kc-btn-detail {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 5px;
    background: transparent; color: #6b6b6b; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 6px 12px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0; text-decoration: none;
  }
  .kc-btn-detail:hover { border-color: #1a1a1a; color: #1a1a1a; }

  .kc-btn-approve {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 5px;
    background: #1a1a1a; color: #fff; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 6px 12px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
  }
  .kc-btn-approve:hover { background: #10b981; }

  .kc-btn-reject {
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 5px;
    background: transparent; color: #ef4444; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 5px 12px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .kc-btn-reject:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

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

  /* Modal */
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
  .kc-modal-footer { display: flex; gap: 10px; padding: 0 28px 28px; }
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
    transition: all 0.2s; border-radius: 0;
    display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .kc-btn-cancel:hover { border-color: #1a1a1a; color: #1a1a1a; }
  .kc-btn-confirm-reject {
    flex: 1; font-family: 'DM Sans', sans-serif; font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    background: #ef4444; color: #fff;
    padding: 11px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .kc-btn-confirm-reject:hover:not(:disabled) { background: #dc2626; }
  .kc-btn-confirm-reject:disabled { opacity: 0.4; cursor: not-allowed; }
`;

const STATUS_CFG = {
    draft:     { label: 'Draft',     cls: 'kc-status-draft',     dot: 'kc-dot-draft'     },
    submitted: { label: 'Dikirim',   cls: 'kc-status-submitted', dot: 'kc-dot-submitted' },
    approved:  { label: 'Disetujui', cls: 'kc-status-approved',  dot: 'kc-dot-approved'  },
    rejected:  { label: 'Ditolak',   cls: 'kc-status-rejected',  dot: 'kc-dot-rejected'  },
};

/* ══════════════════════════════════════════
   Page Component
══════════════════════════════════════════ */
export default function SubmissionsIndex({ submissions, events, filters }) {
    const [eventFilter,  setEventFilter]  = useState(filters.event_id ?? '');
    const [statusFilter, setStatusFilter] = useState(filters.status   ?? '');
    const [rejectModal,  setRejectModal]  = useState(null);

    function applyFilter() {
        router.get(route('admin.submissions.index'),
            { event_id: eventFilter, status: statusFilter },
            { preserveState: true });
    }

    function approve(id) {
        if (confirm('Setujui karya ini untuk dinilai juri?')) {
            router.patch(route('admin.submissions.approve', id));
        }
    }

    return (
        <AdminLayout header="Manajemen Karya">
            <Head title="Karya" />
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
                            Manajemen <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Karya</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Total <strong style={{ color: '#c9a84c' }}>{submissions.total}</strong> karya masuk dalam sistem.
                        </p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        🖼️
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
                            Saring Karya
                        </h2>
                    </div>

                    <div style={{ padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <label className="kc-label">Filter Event</label>
                            <select className="kc-input" value={eventFilter} onChange={e => setEventFilter(e.target.value)}>
                                <option value="">Semua Event</option>
                                {events.map(ev => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
                            </select>
                        </div>
                        <div style={{ minWidth: 160 }}>
                            <label className="kc-label">Status</label>
                            <select className="kc-input" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                                <option value="">Semua Status</option>
                                <option value="submitted">Dikirim</option>
                                <option value="approved">Disetujui</option>
                                <option value="rejected">Ditolak</option>
                                <option value="draft">Draft</option>
                            </select>
                        </div>
                        <button className="kc-btn-apply" onClick={applyFilter}>
                            <Filter size={11} /> Terapkan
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
                                ✦ Data Karya
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Daftar Karya
                            </h2>
                        </div>
                        <div style={{
                            background: '#1a1a1a', color: '#c9a84c',
                            fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase',
                            padding: '5px 14px', fontFamily: "'DM Sans', sans-serif",
                        }}>
                            {submissions.total} karya
                        </div>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        <table className="kc-table">
                            <thead>
                                <tr>
                                    {['Karya', 'Peserta', 'Event / Kategori', 'Penilaian', 'Status', 'Aksi'].map(h => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {submissions.data.length === 0 && (
                                    <tr>
                                        <td colSpan={6} style={{ textAlign: 'center', padding: '56px 24px' }}>
                                            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: 40, marginBottom: 12 }}>🖼️</motion.div>
                                            <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>Belum ada karya yang dikirim.</p>
                                        </td>
                                    </tr>
                                )}
                                <AnimatePresence>
                                    {submissions.data.map((sub, i) => (
                                        <SubRow key={sub.id} sub={sub} index={i}
                                            onApprove={approve}
                                            onReject={() => setRejectModal({ id: sub.id, title: sub.title })} />
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px 24px' }}>
                        {submissions.data.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '48px 0' }}>
                                <div style={{ fontSize: 40, marginBottom: 12 }}>🖼️</div>
                                <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>Belum ada karya yang dikirim.</p>
                            </div>
                        )}
                        <AnimatePresence>
                            {submissions.data.map((sub, i) => (
                                <SubMobileCard key={sub.id} sub={sub} index={i}
                                    onApprove={approve}
                                    onReject={() => setRejectModal({ id: sub.id, title: sub.title })} />
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Pagination */}
                    {submissions.last_page > 1 && (
                        <div style={{
                            padding: '16px 28px', borderTop: '1px solid #e8e4de',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
                        }}>
                            <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                Halaman <strong style={{ color: '#1a1a1a' }}>{submissions.current_page}</strong> dari <strong style={{ color: '#1a1a1a' }}>{submissions.last_page}</strong>
                            </span>
                            <div style={{ display: 'flex', gap: 4 }}>
                                {submissions.prev_page_url && (
                                    <Link href={submissions.prev_page_url} className="kc-page-btn">
                                        <ChevronLeft size={12} /> Sebelumnya
                                    </Link>
                                )}
                                {submissions.next_page_url && (
                                    <Link href={submissions.next_page_url} className="kc-page-btn">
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
                        title={rejectModal.title}
                        onConfirm={reason => {
                            router.patch(route('admin.submissions.reject', rejectModal.id),
                                { reason },
                                { onSuccess: () => setRejectModal(null) });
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
function SubRow({ sub, index, onApprove, onReject }) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}>

            {/* Karya */}
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sub.photo_url ? (
                        <img src={`/storage/${sub.photo_url}`} alt="foto karya" className="kc-thumb" />
                    ) : (
                        <div className="kc-thumb-placeholder">
                            <Image size={14} color="#c0bbb4" />
                        </div>
                    )}
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {sub.title}
                    </p>
                </div>
            </td>

            {/* Peserta */}
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="kc-avatar">{sub.user?.name?.charAt(0).toUpperCase()}</div>
                    <div>
                        <p style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>{sub.user?.name}</p>
                        <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>{sub.user?.email}</p>
                    </div>
                </div>
            </td>

            {/* Event / Kategori */}
            <td>
                <p style={{ fontSize: 11, color: '#4a4a4a', fontWeight: 300, maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 5 }}>
                    {sub.registration?.event?.title}
                </p>
                <span className="kc-tag">{sub.registration?.category?.name}</span>
            </td>

            {/* Penilaian */}
            <td style={{ textAlign: 'center' }}>
                <span className={`kc-score ${sub.scores_count > 0 ? 'kc-score-filled' : 'kc-score-empty'}`}>
                    <Star size={12} fill="currentColor" />
                    {sub.scores_count}
                </span>
                <p style={{ fontSize: 10, color: '#c0bbb4', fontWeight: 300, marginTop: 3, fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.08em' }}>penilaian</p>
            </td>

            {/* Status */}
            <td><StatusBadge status={sub.status} /></td>

            {/* Aksi */}
            <td><ActionCell sub={sub} onApprove={onApprove} onReject={onReject} /></td>
        </motion.tr>
    );
}

/* ══════════════════════════════════════════
   Mobile Card
══════════════════════════════════════════ */
function SubMobileCard({ sub, index, onApprove, onReject }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="kc-mobile-card">

            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                {sub.photo_url ? (
                    <img src={`/storage/${sub.photo_url}`} alt="foto karya" className="kc-thumb" style={{ width: 64, height: 48 }} />
                ) : (
                    <div className="kc-thumb-placeholder" style={{ width: 64, height: 48 }}>
                        <Image size={16} color="#c0bbb4" />
                    </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                        <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub.title}</p>
                        <StatusBadge status={sub.status} />
                    </div>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>{sub.user?.name}</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif", overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 160, whiteSpace: 'nowrap' }}>
                    {sub.registration?.event?.title}
                </span>
                <span className="kc-tag">{sub.registration?.category?.name}</span>
                <span className={`kc-score ${sub.scores_count > 0 ? 'kc-score-filled' : 'kc-score-empty'}`} style={{ fontSize: 11 }}>
                    <Star size={11} fill="currentColor" /> {sub.scores_count} penilaian
                </span>
            </div>

            <ActionCell sub={sub} onApprove={onApprove} onReject={onReject} mobile />
        </motion.div>
    );
}

/* ══════════════════════════════════════════
   Action Cell
══════════════════════════════════════════ */
function ActionCell({ sub, onApprove, onReject, mobile }) {
    return (
        <div style={{ display: 'flex', flexDirection: mobile ? 'row' : 'column', gap: 6, width: mobile ? '100%' : undefined }}>
            <Link
                href={route('admin.submissions.show', sub.id)}
                className="kc-btn-detail"
                style={{ flex: mobile ? 1 : 'none', justifyContent: mobile ? 'center' : undefined }}>
                <Eye size={11} /> Detail
            </Link>
            {sub.status === 'submitted' && (
                <>
                    <button className="kc-btn-approve"
                        style={{ flex: mobile ? 1 : 'none', justifyContent: mobile ? 'center' : undefined }}
                        onClick={() => onApprove(sub.id)}>
                        <CheckCircle2 size={11} /> Setujui
                    </button>
                    <button className="kc-btn-reject"
                        style={{ flex: mobile ? 1 : 'none', justifyContent: mobile ? 'center' : undefined }}
                        onClick={onReject}>
                        <XCircle size={11} /> Tolak
                    </button>
                </>
            )}
        </div>
    );
}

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
   Reject Modal
══════════════════════════════════════════ */
function RejectModal({ title, onConfirm, onClose }) {
    const [reason, setReason] = useState('');
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="kc-modal-overlay"
            onClick={e => e.target === e.currentTarget && onClose()}>
            <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="kc-modal">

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
                                Tolak Karya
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

                <div className="kc-modal-body">
                    <p style={{ fontSize: 13, color: '#6b6b6b', fontWeight: 300, marginBottom: 20, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
                        Karya <strong style={{ color: '#1a1a1a', fontWeight: 500 }}>"{title}"</strong> akan ditolak. Berikan alasan yang jelas untuk peserta.
                    </p>
                    <label className="kc-label">Alasan Penolakan *</label>
                    <textarea
                        className="kc-textarea"
                        rows={4}
                        value={reason}
                        onChange={e => setReason(e.target.value)}
                        placeholder="Jelaskan alasan penolakan karya..."
                        autoFocus
                    />
                </div>

                <div className="kc-modal-footer">
                    <button className="kc-btn-cancel" onClick={onClose}>
                        <X size={11} /> Batal
                    </button>
                    <button
                        className="kc-btn-confirm-reject"
                        disabled={!reason.trim()}
                        onClick={() => reason.trim() && onConfirm(reason)}>
                        <XCircle size={11} /> Konfirmasi Tolak
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}