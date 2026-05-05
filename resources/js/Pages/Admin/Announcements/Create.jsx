import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Megaphone, CalendarDays, FileText, Tag,
    Save, X, Info, Trophy, RefreshCw,
    AlertTriangle, PlusCircle, Pencil
} from 'lucide-react';

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Section Card ── */
  .kc-section-card {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
    margin-bottom: 24px;
  }
  .kc-section-header {
    display: flex; align-items: center; gap: 10px;
    padding: 16px 24px;
    border-bottom: 1px solid #e8e4de;
    background: #faf8f5;
  }
  .kc-section-icon {
    width: 32px; height: 32px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  /* ── Label ── */
  .kc-label {
    display: flex; align-items: center; gap: 5px;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a;
    margin-bottom: 8px;
  }

  /* ── Inputs ── */
  .kc-input {
    font-family: 'DM Sans', sans-serif;
    border: 1px solid #e8e4de;
    padding: 10px 14px;
    font-size: 13px; font-weight: 300;
    color: #1a1a1a; background: #fff;
    outline: none; width: 100%;
    transition: border-color 0.2s;
    border-radius: 0;
  }
  .kc-input:focus { border-color: #c9a84c; }
  .kc-input::placeholder { color: #d4d0ca; }
  .kc-input-select { appearance: none; cursor: pointer; }

  /* ── Field Error ── */
  .kc-field-error {
    display: flex; align-items: center; gap: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; color: #ef4444; font-weight: 400;
    margin-top: 6px;
  }

  /* ── Type Radio ── */
  .kc-type-opt {
    display: inline-flex; align-items: center; gap: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; border: 1px solid #e8e4de;
    padding: 8px 16px; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
    color: #6b6b6b; background: #faf8f5;
  }
  .kc-type-opt:hover { border-color: #c9a84c; color: #1a1a1a; }
  .kc-type-opt-active-info    { color: #4338ca; border-color: #c7d2fe; background: #eef2ff; }
  .kc-type-opt-active-winner  { color: #b45309; border-color: #fcd34d; background: #fffbeb; }
  .kc-type-opt-active-update  { color: #1d4ed8; border-color: #93c5fd; background: #eff6ff; }
  .kc-type-opt-active-warning { color: #b91c1c; border-color: #fca5a5; background: #fff5f5; }

  /* ── Toggle ── */
  .kc-toggle-track {
    position: relative; display: inline-flex; align-items: center;
    width: 44px; height: 24px;
    border: 1px solid #e8e4de;
    background: #faf8f5;
    cursor: pointer; transition: all 0.25s; flex-shrink: 0;
  }
  .kc-toggle-track.on { background: #1a1a1a; border-color: #1a1a1a; }
  .kc-toggle-thumb {
    position: absolute;
    width: 16px; height: 16px;
    background: #c0bbb4;
    transition: all 0.25s;
    left: 3px;
  }
  .kc-toggle-track.on .kc-toggle-thumb {
    left: 23px; background: #c9a84c;
  }

  /* ── Publish chip ── */
  .kc-publish-chip {
    display: none;
    align-items: center; gap: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase;
    font-weight: 500; border: 1px solid;
    padding: 6px 14px; flex-shrink: 0;
  }
  @media (min-width: 768px) { .kc-publish-chip { display: inline-flex; } }
  .kc-chip-tayang { color: #065f46; border-color: #6ee7b7; background: rgba(16,185,129,0.08); }
  .kc-chip-draft  { color: #9a9a9a; border-color: #e8e4de; background: rgba(250,248,245,0.6); }

  /* ── Save Button ── */
  .kc-btn-save {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 7px;
    background: #c9a84c; color: #1a1a1a;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase;
    padding: 12px 28px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
  }
  .kc-btn-save:hover:not(:disabled) { background: #b8963e; }
  .kc-btn-save:disabled { opacity: 0.55; cursor: not-allowed; }

  /* ── Cancel Button ── */
  .kc-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 7px;
    background: transparent; color: #6b6b6b;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.18em; text-transform: uppercase;
    padding: 11px 28px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
    text-decoration: none;
  }
  .kc-btn-cancel:hover { border-color: #ef4444; color: #ef4444; }

  /* ── Spinner ── */
  @keyframes spin { to { transform: rotate(360deg); } }
  .kc-spinner {
    width: 12px; height: 12px; border-radius: 50%;
    border: 2px solid currentColor;
    border-top-color: transparent;
    display: inline-block;
    animation: spin 0.6s linear infinite;
  }

  /* ── Divider ── */
  .kc-divider { border: none; border-top: 1px solid #f5f1eb; margin: 20px 0; }
`;

/* ─── Animations ─────────────────────────────────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

/* ─── Type Options ───────────────────────────────────────────────────────── */
const TYPE_OPTS = [
    { value: 'info',    label: 'Info',       icon: Info          },
    { value: 'winner',  label: 'Pemenang',   icon: Trophy        },
    { value: 'update',  label: 'Update',     icon: RefreshCw     },
    { value: 'warning', label: 'Peringatan', icon: AlertTriangle },
];

/* ─── Field Error ────────────────────────────────────────────────────────── */
function FieldError({ msg }) {
    if (!msg) return null;
    return (
        <p className="kc-field-error">
            <Info size={11} /> {msg}
        </p>
    );
}

/* ─── Section Card ───────────────────────────────────────────────────────── */
function SectionCard({ icon: Icon, title, children, delay = 0 }) {
    return (
        <motion.div
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ delay }}
            className="kc-section-card">
            <div className="kc-section-header">
                <div className="kc-section-icon">
                    <Icon size={14} color="#c9a84c" />
                </div>
                <span style={{
                    fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: '#6b6b6b', fontWeight: 500, fontFamily: "'DM Sans', sans-serif"
                }}>
                    {title}
                </span>
            </div>
            <div style={{ padding: '24px' }}>{children}</div>
        </motion.div>
    );
}

/* ─── Hero Banner ────────────────────────────────────────────────────────── */
function HeroBanner({ icon: Icon, title, italicWord, subtitle, emoji, rightSlot }) {
    return (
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
                <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>
                    ✦ Panel Administrator
                </span>
                <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                    {title} <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>{italicWord}</em>
                </h1>
                <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                    {subtitle}
                </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}>
                {rightSlot}
                <motion.div
                    animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="hidden md:block"
                    style={{ fontSize: 56 }}>
                    {emoji}
                </motion.div>
            </div>
        </motion.div>
    );
}

/* ─── Shared Form Fields ─────────────────────────────────────────────────── */
function AnnouncementFormFields({ data, setData, errors, events }) {
    return (
        <SectionCard icon={Megaphone} title="Detail Pengumuman" delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* Event */}
                <div>
                    <label className="kc-label">
                        <CalendarDays size={11} /> Event
                    </label>
                    <select
                        className="kc-input kc-input-select"
                        value={data.event_id}
                        onChange={e => setData('event_id', e.target.value)}>
                        <option value="">-- Pilih Event --</option>
                        {events.map(ev => (
                            <option key={ev.id} value={ev.id}>{ev.title}</option>
                        ))}
                    </select>
                    <FieldError msg={errors.event_id} />
                </div>

                {/* Judul */}
                <div>
                    <label className="kc-label">
                        <FileText size={11} /> Judul Pengumuman
                    </label>
                    <input
                        className="kc-input"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        placeholder="Contoh: Pengumuman Pemenang Lomba Layangan 2025"
                    />
                    <FieldError msg={errors.title} />
                </div>

                {/* Isi */}
                <div>
                    <label className="kc-label">
                        <FileText size={11} /> Isi Pengumuman
                    </label>
                    <textarea
                        className="kc-input"
                        rows={6}
                        value={data.content}
                        onChange={e => setData('content', e.target.value)}
                        placeholder="Tulis isi pengumuman di sini..."
                        style={{ resize: 'vertical' }}
                    />
                    <FieldError msg={errors.content} />
                </div>

                {/* Tipe */}
                <div>
                    <label className="kc-label">
                        <Tag size={11} /> Tipe Pengumuman
                    </label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {TYPE_OPTS.map(opt => {
                            const Icon     = opt.icon;
                            const isActive = data.type === opt.value;
                            return (
                                <motion.label
                                    key={opt.value}
                                    whileTap={{ scale: 0.96 }}
                                    className={`kc-type-opt ${isActive ? `kc-type-opt-active-${opt.value}` : ''}`}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value={opt.value}
                                        checked={isActive}
                                        onChange={() => setData('type', opt.value)}
                                        style={{ display: 'none' }}
                                    />
                                    <Icon size={11} />
                                    {opt.label}
                                </motion.label>
                            );
                        })}
                    </div>
                </div>

                {/* Publish Toggle */}
                <div>
                    <hr className="kc-divider" />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div
                            className={`kc-toggle-track ${data.is_published ? 'on' : ''}`}
                            onClick={() => setData('is_published', !data.is_published)}>
                            <div className="kc-toggle-thumb" />
                        </div>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>
                                {data.is_published ? '✦ Langsung tayangkan' : 'Simpan sebagai draft'}
                            </p>
                            <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                {data.is_published
                                    ? 'Peserta akan langsung melihat pengumuman ini'
                                    : 'Pengumuman tidak akan terlihat oleh peserta'}
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </SectionCard>
    );
}

/* ─── Form Action Buttons ────────────────────────────────────────────────── */
function FormActions({ processing, submitLabel, backRoute }) {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            style={{ display: 'flex', gap: 12, paddingBottom: 40 }}>
            <button type="submit" disabled={processing} className="kc-btn-save">
                {processing ? (
                    <><span className="kc-spinner" /> Menyimpan...</>
                ) : (
                    <><Save size={12} /> {submitLabel}</>
                )}
            </button>
            <Link href={backRoute} className="kc-btn-cancel">
                <X size={12} /> Batal
            </Link>
        </motion.div>
    );
}

/* ─── Publish Chip (Edit banner) ─────────────────────────────────────────── */
function PublishStatusChip({ published }) {
    return (
        <div className={`kc-publish-chip ${published ? 'kc-chip-tayang' : 'kc-chip-draft'}`}>
            <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: published ? '#10b981' : '#c0bbb4',
                flexShrink: 0,
            }} />
            {published ? 'Sedang Tayang' : 'Draft'}
        </div>
    );
}

/* ════════════════════════════════════════
   CREATE
════════════════════════════════════════ */
export function AnnouncementsCreate({ events }) {
    const { data, setData, post, processing, errors } = useForm({
        event_id:     '',
        title:        '',
        content:      '',
        type:         'info',
        is_published: false,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.announcements.store'));
    }

    return (
        <AdminLayout header="Buat Pengumuman">
            <Head title="Buat Pengumuman" />
            <style>{styles}</style>

            <div className="kc-adm">
                <HeroBanner
                    icon={PlusCircle}
                    title="Buat"
                    italicWord="Pengumuman"
                    subtitle="Isi detail pengumuman yang akan ditampilkan kepada peserta."
                    emoji="📢"
                />

                <form onSubmit={submit} style={{ maxWidth: 680 }}>
                    <AnnouncementFormFields
                        data={data} setData={setData}
                        errors={errors} events={events}
                    />
                    <FormActions
                        processing={processing}
                        submitLabel="Simpan Pengumuman"
                        backRoute={route('admin.announcements.index')}
                    />
                </form>
            </div>
        </AdminLayout>
    );
}

/* ════════════════════════════════════════
   EDIT
════════════════════════════════════════ */
export function AnnouncementsEdit({ announcement, events }) {
    const { data, setData, patch, processing, errors } = useForm({
        event_id:     announcement.event_id,
        title:        announcement.title,
        content:      announcement.content,
        type:         announcement.type,
        is_published: announcement.is_published,
    });

    function submit(e) {
        e.preventDefault();
        patch(route('admin.announcements.update', announcement.id));
    }

    return (
        <AdminLayout header="Edit Pengumuman">
            <Head title="Edit Pengumuman" />
            <style>{styles}</style>

            <div className="kc-adm">
                <HeroBanner
                    icon={Pencil}
                    title="Edit"
                    italicWord="Pengumuman"
                    subtitle={announcement.title}
                    emoji="✏️"
                    rightSlot={<PublishStatusChip published={data.is_published} />}
                />

                <form onSubmit={submit} style={{ maxWidth: 680 }}>
                    <AnnouncementFormFields
                        data={data} setData={setData}
                        errors={errors} events={events}
                    />
                    <FormActions
                        processing={processing}
                        submitLabel="Simpan Perubahan"
                        backRoute={route('admin.announcements.index')}
                    />
                </form>
            </div>
        </AdminLayout>
    );
}

export default AnnouncementsCreate;