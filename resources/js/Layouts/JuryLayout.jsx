import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/Assets/logo.png';
import {
<<<<<<< HEAD
    LayoutDashboard,
    ClipboardCheck,
    LogOut,
    ChevronLeft
} from "lucide-react";

const navItems = [
    { label: 'Dashboard', href: 'jury.dashboard', icon: LayoutDashboard },
    { label: 'Penilaian', href: 'jury.events.index', icon: ClipboardCheck },
=======
    LayoutDashboard, ClipboardCheck, LogOut,
    PanelLeftClose, PanelLeftOpen,
} from "lucide-react";

const navItems = [
    { label: 'Dashboard', href: 'jury.dashboard',    icon: LayoutDashboard, color: 'text-teal-400' },
    { label: 'Penilaian', href: 'jury.events.index', icon: ClipboardCheck,  color: 'text-cyan-400' },
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
];

export default function JuryLayout({ children, header }) {
    const { auth = { user: null }, flash = {} } = usePage().props;

    const [collapsed, setCollapsed] = useState(false);
    const [flashVisible, setFlash] = useState(true);

    useEffect(() => {
        setFlash(true);

        const t = setTimeout(() => setFlash(false), 4000);

        return () => clearTimeout(t);
    }, [flash?.success, flash?.error]);

    const now = new Date();

    const hour = now.getHours();

    const greeting =
        hour < 11 ? 'Selamat Pagi' :
        hour < 15 ? 'Selamat Siang' :
        hour < 18 ? 'Selamat Sore' :
        'Selamat Malam';

    const timeStr = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const dateStr = now.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'long'
    });

    return (
        <div
            style={{
                display: 'flex',
                height: '100vh',
                overflow: 'hidden',
                fontFamily: "'DM Sans', sans-serif",
                background: '#f5f1eb',
            }}
        >

<<<<<<< HEAD
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500;700&display=swap');

                * {
                    box-sizing: border-box;
                }

                .kc-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 16px;
                    font-size: 13px;
                    font-weight: 500;
                    color: #6b6b6b;
                    text-decoration: none;
                    border-radius: 16px;
                    position: relative;
                    overflow: hidden;
                    transition:
                        background .35s ease,
                        color .35s ease,
                        transform .35s ease,
                        box-shadow .35s ease;
                }

                .kc-nav-link::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background:
                        linear-gradient(
                            135deg,
                            rgba(201,168,76,0.12),
                            rgba(201,168,76,0.02)
                        );
                    opacity: 0;
                    transition: opacity .35s ease;
                }

                .kc-nav-link:hover {
                    transform: translateX(4px);
                    color: #1a1a1a;
                    box-shadow:
                        0 12px 32px rgba(0,0,0,0.05);
                }

                .kc-nav-link:hover::before {
                    opacity: 1;
                }

                .kc-nav-link:active {
                    transform: scale(.96);
                }

                .kc-nav-link.active {
                    background:
                        linear-gradient(
                            135deg,
                            rgba(201,168,76,0.18),
                            rgba(201,168,76,0.05)
                        );
                    color: #1a1a1a;
                    box-shadow:
                        inset 0 0 0 1px rgba(201,168,76,.12),
                        0 12px 30px rgba(201,168,76,.10);
                }

                .kc-nav-link.active::after {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 4px;
                    height: 26px;
                    border-radius: 999px;
                    background: #c9a84c;
                }

                .kc-avatar {
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    background: #1a1a1a;
                    color: #c9a84c;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 13px;
                    font-weight: 600;
                    flex-shrink: 0;
                }

                .kc-logout-btn {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    width: 100%;
                    padding: 12px 16px;
                    border: none;
                    background: transparent;
                    border-radius: 16px;
                    cursor: pointer;
                    color: #6b6b6b;
                    transition: all .35s ease;
                }

                .kc-logout-btn:hover {
                    background: rgba(239,68,68,0.06);
                    color: #ef4444;
                }

                .kc-logout-btn:active {
                    transform: scale(.96);
                }

                .kc-collapse-btn {
                    position: absolute;
                    top: 82px;
                    right: -11px;
                    width: 24px;
                    height: 24px;
                    border-radius: 999px;
                    border: none;
                    background: #1a1a1a;
                    color: #c9a84c;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all .35s ease;
                    z-index: 50;
                }

                .kc-collapse-btn:hover {
                    background: #c9a84c;
                    color: #1a1a1a;
                    transform: scale(1.08);
                }

                .kc-glass {
                    background: rgba(255,255,255,.72);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                }

                .kc-flash-success {
                    background: #f0fdfa;
                    border: 1px solid #99f6e4;
                    color: #0d9488;
                }

                .kc-flash-error {
                    background: #fff5f5;
                    border: 1px solid #fca5a5;
                    color: #dc2626;
                }

                .kc-flash {
                    padding: 14px 20px;
                    font-size: 13px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .kc-flash-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }
            `}</style>

            {/* SIDEBAR */}
            <motion.aside
                animate={{
                    width: collapsed ? 78 : 270
                }}
                transition={{
                    duration: .7,
                    ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                    background: '#fff',
                    borderRight: '1px solid #e8e4de',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    flexShrink: 0,
                }}
            >

                {/* LOGO */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: collapsed ? 0 : 14,
                        padding: 22,
                        borderBottom: '1px solid #e8e4de',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                    }}
                >
                    <motion.img
                        src={Logo}
                        animate={{
                            rotate: collapsed ? -180 : 0,
                            scale: collapsed ? .9 : 1,
                        }}
                        transition={{
                            duration: .8,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        style={{
                            width: 36,
                            height: 36,
                            objectFit: 'contain',
                            borderRadius: 8,
                        }}
                    />

                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: -20,
                                    filter: 'blur(12px)'
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                    filter: 'blur(0px)'
                                }}
                                exit={{
                                    opacity: 0,
                                    x: -20,
                                    filter: 'blur(12px)'
                                }}
                                transition={{
                                    duration: .5
                                }}
                            >
                                <p
                                    style={{
                                        fontWeight: 700,
                                        color: '#1a1a1a',
                                        fontSize: 14
                                    }}
                                >
                                    Website Event
                                </p>

                                <p
                                    style={{
                                        color: '#c9a84c',
                                        fontSize: 10,
                                        letterSpacing: '.16em',
                                        textTransform: 'uppercase',
                                        fontWeight: 700
                                    }}
                                >
                                    Panel Juri
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* NAV */}
                <nav
                    style={{
                        flex: 1,
                        padding: 14,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8
                    }}
                >
                    {navItems.map((item) => {
                        const active = route().current(item.href);

                        return (
                            <motion.div
                                key={item.href}
                                whileHover={{
                                    scale: 1.015
                                }}
                                whileTap={{
                                    scale: .96
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 260,
                                    damping: 18
                                }}
                            >
                                <Link
                                    href={route(item.href)}
                                    className={`kc-nav-link${active ? ' active' : ''}`}
                                    style={{
                                        justifyContent: collapsed ? 'center' : 'flex-start'
                                    }}
                                >
                                    <motion.div
                                        animate={{
                                            rotate: active ? [0, -8, 8, 0] : 0
                                        }}
                                        transition={{
                                            duration: .5
                                        }}
                                    >
                                        <item.icon
                                            size={17}
                                            color={active ? '#c9a84c' : '#8a8a8a'}
                                        />
                                    </motion.div>

                                    <AnimatePresence>
                                        {!collapsed && (
                                            <motion.span
                                                initial={{
                                                    opacity: 0,
                                                    x: -12
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    x: 0
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    x: -12
                                                }}
                                                transition={{
                                                    duration: .3
                                                }}
                                                style={{
                                                    position: 'relative',
                                                    zIndex: 2,
                                                    whiteSpace: 'nowrap'
                                                }}
                                            >
                                                {item.label}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Link>
                            </motion.div>
                        );
                    })}
                </nav>

                {/* USER */}
                <div
                    style={{
                        borderTop: '1px solid #e8e4de',
                        padding: 14
                    }}
                >

                    {!collapsed && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 12,
                                filter: 'blur(10px)'
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                filter: 'blur(0px)'
                            }}
                            exit={{
                                opacity: 0
                            }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                marginBottom: 12,
                            }}
                        >
                            <div className="kc-avatar">
                                {auth.user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <p
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 600,
                                        color: '#1a1a1a'
                                    }}
                                >
                                    {auth.user?.name}
                                </p>

                                <p
                                    style={{
                                        fontSize: 10,
                                        color: '#c9a84c',
                                        letterSpacing: '.14em',
                                        textTransform: 'uppercase',
                                        fontWeight: 700
                                    }}
                                >
                                    Juri
                                </p>
                            </div>
                        </motion.div>
                    )}

                    <motion.div whileTap={{ scale: .97 }}>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            style={{
                                width: '100%',
                                border: 'none',
                                background: 'none',
                                padding: 0
                            }}
                        >
                            <div
                                className="kc-logout-btn"
                                style={{
                                    justifyContent: collapsed ? 'center' : 'flex-start'
                                }}
                            >
                                <LogOut size={15} />

                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            Keluar
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Link>
                    </motion.div>
                </div>

                {/* COLLAPSE */}
                <button
                    className="kc-collapse-btn"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <motion.div
                        animate={{
                            rotate: collapsed ? 180 : 0
                        }}
                        transition={{
                            duration: .5,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                    >
                        <ChevronLeft size={12} />
                    </motion.div>
                </button>
            </motion.aside>

            {/* MAIN */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
            >
=======
            {/* ══════════════════════════════════════
                SIDEBAR WRAPPER — overflow visible
            ══════════════════════════════════════ */}
            <div className="relative shrink-0 flex" style={{ zIndex: 30 }}>
                <motion.aside
                    animate={{ width: collapsed ? 72 : 240 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col h-screen overflow-hidden
                               bg-gradient-to-b from-teal-900 to-slate-900
                               border-r border-teal-800/40">

                    <div className="absolute inset-0 bg-gradient-to-b from-teal-600/10
                                    to-transparent pointer-events-none" />

                    {/* ── Logo ── */}
                    <div className={`relative z-10 flex items-center border-b border-teal-800/40
                                     py-4 transition-all duration-300
                                     ${collapsed ? 'px-3 justify-center' : 'px-4 gap-3'}`}>
                        <motion.img
                            src={Logo}
                            animate={{ width: collapsed ? 34 : 38 }}
                            transition={{ duration: 0.3 }}
                            className="object-contain shrink-0 rounded-xl"
                        />
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.div
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -8 }}
                                    transition={{ duration: 0.2 }}
                                    className="leading-tight min-w-0">
                                    <p className="font-black text-white text-sm whitespace-nowrap">
                                        Kite Competition
                                    </p>
                                    <p className="text-teal-400 text-[11px] font-medium">
                                        Panel Juri
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* ── Nav ── */}
                    <nav className="relative z-10 flex-1 py-3 space-y-0.5 px-2 overflow-x-hidden">
                        {navItems.map((item) => {
                            const active = route().current(item.href);
                            return (
                                <Link key={item.href} href={route(item.href)}>
                                    <motion.div
                                        whileHover={{ x: collapsed ? 0 : 3 }}
                                        whileTap={{ scale: 0.97 }}
                                        className={`relative flex items-center rounded-xl
                                            transition-all duration-200 cursor-pointer
                                            ${collapsed
                                                ? 'justify-center px-0 py-3'
                                                : 'gap-3 px-3 py-2.5'}
                                            ${active
                                                ? 'bg-teal-600 shadow-lg shadow-teal-900/40'
                                                : 'hover:bg-teal-800/50'}`}>

                                        {active && (
                                            <motion.div
                                                layoutId="juryActiveNav"
                                                className="absolute left-0 top-1/2 -translate-y-1/2
                                                           w-1 h-6 bg-teal-300 rounded-r-full"
                                            />
                                        )}

                                        <item.icon
                                            size={18}
                                            className={`shrink-0 ${active ? 'text-white' : item.color}`}
                                        />

                                        <AnimatePresence>
                                            {!collapsed && (
                                                <motion.span
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.15 }}
                                                    className={`text-sm font-medium whitespace-nowrap
                                                        ${active ? 'text-white' : 'text-slate-300'}`}>
                                                    {item.label}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* ── User + Logout ── */}
                    <div className="relative z-10 border-t border-teal-800/40 p-3 space-y-2">
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden">
                                    <div className="flex items-center gap-3 px-2 py-2 rounded-xl
                                                    bg-teal-800/30 border border-teal-700/30 mb-2">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br
                                                        from-teal-400 to-cyan-500 flex items-center
                                                        justify-center text-white text-sm font-bold shrink-0">
                                            {auth.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-sm font-semibold truncate">
                                                {auth.user?.name}
                                            </p>
                                            <p className="text-teal-400 text-xs">Juri</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <Link href={route('logout')} method="post" as="button" className="w-full">
                            <motion.div
                                whileHover={{ backgroundColor: 'rgba(239,68,68,0.12)' }}
                                whileTap={{ scale: 0.96 }}
                                className={`flex items-center rounded-xl py-2.5 text-slate-400
                                            hover:text-red-400 transition-all duration-200 cursor-pointer
                                            ${collapsed ? 'justify-center px-0' : 'gap-3 px-3'}`}>
                                <LogOut size={17} className="shrink-0" />
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.15 }}
                                            className="text-sm font-medium">
                                            Keluar
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </Link>
                    </div>
                </motion.aside>

                {/* ══ TOMBOL COLLAPSE ══
                    Di luar aside → tidak terpotong overflow-hidden */}
                <motion.button
                    onClick={() => setCollapsed(!collapsed)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={collapsed ? 'Buka sidebar' : 'Tutup sidebar'}
                    className="absolute right-0 top-[70px] translate-x-1/2 z-50
                               w-8 h-8 rounded-full
                               bg-teal-800 border-2 border-teal-600
                               flex items-center justify-center shadow-xl shadow-black/30
                               text-teal-200 hover:text-white
                               hover:bg-teal-500 hover:border-teal-400
                               transition-all duration-200">
                    <AnimatePresence mode="wait">
                        {collapsed ? (
                            <motion.div key="open"
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.6 }}
                                transition={{ duration: 0.15 }}>
                                <PanelLeftOpen size={14} />
                            </motion.div>
                        ) : (
                            <motion.div key="close"
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.6 }}
                                transition={{ duration: 0.15 }}>
                                <PanelLeftClose size={14} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>

            {/* ══════════════════════════════════════
                MAIN CONTENT
            ══════════════════════════════════════ */}
            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0

                {/* TOPBAR */}
                <header
                    className="kc-glass"
                    style={{
                        borderBottom: '1px solid #e8e4de',
                        padding: '0 30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        height: 64,
                        flexShrink: 0,
                    }}
                >
                    <div>
                        <h1
                            style={{
                                fontSize: 15,
                                fontWeight: 700,
                                color: '#1a1a1a'
                            }}
                        >
                            {header}
                        </h1>

                        <p
                            style={{
                                fontSize: 11,
                                color: '#8a8a8a',
                                marginTop: 2
                            }}
                        >
                            {greeting}, {auth.user?.name?.split(' ')[0]} 👋
                        </p>
                    </div>
<<<<<<< HEAD

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 16
                        }}
                    >
                        <div style={{ textAlign: 'right' }}>
                            <p
                                style={{
                                    fontSize: 13,
                                    fontWeight: 700,
                                    color: '#1a1a1a'
                                }}
                            >
                                {timeStr}
=======
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400
                                        to-cyan-500 flex items-center justify-center text-white
                                        text-sm font-bold shadow-md shadow-teal-200 shrink-0">
                            {auth.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-semibold text-gray-800 leading-none">
                                {auth.user?.name}
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                            </p>

                            <p
                                style={{
                                    fontSize: 10,
                                    color: '#8a8a8a'
                                }}
                            >
                                {dateStr}
                            </p>
                        </div>

                        <div className="kc-avatar">
                            {auth.user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

<<<<<<< HEAD
                {/* FLASH */}
                <AnimatePresence mode="wait">

                    {flashVisible && flash?.success && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -20,
                                scale: .96,
                                filter: 'blur(10px)'
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: 'blur(0px)'
                            }}
                            exit={{
                                opacity: 0,
                                y: -20,
                                scale: .96,
                                filter: 'blur(10px)'
                            }}
                            transition={{
                                duration: .5
                            }}
                        >
                            <div className="kc-flash kc-flash-success">
                                <span
                                    className="kc-flash-dot"
                                    style={{ background: '#10b981' }}
                                />
=======
                {/* Flash messages */}
                <AnimatePresence>
                    {flashVisible && flash?.success && (
                        <motion.div
                            initial={{ opacity: 0, y: -16, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -16, height: 0 }}
                            className="mx-6 mt-4 overflow-hidden">
                            <div className="flex items-center gap-3 p-3.5 bg-emerald-50
                                            border border-emerald-200 text-emerald-800
                                            rounded-2xl text-sm font-medium shadow-sm">
                                <div className="w-5 h-5 bg-emerald-500 rounded-full flex
                                                items-center justify-center text-white
                                                text-xs shrink-0 font-bold">✓</div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                {flash.success}
                            </div>
                        </motion.div>
                    )}

                    {flashVisible && flash?.error && (
                        <motion.div
<<<<<<< HEAD
                            initial={{
                                opacity: 0,
                                y: -20,
                                scale: .96,
                                filter: 'blur(10px)'
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: 'blur(0px)'
                            }}
                            exit={{
                                opacity: 0,
                                y: -20,
                                scale: .96,
                                filter: 'blur(10px)'
                            }}
                            transition={{
                                duration: .5
                            }}
                        >
                            <div className="kc-flash kc-flash-error">
                                <span
                                    className="kc-flash-dot"
                                    style={{ background: '#ef4444' }}
                                />
=======
                            initial={{ opacity: 0, y: -16, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -16, height: 0 }}
                            className="mx-6 mt-4 overflow-hidden">
                            <div className="flex items-center gap-3 p-3.5 bg-red-50
                                            border border-red-200 text-red-800
                                            rounded-2xl text-sm font-medium shadow-sm">
                                <div className="w-5 h-5 bg-red-500 rounded-full flex
                                                items-center justify-center text-white
                                                text-xs shrink-0 font-bold">✕</div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                                {flash.error}
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>

<<<<<<< HEAD
                {/* CONTENT */}
                <main
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: 30,
                        perspective: 2000,
                    }}
                >
                    <AnimatePresence mode="wait">

                        {/* AWWWARDS + APPLE STYLE TRANSITION */}
                        <motion.div
                            key={header}
                            initial={{
                                clipPath: 'inset(0 0 100% 0 round 28px)',
                                opacity: 0,
                                scale: 1.08,
                                filter: 'blur(22px)',
                                y: 80,
                            }}
                            animate={{
                                clipPath: 'inset(0 0 0% 0 round 28px)',
                                opacity: 1,
                                scale: 1,
                                filter: 'blur(0px)',
                                y: 0,
                            }}
                            exit={{
                                clipPath: 'inset(100% 0 0 0 round 28px)',
                                opacity: 0,
                                scale: .92,
                                filter: 'blur(18px)',
                                y: -80,
                            }}
                            transition={{
                                duration: 1,
                                ease: [0.76, 0, 0.24, 1],
                            }}
                            style={{
                                minHeight: '100%',
                                transformStyle: 'preserve-3d',
                                transformOrigin: 'center center',
                            }}
                        >
                            {children}
                        </motion.div>

                    </AnimatePresence>
=======
                {/* Content */}
                <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
                    <motion.div
                        key={header}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}>
                        {children}
                    </motion.div>
>>>>>>> 0e570e6dc7ccb6a30b74eb1e75f3cfdd446f57d0
                </main>
            </div>
        </div>
    );
}