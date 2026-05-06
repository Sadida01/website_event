import JuryLayout from '@/Layouts/JuryLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, AlertCircle, Info } from 'lucide-react';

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

  /* Submission list rows */
  .kc-sub-row {
    padding: 14px 20px;
    border-bottom: 1px solid #f5f1eb;
    cursor: pointer;
    transition: background 0.15s;
    position: relative;
  }
  .kc-sub-row:last-child { border-bottom: none; }
  .kc-sub-row:hover { background: #faf8f5; }
  .kc-sub-row.active {
    background: #faf8f5;
    border-left: 2px solid #c9a84c;
    padding-left: 18px;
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
    font-size: 13px;
    border: 1px solid #e8e4de;
    padding: 9px 12px;
    background: #faf8f5;
    color: #1a1a1a;
    outline: none;
    width: 100%;
    transition: border-color 0.2s, background 0.2s;
    border-radius: 0;
    font-weight: 400;
  }
  .kc-score-input:focus { border-color: #c9a84c; background: #fff; }
  .kc-score-input::placeholder { color: #c0bbb4; }

  .kc-criteria-block {
    border: 1px solid #e8e4de;
    padding: 14px 16px;
    background: #faf8f5;
    margin-bottom: 12px;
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
  }
  .kc-criteria-meta {
    font-size: 9px; color: #9a9a9a; font-weight: 300;
    letter-spacing: 0.1em; text-transform: uppercase;
  }

  .kc-btn-save {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%;
    background: #1a1a1a; color: #fff;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 13px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    margin-top: 16px;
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

  .kc-empty-state {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 56px 24px;
    border: 1px dashed #e8e4de;
    background: #faf8f5;
    text-align: center;
  }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
    font-weight: 500; color: #9a9a9a;
    display: block; margin-bottom: 5px;
  }
`;

const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = {
    hidden: { opacity: 0, y: 12 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function ScoringShow({ event, submissions, criteria }) {
    const [selected, setSelected] = useState(null);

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
                            ✦ Panel Juri
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Penilaian <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Karya</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 500 }}>
                            {event.title}
                        </p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 56, position: 'relative', zIndex: 1 }}>
                        ⭐
                    </motion.div>
                </motion.div>

                {/* ── 2-column layout ── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}
                    className="grid-cols-1 lg:grid-cols-2">

                    {/* ── Karya List ── */}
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
                                padding: '5px 14px', fontFamily: "'DM Sans', sans-serif",
                            }}>
                                {submissions.length} karya
                            </div>
                        </div>

                        <motion.div initial="hidden" animate="show" variants={stagger}>
                            {submissions.map((sub) => (
                                <motion.div
                                    key={sub.id}
                                    variants={fadeUp}
                                    onClick={() => setSelected(sub)}
                                    className={`kc-sub-row${selected?.id === sub.id ? ' active' : ''}`}>
                                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 4 }}>
                                        {sub.title}
                                    </p>
                                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, marginBottom: 8 }}>
                                        {sub.registration.user.name}
                                        <span style={{ margin: '0 6px', color: '#e8e4de' }}>·</span>
                                        <span className="kc-tag-small" style={{ verticalAlign: 'middle' }}>
                                            <Tag size={8} /> {sub.registration.category.name}
                                        </span>
                                    </p>
                                    <span className={`kc-status-tag ${sub.my_scores_count > 0 ? 'scored' : 'unscored'}`}>
                                        <span className="kc-status-dot" style={{ background: sub.my_scores_count > 0 ? '#10b981' : '#f59e0b' }} />
                                        {sub.my_scores_count > 0 ? 'Sudah Dinilai' : 'Belum Dinilai'}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* ── Score Form / Empty State ── */}
                    <div>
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
                                    className="kc-empty-state hidden lg:flex">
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

/* ══ SUBMISSION CARD ══ */
function SubmissionCard({ sub, index, isSelected, onSelect }) {
    const isScored = sub.my_scores_count > 0;
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            onClick={onSelect}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.99 }}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200
                        ${isSelected
                            ? 'border-teal-400 bg-teal-50/60 shadow-md shadow-teal-100'
                            : 'border-gray-100 bg-white hover:border-teal-200 hover:shadow-sm'}`}>

            <div className="flex items-start gap-3">
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm
                                 font-bold text-white shrink-0 shadow-sm
                                 ${isSelected
                                     ? 'bg-gradient-to-br from-teal-400 to-cyan-500'
                                     : 'bg-gradient-to-br from-gray-300 to-gray-400'}`}>
                    {sub.registration?.user?.name?.charAt(0).toUpperCase() ?? '?'}
                </div>

                <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 text-sm truncate">{sub.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 truncate">
                        {sub.registration?.user?.name}
                        <span className="mx-1.5 text-gray-300">·</span>
                        {sub.registration?.category?.name}
                    </p>
                </div>

                {isSelected && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}>
                        <ChevronRight className="w-4 h-4 text-teal-500 shrink-0" />
                    </motion.div>
                )}
            </div>

            <div className="mt-2.5">
                <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1
                                  rounded-full font-semibold border
                                  ${isScored
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                    <motion.span animate={{ scale: isScored ? [1,1.3,1] : 1 }}
                        transition={{ duration: 1.5, repeat: isScored ? Infinity : 0 }}
                        className={`w-1.5 h-1.5 rounded-full ${isScored ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {isScored ? `Sudah Dinilai (${sub.my_scores_count})` : 'Belum Dinilai'}
                </span>
            </div>
        </motion.div>
    );
}

/* ══ SCORE FORM ══ */
function ScoreForm({ submission, criteria, event }) {
    const { data, setData, post, processing, wasSuccessful } = useForm({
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

    const totalWeighted = criteria.reduce((sum, c, i) => {
        return sum + (Number(data.scores[i]?.score) || 0) * c.weight;
    }, 0);
    const maxWeighted = criteria.reduce((sum, c) => sum + c.max_score * c.weight, 0);
    const overallPct  = maxWeighted > 0 ? Math.round((totalWeighted / maxWeighted) * 100) : 0;

    return (
        <div className="kc-panel">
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

            <div style={{ padding: '20px 24px' }}>
                {/* Description */}
                {submission.description && (
                    <p style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 300, lineHeight: 1.6, marginBottom: 16 }}>
                        {submission.description}
                    </p>
                )}

                {/* Photo */}
                {submission.photo_url && (
                    <div style={{ marginBottom: 20, border: '1px solid #e8e4de', overflow: 'hidden' }}>
                        <img
                            src={`/storage/${submission.photo_url}`}
                            alt="Foto karya"
                            style={{ width: '100%', maxHeight: 200, objectFit: 'cover', display: 'block' }}
                        />
                    </div>
                )}

                {/* Criteria form */}
                <form onSubmit={submit}>
                    {criteria.map((criterion, i) => (
                        <div key={criterion.id} className="kc-criteria-block">
                            <div className="kc-criteria-label">
                                <span>{criterion.name}</span>
                                <span className="kc-criteria-meta">
                                    Maks {criterion.max_score} · Bobot {criterion.weight}×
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