import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/Assets/logo.png';
import {
    LayoutDashboard, ClipboardCheck,
    LogOut, ChevronLeft, Menu,
} from "lucide-react";

const navItems = [
    { label: 'Dashboard', href: 'jury.dashboard', icon: LayoutDashboard },
    { label: 'Penilaian', href: 'jury.events.index', icon: ClipboardCheck },
];

export default function JuryLayout({ children, header }) {
    const { auth = { user: null }, flash = {} } = usePage().props;

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [flashVisible, setFlash] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    useEffect(() => {
        setFlash(true);
        const t = setTimeout(() => setFlash(false), 4000);
        return () => clearTimeout(t);
    }, [flash?.success, flash?.error]);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const now = new Date();
    const hour = now.getHours();
    const greeting =
        hour < 11 ? 'Selamat Pagi' :
        hour < 15 ? 'Selamat Siang' :
        hour < 18 ? 'Selamat Sore' : 'Selamat Malam';
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'long' });

    const isCollapsed = collapsed && !isMobile;

    const SidebarContent = ({ onNavigate }) => (
        <>
            {/* LOGO */}
            <div style={{
                display: 'flex', alignItems: 'center',
                gap: isCollapsed ? 0 : 14,
                padding: 22,
                borderBottom: '1px solid #e8e4de',
                justifyContent: isCollapsed ? 'center' : 'flex-start',
            }}>
                <motion.img
                    src={Logo}
                    animate={{ rotate: isCollapsed ? -180 : 0, scale: isCollapsed ? 0.9 : 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: 36, height: 36, objectFit: 'contain', borderRadius: 8, flexShrink: 0 }}
                />
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -16, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -16, filter: 'blur(10px)' }}
                            transition={{ duration: 0.45 }}>
                            <p style={{ fontWeight: 700, color: '#1a1a1a', fontSize: 14 }}>Website Event</p>
                            <p style={{ color: '#c9a84c', fontSize: 10, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 700 }}>
                                Panel Juri
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* NAV */}
            <nav style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {navItems.map((item) => {
                    const active = route().current(item.href);
                    return (
                        <motion.div key={item.href} whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                            <Link href={route(item.href)} onClick={onNavigate}
                                className={`kc-nav-link${active ? ' active' : ''}`}
                                style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                                <motion.div animate={{ rotate: active ? [0, -8, 8, 0] : 0 }} transition={{ duration: 0.5 }}>
                                    <item.icon size={17} color={active ? '#c9a84c' : '#8a8a8a'} />
                                </motion.div>
                                <AnimatePresence>
                                    {!isCollapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -12 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -12 }}
                                            transition={{ duration: 0.3 }}
                                            style={{ position: 'relative', zIndex: 2, whiteSpace: 'nowrap' }}>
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
            <div style={{ borderTop: '1px solid #e8e4de', padding: 14 }}>
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: 10 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                            <div className="kc-avatar">{auth.user?.name?.charAt(0).toUpperCase()}</div>
                            <div style={{ minWidth: 0 }}>
                                <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {auth.user?.name}
                                </p>
                                <p style={{ fontSize: 10, color: '#c9a84c', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700 }}>
                                    Juri
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div whileTap={{ scale: 0.97 }}>
                    <Link href={route('logout')} method="post" as="button"
                        style={{ width: '100%', border: 'none', background: 'none', padding: 0 }}>
                        <div className="kc-logout-btn" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                            <LogOut size={15} />
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        Keluar
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </Link>
                </motion.div>
            </div>

            {/* Collapse btn — desktop only */}
            {!isMobile && (
                <button className="kc-collapse-btn" onClick={() => setCollapsed(!collapsed)}>
                    <motion.div
                        animate={{ rotate: collapsed ? 180 : 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                        <ChevronLeft size={12} />
                    </motion.div>
                </button>
            )}
        </>
    );

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'DM Sans', sans-serif", background: '#f5f1eb' }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500;700&display=swap');
                * { box-sizing: border-box; }

                .kc-nav-link {
                    display: flex; align-items: center; gap: 12px;
                    padding: 12px 16px;
                    font-size: 13px; font-weight: 500; color: #6b6b6b;
                    text-decoration: none; border-radius: 16px;
                    position: relative; overflow: hidden;
                    transition: background .35s ease, color .35s ease, transform .35s ease, box-shadow .35s ease;
                }
                .kc-nav-link::before {
                    content: ''; position: absolute; inset: 0;
                    background: linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.02));
                    opacity: 0; transition: opacity .35s ease;
                }
                .kc-nav-link:hover { transform: translateX(4px); color: #1a1a1a; box-shadow: 0 12px 32px rgba(0,0,0,0.05); }
                .kc-nav-link:hover::before { opacity: 1; }
                .kc-nav-link:active { transform: scale(.96); }
                .kc-nav-link.active {
                    background: linear-gradient(135deg, rgba(201,168,76,0.18), rgba(201,168,76,0.05));
                    color: #1a1a1a;
                    box-shadow: inset 0 0 0 1px rgba(201,168,76,.12), 0 12px 30px rgba(201,168,76,.10);
                }
                .kc-nav-link.active::after {
                    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
                    width: 4px; height: 26px; border-radius: 999px; background: #c9a84c;
                }

                .kc-avatar {
                    width: 34px; height: 34px; border-radius: 50%;
                    background: #1a1a1a; color: #c9a84c;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 13px; font-weight: 600; flex-shrink: 0;
                }

                .kc-logout-btn {
                    display: flex; align-items: center; gap: 12px;
                    width: 100%; padding: 12px 16px;
                    border: none; background: transparent; border-radius: 16px;
                    cursor: pointer; color: #6b6b6b; transition: all .35s ease;
                    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
                }
                .kc-logout-btn:hover { background: rgba(239,68,68,0.06); color: #ef4444; }
                .kc-logout-btn:active { transform: scale(.96); }

                .kc-collapse-btn {
                    position: absolute; top: 82px; right: -11px;
                    width: 24px; height: 24px; border-radius: 999px;
                    border: none; background: #1a1a1a; color: #c9a84c;
                    cursor: pointer; display: flex; align-items: center; justify-content: center;
                    transition: all .35s ease; z-index: 50;
                }
                .kc-collapse-btn:hover { background: #c9a84c; color: #1a1a1a; transform: scale(1.08); }

                .kc-glass {
                    background: rgba(255,255,255,.76);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                }

                .kc-flash-success { background: #f0fdfa; border: 1px solid #99f6e4; color: #0d9488; }
                .kc-flash-error   { background: #fff5f5; border: 1px solid #fca5a5; color: #dc2626; }
                .kc-flash {
                    padding: 12px 20px; font-size: 12px;
                    display: flex; align-items: center; gap: 10px;
                    font-family: 'DM Sans', sans-serif; font-weight: 500;
                }
                .kc-flash-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

                /* ── MOBILE OVERLAY ── */
                .kc-overlay {
                    position: fixed; inset: 0;
                    background: rgba(0,0,0,0.45);
                    backdrop-filter: blur(3px);
                    z-index: 39;
                }

                /* ── MOBILE DRAWER ── */
                .kc-drawer {
                    position: fixed; top: 0; left: 0; bottom: 0;
                    width: 260px; z-index: 40;
                    background: #fff;
                    border-right: 1px solid #e8e4de;
                    display: flex; flex-direction: column;
                    overflow: hidden;
                }

                /* ── HAMBURGER ── */
                .kc-hamburger {
                    width: 36px; height: 36px; border-radius: 10px;
                    border: 1px solid #e8e4de; background: rgba(255,255,255,0.8);
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer; transition: border-color 0.2s; flex-shrink: 0;
                }
                .kc-hamburger:hover { border-color: rgba(201,168,76,0.5); }

                /* ── TOPBAR ── */
                .kc-topbar {
                    border-bottom: 1px solid #e8e4de;
                    padding: 0 16px;
                    display: flex; align-items: center; justify-content: space-between;
                    height: 58px; flex-shrink: 0; gap: 12px;
                }
                @media (min-width: 768px) {
                    .kc-topbar { padding: 0 28px; height: 64px; }
                }

                /* ── MAIN CONTENT ── */
                .kc-main {
                    flex: 1; overflow-y: auto;
                    padding: 18px 16px;
                    perspective: 2000;
                }
                @media (min-width: 768px) {
                    .kc-main { padding: 28px 30px; }
                }
            `}</style>

            {/* ═══ DESKTOP SIDEBAR ═══ */}
            {!isMobile && (
                <motion.aside
                    animate={{ width: collapsed ? 78 : 270 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        background: '#fff',
                        borderRight: '1px solid #e8e4de',
                        display: 'flex', flexDirection: 'column',
                        position: 'relative', overflow: 'hidden', flexShrink: 0,
                    }}>
                    <SidebarContent onNavigate={undefined} />
                </motion.aside>
            )}

            {/* ═══ MOBILE DRAWER ═══ */}
            {isMobile && (
                <AnimatePresence>
                    {mobileOpen && (
                        <>
                            <motion.div className="kc-overlay"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                onClick={() => setMobileOpen(false)} />
                            <motion.aside className="kc-drawer"
                                initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
                                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
                                <SidebarContent onNavigate={() => setMobileOpen(false)} />
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>
            )}

            {/* ═══ MAIN ═══ */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* TOPBAR */}
                <header className="kc-glass kc-topbar">

                    {/* Left */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                        {isMobile && (
                            <button className="kc-hamburger" onClick={() => setMobileOpen(true)}>
                                <Menu size={16} color="#6b6b6b" />
                            </button>
                        )}
                        <div style={{ minWidth: 0 }}>
                            <h1 style={{ fontSize: isMobile ? 14 : 15, fontWeight: 700, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {header}
                            </h1>
                            <p style={{ fontSize: 11, color: '#8a8a8a', marginTop: 1 }}>
                                {greeting}, {auth.user?.name?.split(' ')[0]} 👋
                            </p>
                        </div>
                    </div>

                    {/* Right */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                        {!isMobile && (
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a' }}>{timeStr}</p>
                                <p style={{ fontSize: 10, color: '#8a8a8a' }}>{dateStr}</p>
                            </div>
                        )}
                        <div className="kc-avatar" style={{ width: isMobile ? 32 : 34, height: isMobile ? 32 : 34 }}>
                            {auth.user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* FLASH */}
                <AnimatePresence mode="wait">
                    {flashVisible && flash?.success && (
                        <motion.div
                            initial={{ opacity: 0, y: -16, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.96 }}
                            transition={{ duration: 0.4 }}>
                            <div className="kc-flash kc-flash-success">
                                <span className="kc-flash-dot" style={{ background: '#10b981' }} />
                                {flash.success}
                            </div>
                        </motion.div>
                    )}
                    {flashVisible && flash?.error && (
                        <motion.div
                            initial={{ opacity: 0, y: -16, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.96 }}
                            transition={{ duration: 0.4 }}>
                            <div className="kc-flash kc-flash-error">
                                <span className="kc-flash-dot" style={{ background: '#ef4444' }} />
                                {flash.error}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CONTENT */}
                <main className="kc-main">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={header}
                            initial={{ clipPath: 'inset(0 0 100% 0 round 24px)', opacity: 0, scale: 1.06, filter: 'blur(18px)', y: 60 }}
                            animate={{ clipPath: 'inset(0 0 0% 0 round 24px)', opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                            exit={{ clipPath: 'inset(100% 0 0 0 round 24px)', opacity: 0, scale: 0.94, filter: 'blur(14px)', y: -60 }}
                            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                            style={{ minHeight: '100%', transformStyle: 'preserve-3d', transformOrigin: 'center center' }}>
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}