import JuryLayout from '@/Layouts/JuryLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, ChevronDown, ChevronUp } from 'lucide-react';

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
    padding: 14px 16px;
    border-bottom: 1px solid #e8e4de;
  }

  /* Submission list rows */
  .kc-sub-row {
    padding: 12px 16px;
    border-bottom: 1px solid #f5f1eb;
    cursor: pointer;
    transition: background 0.15s;
    position: relative;
  }
  .kc-sub-row:last-child { border-bottom: none; }
  .kc-sub-row:hover { background: #faf8f5; }
  .kc-sub-row.active {
    background: #faf8f5;
    border-left: 3px solid #c9a84c;
    padding-left: 13px;
  }

  .kc-status-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 3px 9px;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .kc-status-tag.scored   { color: #0d9488; border: 1px solid #99f6e4; background: #f0fdfa; }
  .kc-status-tag.unscored { color: #b45309; border: 1px solid #fde68a; background: #fffbeb; }

  .kc-status-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; flex-shrink: 0; }

  /* Score form */
  .kc-score-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    border: 1px solid #e8e4de;
    padding: 10px 12px;
    background: #faf8f5;
    color: #1a1a1a;
    outline: none;
    width: 100%;
    transition: border-color 0.2s, background 0.2s;
    border-radius: 0;
    font-weight: 400;
    -webkit-appearance: none;
  }
  .kc-score-input:focus { border-color: #c9a84c; background: #fff; }
  .kc-score-input::placeholder { color: #c0bbb4; }

  .kc-criteria-block {
    border: 1px solid #e8e4de;
    padding: 14px 14px;
    background: #faf8f5;
    margin-bottom: 10px;
    transition: border-color 0.2s;
  }
  .kc-criteria-block:last-of-type { margin-bottom: 0; }
  .kc-criteria-block:focus-within { border-color: #c9a84c; background: #fff; }

  .kc-criteria-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: #4a4a4a;
    margin-bottom: 8px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 8px;
  }
  .kc-criteria-meta {
    font-size: 9px; color: #9a9a9a; font-weight: 300;
    letter-spacing: 0.1em; text-transform: uppercase;
    white-space: nowrap;
  }

  .kc-btn-save {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%;
    background: #1a1a1a; color: #fff;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 15px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    margin-top: 16px;
    min-height: 48px;
  }
  .kc-btn-save:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .kc-btn-save:disabled { opacity: 0.4; cursor: not-allowed; }

  .kc-tag-small {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase;
    font-weight: 500; color: #6b6b6b;
    border: 1px solid #e8e4de; padding: 3px 9px;
    background: #faf8f5;
    display: inline-flex; align-items: center; gap: 4px;
  }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a;
    display: block; margin-bottom: 5px;
  }

  /* ── Hero responsive ── */
  .kc-hero {
    background: #0e0e0e;
    padding: 32px 24px;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  @media (max-width: 640px) {
    .kc-hero { padding: 24px 20px; margin-bottom: 16px; }
    .kc-hero-title { font-size: 28px !important; }
    .kc-hero-subtitle { font-size: 11px !important; max-width: 220px !important; }
    .kc-hero-emoji { display: none !important; }
  }

  /* ── Layout grid responsive ── */
  .kc-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: start;
  }
  @media (max-width: 768px) {
    .kc-grid {
      grid-template-columns: 1fr;
      gap: 12px;
    }
  }

  /* ── Panel header responsive ── */
  @media (max-width: 640px) {
    .kc-panel-header { padding: 12px 14px; }
    .kc-panel-header h2 { font-size: 16px !important; }
    .kc-sub-row { padding: 10px 14px; }
    .kc-sub-row.active { padding-left: 11px; }
  }

  /* ── Mobile form inline (accordion) ── */
  .kc-score-inline {
    overflow: hidden;
    border-top: 1px solid #e8e4de;
    background: #fff;
  }
  .kc-score-inline > div {
    padding: 16px 14px;
  }

  /* ── Floating form panel (desktop only) ── */
  @media (max-width: 768px) {
    .kc-desktop-form { display: none !important; }
  }
  @media (min-width: 769px) {
    .kc-mobile-accordion { display: none !important; }
  }

  /* ── Success flash ── */
  .kc-success-banner {
    background: #f0fdfa;
    border: 1px solid #99f6e4;
    padding: 10px 14px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    color: #0d9488;
    letter-spacing: 0.06em;
  }

  /* ── Spin animation ── */
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 12 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function ScoringShow({ event, submissions, criteria }) {
    const [selected, setSelected] = useState(null);

    function handleSelect(sub) {
        setSelected(prev => prev?.id === sub.id ? null : sub);
    }

    return (
        <JuryLayout header={`Penilaian: ${event.title}`}>
            <Head title="Penilaian Karya" />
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
                    <div style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Juri
                        </span>
                        <h1 className="kc-display kc-hero-title" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '6px 0 4px' }}>
                            Penilaian <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Karya</em>
                        </h1>
                        <p className="kc-hero-subtitle" style={{ fontSize: 12, color: '#5a5a5a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 400 }}>
                            {event.title}
                        </p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="kc-hero-emoji"
                        style={{ fontSize: 48, position: 'relative', zIndex: 1, flexShrink: 0, marginLeft: 16 }}>
                        ⭐
                    </motion.div>
                </motion.div>

                {/* ── Layout ── */}
                <div className="kc-grid">

                    {/* ── Karya List (dengan accordion mobile) ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="kc-panel">

                        <div className="kc-panel-header">
                            <div>
                                <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                    ✦ Daftar
                                </span>
                                <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                    Karya Peserta
                                </h2>
                            </div>
                            <div style={{
                                background: '#faf8f5', border: '1px solid #e8e4de',
                                fontSize: 11, fontWeight: 500, color: '#9a9a9a',
                                letterSpacing: '0.1em', textTransform: 'uppercase',
                                padding: '5px 12px', fontFamily: "'DM Sans', sans-serif",
                                flexShrink: 0,
                            }}>
                                {submissions.length} karya
                            </div>
                        </div>

                        <motion.div initial="hidden" animate="show" variants={stagger}>
                            {submissions.map((sub) => (
                                <MobileAccordionRow
                                    key={sub.id}
                                    sub={sub}
                                    isSelected={selected?.id === sub.id}
                                    onToggle={() => handleSelect(sub)}
                                    criteria={criteria}
                                    event={event}
                                />
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* ── Desktop: Score Form di kolom kanan ── */}
                    <div className="kc-desktop-form">
                        <AnimatePresence mode="wait">
                            {selected ? (
                                <motion.div
                                    key={selected.id}
                                    initial={{ opacity: 0, x: 16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -16 }}
                                    transition={{ duration: 0.25 }}>
                                    <ScoreForm submission={selected} criteria={criteria} event={event} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    style={{
                                        display: 'flex', flexDirection: 'column',
                                        alignItems: 'center', justifyContent: 'center',
                                        padding: '56px 24px',
                                        border: '1px dashed #e8e4de',
                                        background: '#faf8f5',
                                        textAlign: 'center',
                                    }}>
                                    <motion.div
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        style={{ fontSize: 36, marginBottom: 12 }}>←</motion.div>
                                    <p style={{ fontSize: 13, color: '#9a9a9a', fontWeight: 300 }}>
                                        Pilih karya untuk mulai menilai
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </JuryLayout>
    );
}

/* ══ ROW WITH MOBILE ACCORDION ══ */
function MobileAccordionRow({ sub, isSelected, onToggle, criteria, event }) {
    return (
        <motion.div variants={fadeUp}>
            {/* Row utama — klik untuk toggle */}
            <div
                onClick={onToggle}
                className={`kc-sub-row${isSelected ? ' active' : ''}`}
                style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {sub.title}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginBottom: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {sub.registration.user.name}
                        <span style={{ margin: '0 5px', color: '#e8e4de' }}>·</span>
                        <span className="kc-tag-small" style={{ verticalAlign: 'middle' }}>
                            <Tag size={8} /> {sub.registration.category.name}
                        </span>
                    </p>
                    <span className={`kc-status-tag ${sub.my_scores_count > 0 ? 'scored' : 'unscored'}`}>
                        <span className="kc-status-dot" style={{ background: sub.my_scores_count > 0 ? '#10b981' : '#f59e0b' }} />
                        {sub.my_scores_count > 0 ? 'Sudah Dinilai' : 'Belum Dinilai'}
                    </span>
                </div>

                {/* Chevron indicator — hanya muncul di mobile */}
                <div className="kc-mobile-accordion" style={{ flexShrink: 0, marginTop: 2, color: '#c9a84c' }}>
                    {isSelected ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
            </div>

            {/* Accordion form — hanya muncul di mobile, di bawah row */}
            <AnimatePresence initial={false}>
                {isSelected && (
                    <motion.div
                        className="kc-score-inline kc-mobile-accordion"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                        <div>
                            <ScoreForm submission={sub} criteria={criteria} event={event} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/* ══ SCORE FORM ══ */
function ScoreForm({ submission, criteria, event }) {
    const { data, setData, post, processing, wasSuccessful, reset } = useForm({
        scores: criteria.map(c => ({
            criteria_id: c.id,
            score:       0,
            comment:     '',
        })),
    });

    function submit(e) {
        e.preventDefault();
        post(route('jury.submissions.score', submission.id));
    }

    return (
        <div>
            {/* Header — hanya tampil di desktop (di dalam panel kanan) */}
            <div className="kc-desktop-form">
                <div className="kc-panel-header">
                    <div>
                        <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Form Penilaian
                        </span>
                        <h2 className="kc-display" style={{ fontSize: 18, fontWeight: 400, color: '#1a1a1a', marginTop: 2, maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {submission.title}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Header mobile — lebih kecil */}
            <div className="kc-mobile-accordion" style={{ padding: '10px 14px 0', borderBottom: '1px solid #f5f1eb', marginBottom: 4 }}>
                <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                    ✦ Form Penilaian
                </span>
            </div>

            <div style={{ padding: '16px 14px' }}>
                {wasSuccessful && (
                    <div className="kc-success-banner">
                        <span>✓</span>
                        <span>Penilaian berhasil disimpan</span>
                    </div>
                )}

                {/* Foto */}
                {submission.photo_url && (
                    <div style={{ marginBottom: 16, border: '1px solid #e8e4de', overflow: 'hidden' }}>
                        <img
                            src={`/storage/${submission.photo_url}`}
                            alt="Foto karya"
                            style={{ width: '100%', maxHeight: 180, objectFit: 'cover', display: 'block' }}
                        />
                    </div>
                )}

                {/* Deskripsi */}
                {submission.description && (
                    <p style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 300, lineHeight: 1.6, marginBottom: 14 }}>
                        {submission.description}
                    </p>
                )}

                {/* Kriteria */}
                <form onSubmit={submit}>
                    {criteria.map((criterion, i) => (
                        <div key={criterion.id} className="kc-criteria-block">
                            <div className="kc-criteria-label">
                                <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {criterion.name}
                                </span>
                                <span className="kc-criteria-meta">
                                    Maks {criterion.max_score} · ×{criterion.weight}
                                </span>
                            </div>
                            <label className="kc-label">Nilai</label>
                            <input
                                type="number"
                                min="0"
                                max={criterion.max_score}
                                value={data.scores[i].score}
                                onChange={e => {
                                    const scores = [...data.scores];
                                    scores[i].score = e.target.value;
                                    setData('scores', scores);
                                }}
                                className="kc-score-input"
                                style={{ marginBottom: 10 }}
                                inputMode="numeric"
                            />
                            <label className="kc-label">Komentar (opsional)</label>
                            <textarea
                                placeholder="Catatan untuk kriteria ini..."
                                value={data.scores[i].comment}
                                onChange={e => {
                                    const scores = [...data.scores];
                                    scores[i].comment = e.target.value;
                                    setData('scores', scores);
                                }}
                                className="kc-score-input"
                                rows={2}
                                style={{ resize: 'none' }}
                            />
                        </div>
                    ))}

                    <button type="submit" disabled={processing} className="kc-btn-save">
                        {processing ? (
                            <span style={{
                                width: 11, height: 11, borderRadius: '50%',
                                border: '2px solid currentColor',
                                borderTopColor: 'transparent',
                                display: 'inline-block',
                                animation: 'spin 0.6s linear infinite',
                            }} />
                        ) : '✓'}
                        {processing ? 'Menyimpan...' : 'Simpan Penilaian'}
                    </button>
                </form>
            </div>
        </div>
    );
}