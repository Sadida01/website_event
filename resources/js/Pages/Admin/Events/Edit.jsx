import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FileText, CalendarDays, Tag, MapPin,
    Users, Save, X, Info, Pencil,
    ShieldCheck
} from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  .kc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
    margin-bottom: 20px;
  }

  .kc-panel-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 28px;
    border-bottom: 1px solid #e8e4de;
  }

  .kc-panel-icon {
    width: 32px; height: 32px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    flex-shrink: 0;
  }

  .kc-panel-body { padding: 24px 28px; }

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
  }
  .kc-input:focus { border-color: #c9a84c; background: #fff; }
  .kc-input::placeholder { color: #c0bbb4; }

  textarea.kc-input { resize: vertical; min-height: 90px; }

  .kc-field-error {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    color: #ef4444;
    margin-top: 5px;
    letter-spacing: 0.04em;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .kc-btn-save {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
    background: #1a1a1a; color: #fff;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 13px 28px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
  }
  .kc-btn-save:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .kc-btn-save:disabled { opacity: 0.5; cursor: not-allowed; }

  .kc-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: #6b6b6b;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 12px 24px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0; text-decoration: none;
  }
  .kc-btn-cancel:hover { border-color: #ef4444; color: #ef4444; }

  .kc-status-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-weight: 500;
    padding: 6px 16px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .kc-cat-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 500;
    color: #6b6b6b;
    border: 1px solid #e8e4de;
    padding: 5px 12px;
    background: #faf8f5;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .kc-info-note {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    color: #9a9a9a;
    font-weight: 300;
    border: 1px solid #e8e4de;
    padding: 10px 14px;
    background: #faf8f5;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
  }

  .kc-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  @media (max-width: 640px) {
    .kc-grid-2 { grid-template-columns: 1fr; }
  }

  .kc-dot {
    width: 7px; height: 7px; border-radius: 50%; display: inline-block; flex-shrink: 0;
  }
`;

const STATUS_OPTS = [
    { value: 'draft',    label: 'Draft'                        },
    { value: 'open',     label: 'Open — Buka Pendaftaran'      },
    { value: 'closed',   label: 'Closed — Tutup Pendaftaran'   },
    { value: 'ongoing',  label: 'Ongoing — Sedang Berlangsung' },
    { value: 'finished', label: 'Finished — Selesai'           },
];

const STATUS_STYLE = {
    draft:    { color: '#6b6b6b', dot: '#9a9a9a',  border: '#e8e4de', bg: '#faf8f5' },
    open:     { color: '#0d9488', dot: '#10b981',  border: '#99f6e4', bg: '#f0fdfa' },
    closed:   { color: '#b45309', dot: '#f59e0b',  border: '#fde68a', bg: '#fffbeb' },
    ongoing:  { color: '#1d4ed8', dot: '#3b82f6',  border: '#93c5fd', bg: '#eff6ff' },
    finished: { color: '#6d28d9', dot: '#8b5cf6',  border: '#c4b5fd', bg: '#f5f3ff' },
};

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

/* ── Section Panel ── */
function SectionPanel({ icon: Icon, title, children, delay = 0 }) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay }}
            className="kc-panel">
            <div className="kc-panel-header">
                <div className="kc-panel-icon">
                    <Icon size={15} />
                </div>
                <div>
                    <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a' }}>
                        {title}
                    </h2>
                </div>
            </div>
            <div className="kc-panel-body">{children}</div>
        </motion.div>
    );
}

/* ── Field wrapper ── */
function Field({ label, error, children }) {
    return (
        <div style={{ marginBottom: 16 }}>
            <label className="kc-label">{label}</label>
            {children}
            {error && (
                <p className="kc-field-error">
                    <Info size={10} /> {error}
                </p>
            )}
        </div>
    );
}

export default function EventEdit({ event }) {
    const { data, setData, patch, processing, errors } = useForm({
        title:              event.title,
        description:        event.description,
        rules:              event.rules ?? '',
        location:           event.location ?? '',
        registration_start: event.registration_start,
        registration_end:   event.registration_end,
        event_start:        event.event_start,
        event_end:          event.event_end,
        max_participants:   event.max_participants ?? '',
        status:             event.status,
    });

    function submit(e) {
        e.preventDefault();
        patch(route('admin.events.update', event.id));
    }

    const statusCfg = STATUS_STYLE[data.status] ?? STATUS_STYLE.draft;

    return (
        <AdminLayout header="Edit Event">
            <Head title="Edit Event" />
            <style>{styles}</style>

            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a', maxWidth: 860 }}>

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

                    <div style={{ position: 'relative', zIndex: 1, minWidth: 0, flex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Edit <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Event</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 420 }}>
                            {event.title}
                        </p>
                    </div>

                    {/* Status badge */}
                    <div className="hidden md:flex" style={{
                        position: 'relative', zIndex: 1,
                        flexShrink: 0, marginLeft: 24,
                    }}>
                        <span className="kc-status-badge" style={{
                            color: statusCfg.color,
                            border: `1px solid ${statusCfg.border}`,
                            background: statusCfg.bg,
                        }}>
                            <span className="kc-dot" style={{ background: statusCfg.dot }} />
                            {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
                        </span>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 56, position: 'relative', zIndex: 1, marginLeft: 20 }}>
                        ✏️
                    </motion.div>
                </motion.div>

                <form onSubmit={submit}>

                    {/* ── 01 Informasi Event ── */}
                    <SectionPanel icon={FileText} title="Informasi Event" delay={0.1}>
                        <Field label="Judul Event *" error={errors.title}>
                            <input className="kc-input" value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                placeholder="Contoh: Lomba Desain Layangan Nasional 2025" />
                        </Field>

                        <Field label="Deskripsi *" error={errors.description}>
                            <textarea className="kc-input" rows={4} value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                placeholder="Deskripsi lengkap event..." />
                        </Field>

                        <Field label="Peraturan">
                            <textarea className="kc-input" rows={3} value={data.rules}
                                onChange={e => setData('rules', e.target.value)}
                                placeholder="Peraturan dan syarat keikutsertaan..." />
                        </Field>

                        <div className="kc-grid-2">
                            <Field label="Lokasi">
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                    <input className="kc-input" style={{ paddingLeft: 32 }}
                                        value={data.location}
                                        onChange={e => setData('location', e.target.value)}
                                        placeholder="Kota / Online" />
                                </div>
                            </Field>
                            <Field label="Maks. Peserta">
                                <div style={{ position: 'relative' }}>
                                    <Users size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                    <input type="number" className="kc-input" style={{ paddingLeft: 32 }}
                                        value={data.max_participants}
                                        onChange={e => setData('max_participants', e.target.value)}
                                        placeholder="Kosongkan = tidak dibatasi" />
                                </div>
                            </Field>
                        </div>

                        <Field label="Status Event">
                            <div style={{ position: 'relative' }}>
                                <ShieldCheck size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                <select className="kc-input" style={{ paddingLeft: 32 }}
                                    value={data.status}
                                    onChange={e => setData('status', e.target.value)}>
                                    {STATUS_OPTS.map(o => (
                                        <option key={o.value} value={o.value}>{o.label}</option>
                                    ))}
                                </select>
                            </div>
                        </Field>
                    </SectionPanel>

                    {/* ── 02 Periode ── */}
                    <SectionPanel icon={CalendarDays} title="Periode Event" delay={0.15}>
                        <div className="kc-grid-2">
                            {[
                                { label: 'Mulai Pendaftaran *', key: 'registration_start' },
                                { label: 'Tutup Pendaftaran *', key: 'registration_end'   },
                                { label: 'Mulai Event *',       key: 'event_start'        },
                                { label: 'Selesai Event *',     key: 'event_end'          },
                            ].map(({ label, key }) => (
                                <Field key={key} label={label} error={errors[key]}>
                                    <input type="date" className="kc-input"
                                        value={data[key]}
                                        onChange={e => setData(key, e.target.value)} />
                                </Field>
                            ))}
                        </div>
                    </SectionPanel>

                    {/* ── 03 Kategori (read-only) ── */}
                    {event.categories?.length > 0 && (
                        <SectionPanel icon={Tag} title="Kategori Terdaftar" delay={0.2}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {event.categories.map(cat => (
                                    <span key={cat.id} className="kc-cat-tag">
                                        <Tag size={10} />
                                        {cat.name}
                                        {cat.max_participants && (
                                            <span style={{ color: '#c0bbb4', fontWeight: 300 }}>
                                                · maks. {cat.max_participants}
                                            </span>
                                        )}
                                    </span>
                                ))}
                            </div>
                            <div className="kc-info-note">
                                <Info size={12} color="#c9a84c" style={{ flexShrink: 0 }} />
                                Untuk mengubah kategori, hubungi developer atau buat event baru.
                            </div>
                        </SectionPanel>
                    )}

                    {/* ── Actions ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ display: 'flex', gap: 12, paddingBottom: 40, paddingTop: 8 }}>
                        <button type="submit" disabled={processing} className="kc-btn-save">
                            {processing ? (
                                <span style={{
                                    width: 11, height: 11, borderRadius: '50%',
                                    border: '2px solid currentColor',
                                    borderTopColor: 'transparent',
                                    display: 'inline-block',
                                    animation: 'spin 0.6s linear infinite',
                                }} />
                            ) : (
                                <Save size={13} />
                            )}
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                        <Link href={route('admin.events.index')} className="kc-btn-cancel">
                            <X size={13} />
                            Batal
                        </Link>
                    </motion.div>

                </form>
            </div>
        </AdminLayout>
    );
}