import UserLayout from '@/Layouts/UserLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';
import {
    CalendarDays, MapPin, Clock, Users, Tag,
    MessageSquare, CheckCircle2, AlertCircle,
    ChevronRight, Info, Shield, Timer, ArrowLeft,
} from 'lucide-react';

/* ─────────────────── styles ─────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .rc * { box-sizing: border-box; }
  .rc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* Panel */
  .rc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
    margin-bottom: 16px;
  }
  .rc-panel-hd {
    display: flex; align-items: center; gap: 10px;
    padding: 16px 24px;
    border-bottom: 1px solid #e8e4de;
  }

  /* Meta pill */
  .rc-pill {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase;
    font-weight: 500; padding: 5px 12px;
    border: 1px solid #e8e4de; color: #6b6b6b; background: #faf8f5;
  }

  /* Date block */
  .rc-date-block {
    padding: 14px 16px;
    border: 1px solid #e8e4de;
    background: #faf8f5;
    margin-bottom: 8px;
  }
  .rc-date-block:last-child { margin-bottom: 0; }

  /* Category card */
  .rc-cat-card {
    position: relative; text-align: left;
    padding: 16px 18px;
    border: 1px solid #e8e4de;
    background: #fff;
    cursor: pointer; transition: border-color 0.2s, background 0.2s;
    width: 100%;
  }
  .rc-cat-card:hover:not(:disabled) { border-color: #c9a84c; }
  .rc-cat-card.rc-cat-selected { border-color: #c9a84c; background: #faf8f5; }
  .rc-cat-card:disabled { opacity: 0.45; cursor: not-allowed; }

  /* Input */
  .rc-input {
    font-family: 'DM Sans', sans-serif;
    width: 100%; border: 1px solid #e8e4de;
    background: #faf8f5; padding: 11px 14px;
    font-size: 13px; color: #1a1a1a; border-radius: 0;
    outline: none; transition: border-color 0.2s;
    resize: vertical;
  }
  .rc-input:focus { border-color: #c9a84c; background: #fff; }
  .rc-input::placeholder { color: #c0bbb4; }

  /* Label */
  .rc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a; display: block; margin-bottom: 6px;
  }

  /* Submit btn */
  .rc-btn-submit {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
    padding: 14px 32px; border: none; cursor: pointer;
    border-radius: 0; transition: background 0.2s; flex: 1;
  }
  .rc-btn-submit:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .rc-btn-submit:disabled { opacity: 0.45; cursor: not-allowed; }

  /* Cancel btn */
  .rc-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    background: transparent; color: #6b6b6b;
    font-size: 9px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
    padding: 13px 24px; border: 1px solid #e8e4de; cursor: pointer;
    border-radius: 0; transition: all 0.2s; text-decoration: none;
  }
  .rc-btn-cancel:hover { border-color: #1a1a1a; color: #1a1a1a; }

  /* Error msg */
  .rc-error {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px; color: #ef4444; letter-spacing: 0.08em;
    display: flex; align-items: center; gap: 5px; margin-top: 6px;
  }

  /* Info list */
  .rc-info-item {
    display: flex; align-items: flex-start; gap: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; color: #6b5b2e;
    padding: 8px 0; border-bottom: 1px solid #e8d9a0;
  }
  .rc-info-item:last-child { border-bottom: none; padding-bottom: 0; }

  /* Full badge */
  .rc-full-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; color: #ef4444;
    border: 1px solid #fca5a5; padding: 2px 8px; background: #fef2f2;
  }

  /* Slot badge */
  .rc-slot-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; color: #0f766e;
    border: 1px solid #99f6e4; padding: 2px 8px; background: #f0fdfa;
  }

  /* Unlimited badge */
  .rc-unlimited-badge {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; letter-spacing: 0.14em; text-transform: uppercase;
    font-weight: 500; color: #1d4ed8;
    border: 1px solid #bfdbfe; padding: 2px 8px; background: #eff6ff;
  }

  /* Selected confirm strip */
  .rc-confirm-strip {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 16px;
    border: 1px solid #c9a84c; background: #fffbf0;
    margin-top: 12px;
    font-family: 'DM Sans', sans-serif; font-size: 12px; color: #7a5c1e;
  }

  /* Spin animation */
  @keyframes spin { to { transform: rotate(360deg); } }
  .rc-spin { animation: spin 0.7s linear infinite; }
`;

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/* ─────────────────── Component ─────────────────── */
export default function RegistrationCreate({ event }) {
    const { data, setData, post, processing, errors } = useForm({
        event_id:    event.id,
        category_id: '',
        team_name:   '',
        notes:       '',
    });
    const [selectedCat, setSelectedCat] = useState(null);

    function handleCategoryChange(cat) {
        if (cat.is_full) return;
        setData('category_id', cat.id);
        setSelectedCat(cat);
    }

    function submit(e) {
        e.preventDefault();
        post(route('user.registrations.store'));
    }
    function submit(e) { e.preventDefault(); post(route('user.registrations.store')); }

    const daysLeft = Math.ceil(
        (new Date(event.registration_end) - new Date()) / (1000*60*60*24)
    );

    return (
        <UserLayout header="Daftar Event">
            <Head title="Pendaftaran Event" />
            <style>{styles}</style>

            <div className="rc" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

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
                        backgroundSize: '200px',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Pendaftaran Event
                        </span>
                        <h1 className="rc-display" style={{
                            fontSize: 36, fontWeight: 300, color: '#fff',
                            lineHeight: 1.1, letterSpacing: '-0.02em', margin: '8px 0 10px',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                            {event.title}
                        </h1>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {event.location && (
                                <span className="rc-pill">
                                    <MapPin size={10} /> {event.location}
                                </span>
                            )}
                            {daysLeft > 0 && (
                                <span className="rc-pill" style={{ borderColor: '#c9a84c', color: '#c9a84c', background: 'transparent' }}>
                                    <Timer size={10} /> Tutup dalam {daysLeft} hari
                                </span>
                            )}
                        </div>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 56, position: 'relative', zIndex: 1, marginLeft: 24 }}>
                        🪁
                    </motion.div>
                </motion.div>

                {/* ── Body: 2-col grid ── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }}
                    className="lg:grid-cols-3-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* ── LEFT SIDEBAR ── */}
                        <motion.div
                            initial="hidden" animate="show"
                            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
                            className="space-y-4 lg:col-span-1">

                            {/* Detail Periode */}
                            <motion.div variants={fadeUp} className="rc-panel">
                                <div className="rc-panel-hd">
                                    <CalendarDays size={14} color="#c9a84c" />
                                    <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                        Detail Event
                                    </span>
                                </div>
                                <div style={{ padding: '16px 20px' }}>
                                    {/* Pendaftaran */}
                                    <div className="rc-date-block">
                                        <p className="rc-label" style={{ color: '#c9a84c', marginBottom: 4 }}>Pendaftaran</p>
                                        <p style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 400 }}>
                                            {new Date(event.registration_start).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                        <p style={{ fontSize: 10, color: '#9a9a9a', margin: '2px 0', letterSpacing: '0.1em' }}>— s/d —</p>
                                        <p style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 400 }}>
                                            {new Date(event.registration_end).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                    </div>
                                    {/* Pelaksanaan */}
                                    <div className="rc-date-block">
                                        <p className="rc-label" style={{ marginBottom: 4 }}>Pelaksanaan</p>
                                        <p style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 400 }}>
                                            {new Date(event.event_start).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                        <p style={{ fontSize: 10, color: '#9a9a9a', margin: '2px 0', letterSpacing: '0.1em' }}>— s/d —</p>
                                        <p style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 400 }}>
                                            {new Date(event.event_end).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Kategori Tersedia */}
                            <motion.div variants={fadeUp} className="rc-panel">
                                <div className="rc-panel-hd">
                                    <Tag size={14} color="#c9a84c" />
                                    <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                        Kategori
                                    </span>
                                </div>
                                <div style={{ padding: '12px 20px 16px' }}>
                                    {event.categories.map(cat => (
                                        <div key={cat.id} style={{
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            padding: '10px 0', borderBottom: '1px solid #f5f1eb',
                                        }}>
                                            <span style={{
                                                fontSize: 12, fontWeight: 400,
                                                color: cat.is_full ? '#c0bbb4' : '#1a1a1a',
                                            }}>{cat.name}</span>
                                            {cat.is_full
                                                ? <span className="rc-full-badge">Penuh</span>
                                                : cat.max_participants
                                                    ? <span className="rc-slot-badge">{cat.remaining_slot ?? '?'} slot</span>
                                                    : <span className="rc-unlimited-badge">Terbuka</span>
                                            }
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Info penting */}
                            <motion.div variants={fadeUp} style={{
                                background: '#fffbf0', border: '1px solid #e8d9a0',
                                padding: '16px 20px',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                    <Shield size={13} color="#c9a84c" />
                                    <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                        Info Penting
                                    </span>
                                </div>
                                {[
                                    'Pendaftaran hanya bisa dilakukan sekali per event',
                                    'Pastikan memilih kategori yang sesuai',
                                    'Karya dapat diupload setelah pendaftaran disetujui',
                                ].map((info, i) => (
                                    <div key={i} className="rc-info-item">
                                        <Info size={11} color="#c9a84c" style={{ flexShrink: 0, marginTop: 1 }} />
                                        {info}
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* ── RIGHT FORM ── */}
                        <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:col-span-2">

                            <form onSubmit={submit}>

                                {/* Pilih Kategori */}
                                <div className="rc-panel" style={{ marginBottom: 16 }}>
                                    <div className="rc-panel-hd">
                                        <Tag size={14} color="#c9a84c" />
                                        <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                            Pilih Kategori
                                        </span>
                                        <span style={{ color: '#ef4444', marginLeft: 4, fontSize: 13 }}>*</span>
                                    </div>

                                    <div style={{ padding: '16px 20px' }}>
                                        {/* Category grid */}
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 1, background: '#e8e4de', marginBottom: 4 }}>
                                            {event.categories.map((cat, i) => (
                                                <motion.button
                                                    key={cat.id}
                                                    type="button"
                                                    disabled={cat.is_full}
                                                    onClick={() => handleCategoryChange(cat)}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.07 }}
                                                    className={`rc-cat-card ${data.category_id == cat.id ? 'rc-cat-selected' : ''}`}>

                                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                                                        <div style={{ flex: 1 }}>
                                                            <p style={{
                                                                fontSize: 13, fontWeight: 500,
                                                                color: cat.is_full ? '#c0bbb4' : '#1a1a1a',
                                                                marginBottom: 4,
                                                            }}>{cat.name}</p>

                                                            {cat.description && (
                                                                <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginBottom: 8, lineHeight: 1.5 }}>
                                                                    {cat.description}
                                                                </p>
                                                            )}

                                                            {cat.is_full
                                                                ? <span className="rc-full-badge">Penuh</span>
                                                                : cat.max_participants
                                                                    ? <span className="rc-slot-badge">{cat.remaining_slot ?? '?'} slot tersisa</span>
                                                                    : <span className="rc-unlimited-badge">Tidak terbatas</span>
                                                            }
                                                        </div>

                                                        {/* Selected checkmark */}
                                                        <AnimatePresence>
                                                            {data.category_id == cat.id && (
                                                                <motion.div
                                                                    initial={{ scale: 0, opacity: 0 }}
                                                                    animate={{ scale: 1, opacity: 1 }}
                                                                    exit={{ scale: 0, opacity: 0 }}
                                                                    style={{
                                                                        width: 22, height: 22,
                                                                        background: '#c9a84c', flexShrink: 0,
                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                    }}>
                                                                    <CheckCircle2 size={13} color="#fff" />
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                </motion.button>
                                            ))}
                                        </div>

                                        {/* Error */}
                                        <AnimatePresence>
                                            {errors.category_id && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -4 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0 }}
                                                    className="rc-error">
                                                    <AlertCircle size={11} /> {errors.category_id}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>

                                        {/* Selected confirm */}
                                        <AnimatePresence>
                                            {selectedCat && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    style={{ overflow: 'hidden' }}>
                                                    <div className="rc-confirm-strip">
                                                        <CheckCircle2 size={14} color="#c9a84c" />
                                                        Kategori dipilih:{' '}
                                                        <strong style={{ fontWeight: 500 }}>{selectedCat.name}</strong>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                {/* Informasi Tambahan */}
                                <div className="rc-panel" style={{ marginBottom: 16 }}>
                                    <div className="rc-panel-hd">
                                        <Users size={14} color="#c9a84c" />
                                        <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                            Informasi Tambahan
                                        </span>
                                        <span style={{ fontSize: 10, color: '#c0bbb4', marginLeft: 4 }}>(opsional)</span>
                                    </div>

                                    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                                        {/* Nama Tim */}
                                        <div>
                                            <label className="rc-label">
                                                Nama Tim
                                            </label>
                                            <input
                                                className="rc-input"
                                                value={data.team_name}
                                                onChange={e => setData('team_name', e.target.value)}
                                                placeholder="Isi jika mengikuti sebagai tim"
                                            />
                                        </div>

                                        {/* Catatan */}
                                        <div>
                                            <label className="rc-label">
                                                Catatan untuk Admin
                                            </label>
                                            <textarea
                                                className="rc-input"
                                                rows={3}
                                                value={data.notes}
                                                onChange={e => setData('notes', e.target.value)}
                                                placeholder="Pertanyaan atau informasi tambahan..."
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Submit row */}
                                <div style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
                                    <button
                                        type="submit"
                                        disabled={processing || !data.category_id}
                                        className="rc-btn-submit">
                                        {processing ? (
                                            <>
                                                <span className="rc-spin" style={{
                                                    width: 12, height: 12, borderRadius: '50%',
                                                    border: '2px solid rgba(255,255,255,0.3)',
                                                    borderTopColor: '#fff',
                                                    display: 'inline-block',
                                                }} />
                                                Mendaftar...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle2 size={13} />
                                                Kirim Pendaftaran
                                                <ChevronRight size={13} />
                                            </>
                                        )}
                                    </button>

                                    <a href={route('events.index')} className="rc-btn-cancel">
                                        <ArrowLeft size={12} />
                                        Batal
                                    </a>
                                </div>

                                {/* Hint */}
                                <AnimatePresence>
                                    {!data.category_id && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            style={{
                                                fontFamily: "'DM Sans', sans-serif",
                                                fontSize: 10, color: '#c0bbb4',
                                                letterSpacing: '0.08em', textAlign: 'center',
                                                marginTop: 10,
                                            }}>
                                            ✦ Pilih kategori terlebih dahulu untuk melanjutkan
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}