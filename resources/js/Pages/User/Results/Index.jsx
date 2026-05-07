import UserLayout from '@/Layouts/UserLayout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');

.kc-display { font-family: 'Cormorant Garamond', serif; }
.kc-sans { font-family: 'DM Sans', sans-serif; }

.kc-panel {
  background:#fff;
  border:1px solid #e8e4de;
}

.kc-item {
  padding:24px 0;
  border-bottom:1px solid #f0ece6;
}

.kc-item:last-child { border-bottom:none; }

.kc-badge {
  display:inline-block;
  font-size:10px;
  letter-spacing:.12em;
  padding:5px 12px;
  background:#1a1a1a;
  color:#c9a84c;
}

.kc-score {
  font-size:42px;
  font-weight:300;
  letter-spacing:-.02em;
}
`;

export default function ResultsIndex({ results }) {
    return (
        <UserLayout header="Hasil Penilaian">
            <Head title="Hasil Penilaian" />
            <style>{styles}</style>

            <div className="kc-sans" style={{ color:'#1a1a1a' }}>

                {/* HEADER */}
                <div style={{
                    background:'#0e0e0e',
                    padding:40,
                    marginBottom:32,
                    position:'relative'
                }}>
                    <div style={{
                        position:'absolute',
                        left:0, top:0, bottom:0,
                        width:3,
                        background:'#c9a84c'
                    }} />
                    <h1 className="kc-display" style={{ fontSize:36, color:'#fff' }}>
                        Hasil <em style={{ color:'#c9a84c' }}>Penilaian</em>
                    </h1>
                    <p style={{ color:'#777', fontSize:13 }}>
                        Ringkasan hasil kompetisi kamu.
                    </p>
                </div>

                {/* EMPTY */}
                {results.length === 0 && (
                    <div className="kc-panel" style={{ padding:60, textAlign:'center' }}>
                        <div style={{ fontSize:60, marginBottom:10 }}>🏆</div>
                        <p style={{ color:'#9a9a9a' }}>
                            Belum ada hasil penilaian.
                        </p>
                    </div>
                )}

                {/* LIST */}
                {results.length > 0 && (
                    <div className="kc-panel" style={{ padding:'0 28px' }}>
                        {results.map((r, i) => (
                            <ResultItem key={i} result={r} />
                        ))}
                    </div>
                )}

            </div>
        </UserLayout>
    );
}

function ResultItem({ result }) {
    const [open, setOpen] = useState(false);

    const score      = result.final_score ?? 0;
    const rank       = result.rank;

    // Controller mengirim 'registration' sebagai objek EventRegistration
    // yang sudah punya relasi event & category langsung (bukan nested)
    const reg        = result.registration;
    const eventTitle = reg?.event?.title    ?? '-';
    const catName    = reg?.category?.name  ?? '-';
    const submission = result.submission;

    // Kelompokkan skor per kriteria
    const scores = submission?.scores ?? [];
    const byKriteria = scores.reduce((acc, s) => {
        const key = s.criteria?.name ?? 'Lainnya';
        if (!acc[key]) acc[key] = [];
        acc[key].push(s.score);
        return acc;
    }, {});

    const kriteria = Object.entries(byKriteria).map(([name, vals]) => ({
        name,
        avg: vals.reduce((a, b) => a + b, 0) / vals.length,
    }));

    return (
        <motion.div
            initial={{ opacity:0, y:10 }}
            animate={{ opacity:1, y:0 }}
            className="kc-item"
        >
            <div style={{ display:'flex', justifyContent:'space-between', gap:20 }}>

                {/* LEFT */}
                <div style={{ flex:1 }}>

                    <p style={{ fontSize:15, fontWeight:500 }}>
                        {eventTitle}
                    </p>

                    <p style={{ fontSize:12, color:'#9a9a9a', marginTop:4 }}>
                        {catName}
                    </p>

                    {submission ? (
                        <p style={{ fontSize:12, marginTop:6 }}>
                            Karya: <b>{submission.title}</b>
                        </p>
                    ) : (
                        <p style={{ fontSize:12, color:'#9a9a9a', marginTop:6 }}>
                            Belum ada karya yang dinilai.
                        </p>
                    )}

                    {/* DETAIL KRITERIA */}
                    {kriteria.length > 0 && (
                        <div style={{ marginTop:12 }}>
                            <button
                                onClick={() => setOpen(!open)}
                                style={{
                                    fontSize:12,
                                    color:'#c9a84c',
                                    display:'flex',
                                    alignItems:'center',
                                    gap:4,
                                    background:'none',
                                    border:'none',
                                    cursor:'pointer',
                                    padding:0,
                                }}
                            >
                                {open ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                                Detail Penilaian
                            </button>

                            {open && (
                                <div style={{ marginTop:10 }}>
                                    {kriteria.map((k, i) => (
                                        <div key={i} style={{
                                            display:'flex',
                                            justifyContent:'space-between',
                                            fontSize:12,
                                            padding:'4px 0',
                                            borderBottom:'1px solid #f5f5f5',
                                        }}>
                                            <span style={{ color:'#555' }}>{k.name}</span>
                                            <span style={{ fontWeight:500 }}>{k.avg.toFixed(1)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                </div>

                {/* RIGHT */}
                <div style={{ textAlign:'right', flexShrink:0 }}>

                    {rank && (
                        <div className="kc-badge" style={{ marginBottom:10 }}>
                            #{rank}
                        </div>
                    )}
  

                    <div className="kc-display kc-score">
                        {score > 0 ? score.toFixed(1) : '—'}
                    </div>
                    <div style={{ fontSize:11, color:'#9a9a9a' }}>
                        Skor
                    </div>

                </div>

            </div>
        </motion.div>
    );
}