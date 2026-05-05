import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UserCog, PlusCircle, Trash2, ToggleLeft,
    ToggleRight, Tag, Users, ShieldCheck,
    CheckCircle2, XCircle, Save
} from 'lucide-react';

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

  .kc-panel-header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .kc-panel-icon {
    width: 32px; height: 32px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    flex-shrink: 0;
  }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    color: #9a9a9a;
    display: block;
    margin-bottom: 6px;
  }

  .kc-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    border: 1px solid #e8e4de;
    padding: 11px 14px;
    background: #faf8f5;
    color: #1a1a1a;
    outline: none;
    width: 100%;
    transition: border-color 0.2s, background 0.2s;
    border-radius: 0;
    font-weight: 400;
    appearance: none;
  }
  .kc-input:focus { border-color: #c9a84c; background: #fff; }

  .kc-btn-assign {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%;
    background: #1a1a1a; color: #fff;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 13px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    margin-top: 20px;
  }
  .kc-btn-assign:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .kc-btn-assign:disabled { opacity: 0.4; cursor: not-allowed; }

  .kc-assignment-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    border-bottom: 1px solid #f5f1eb;
    transition: background 0.15s;
    gap: 12px;
  }
  .kc-assignment-row:last-child { border-bottom: none; }
  .kc-assignment-row:hover { background: #faf8f5; }
  .kc-assignment-row.inactive { opacity: 0.5; }

  .kc-avatar {
    width: 36px; height: 36px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    font-size: 13px; font-weight: 500;
    flex-shrink: 0;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-avatar.inactive {
    background: #e8e4de;
    color: #9a9a9a;
  }

  .kc-status-dot {
    width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
    display: inline-block;
  }

  .kc-tag-small {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    color: #6b6b6b;
    border: 1px solid #e8e4de;
    padding: 2px 8px;
    background: #faf8f5;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .kc-btn-toggle {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase;
    padding: 6px 10px;
    border: 1px solid #e8e4de;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex; align-items: center; gap: 4px;
    border-radius: 0;
  }
  .kc-btn-toggle.active   { color: #b45309; border-color: #fde68a; }
  .kc-btn-toggle.active:hover { background: #fef3c7; }
  .kc-btn-toggle.inactive { color: #0d9488; border-color: #99f6e4; }
  .kc-btn-toggle.inactive:hover { background: #f0fdfa; }

  .kc-btn-remove {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.12em;
    padding: 6px 10px;
    border: 1px solid #fca5a5;
    background: transparent;
    color: #ef4444;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex; align-items: center; gap: 4px;
    border-radius: 0;
  }
  .kc-btn-remove:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  .kc-count-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase;
    padding: 4px 12px;
    border: 1px solid #e8e4de;
    background: #faf8f5;
    color: #6b6b6b;
  }

  .kc-stat-chip {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 5px 12px;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .kc-stat-chip.active   { color: #0d9488; border: 1px solid #99f6e4; background: rgba(240,253,250,0.15); }
  .kc-stat-chip.inactive { color: #9a9a9a; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); }

  .kc-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: start;
  }
  @media (max-width: 768px) {
    .kc-grid-2 { grid-template-columns: 1fr; }
  }
`;

const stagger = { show: { transition: { staggerChildren: 0.07 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export default function JuryAssignmentsIndex({ event, availableJury }) {
    const assignments   = event.jury_assignments ?? [];
    const activeCount   = assignments.filter(a => a.is_active).length;
    const inactiveCount = assignments.length - activeCount;

    const { data, setData, post, processing, reset } = useForm({
        user_id:     '',
        category_id: '',
    });

    function assign(e) {
        e.preventDefault();
        post(route('admin.jury.assign', event.id), { onSuccess: () => reset() });
    }

    function remove(assignmentId) {
        if (confirm('Hapus penugasan juri ini?')) {
            router.delete(route('admin.jury.destroy', assignmentId));
        }
    }

    function toggle(assignmentId) {
        router.patch(route('admin.jury.toggle', assignmentId));
    }

    return (
        <AdminLayout header={`Penugasan Juri — ${event.title}`}>
            <Head title="Penugasan Juri" />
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

                    <div style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Penugasan <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Juri</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 420 }}>
                            {event.title}
                        </p>
                    </div>

                    {/* Stats chips */}
                    <div className="hidden md:flex" style={{ gap: 8, position: 'relative', zIndex: 1, flexShrink: 0, marginLeft: 24 }}>
                        <span className="kc-stat-chip active">
                            <CheckCircle2 size={11} />
                            {activeCount} Aktif
                        </span>
                        {inactiveCount > 0 && (
                            <span className="kc-stat-chip inactive">
                                <XCircle size={11} />
                                {inactiveCount} Nonaktif
                            </span>
                        )}
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 56, position: 'relative', zIndex: 1, marginLeft: 20 }}>
                        👨‍⚖️
                    </motion.div>
                </motion.div>

                {/* ── 2-column layout ── */}
                <div className="kc-grid-2" style={{ maxWidth: 900 }}>

                    {/* ── Form Assign ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div className="kc-panel-header-left">
                                <div className="kc-panel-icon">
                                    <PlusCircle size={15} />
                                </div>
                                <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a' }}>
                                    Tambah Juri
                                </h2>
                            </div>
                        </div>

                        <form onSubmit={assign} style={{ padding: '20px 24px 24px' }}>
                            <div style={{ marginBottom: 16 }}>
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <Users size={9} /> Pilih Juri *
                                    </span>
                                </label>
                                <select className="kc-input"
                                    value={data.user_id}
                                    onChange={e => setData('user_id', e.target.value)}>
                                    <option value="">— Pilih Juri —</option>
                                    {availableJury.map(j => (
                                        <option key={j.id} value={j.id}>{j.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ marginBottom: 4 }}>
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <Tag size={9} /> Kategori (opsional)
                                    </span>
                                </label>
                                <select className="kc-input"
                                    value={data.category_id}
                                    onChange={e => setData('category_id', e.target.value)}>
                                    <option value="">Semua Kategori</option>
                                    {event.categories?.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit" disabled={processing || !data.user_id}
                                className="kc-btn-assign">
                                {processing ? (
                                    <>
                                        <span style={{
                                            width: 11, height: 11, borderRadius: '50%',
                                            border: '2px solid currentColor',
                                            borderTopColor: 'transparent',
                                            display: 'inline-block',
                                            animation: 'spin 0.6s linear infinite',
                                        }} />
                                        Menugaskan...
                                    </>
                                ) : (
                                    <>
                                        <Save size={12} />
                                        Tugaskan Juri
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>

                    {/* ── Daftar Juri ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div className="kc-panel-header-left">
                                <div className="kc-panel-icon">
                                    <ShieldCheck size={15} />
                                </div>
                                <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a' }}>
                                    Juri Ditugaskan
                                </h2>
                            </div>
                            {assignments.length > 0 && (
                                <span className="kc-count-badge">{assignments.length} juri</span>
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
                                    style={{ fontSize: 40, marginBottom: 12 }}>👨‍⚖️</motion.div>
                                <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>
                                    Belum ada juri yang ditugaskan.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div initial="hidden" animate="show" variants={stagger}>
                                <AnimatePresence>
                                    {assignments.map(a => (
                                        <AssignmentRow
                                            key={a.id}
                                            assignment={a}
                                            onToggle={() => toggle(a.id)}
                                            onRemove={() => remove(a.id)}
                                        />
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </motion.div>

                </div>
            </div>
        </AdminLayout>
    );
}

/* ── Assignment Row ── */
function AssignmentRow({ assignment: a, onToggle, onRemove }) {
    return (
        <motion.div
            variants={fadeUp}
            layout
            exit={{ opacity: 0, x: 12 }}
            className={`kc-assignment-row${a.is_active ? '' : ' inactive'}`}>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
                <div className={`kc-avatar${a.is_active ? '' : ' inactive'}`}>
                    {a.jury?.name?.charAt(0).toUpperCase() ?? 'J'}
                </div>
                <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 4 }}>
                        {a.jury?.name}
                    </p>
                    <span className="kc-tag-small">
                        <Tag size={8} />
                        {a.category?.name ?? 'Semua Kategori'}
                    </span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                {/* Status dot — mobile only hint */}
                <span className="kc-status-dot" style={{
                    background: a.is_active ? '#10b981' : '#d1d5db'
                }} />

                <button onClick={onToggle}
                    className={`kc-btn-toggle ${a.is_active ? 'active' : 'inactive'}`}>
                    {a.is_active
                        ? <ToggleRight size={11} />
                        : <ToggleLeft  size={11} />}
                    <span className="hidden sm:inline">
                        {a.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    </span>
                </button>

                <button onClick={onRemove} className="kc-btn-remove">
                    <Trash2 size={11} />
                </button>
            </div>
        </motion.div>
    );
}