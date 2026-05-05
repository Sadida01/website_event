import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Megaphone, CalendarDays, FileText, Tag,
    Save, X, Info, Trophy, RefreshCw,
    AlertTriangle, ShieldCheck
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
    display: flex; align-items: center; gap: 12px;
    padding: 18px 28px;
    border-bottom: 1px solid #e8e4de;
  }
  .kc-panel-icon {
    width: 32px; height: 32px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; flex-shrink: 0;
  }
  .kc-panel-body { padding: 24px 28px; }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a; display: block; margin-bottom: 6px;
  }
  .kc-input {
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    border: 1px solid #e8e4de; padding: 11px 14px;
    background: #faf8f5; color: #1a1a1a; outline: none;
    width: 100%; transition: border-color 0.2s, background 0.2s;
    border-radius: 0; font-weight: 400; appearance: none;
  }
  .kc-input:focus { border-color: #c9a84c; background: #fff; }
  .kc-input::placeholder { color: #c0bbb4; }
  textarea.kc-input { resize: vertical; min-height: 140px; }

  .kc-field-error {
    font-family: 'DM Sans', sans-serif; font-size: 10px; color: #ef4444;
    margin-top: 5px; display: flex; align-items: center; gap: 4px;
  }

  /* Type radio buttons */
  .kc-type-btn {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 8px 16px;
    border: 1px solid #e8e4de;
    background: #faf8f5; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: #6b6b6b;
    transition: all 0.2s;
  }
  .kc-type-btn:hover { border-color: #c9a84c; color: #1a1a1a; }
  .kc-type-btn.active-info    { border-color: #6366f1; background: #eef2ff; color: #4338ca; }
  .kc-type-btn.active-winner  { border-color: #c9a84c; background: #fefcf5; color: #7a6a3a; }
  .kc-type-btn.active-update  { border-color: #3b82f6; background: #eff6ff; color: #1d4ed8; }
  .kc-type-btn.active-warning { border-color: #ef4444; background: #fff5f5; color: #b91c1c; }

  /* Publish toggle */
  .kc-toggle-track {
    width: 44px; height: 24px;
    border: 1px solid #e8e4de;
    background: #faf8f5;
    position: relative; cursor: pointer;
    transition: background 0.25s, border-color 0.25s;
    flex-shrink: 0;
  }
  .kc-toggle-track.on { background: #1a1a1a; border-color: #1a1a1a; }
  .kc-toggle-thumb {
    position: absolute; top: 3px;
    width: 16px; height: 16px;
    background: #c9a84c;
    transition: left 0.25s;
  }
  .kc-toggle-track.on .kc-toggle-thumb  { left: 22px; }
  .kc-toggle-track.off .kc-toggle-thumb { left: 3px; }

  .kc-publish-note {
    border: 1px solid #e8e4de;
    padding: 14px 16px;
    background: #faf8f5;
    display: flex; align-items: flex-start; gap: 12px;
    margin-top: 20px;
  }
  .kc-publish-note.on  { background: #f0fdfa; border-color: #99f6e4; }
  .kc-publish-note.off { background: #faf8f5; border-color: #e8e4de; }

  /* Status badge in banner */
  .kc-pub-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 6px 16px;
    display: inline-flex; align-items: center; gap: 7px;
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
  .kc-btn-save:disabled { opacity: 0.4; cursor: not-allowed; }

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

  .kc-field { margin-bottom: 20px; }
  .kc-field:last-child { margin-bottom: 0; }
`;

const TYPE_OPTS = [
    { value: 'info',    label: 'Info',       icon: Info          },
    { value: 'winner',  label: 'Pemenang',   icon: Trophy        },
    { value: 'update',  label: 'Update',     icon: RefreshCw     },
    { value: 'warning', label: 'Peringatan', icon: AlertTriangle },
];

function FieldError({ msg }) {
    if (!msg) return null;
    return (
        <p className="kc-field-error">
            <Info size={10} /> {msg}
        </p>
    );
}

export default function AnnouncementsEdit({ announcement, events }) {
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

            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a', maxWidth: 760 }}>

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
                            Edit <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Pengumuman</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 400 }}>
                            {announcement.title}
                        </p>
                    </div>

                    {/* Live publish status badge */}
                    <div className="hidden md:flex" style={{ position: 'relative', zIndex: 1, flexShrink: 0, marginLeft: 24, gap: 12, alignItems: 'center' }}>
                        <span className="kc-pub-badge" style={
                            data.is_published
                                ? { color: '#0d9488', border: '1px solid #99f6e4', background: 'rgba(240,253,250,0.12)' }
                                : { color: '#9a9a9a', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }
                        }>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: data.is_published ? '#10b981' : '#6b6b6b', display: 'inline-block' }} />
                            {data.is_published ? 'Sedang Tayang' : 'Draft'}
                        </span>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 52, position: 'relative', zIndex: 1, marginLeft: 20 }}>
                        📢
                    </motion.div>
                </motion.div>

                <form onSubmit={submit}>

                    {/* ── Detail Pengumuman ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div className="kc-panel-icon"><Megaphone size={15} /></div>
                            <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a' }}>
                                Detail Pengumuman
                            </h2>
                        </div>

                        <div className="kc-panel-body">

                            {/* Event */}
                            <div className="kc-field">
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <CalendarDays size={9} /> Event *
                                    </span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <CalendarDays size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                    <select className="kc-input" style={{ paddingLeft: 32 }}
                                        value={data.event_id}
                                        onChange={e => setData('event_id', e.target.value)}>
                                        <option value="">— Pilih Event —</option>
                                        {events.map(ev => (
                                            <option key={ev.id} value={ev.id}>{ev.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <FieldError msg={errors.event_id} />
                            </div>

                            {/* Judul */}
                            <div className="kc-field">
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <FileText size={9} /> Judul Pengumuman *
                                    </span>
                                </label>
                                <input className="kc-input" value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Judul pengumuman..." />
                                <FieldError msg={errors.title} />
                            </div>

                            {/* Isi */}
                            <div className="kc-field">
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <FileText size={9} /> Isi Pengumuman *
                                    </span>
                                </label>
                                <textarea className="kc-input" rows={6} value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    placeholder="Tulis isi pengumuman di sini..." />
                                <FieldError msg={errors.content} />
                            </div>

                            {/* Tipe */}
                            <div className="kc-field">
                                <label className="kc-label">
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <Tag size={9} /> Tipe Pengumuman *
                                    </span>
                                </label>
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                    {TYPE_OPTS.map(opt => {
                                        const Icon = opt.icon;
                                        const isActive = data.type === opt.value;
                                        return (
                                            <label key={opt.value}
                                                className={`kc-type-btn${isActive ? ` active-${opt.value}` : ''}`}>
                                                <input type="radio" name="type" value={opt.value}
                                                    checked={isActive}
                                                    onChange={() => setData('type', opt.value)}
                                                    style={{ display: 'none' }} />
                                                <Icon size={11} />
                                                {opt.label}
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Publish Toggle */}
                            <div style={{ borderTop: '1px solid #f5f1eb', paddingTop: 20 }}>
                                <label className="kc-label">Status Tayang</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div
                                        className={`kc-toggle-track ${data.is_published ? 'on' : 'off'}`}
                                        onClick={() => setData('is_published', !data.is_published)}>
                                        <div className="kc-toggle-thumb" />
                                    </div>
                                    <span style={{ fontSize: 12, fontWeight: 500, color: data.is_published ? '#0d9488' : '#9a9a9a' }}>
                                        {data.is_published ? 'Aktif — Sedang Tayang' : 'Draft — Tidak Terlihat'}
                                    </span>
                                </div>

                                <div className={`kc-publish-note ${data.is_published ? 'on' : 'off'}`}>
                                    <ShieldCheck size={14} color={data.is_published ? '#0d9488' : '#9a9a9a'} style={{ flexShrink: 0, marginTop: 1 }} />
                                    <p style={{ fontSize: 11, color: data.is_published ? '#0d9488' : '#9a9a9a', fontWeight: 300, lineHeight: 1.5 }}>
                                        {data.is_published
                                            ? 'Pengumuman ini dapat dilihat oleh seluruh peserta event.'
                                            : 'Pengumuman tersimpan sebagai draft dan tidak terlihat oleh peserta.'}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                    {/* ── Actions ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        style={{ display: 'flex', gap: 12, paddingBottom: 40, paddingTop: 4 }}>
                        <button type="submit" disabled={processing} className="kc-btn-save">
                            {processing ? (
                                <span style={{
                                    width: 11, height: 11, borderRadius: '50%',
                                    border: '2px solid currentColor', borderTopColor: 'transparent',
                                    display: 'inline-block', animation: 'spin 0.6s linear infinite',
                                }} />
                            ) : <Save size={13} />}
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                        <Link href={route('admin.announcements.index')} className="kc-btn-cancel">
                            <X size={13} /> Batal
                        </Link>
                    </motion.div>

                </form>
            </div>
        </AdminLayout>
    );
}