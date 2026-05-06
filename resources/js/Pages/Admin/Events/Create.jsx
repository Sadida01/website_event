import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText, CalendarDays, Tag, Star,
    PlusCircle, Trash2, Upload, MapPin,
    Users, Save, X, Info, ChevronRight,
    ClipboardList, Sparkles
} from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-create * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  .kc-input {
    font-family: 'DM Sans', sans-serif;
    width: 100%; background: #fff;
    border: 1px solid #e8e4de; color: #1a1a1a;
    font-size: 13px; font-weight: 300;
    padding: 11px 14px; outline: none;
    transition: border-color 0.2s, background 0.2s;
    border-radius: 0; appearance: none;
  }
  .kc-input::placeholder { color: #c0bbb4; }
  .kc-input:focus { border-color: #c9a84c; background: rgba(201,168,76,0.02); }

  .kc-textarea {
    font-family: 'DM Sans', sans-serif;
    width: 100%; background: #fff;
    border: 1px solid #e8e4de; color: #1a1a1a;
    font-size: 13px; font-weight: 300;
    padding: 11px 14px; outline: none;
    transition: border-color 0.2s; resize: vertical;
    border-radius: 0; min-height: 90px;
  }
  .kc-textarea::placeholder { color: #c0bbb4; }
  .kc-textarea:focus { border-color: #c9a84c; }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em;
    text-transform: uppercase; font-weight: 500;
    color: #9a9a9a; display: block; margin-bottom: 7px;
  }

  .kc-section {
    background: #fff; border: 1px solid #e8e4de; overflow: hidden; margin-bottom: 1px;
  }

  .kc-section-header {
    display: flex; align-items: center; gap: 14px;
    padding: 20px 28px; border-bottom: 1px solid #e8e4de;
    background: #faf8f5;
  }

  .kc-section-body { padding: 28px; }

  .kc-field-group {
    display: grid; gap: 16px; margin-bottom: 16px;
  }
  .kc-field-group:last-child { margin-bottom: 0; }

  .kc-sub-item {
    border: 1px solid #e8e4de; background: #faf8f5;
    padding: 20px; margin-bottom: 1px; position: relative;
  }

  .kc-sub-item-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 16px;
  }

  .kc-num-badge {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11px; font-weight: 400;
    letter-spacing: 0.1em; color: #c9a84c;
    display: flex; align-items: center; gap: 8px;
  }

  .kc-btn-add {
    font-family: 'DM Sans', sans-serif;
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
    background: transparent; color: #9a9a9a;
    font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
    padding: 14px; border: 1px dashed #d0ccc6; cursor: pointer;
    transition: all 0.2s; margin-top: 1px;
  }
  .kc-btn-add:hover { border-color: #c9a84c; color: #c9a84c; background: rgba(201,168,76,0.03); }

  .kc-btn-remove {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: transparent; color: #ef4444;
    font-size: 9px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 5px 12px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.18s; border-radius: 0;
  }
  .kc-btn-remove:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  .kc-btn-save {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
    background: #1a1a1a; color: #fff;
    font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
    padding: 14px 28px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
  }
  .kc-btn-save:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .kc-btn-save:disabled { opacity: 0.5; cursor: not-allowed; }

  .kc-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: #6b6b6b;
    font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
    padding: 13px 28px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; text-decoration: none; border-radius: 0;
  }
  .kc-btn-cancel:hover { border-color: #ef4444; color: #ef4444; }

  .kc-upload-zone {
    display: flex; align-items: center; gap: 16px;
    width: 100%; border: 1px dashed #d0ccc6;
    padding: 18px 20px; cursor: pointer;
    transition: all 0.2s; background: #faf8f5;
  }
  .kc-upload-zone:hover { border-color: #c9a84c; background: rgba(201,168,76,0.03); }

  .kc-error {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; color: #ef4444; margin-top: 6px;
    display: flex; align-items: center; gap: 5px; font-weight: 300;
  }

  .kc-icon-box {
    width: 32px; height: 32px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }
`;

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

function SectionCard({ icon: Icon, iconColor, title, num, children, delay = 0 }) {
    return (
        <motion.div
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ delay }}
            className="kc-section">
            <div className="kc-section-header">
                <div className="kc-icon-box" style={{ background: '#f0ece6' }}>
                    <Icon size={15} color={iconColor} />
                </div>
                <div>
                    <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                        {num}
                    </span>
                    <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a', lineHeight: 1.2 }}>
                        {title}
                    </h2>
                </div>
            </div>
            <div className="kc-section-body">{children}</div>
        </motion.div>
    );
}

function FieldError({ msg }) {
    if (!msg) return null;
    return (
        <p className="kc-error">
            <Info size={10} /> {msg}
        </p>
    );
}

export default function EventCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: '', description: '', rules: '', location: '',
        registration_start: '', registration_end: '',
        event_start: '', event_end: '',
        max_participants: '',
        poster: null,
        categories: [{ name: '', description: '', max_participants: '' }],
        criteria: [{ name: '', description: '', max_score: 100, weight: 1 }],
    });

    const addCategory = () => setData('categories', [...data.categories, { name: '', description: '', max_participants: '' }]);
    const removeCategory = i => setData('categories', data.categories.filter((_, idx) => idx !== i));
    const updateCategory = (i, field, value) => {
        const cats = [...data.categories]; cats[i][field] = value; setData('categories', cats);
    };

    const addCriteria = () => setData('criteria', [...data.criteria, { name: '', description: '', max_score: 100, weight: 1 }]);
    const removeCriteria = i => setData('criteria', data.criteria.filter((_, idx) => idx !== i));
    const updateCriteria = (i, field, value) => {
        const crits = [...data.criteria]; crits[i][field] = value; setData('criteria', crits);
    };

    // Sesudah
function submit(e) {
    e.preventDefault();
    post(route('admin.events.store'), {
        forceFormData: true,
    });
}

    return (
        <AdminLayout header="Buat Event Baru">
            <Head title="Buat Event" />
            <style>{styles}</style>

            <div className="kc-create" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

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
                            Buat <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Event Baru</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Isi semua informasi yang dibutuhkan untuk membuat event baru.
                        </p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 56, position: 'relative', zIndex: 1 }}>🎯</motion.div>
                </motion.div>

                <form onSubmit={submit} style={{ maxWidth: 860 }}>

                    {/* ── 01 Informasi Event ── */}
                    <SectionCard icon={FileText} iconColor="#6366f1" title="Informasi Event" num="01" delay={0.1}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div>
                                <label className="kc-label">Judul Event *</label>
                                <input className="kc-input" value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Contoh: Lomba Desain Layangan Nasional 2025" />
                                <FieldError msg={errors.title} />
                            </div>

                            <div>
                                <label className="kc-label">Deskripsi *</label>
                                <textarea className="kc-textarea" rows={4} value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="Deskripsi lengkap event..." />
                                <FieldError msg={errors.description} />
                            </div>

                            <div>
                                <label className="kc-label">Peraturan</label>
                                <textarea className="kc-textarea" rows={3} value={data.rules}
                                    onChange={e => setData('rules', e.target.value)}
                                    placeholder="Peraturan dan syarat keikutsertaan..." />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="sm:grid-cols-2 grid-cols-1">
                                <div>
                                    <label className="kc-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                        <MapPin size={9} /> Lokasi
                                    </label>
                                    <input className="kc-input" value={data.location}
                                        onChange={e => setData('location', e.target.value)}
                                        placeholder="Kota / Online" />
                                </div>
                                <div>
                                    <label className="kc-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                        <Users size={9} /> Maks. Peserta
                                    </label>
                                    <input type="number" className="kc-input" value={data.max_participants}
                                        onChange={e => setData('max_participants', e.target.value)}
                                        placeholder="Kosongkan = tidak dibatasi" />
                                </div>
                            </div>

                            <div>
                                <label className="kc-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                    <Upload size={9} /> Poster Event
                                </label>
                                <label className="kc-upload-zone">
                                    <div style={{ width: 36, height: 36, background: '#f0ece6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Upload size={15} color="#9a9a9a" />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13, fontWeight: 400, color: data.poster ? '#1a1a1a' : '#9a9a9a' }}>
                                            {data.poster ? data.poster.name : 'Pilih file gambar'}
                                        </p>
                                        <p style={{ fontSize: 11, color: '#c0bbb4', marginTop: 2, fontWeight: 300 }}>PNG, JPG, WEBP maks. 2MB</p>
                                    </div>
                                    <input type="file" accept="image/*" style={{ display: 'none' }}
                                        onChange={e => setData('poster', e.target.files[0])} />
                                </label>
                            </div>
                        </div>
                    </SectionCard>

                    {/* ── 02 Periode ── */}
                    <SectionCard icon={CalendarDays} iconColor="#10b981" title="Periode Event" num="02" delay={0.15}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="sm:grid-cols-2 grid-cols-1">
                            {[
                                { label: 'Mulai Pendaftaran *', key: 'registration_start' },
                                { label: 'Tutup Pendaftaran *', key: 'registration_end' },
                                { label: 'Mulai Event *',       key: 'event_start' },
                                { label: 'Selesai Event *',     key: 'event_end' },
                            ].map(({ label, key }) => (
                                <div key={key}>
                                    <label className="kc-label">{label}</label>
                                    <input type="date" className="kc-input" value={data[key]}
                                        onChange={e => setData(key, e.target.value)} />
                                    <FieldError msg={errors[key]} />
                                </div>
                            ))}
                        </div>
                    </SectionCard>

                    {/* ── 03 Kategori ── */}
                    <SectionCard icon={Tag} iconColor="#8b5cf6" title="Kategori Lomba" num="03" delay={0.2}>
                        <AnimatePresence>
                            {data.categories.map((cat, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="kc-sub-item">
                                    <div className="kc-sub-item-header">
                                        <span className="kc-num-badge">
                                            <Tag size={11} color="#c9a84c" />
                                            Kategori {String(i + 1).padStart(2, '0')}
                                        </span>
                                        {data.categories.length > 1 && (
                                            <button type="button" onClick={() => removeCategory(i)} className="kc-btn-remove">
                                                <Trash2 size={10} /> Hapus
                                            </button>
                                        )}
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }} className="sm:grid-cols-2 grid-cols-1">
                                        <div>
                                            <label className="kc-label">Nama Kategori *</label>
                                            <input className="kc-input" value={cat.name}
                                                onChange={e => updateCategory(i, 'name', e.target.value)}
                                                placeholder="Junior, Senior, Umum..." />
                                        </div>
                                        <div>
                                            <label className="kc-label">Maks. Peserta</label>
                                            <input type="number" className="kc-input" value={cat.max_participants}
                                                onChange={e => updateCategory(i, 'max_participants', e.target.value)}
                                                placeholder="Tidak dibatasi" />
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label className="kc-label">Deskripsi</label>
                                            <input className="kc-input" value={cat.description}
                                                onChange={e => updateCategory(i, 'description', e.target.value)}
                                                placeholder="Deskripsi singkat kategori ini..." />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        <button type="button" onClick={addCategory} className="kc-btn-add">
                            <PlusCircle size={13} /> Tambah Kategori
                        </button>
                    </SectionCard>

                    {/* ── 04 Kriteria Penilaian ── */}
                    <SectionCard icon={Star} iconColor="#c9a84c" title="Kriteria Penilaian" num="04" delay={0.25}>
                        <AnimatePresence>
                            {data.criteria.map((crit, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="kc-sub-item">
                                    <div className="kc-sub-item-header">
                                        <span className="kc-num-badge">
                                            <Star size={11} color="#c9a84c" />
                                            Kriteria {String(i + 1).padStart(2, '0')}
                                        </span>
                                        {data.criteria.length > 1 && (
                                            <button type="button" onClick={() => removeCriteria(i)} className="kc-btn-remove">
                                                <Trash2 size={10} /> Hapus
                                            </button>
                                        )}
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }} className="sm:grid-cols-3 grid-cols-1">
                                        <div>
                                            <label className="kc-label">Nama Kriteria *</label>
                                            <input className="kc-input" value={crit.name}
                                                onChange={e => updateCriteria(i, 'name', e.target.value)}
                                                placeholder="Kreativitas, Teknik..." />
                                        </div>
                                        <div>
                                            <label className="kc-label">Nilai Maks.</label>
                                            <input type="number" className="kc-input" value={crit.max_score}
                                                min="1" max="100"
                                                onChange={e => updateCriteria(i, 'max_score', e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="kc-label">Bobot (×)</label>
                                            <input type="number" className="kc-input" value={crit.weight}
                                                min="0.1" step="0.1"
                                                onChange={e => updateCriteria(i, 'weight', e.target.value)} />
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label className="kc-label">Deskripsi</label>
                                            <input className="kc-input" value={crit.description}
                                                onChange={e => updateCriteria(i, 'description', e.target.value)}
                                                placeholder="Penjelasan kriteria penilaian..." />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        <button type="button" onClick={addCriteria} className="kc-btn-add">
                            <PlusCircle size={13} /> Tambah Kriteria
                        </button>
                    </SectionCard>

                    {/* ── Actions ── */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                        style={{ display: 'flex', gap: 12, paddingTop: 24, paddingBottom: 40 }}>
                        <button type="submit" disabled={processing} className="kc-btn-save">
                            <Save size={13} />
                            {processing ? 'Menyimpan...' : 'Simpan Event'}
                        </button>
                        <Link href={route('admin.events.index')} className="kc-btn-cancel">
                            <X size={13} /> Batal
                        </Link>
                    </motion.div>
                </form>
            </div>
        </AdminLayout>
    );
}