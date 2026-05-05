import UserLayout from '@/Layouts/UserLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';
import {
    CalendarDays, MapPin, Clock, Users, Tag,
    MessageSquare, CheckCircle2, AlertCircle,
<<<<<<< HEAD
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
=======
    Sparkles, ChevronRight, Info, Shield, Timer
} from 'lucide-react';

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
    id: i, left:`${(i*337)%100}%`, top:`${(i*271)%100}%`,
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
export default function RegistrationCreate({ event }) {
    const { data, setData, post, processing, errors } = useForm({
        event_id:    event.id,
        category_id: '',
        team_name:   '',
        notes:       '',
    });
    const [selectedCat, setSelectedCat] = useState(null);

<<<<<<< HEAD
    function handleCategoryChange(cat) {
        if (cat.is_full) return;
        setData('category_id', cat.id);
        setSelectedCat(cat);
    }

    function submit(e) {
        e.preventDefault();
        post(route('user.registrations.store'));
=======
    function handleCategoryChange(catId) {
        setData('category_id', catId);
        setSelectedCat(event.categories.find(c => c.id == catId) ?? null);
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
    }
    function submit(e) { e.preventDefault(); post(route('user.registrations.store')); }

    const daysLeft = Math.ceil(
        (new Date(event.registration_end) - new Date()) / (1000*60*60*24)
    );

    return (
        <UserLayout header="Daftar Event">
            <Head title="Pendaftaran Event" />
            <style>{styles}</style>

<<<<<<< HEAD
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
=======
            {/* ── HERO BANNER ── */}
            <motion.div
                initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:0.7 }}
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
                    style={{background:'radial-gradient(circle,#6366f1 0%,transparent 70%)',
                            top:'-20%',right:'-5%',opacity:0.2}}
                    animate={{scale:[1,1.4,1]}} transition={{duration:7,repeat:Infinity}}/>
                <motion.div className="absolute w-48 h-48 rounded-full pointer-events-none"
                    style={{background:'radial-gradient(circle,#06b6d4 0%,transparent 70%)',
                            bottom:'-15%',left:'5%',opacity:0.15}}
                    animate={{scale:[1.2,1,1.2]}} transition={{duration:9,repeat:Infinity}}/>

                {PARTICLES.map(p => (
                    <motion.div key={p.id} className="absolute rounded-full pointer-events-none"
                        style={{width:p.size,height:p.size,background:p.color,left:p.left,top:p.top}}
                        animate={{y:[0,-18,0],opacity:[0.2,0.8,0.2]}}
                        transition={{duration:p.dur,repeat:Infinity,delay:p.delay}}/>
                ))}

                <div className="relative z-10 flex justify-between items-start gap-5">
                    <div className="flex-1 min-w-0">
                        <motion.div initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
                            transition={{delay:0.2}}
                            className="inline-flex items-center gap-2 bg-indigo-500/20
                                       border border-indigo-400/30 text-indigo-300 text-xs
                                       font-semibold px-3 py-1.5 rounded-full mb-3">
                            <Sparkles className="w-3 h-3 text-yellow-300"/>
                            Pendaftaran Event
                        </motion.div>
                        <motion.h1 initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
                            transition={{delay:0.3}}
                            className="text-xl md:text-2xl font-black leading-tight mb-2">
                            {event.title}
                        </motion.h1>
                        <motion.div initial={{opacity:0}} animate={{opacity:1}}
                            transition={{delay:0.4}}
                            className="flex flex-wrap gap-3 text-sm">
                            {event.location && (
                                <span className="flex items-center gap-1.5 text-indigo-200">
                                    <MapPin className="w-3.5 h-3.5"/> {event.location}
                                </span>
                            )}
                            {daysLeft > 0 && (
                                <span className="flex items-center gap-1.5 bg-white/20
                                                 text-white font-semibold px-3 py-1 rounded-full
                                                 text-xs backdrop-blur-sm">
                                    <Timer className="w-3 h-3"/> Tutup dalam {daysLeft} hari
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                </span>
                            )}
                        </motion.div>
                    </div>
<<<<<<< HEAD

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
=======
                    <motion.div animate={{rotate:[0,8,-4,0],y:[0,-10,0]}}
                        transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}
                        style={{transformStyle:'preserve-3d'}}
                        className="hidden md:block shrink-0">
                        <svg width="72" height="88" viewBox="0 0 100 120" fill="none">
                            <defs>
                                <linearGradient id="kg-rc" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#818cf8"/>
                                    <stop offset="100%" stopColor="#60a5fa"/>
                                </linearGradient>
                                <filter id="ks-rc">
                                    <feDropShadow dx="0" dy="6" stdDeviation="8"
                                        floodColor="#6366f1" floodOpacity="0.5"/>
                                </filter>
                            </defs>
                            <polygon points="50,5 95,50 50,85 5,50"
                                fill="url(#kg-rc)" filter="url(#ks-rc)"/>
                            <line x1="50" y1="5" x2="50" y2="85"
                                stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
                            <line x1="5" y1="50" x2="95" y2="50"
                                stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
                            <polygon points="50,5 95,50 50,50 5,50"
                                fill="rgba(255,255,255,0.1)"/>
                            <path d="M50 85 Q45 97 50 108 Q55 117 50 120"
                                stroke="#60a5fa" strokeWidth="2.5"
                                strokeLinecap="round" fill="none"/>
                        </svg>
                    </motion.div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* ── LEFT INFO ── */}
                <motion.div initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}}
                    transition={{duration:0.6,delay:0.15}}
                    className="space-y-4">

                    {/* Detail Event */}
                    <TiltCard intensity={6}>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5
                                        hover:shadow-lg hover:shadow-indigo-100/40
                                        hover:border-indigo-200 transition-all duration-300">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <CalendarDays className="w-4 h-4 text-white"/>
                                </div>
                                <h3 className="font-bold text-gray-800">Detail Event</h3>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3 p-3 bg-indigo-50
                                                rounded-2xl border border-indigo-100">
                                    <Clock className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0"/>
                                    <div>
                                        <p className="text-xs font-bold text-indigo-700 mb-0.5">
                                            Pendaftaran
                                        </p>
                                        <p className="text-sm text-indigo-800 font-medium">
                                            {new Date(event.registration_start)
                                                .toLocaleDateString('id-ID',
                                                    {day:'numeric',month:'long',year:'numeric'})}
                                        </p>
                                        <p className="text-xs text-indigo-400">s/d</p>
                                        <p className="text-sm text-indigo-800 font-medium">
                                            {new Date(event.registration_end)
                                                .toLocaleDateString('id-ID',
                                                    {day:'numeric',month:'long',year:'numeric'})}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-emerald-50
                                                rounded-2xl border border-emerald-100">
                                    <CalendarDays className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"/>
                                    <div>
                                        <p className="text-xs font-bold text-emerald-700 mb-0.5">
                                            Pelaksanaan
                                        </p>
                                        <p className="text-sm text-emerald-800 font-medium">
                                            {new Date(event.event_start)
                                                .toLocaleDateString('id-ID',
                                                    {day:'numeric',month:'long',year:'numeric'})}
                                        </p>
                                        <p className="text-xs text-emerald-400">s/d</p>
                                        <p className="text-sm text-emerald-800 font-medium">
                                            {new Date(event.event_end)
                                                .toLocaleDateString('id-ID',
                                                    {day:'numeric',month:'long',year:'numeric'})}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TiltCard>

                    {/* Kategori */}
                    <TiltCard intensity={6}>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5
                                        hover:shadow-lg hover:shadow-indigo-100/40
                                        hover:border-indigo-200 transition-all duration-300">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <Tag className="w-4 h-4 text-white"/>
                                </div>
                                <h3 className="font-bold text-gray-800">Kategori</h3>
                            </div>
                            <div className="space-y-2">
                                {event.categories.map(cat => (
                                    <motion.div key={cat.id} whileHover={!cat.is_full?{x:3}:{}}
                                        className={`flex items-center justify-between p-3
                                                    rounded-2xl border transition-all duration-200
                                            ${cat.is_full
                                                ? 'bg-gray-50 border-gray-100 opacity-60'
                                                : selectedCat?.id === cat.id
                                                    ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                                                    : 'bg-gray-50 border-gray-100 hover:border-indigo-200'}`}>
                                        <div>
                                            <p className={`text-sm font-semibold ${
                                                cat.is_full?'text-gray-400':'text-gray-800'}`}>
                                                {cat.name}
                                            </p>
                                            {cat.max_participants && (
                                                <p className="text-xs text-gray-400 mt-0.5">
                                                    {cat.is_full ? 'Slot penuh'
                                                        : `Sisa ${cat.remaining_slot??'?'} slot`}
                                                </p>
                                            )}
                                        </div>
                                        {cat.is_full ? (
                                            <span className="text-[10px] bg-red-100 text-red-600
                                                             font-bold px-2 py-0.5 rounded-full">
                                                PENUH
                                            </span>
                                        ) : (
                                            <div className="w-4 h-4 rounded-full border-2 border-indigo-300
                                                            flex items-center justify-center">
                                                {selectedCat?.id === cat.id && (
                                                    <motion.div
                                                        initial={{scale:0}} animate={{scale:1}}
                                                        className="w-2 h-2 bg-indigo-600 rounded-full"/>
                                                )}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </TiltCard>

                    {/* Info Penting */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl
                                    border border-amber-100 p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-amber-200 rounded-lg flex items-center
                                            justify-center">
                                <Shield className="w-4 h-4 text-amber-700"/>
                            </div>
                            <h3 className="font-bold text-amber-800 text-sm">Info Penting</h3>
                        </div>
                        <ul className="space-y-2">
                            {[
                                'Pendaftaran hanya bisa dilakukan sekali per event',
                                'Pastikan memilih kategori yang sesuai',
                                'Karya dapat diupload setelah pendaftaran disetujui',
                            ].map((info, i) => (
                                <motion.li key={i}
                                    initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}}
                                    transition={{delay:0.3+i*0.1}}
                                    className="flex items-start gap-2 text-xs text-amber-700">
                                    <span className="w-4 h-4 bg-amber-200 rounded-full flex
                                                     items-center justify-center text-amber-700
                                                     font-bold shrink-0 mt-0.5 text-[10px]">
                                        {i+1}
                                    </span>
                                    {info}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* ── RIGHT FORM ── */}
                <motion.div initial={{opacity:0,x:24}} animate={{opacity:1,x:0}}
                    transition={{duration:0.6,delay:0.2}}
                    className="lg:col-span-2">
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0

                        {/* ── LEFT SIDEBAR ── */}
                        <motion.div
                            initial="hidden" animate="show"
                            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
                            className="space-y-4 lg:col-span-1">

<<<<<<< HEAD
                            {/* Detail Periode */}
                            <motion.div variants={fadeUp} className="rc-panel">
                                <div className="rc-panel-hd">
                                    <CalendarDays size={14} color="#c9a84c" />
                                    <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500, color: '#9a9a9a' }}>
                                        Detail Event
                                    </span>
=======
                        {/* Pilih Kategori */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <Tag className="w-4 h-4 text-white"/>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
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

<<<<<<< HEAD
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
=======
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                {event.categories.map(cat => (
                                    <TiltCard key={cat.id} intensity={8}>
                                        <motion.button type="button"
                                            disabled={cat.is_full}
                                            onClick={() => !cat.is_full && handleCategoryChange(cat.id)}
                                            whileHover={!cat.is_full?{y:-4}:{}}
                                            whileTap={!cat.is_full?{scale:0.98}:{}}
                                            className={`relative text-left w-full p-4 rounded-2xl
                                                        border-2 transition-all duration-200 overflow-hidden
                                                ${cat.is_full
                                                    ? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200'
                                                    : data.category_id == cat.id
                                                        ? 'border-indigo-500 bg-indigo-50 shadow-lg shadow-indigo-100'
                                                        : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md'}`}>

                                            <AnimatePresence>
                                                {data.category_id == cat.id && (
                                                    <motion.div
                                                        initial={{scale:0}} animate={{scale:1}}
                                                        exit={{scale:0}}
                                                        className="absolute top-3 right-3 w-6 h-6
                                                                   bg-indigo-600 rounded-full flex
                                                                   items-center justify-center">
                                                        <CheckCircle2 className="w-4 h-4 text-white"/>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500
                                                            to-blue-600 rounded-xl flex items-center
                                                            justify-center mb-3 shadow-md shadow-indigo-200">
                                                <Tag className="w-4 h-4 text-white"/>
                                            </div>
                                            <p className="font-bold text-gray-800 text-sm pr-6">
                                                {cat.name}
                                            </p>
                                            {cat.description && (
                                                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                                    {cat.description}
                                                </p>
                                            )}
                                            <div className="flex items-center justify-between mt-2">
                                                {cat.max_participants ? (
                                                    <span className={`text-xs font-semibold px-2 py-0.5
                                                                       rounded-full ${
                                                        cat.is_full
                                                            ? 'bg-red-100 text-red-600'
                                                            : 'bg-emerald-100 text-emerald-700'}`}>
                                                        {cat.is_full
                                                            ? '🔴 Penuh'
                                                            : `✅ ${cat.remaining_slot??'?'} slot tersisa`}
                                                    </span>
                                                ) : (
                                                    <span className="text-xs bg-blue-100 text-blue-600
                                                                     font-semibold px-2 py-0.5 rounded-full">
                                                        Tidak terbatas
                                                    </span>
                                                )}
                                            </div>
                                        </motion.button>
                                    </TiltCard>
                                ))}
                            </div>

                            <AnimatePresence>
                                {errors.category_id && (
                                    <motion.p initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}
                                        exit={{opacity:0}}
                                        className="text-red-500 text-xs flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3"/> {errors.category_id}
                                    </motion.p>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {selectedCat && (
                                    <motion.div
                                        initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
                                        exit={{opacity:0,height:0}} className="overflow-hidden">
                                        <div className="flex items-center gap-2 mt-3 p-3 bg-indigo-50
                                                        rounded-2xl border border-indigo-100">
                                            <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0"/>
                                            <p className="text-sm text-indigo-800">
                                                Kamu memilih kategori{' '}
                                                <strong>{selectedCat.name}</strong>
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Info Tambahan */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600
                                                rounded-lg flex items-center justify-center shadow-sm">
                                    <Users className="w-4 h-4 text-white"/>
                                </div>
                                <h3 className="font-bold text-gray-800">Informasi Tambahan</h3>
                                <span className="text-xs text-gray-400 font-normal">(opsional)</span>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    <span className="flex items-center gap-1.5">
                                        <Users className="w-3.5 h-3.5 text-gray-400"/> Nama Tim
                                    </span>
                                </label>
                                <input className={inputClass} value={data.team_name}
                                    onChange={e => setData('team_name', e.target.value)}
                                    placeholder="Isi jika mengikuti sebagai tim"/>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    <span className="flex items-center gap-1.5">
                                        <MessageSquare className="w-3.5 h-3.5 text-gray-400"/>
                                        Catatan untuk Admin
                                    </span>
                                </label>
                                <textarea className={inputClass} rows={3} value={data.notes}
                                    onChange={e => setData('notes', e.target.value)}
                                    placeholder="Pertanyaan atau informasi tambahan..."/>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex gap-3">
                            <motion.button type="submit"
                                disabled={processing || !data.category_id}
                                whileHover={!processing&&data.category_id?{y:-2,scale:1.02}:{}}
                                whileTap={!processing&&data.category_id?{scale:0.97}:{}}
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
                                        Mendaftar...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2 className="w-4 h-4"/>
                                        Kirim Pendaftaran
                                        <ChevronRight className="w-4 h-4"/>
                                    </>
                                )}
                            </motion.button>
                            <motion.a href={route('events.index')}
                                whileHover={{y:-2}} whileTap={{scale:0.97}}
                                className="px-6 py-3.5 border-2 border-gray-200 rounded-2xl
                                           text-sm font-semibold text-gray-600
                                           hover:border-gray-300 hover:bg-gray-50
                                           transition-all duration-200">
                                Batal
                            </motion.a>
                        </div>

                        {!data.category_id && (
                            <motion.p initial={{opacity:0}} animate={{opacity:1}}
                                className="text-center text-xs text-gray-400">
                                * Pilih kategori terlebih dahulu untuk mengirim pendaftaran
                            </motion.p>
                        )}
                    </form>
                </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
            </div>
        </UserLayout>
    );
}