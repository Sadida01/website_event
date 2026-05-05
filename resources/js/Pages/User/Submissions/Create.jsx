import UserLayout from '@/Layouts/UserLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';
import {
<<<<<<< HEAD
    Upload, FileText, Image, Link2,
    CheckCircle2, AlertCircle, Film,
    ChevronRight, Tag, Info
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
    padding: 18px 24px;
    border-bottom: 1px solid #e8e4de;
  }
  .kc-panel-icon {
    width: 30px; height: 30px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c; flex-shrink: 0;
  }
  .kc-panel-body { padding: 20px 24px; }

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
    border-radius: 0; font-weight: 400;
  }
  .kc-input:focus { border-color: #c9a84c; background: #fff; }
  .kc-input::placeholder { color: #c0bbb4; }
  textarea.kc-input { resize: vertical; }

  .kc-field-error {
    font-family: 'DM Sans', sans-serif; font-size: 10px; color: #ef4444;
    margin-top: 5px; display: flex; align-items: center; gap: 4px;
  }

  .kc-upload-zone {
    border: 1px dashed #d4cfc8;
    background: #faf8f5;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    overflow: hidden;
  }
  .kc-upload-zone:hover { border-color: #c9a84c; background: #fff; }
  .kc-upload-zone.has-file { border-color: #c9a84c; border-style: solid; background: #fefcf5; }

  .kc-upload-placeholder {
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    padding: 28px 16px;
  }
  .kc-upload-icon-wrap {
    width: 44px; height: 44px;
    background: #f0ece6; border: 1px solid #e8e4de;
    display: flex; align-items: center; justify-content: center;
  }

  .kc-btn-submit {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    background: #1a1a1a; color: #fff;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 13px 32px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    flex: 1;
  }
  .kc-btn-submit:hover:not(:disabled) { background: #c9a84c; color: #1a1a1a; }
  .kc-btn-submit:disabled { opacity: 0.4; cursor: not-allowed; }

  .kc-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    background: transparent; color: #6b6b6b;
    font-size: 10px; font-weight: 500;
    letter-spacing: 0.16em; text-transform: uppercase;
    padding: 12px 24px; border: 1px solid #e8e4de; cursor: pointer;
    transition: all 0.2s; border-radius: 0; text-decoration: none;
  }
  .kc-btn-cancel:hover { border-color: #ef4444; color: #ef4444; }

  /* Progress checklist */
  .kc-step-row {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 12px;
    background: #faf8f5;
    border: 1px solid #e8e4de;
    margin-bottom: 6px;
    transition: all 0.2s;
  }
  .kc-step-row.done { background: #f0fdfa; border-color: #99f6e4; }
  .kc-step-row.current { background: #fefcf5; border-color: #c9a84c; }

  .kc-step-icon {
    width: 24px; height: 24px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px;
  }
  .kc-step-icon.done    { background: #10b981; color: #fff; }
  .kc-step-icon.current { background: #c9a84c; color: #1a1a1a; }
  .kc-step-icon.pending { background: #e8e4de; color: #9a9a9a; }

  .kc-progress-track { height: 2px; background: #e8e4de; margin-bottom: 12px; }
  .kc-progress-fill  { height: 100%; background: #c9a84c; transition: width 0.5s ease; }

  /* Tips */
  .kc-tips-panel {
    background: #fefcf5; border: 1px solid #f0e8cc;
    padding: 18px 20px;
  }
  .kc-tip-item {
    display: flex; align-items: flex-start; gap: 8px;
    margin-bottom: 10px; font-size: 12px; color: #7a6a3a; font-weight: 300;
    line-height: 1.5;
  }
  .kc-tip-item:last-child { margin-bottom: 0; }
  .kc-tip-num {
    width: 18px; height: 18px; flex-shrink: 0;
    background: #c9a84c; color: #1a1a1a;
    font-size: 9px; font-weight: 500;
    display: flex; align-items: center; justify-content: center;
    margin-top: 1px;
  }

  .kc-char-count {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px; color: #c0bbb4; text-align: right;
    margin-top: 5px; display: block;
  }

  .kc-grid-lg-3 {
    display: grid; grid-template-columns: 260px 1fr; gap: 20px; align-items: start;
  }
  @media (max-width: 1024px) { .kc-grid-lg-3 { grid-template-columns: 1fr; } }
`;
=======
    Upload, FileText, Image, Link2, Info,
    CheckCircle2, AlertCircle, Sparkles,
    Film, ChevronRight
} from 'lucide-react';

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
    id:i, left:`${(i*337)%100}%`, top:`${(i*271)%100}%`,
    dur:2.5+(i%4), delay:(i%5)*0.6, size:2+(i%3),
    color:['#818cf8','#60a5fa','#34d399','#fbbf24','#f472b6'][i%5],
}));

function TiltCard({ children, className='', intensity=10 }) {
    const ref=useRef(null);
    const rotX=useSpring(0,{stiffness:250,damping:28});
    const rotY=useSpring(0,{stiffness:250,damping:28});
    const onMove=useCallback((e)=>{
        const r=ref.current?.getBoundingClientRect(); if(!r) return;
        rotX.set(-((e.clientY-r.top-r.height/2)/(r.height/2))*intensity);
        rotY.set(((e.clientX-r.left-r.width/2)/(r.width/2))*intensity);
    },[intensity]);
    const onLeave=useCallback(()=>{rotX.set(0);rotY.set(0);},[]);
    return (
        <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
            style={{rotateX:rotX,rotateY:rotY,transformStyle:'preserve-3d',perspective:700}}
            className={className}>
            {children}
        </motion.div>
    );
}
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0

export default function SubmissionCreate({ registration }) {
    const { data, setData, post, processing, errors } = useForm({
        registration_id: registration.id,
        title:           '',
        description:     '',
        design_file:     null,
        photo_url:       null,
        video_url:       '',
    });

    const [designPreview, setDesignPreview] = useState(null);
    const [photoPreview,  setPhotoPreview]  = useState(null);

    function handleDesignFile(e) {
        const file = e.target.files[0]; if(!file) return;
        setData('design_file', file);
        setDesignPreview(file.type.startsWith('image/') ? URL.createObjectURL(file) : 'pdf');
    }
    function handlePhoto(e) {
        const file = e.target.files[0]; if(!file) return;
        setData('photo_url', file);
        setPhotoPreview(URL.createObjectURL(file));
    }
    function submit(e) {
        e.preventDefault();
        post(route('user.submissions.store'), { forceFormData:true });
    }

    const steps = [
<<<<<<< HEAD
        { label: 'Judul & Deskripsi', icon: FileText,     done: !!data.title },
        { label: 'File Desain',        icon: Upload,       done: !!data.design_file },
        { label: 'Foto Karya',         icon: Image,        done: !!data.photo_url },
        { label: 'Kirim Karya',        icon: CheckCircle2, done: false },
    ];
    const completedSteps = steps.filter(s => s.done).length;
    const progressPct    = Math.round((completedSteps / (steps.length - 1)) * 100);

    return (
        <UserLayout header="Upload Karya">
            <Head title="Upload Karya" />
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
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Upload Karya
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Kirim <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Karyamu</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            {registration.event.title}
                            <span style={{ margin: '0 8px', color: '#3a3a3a' }}>·</span>
                            Kategori: <span style={{ color: '#c9a84c' }}>{registration.category.name}</span>
                        </p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 8, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        🎨
                    </motion.div>
                </motion.div>
=======
        { label:'Isi Judul & Deskripsi', icon:FileText,    done:!!data.title },
        { label:'Upload File Desain',    icon:Upload,      done:!!data.design_file },
        { label:'Upload Foto Karya',     icon:Image,       done:!!data.photo_url },
        { label:'Kirim Karya',           icon:CheckCircle2,done:false },
    ];
    const completedSteps = steps.filter(s=>s.done).length;
    const progressPct    = Math.round((completedSteps/(steps.length-1))*100);

    return (
        <UserLayout header="Upload Karya">
            <Head title="Upload Karya"/>

            {/* ── HERO BANNER ── */}
            <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}
                transition={{duration:0.7}}
                className="relative overflow-hidden rounded-3xl mb-8
                           bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950
                           p-7 text-white shadow-2xl shadow-indigo-950/40">

                <div className="absolute inset-0 opacity-[0.08]"
                    style={{
                        backgroundImage:`linear-gradient(rgba(99,102,241,0.5) 1px,transparent 1px),
                                         linear-gradient(90deg,rgba(99,102,241,0.5) 1px,transparent 1px)`,
                        backgroundSize:'40px 40px'
                    }}/>

                <motion.div className="absolute w-64 h-64 rounded-full pointer-events-none"
                    style={{background:'radial-gradient(circle,#a78bfa 0%,transparent 70%)',
                            top:'-20%',right:'-5%',opacity:0.2}}
                    animate={{scale:[1,1.4,1]}} transition={{duration:7,repeat:Infinity}}/>
                <motion.div className="absolute w-48 h-48 rounded-full pointer-events-none"
                    style={{background:'radial-gradient(circle,#60a5fa 0%,transparent 70%)',
                            bottom:'-15%',left:'5%',opacity:0.15}}
                    animate={{scale:[1.2,1,1.2]}} transition={{duration:9,repeat:Infinity}}/>

                {PARTICLES.map(p=>(
                    <motion.div key={p.id} className="absolute rounded-full pointer-events-none"
                        style={{width:p.size,height:p.size,background:p.color,left:p.left,top:p.top}}
                        animate={{y:[0,-18,0],opacity:[0.2,0.8,0.2]}}
                        transition={{duration:p.dur,repeat:Infinity,delay:p.delay}}/>
                ))}

                <div className="relative z-10 flex justify-between items-center gap-5">
                    <div>
                        <motion.div initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
                            transition={{delay:0.2}}
                            className="inline-flex items-center gap-2 bg-violet-500/20
                                       border border-violet-400/30 text-violet-300 text-xs
                                       font-semibold px-3 py-1.5 rounded-full mb-3">
                            <Sparkles className="w-3 h-3 text-yellow-300"/>
                            Tunjukkan Kreativitasmu!
                        </motion.div>
                        <motion.h1 initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
                            transition={{delay:0.3}}
                            className="text-2xl font-black text-white tracking-tight">
                            Upload Karya Layangan 🎨
                        </motion.h1>
                        <motion.p initial={{opacity:0}} animate={{opacity:1}}
                            transition={{delay:0.4}}
                            className="text-slate-300 text-sm mt-1">
                            {registration.event.title}
                            <span className="mx-2 opacity-40">•</span>
                            Kategori: <strong className="text-white">
                                {registration.category.name}
                            </strong>
                        </motion.p>
                    </div>
                    <motion.div animate={{rotate:[0,8,-4,0],y:[0,-10,0]}}
                        transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}
                        className="hidden md:block text-6xl shrink-0">🎨</motion.div>
                </div>
            </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0

                <div className="kc-grid-lg-3">

<<<<<<< HEAD
                    {/* ── Left sidebar: Progress + Tips ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}>

                        {/* Progress panel */}
                        <div className="kc-panel">
                            <div className="kc-panel-header">
                                <div className="kc-panel-icon"><CheckCircle2 size={14} /></div>
                                <h3 className="kc-display" style={{ fontSize: 16, fontWeight: 400, color: '#1a1a1a' }}>
                                    Progres Upload
                                </h3>
                            </div>
                            <div className="kc-panel-body">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                    <span style={{ fontSize: 10, color: '#9a9a9a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
                                        {completedSteps} dari {steps.length - 1} langkah
                                    </span>
                                    <span style={{ fontSize: 12, color: '#c9a84c', fontWeight: 500 }}>{progressPct}%</span>
                                </div>
                                <div className="kc-progress-track">
                                    <div className="kc-progress-fill" style={{ width: `${progressPct}%` }} />
                                </div>
                                {steps.map((s, i) => {
                                    const state = s.done ? 'done' : i === completedSteps ? 'current' : 'pending';
                                    return (
                                        <div key={i} className={`kc-step-row ${state}`}>
                                            <div className={`kc-step-icon ${state}`}>
                                                {s.done ? '✓' : <s.icon size={11} />}
                                            </div>
                                            <span style={{
                                                fontSize: 11, fontWeight: 500,
                                                color: state === 'done' ? '#0d9488' : state === 'current' ? '#7a6a3a' : '#9a9a9a',
                                                textDecoration: state === 'done' ? 'line-through' : 'none',
                                                opacity: state === 'done' ? 0.7 : 1,
                                                letterSpacing: '0.02em',
                                            }}>
                                                {s.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Tips panel */}
                        <div className="kc-tips-panel">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                                <Info size={13} color="#c9a84c" />
                                <span style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500, color: '#7a6a3a' }}>
                                    Tips Karya Terbaik
                                </span>
                            </div>
=======
                {/* ── LEFT SIDEBAR ── */}
                <motion.div initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}}
                    transition={{duration:0.6,delay:0.15}}
                    className="space-y-4">

                    {/* Progress */}
                    <TiltCard intensity={6}>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5
                                        hover:shadow-lg hover:shadow-indigo-100/40
                                        hover:border-indigo-200 transition-all duration-300">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <CheckCircle2 className="w-4 h-4 text-white"/>
                                </div>
                                <h3 className="font-bold text-gray-800">Progres Upload</h3>
                            </div>

                            <div className="mb-4">
                                <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                                    <span>{completedSteps} dari {steps.length-1} langkah</span>
                                    <span className="font-bold text-indigo-600">{progressPct}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                    <motion.div
                                        className="h-2.5 rounded-full bg-gradient-to-r
                                                   from-indigo-500 to-blue-500"
                                        animate={{width:`${progressPct}%`}}
                                        transition={{duration:0.6,ease:'easeOut'}}/>
                                </div>
                            </div>

                            <div className="space-y-2.5">
                                {steps.map((s, i) => (
                                    <motion.div key={i} animate={{opacity:1}}
                                        className={`flex items-center gap-3 p-2.5 rounded-xl
                                                    transition-colors duration-200
                                                    ${s.done?'bg-emerald-50':'bg-gray-50'}`}>
                                        <div className={`w-7 h-7 rounded-lg flex items-center
                                                         justify-center shrink-0 transition-all
                                            ${s.done
                                                ? 'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-sm'
                                                : i===completedSteps
                                                    ? 'bg-gradient-to-br from-indigo-500 to-blue-600 shadow-sm'
                                                    : 'bg-gray-200'}`}>
                                            {s.done
                                                ? <CheckCircle2 className="w-3.5 h-3.5 text-white"/>
                                                : <s.icon className={`w-3.5 h-3.5 ${
                                                    i===completedSteps?'text-white':'text-gray-400'}`}/>}
                                        </div>
                                        <span className={`text-xs font-semibold ${
                                            s.done ? 'text-emerald-700 line-through opacity-70' :
                                            i===completedSteps ? 'text-indigo-700' : 'text-gray-400'}`}>
                                            {s.label}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </TiltCard>

                    {/* Tips */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl
                                    border border-amber-100 p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-amber-200 rounded-lg flex items-center
                                            justify-center">
                                <Info className="w-4 h-4 text-amber-700"/>
                            </div>
                            <h3 className="font-bold text-amber-800 text-sm">Tips Karya Terbaik</h3>
                        </div>
                        <ul className="space-y-2">
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                            {[
                                'Foto karya resolusi tinggi (min. 1200×800)',
                                'Deskripsi detail meningkatkan nilai',
                                'File desain lengkap memudahkan juri',
                                'Video demo layangan jadi nilai plus',
                            ].map((tip, i) => (
<<<<<<< HEAD
                                <div key={i} className="kc-tip-item">
                                    <span className="kc-tip-num">{i + 1}</span>
                                    {tip}
                                </div>
                            ))}
=======
                                <motion.li key={i}
                                    initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}}
                                    transition={{delay:0.3+i*0.1}}
                                    className="flex items-start gap-2 text-xs text-amber-700">
                                    <span className="w-4 h-4 bg-amber-200 rounded-full flex items-center
                                                     justify-center text-amber-700 font-bold shrink-0
                                                     mt-0.5 text-[10px]">{i+1}</span>
                                    {tip}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* ── RIGHT FORM ── */}
                <motion.div initial={{opacity:0,x:24}} animate={{opacity:1,x:0}}
                    transition={{duration:0.6,delay:0.2}}
                    className="lg:col-span-2">

                    <form onSubmit={submit} className="space-y-5">

                        {/* Judul & Deskripsi */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <FileText className="w-4 h-4 text-white"/>
                                </div>
                                <h3 className="font-bold text-gray-800">Informasi Karya</h3>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Judul Karya <span className="text-red-400">*</span>
                                </label>
                                <input className={inputClass} value={data.title}
                                    onChange={e=>setData('title',e.target.value)}
                                    placeholder="Contoh: Layangan Naga Merah — Motif Batik Solo"/>
                                <AnimatePresence>
                                    {errors.title && (
                                        <motion.p initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}
                                            exit={{opacity:0}}
                                            className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3"/> {errors.title}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Deskripsi Karya
                                </label>
                                <textarea className={inputClass} rows={4} value={data.description}
                                    onChange={e=>setData('description',e.target.value)}
                                    placeholder="Ceritakan konsep, inspirasi, dan keunikan desain..."/>
                                <p className="text-xs text-gray-400 mt-1.5 text-right">
                                    {data.description.length} karakter
                                </p>
                            </div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                        </div>
                    </motion.div>

<<<<<<< HEAD
                    {/* ── Right: Form ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}>
                        <form onSubmit={submit}>

                            {/* Informasi Karya */}
                            <div className="kc-panel">
                                <div className="kc-panel-header">
                                    <div className="kc-panel-icon"><FileText size={14} /></div>
                                    <h3 className="kc-display" style={{ fontSize: 17, fontWeight: 400, color: '#1a1a1a' }}>
                                        Informasi Karya
                                    </h3>
                                </div>
                                <div className="kc-panel-body">
                                    <div style={{ marginBottom: 16 }}>
                                        <label className="kc-label">Judul Karya *</label>
                                        <input className="kc-input" value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            placeholder="Contoh: Layangan Naga Merah — Motif Batik Solo" />
                                        {errors.title && (
                                            <p className="kc-field-error"><AlertCircle size={10} />{errors.title}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="kc-label">Deskripsi Karya</label>
                                        <textarea className="kc-input" rows={4} value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                            placeholder="Ceritakan konsep, inspirasi, dan keunikan desain layangan kamu..." />
                                        <span className="kc-char-count">{data.description.length} karakter</span>
                                    </div>
=======
                        {/* Upload Files */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <Upload className="w-4 h-4 text-white"/>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                </div>
                            </div>

<<<<<<< HEAD
                            {/* Berkas Karya */}
                            <div className="kc-panel">
                                <div className="kc-panel-header">
                                    <div className="kc-panel-icon"><Upload size={14} /></div>
                                    <h3 className="kc-display" style={{ fontSize: 17, fontWeight: 400, color: '#1a1a1a' }}>
                                        Berkas Karya
                                    </h3>
                                </div>
                                <div className="kc-panel-body">

                                    {/* Design file */}
                                    <div style={{ marginBottom: 20 }}>
                                        <label className="kc-label">File Desain <span style={{ color: '#c0bbb4', textTransform: 'none', letterSpacing: 0 }}>(PDF/JPG/PNG, maks. 5MB)</span></label>
                                        <label className={`kc-upload-zone${data.design_file ? ' has-file' : ''}`} style={{ display: 'block' }}>
                                            {designPreview ? (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px' }}>
                                                    {designPreview === 'pdf' ? (
                                                        <div style={{ width: 44, height: 44, background: '#fff0f0', border: '1px solid #fca5a5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                            <FileText size={20} color="#ef4444" />
                                                        </div>
                                                    ) : (
                                                        <img src={designPreview} alt="preview" style={{ width: 44, height: 44, objectFit: 'cover', flexShrink: 0, border: '1px solid #e8e4de' }} />
                                                    )}
                                                    <div>
                                                        <p style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>{data.design_file?.name}</p>
                                                        <p style={{ fontSize: 10, color: '#0d9488', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>✓ Siap diupload</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="kc-upload-placeholder">
                                                    <div className="kc-upload-icon-wrap"><Upload size={18} color="#9a9a9a" /></div>
                                                    <span style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 500 }}>Klik untuk pilih file</span>
                                                    <span style={{ fontSize: 10, color: '#c0bbb4' }}>atau drag & drop di sini</span>
                                                </div>
                                            )}
                                            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleDesignFile} style={{ display: 'none' }} />
                                        </label>
                                        {errors.design_file && <p className="kc-field-error"><AlertCircle size={10} />{errors.design_file}</p>}
                                    </div>

                                    {/* Photo */}
                                    <div style={{ marginBottom: 20 }}>
                                        <label className="kc-label">Foto Karya * <span style={{ color: '#c0bbb4', textTransform: 'none', letterSpacing: 0 }}>(JPG/PNG, maks. 3MB)</span></label>
                                        <label className={`kc-upload-zone${data.photo_url ? ' has-file' : ''}`} style={{ display: 'block' }}>
                                            {photoPreview ? (
                                                <div>
                                                    <img src={photoPreview} alt="foto preview" style={{ width: '100%', maxHeight: 180, objectFit: 'cover', display: 'block' }} />
                                                    <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 6, borderTop: '1px solid #e8e4de' }}>
                                                        <CheckCircle2 size={13} color="#0d9488" />
                                                        <span style={{ fontSize: 11, color: '#0d9488', fontWeight: 500 }}>{data.photo_url?.name}</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="kc-upload-placeholder">
                                                    <div className="kc-upload-icon-wrap"><Image size={18} color="#9a9a9a" /></div>
                                                    <span style={{ fontSize: 12, color: '#6b6b6b', fontWeight: 500 }}>Klik untuk pilih foto</span>
                                                    <span style={{ fontSize: 10, color: '#c0bbb4' }}>JPG atau PNG</span>
                                                </div>
                                            )}
                                            <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
                                        </label>
                                        {errors.photo_url && <p className="kc-field-error"><AlertCircle size={10} />{errors.photo_url}</p>}
                                    </div>

                                    {/* Video URL */}
                                    <div>
                                        <label className="kc-label">
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                                <Film size={9} /> Link Video <span style={{ textTransform: 'none', letterSpacing: 0, color: '#c0bbb4' }}>(YouTube/GDrive, opsional)</span>
                                            </span>
                                        </label>
                                        <div style={{ position: 'relative' }}>
                                            <Link2 size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                            <input className="kc-input" style={{ paddingLeft: 32 }}
                                                value={data.video_url}
                                                onChange={e => setData('video_url', e.target.value)}
                                                placeholder="https://youtube.com/watch?v=..." />
                                        </div>
                                    </div>
=======
                            {/* Design file */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    File Desain
                                    <span className="text-gray-400 font-normal ml-1">
                                        (PDF/JPG/PNG, maks. 5MB)
                                    </span>
                                </label>
                                <label className={`flex flex-col items-center justify-center w-full
                                                   border-2 border-dashed rounded-2xl cursor-pointer
                                                   transition-all duration-200 overflow-hidden
                                                   ${data.design_file
                                                       ? 'border-indigo-300 bg-indigo-50'
                                                       : 'border-gray-200 bg-gray-50 hover:border-indigo-300 hover:bg-indigo-50/40'}`}>
                                    {designPreview ? (
                                        <div className="w-full p-4 flex items-center gap-4">
                                            {designPreview==='pdf' ? (
                                                <div className="w-14 h-14 bg-red-100 rounded-xl flex
                                                                items-center justify-center shrink-0">
                                                    <FileText className="w-7 h-7 text-red-500"/>
                                                </div>
                                            ) : (
                                                <img src={designPreview} alt="preview"
                                                    className="w-14 h-14 rounded-xl object-cover
                                                               shrink-0 border border-gray-200"/>
                                            )}
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {data.design_file?.name}
                                                </p>
                                                <p className="text-xs text-emerald-600 font-medium mt-0.5">
                                                    ✅ File siap diupload
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 py-8 px-4">
                                            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex
                                                            items-center justify-center mb-1 border
                                                            border-indigo-100">
                                                <Upload className="w-5 h-5 text-indigo-400"/>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-600">
                                                Klik untuk pilih file
                                            </p>
                                            <p className="text-xs text-gray-400">atau drag & drop</p>
                                        </div>
                                    )}
                                    <input type="file" accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={handleDesignFile} className="hidden"/>
                                </label>
                            </div>

                            {/* Photo */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Foto Karya <span className="text-red-400">*</span>
                                    <span className="text-gray-400 font-normal ml-1">
                                        (JPG/PNG, maks. 3MB)
                                    </span>
                                </label>
                                <label className={`flex flex-col items-center justify-center w-full
                                                   border-2 border-dashed rounded-2xl cursor-pointer
                                                   transition-all duration-200 overflow-hidden
                                                   ${data.photo_url
                                                       ? 'border-emerald-300 bg-emerald-50'
                                                       : 'border-gray-200 bg-gray-50 hover:border-emerald-300 hover:bg-emerald-50/40'}`}>
                                    {photoPreview ? (
                                        <div className="w-full">
                                            <img src={photoPreview} alt="foto preview"
                                                className="w-full max-h-52 object-cover"/>
                                            <div className="px-4 py-2.5 flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500"/>
                                                <p className="text-xs font-semibold text-emerald-700">
                                                    {data.photo_url?.name} — siap diupload
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 py-8 px-4">
                                            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex
                                                            items-center justify-center mb-1 border
                                                            border-emerald-100">
                                                <Image className="w-5 h-5 text-emerald-400"/>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-600">
                                                Klik untuk pilih foto
                                            </p>
                                            <p className="text-xs text-gray-400">JPG atau PNG</p>
                                        </div>
                                    )}
                                    <input type="file" accept="image/*"
                                        onChange={handlePhoto} className="hidden"/>
                                </label>
                                <AnimatePresence>
                                    {errors.photo_url && (
                                        <motion.p initial={{opacity:0}} animate={{opacity:1}}
                                            className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3"/> {errors.photo_url}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Video */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    <span className="flex items-center gap-1.5">
                                        <Film className="w-3.5 h-3.5 text-gray-400"/>
                                        Link Video
                                        <span className="text-gray-400 font-normal">
                                            (YouTube/GDrive, opsional)
                                        </span>
                                    </span>
                                </label>
                                <div className="relative">
                                    <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2
                                                       w-4 h-4 text-gray-400"/>
                                    <input className={`${inputClass} pl-10`} value={data.video_url}
                                        onChange={e=>setData('video_url',e.target.value)}
                                        placeholder="https://youtube.com/watch?v=..."/>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                </div>
                            </div>

<<<<<<< HEAD
                            {/* Actions */}
                            <div style={{ display: 'flex', gap: 12 }}>
                                <button type="submit" disabled={processing || !data.title || !data.photo_url}
                                    className="kc-btn-submit">
                                    {processing ? (
                                        <span style={{
                                            width: 11, height: 11, borderRadius: '50%',
                                            border: '2px solid currentColor', borderTopColor: 'transparent',
                                            display: 'inline-block', animation: 'spin 0.6s linear infinite',
                                        }} />
                                    ) : <Upload size={12} />}
                                    {processing ? 'Mengunggah...' : 'Kirim Karya'}
                                </button>
                                <a href={route('user.dashboard')} className="kc-btn-cancel">Batal</a>
                            </div>

                            {(!data.title || !data.photo_url) && (
                                <p style={{ fontSize: 10, color: '#c0bbb4', textAlign: 'center', marginTop: 10, letterSpacing: '0.04em' }}>
                                    * Judul dan Foto Karya wajib diisi sebelum mengirim
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>
=======
                        {/* Submit */}
                        <div className="flex gap-3">
                            <motion.button type="submit"
                                disabled={processing||!data.title||!data.photo_url}
                                whileHover={!processing&&data.title&&data.photo_url?{y:-2,scale:1.02}:{}}
                                whileTap={!processing&&data.title&&data.photo_url?{scale:0.97}:{}}
                                className="flex-1 flex items-center justify-center gap-2
                                           bg-gradient-to-r from-indigo-600 to-blue-600
                                           text-white font-bold py-3.5 rounded-2xl shadow-lg
                                           shadow-indigo-200 hover:shadow-indigo-300
                                           disabled:opacity-50 disabled:cursor-not-allowed
                                           transition-all duration-300">
                                {processing ? (
                                    <>
                                        <motion.div animate={{rotate:360}}
                                            transition={{duration:1,repeat:Infinity,ease:'linear'}}
                                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>
                                        Mengunggah...
                                    </>
                                ) : (
                                    <>
                                        <Upload className="w-4 h-4"/>
                                        Kirim Karya
                                        <ChevronRight className="w-4 h-4"/>
                                    </>
                                )}
                            </motion.button>
                            <motion.a href={route('user.dashboard')}
                                whileHover={{y:-2}} whileTap={{scale:0.97}}
                                className="px-6 py-3.5 border-2 border-gray-200 rounded-2xl
                                           text-sm font-semibold text-gray-600 hover:border-gray-300
                                           hover:bg-gray-50 transition-all duration-200">
                                Batal
                            </motion.a>
                        </div>

                        {(!data.title||!data.photo_url) && (
                            <motion.p initial={{opacity:0}} animate={{opacity:1}}
                                className="text-center text-xs text-gray-400">
                                * Judul dan Foto Karya wajib diisi sebelum mengirim
                            </motion.p>
                        )}
                    </form>
                </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
            </div>
        </UserLayout>
    );
}