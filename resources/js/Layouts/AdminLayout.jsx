import { useState, useEffect, useRef } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/Assets/logo.png';
import {
    LayoutDashboard, CalendarDays, Users, ClipboardList,
    Image, Megaphone, BarChart3, LogOut, ChevronLeft,
    CheckCircle2, XCircle, Menu, X,
} from 'lucide-react';

/* ─────────────────── styles ─────────────────── */
const layoutStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; }
  .al-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── SIDEBAR ── */
  .al-sidebar {
    background:
      radial-gradient(circle at top left, rgba(201,168,76,0.12), transparent 30%),
      linear-gradient(180deg, #0b0b0b 0%, #121212 100%);
  }

  .al-nav-item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 18px;
    cursor: pointer;
    transition: all .25s cubic-bezier(.22,1,.36,1);
    text-decoration: none;
    overflow: hidden;
    border-radius: 14px;
    margin: 4px 10px;
  }
  .al-nav-item::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(201,168,76,0.12), transparent);
    opacity: 0;
    transition: opacity .25s ease;
  }
  .al-nav-item:hover::before { opacity: 1; }
  .al-nav-item:hover {
    transform: translateX(4px);
    background: rgba(255,255,255,0.03);
  }
  .al-nav-item.al-active {
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.18);
    box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04);
  }

  .al-nav-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-weight: 500;
    white-space: nowrap;
    color: #7a7a7a;
    transition: all .25s ease;
  }
  .al-nav-item:hover .al-nav-label { color: #ffffff; }
  .al-nav-item.al-active .al-nav-label { color: #f3d98b; }

  /* ── TOPBAR ── */
  .al-topbar {
    background: rgba(255,255,255,0.78);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(232,228,222,0.9);
    padding: 0 20px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    gap: 12px;
  }
  @media (min-width: 768px) {
    .al-topbar { padding: 0 32px; height: 68px; }
  }

  /* ── FLASH ── */
  .al-flash-success {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 20px;
    background: rgba(240,253,244,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid #bbf7d0;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; color: #166534; font-weight: 500;
    letter-spacing: 0.02em;
  }
  .al-flash-error {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 20px;
    background: rgba(254,242,242,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid #fecaca;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; color: #991b1b; font-weight: 500;
    letter-spacing: 0.02em;
  }

  /* ── COLLAPSE BTN (desktop only) ── */
  .al-collapse-btn {
    position: absolute;
    right: -12px;
    top: 78px;
    width: 26px; height: 26px;
    border-radius: 999px;
    background: #111;
    border: 1px solid rgba(201,168,76,0.2);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    z-index: 20;
    transition: all .25s ease;
    box-shadow: 0 10px 20px rgba(0,0,0,0.35);
  }
  .al-collapse-btn:hover { background: #c9a84c; transform: scale(1.08); }

  /* ── GRAIN ── */
  .al-grain {
    position: absolute; inset: 0;
    opacity: 0.035; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 180px;
  }

  /* ── SCROLLBAR ── */
  .al-nav-scroll { scrollbar-width: none; }
  .al-nav-scroll::-webkit-scrollbar { display: none; }

  /* ── MOBILE OVERLAY ── */
  .al-mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.55);
    backdrop-filter: blur(4px);
    z-index: 39;
  }

  /* ── MOBILE SIDEBAR (drawer) ── */
  .al-mobile-drawer {
    position: fixed;
    top: 0; left: 0; bottom: 0;
    width: 260px;
    z-index: 40;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* ── MOBILE HAMBURGER ── */
  .al-hamburger {
    width: 36px; height: 36px;
    border-radius: 10px;
    border: 1px solid rgba(232,228,222,0.9);
    background: rgba(255,255,255,0.7);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .al-hamburger:hover { border-color: rgba(201,168,76,0.5); }

  /* ── MAIN CONTENT ── */
  .al-main {
    flex: 1;
    overflow-y: auto;
    padding: 20px 16px;
    background: radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 20%), #f5f1eb;
  }
  @media (min-width: 768px) {
    .al-main { padding: 30px 34px; }
  }

  /* ── TOPBAR TITLE ── */
  .al-topbar-title {
    font-size: 20px;
  }
  @media (min-width: 768px) {
    .al-topbar-title { font-size: 26px; }
  }
`;

const navItems = [
    { label: 'Dashboard',   href: 'admin.dashboard',           icon: LayoutDashboard },
    { label: 'Event',       href: 'admin.events.index',        icon: CalendarDays    },
    { label: 'Pengguna',    href: 'admin.users.index',         icon: Users           },
    { label: 'Pendaftaran', href: 'admin.registrations.index', icon: ClipboardList   },
    { label: 'Karya',       href: 'admin.submissions.index',   icon: Image           },
    { label: 'Pengumuman',  href: 'admin.announcements.index', icon: Megaphone       },
    { label: 'Laporan',     href: 'admin.reports.index',       icon: BarChart3       },
];

export default function AdminLayout({ children, header }) {
    const { auth = { user: null }, flash = {} } = usePage().props;

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [flashVisible, setFlash] = useState(true);
    const [currentTime, setTime] = useState(new Date());
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    useEffect(() => {
        const t = setInterval(() => setTime(new Date()), 60000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        setFlash(true);
        const t = setTimeout(() => setFlash(false), 4000);
        return () => clearTimeout(t);
    }, [flash?.success, flash?.error]);

    // Lock body scroll when mobile drawer is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const sidebarW = collapsed ? 82 : 250;

    const SidebarContent = ({ onNavigate }) => (
        <>
            <div className="al-grain" />

            {/* Top gold line */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1 }}
                style={{
                    transformOrigin: 'left',
                    position: 'absolute', top: 0, left: 0, right: 0,
                    height: 2,
                    background: 'linear-gradient(90deg,#c9a84c,transparent)',
                    zIndex: 3,
                }}
            />

            {/* Logo */}
            <div style={{
                display: 'flex', alignItems: 'center',
                gap: 14,
                padding: collapsed && !isMobile ? '22px 0' : '22px 22px',
                justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                position: 'relative', zIndex: 2,
            }}>
                <motion.img
                    src={Logo}
                    animate={{ width: collapsed && !isMobile ? 30 : 38 }}
                    transition={{ duration: 0.5 }}
                    style={{ objectFit: 'contain', flexShrink: 0, filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.35))' }}
                />
                <AnimatePresence mode="wait">
                    {(!collapsed || isMobile) && (
                        <motion.div
                            initial={{ opacity: 0, x: -16, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -10, filter: 'blur(8px)' }}
                            transition={{ duration: 0.35 }}>
                            <p className="al-display" style={{ fontSize: 20, color: '#fff', lineHeight: 1, fontWeight: 500 }}>
                                Website Event
                            </p>
                            <p style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c9a84c', marginTop: 5, fontWeight: 600 }}>
                                Elite Admin Panel
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* NAV */}
            <nav className="al-nav-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '16px 0', position: 'relative', zIndex: 2 }}>
                {(!collapsed || isMobile) && (
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        style={{ fontSize: 9, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#4a4a4a', padding: '0 22px 10px', fontWeight: 600 }}>
                        Navigation
                    </motion.p>
                )}

                {navItems.map((item, index) => {
                    const active = route().current(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={route(item.href)}
                            onClick={onNavigate}
                            style={{ textDecoration: 'none', display: 'block' }}>
                            <motion.div
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.04, duration: 0.3 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                className={`al-nav-item ${active ? 'al-active' : ''}`}
                                style={{ justifyContent: collapsed && !isMobile ? 'center' : 'flex-start', gap: collapsed && !isMobile ? 0 : 14 }}>

                                {active && (
                                    <motion.div
                                        layoutId="admin-active-pill"
                                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                                        style={{ position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(90deg, rgba(201,168,76,0.12), rgba(255,255,255,0.02))', zIndex: 0 }}
                                    />
                                )}

                                <motion.div
                                    animate={{ rotate: active ? [0, -8, 8, 0] : 0 }}
                                    transition={{ duration: 0.5 }}
                                    style={{ position: 'relative', zIndex: 1 }}>
                                    <item.icon size={17} color={active ? '#f3d98b' : '#555'} strokeWidth={active ? 2.1 : 1.7} />
                                </motion.div>

                                <AnimatePresence>
                                    {(!collapsed || isMobile) && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -8 }}
                                            transition={{ duration: 0.2 }}
                                            className="al-nav-label"
                                            style={{ position: 'relative', zIndex: 1 }}>
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* USER */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', position: 'relative', zIndex: 2 }}>
                <AnimatePresence>
                    {(!collapsed || isMobile) && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px' }}>
                            <div style={{
                                width: 34, height: 34, borderRadius: 10,
                                background: 'linear-gradient(135deg,#c9a84c,#f3d98b)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 13, fontWeight: 700, color: '#111',
                                boxShadow: '0 8px 16px rgba(201,168,76,0.25)', flexShrink: 0,
                            }}>
                                {auth.user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontSize: 13, fontWeight: 600, color: '#f3f3f3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {auth.user?.name}
                                </p>
                                <p style={{ fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#666', marginTop: 3, fontWeight: 600 }}>
                                    Administrator
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <Link href={route('logout')} method="post" as="button"
                    style={{ width: '100%', background: 'none', border: 'none', padding: 0 }}>
                    <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.96 }}
                        className="al-nav-item"
                        style={{ justifyContent: collapsed && !isMobile ? 'center' : 'flex-start' }}>
                        <LogOut size={16} color="#777" />
                        <AnimatePresence>
                            {(!collapsed || isMobile) && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="al-nav-label">
                                    Keluar
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </Link>
            </div>

            {/* Collapse button — desktop only */}
            {!isMobile && (
                <button onClick={() => setCollapsed(!collapsed)} className="al-collapse-btn">
                    <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                        <ChevronLeft size={12} color={collapsed ? '#111' : '#c9a84c'} />
                    </motion.div>
                </button>
            )}
        </>
    );

    return (
        <div style={{
            display: 'flex', height: '100vh', overflow: 'hidden',
            background: '#f5f1eb', fontFamily: "'DM Sans', sans-serif",
        }}>
            <style>{layoutStyles}</style>

            {/* ═══ DESKTOP SIDEBAR ═══ */}
            {!isMobile && (
                <motion.aside
                    className="al-sidebar"
                    animate={{ width: sidebarW }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'relative',
                        display: 'flex', flexDirection: 'column',
                        flexShrink: 0, overflow: 'hidden',
                        borderRight: '1px solid rgba(255,255,255,0.04)',
                    }}>
                    <SidebarContent onNavigate={undefined} />
                </motion.aside>
            )}

            {/* ═══ MOBILE DRAWER ═══ */}
            {isMobile && (
                <AnimatePresence>
                    {mobileOpen && (
                        <>
                            {/* Overlay */}
                            <motion.div
                                className="al-mobile-overlay"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                onClick={() => setMobileOpen(false)}
                            />

                            {/* Drawer */}
                            <motion.aside
                                className="al-sidebar al-mobile-drawer"
                                initial={{ x: -260 }}
                                animate={{ x: 0 }}
                                exit={{ x: -260 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                                <SidebarContent onNavigate={() => setMobileOpen(false)} />
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>
            )}

            {/* ═══ MAIN ═══ */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* TOPBAR */}
                <header className="al-topbar">

                    {/* Left — hamburger (mobile) + title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                        {isMobile && (
                            <button className="al-hamburger" onClick={() => setMobileOpen(true)}>
                                <Menu size={16} color="#6b6b6b" />
                            </button>
                        )}

                        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ minWidth: 0 }}>
                            <p style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 700, marginBottom: 2 }}>
                                ✦ Premium Administration
                            </p>
                            <h1 className="al-display al-topbar-title" style={{ fontWeight: 500, color: '#111', lineHeight: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {header}
                            </h1>
                        </motion.div>
                    </div>

                    {/* Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>

                        {!isMobile && (
                            <>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>
                                        {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                    <p style={{ fontSize: 10, color: '#888', letterSpacing: '0.08em', marginTop: 3 }}>
                                        {currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                                    </p>
                                </div>
                                <div style={{ width: 1, height: 34, background: '#e5dfd8' }} />
                            </>
                        )}

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            style={{
                                width: isMobile ? 34 : 40,
                                height: isMobile ? 34 : 40,
                                borderRadius: 12,
                                background: 'linear-gradient(135deg,#111,#2a2a2a)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#c9a84c', fontSize: 13, fontWeight: 700,
                                boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                                flexShrink: 0,
                            }}>
                            {auth.user?.name?.charAt(0).toUpperCase()}
                        </motion.div>
                    </motion.div>
                </header>

                {/* FLASH */}
                <AnimatePresence>
                    {flashVisible && flash?.success && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                            <div className="al-flash-success">
                                <CheckCircle2 size={14} /> {flash.success}
                            </div>
                        </motion.div>
                    )}
                    {flashVisible && flash?.error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                            <div className="al-flash-error">
                                <XCircle size={14} /> {flash.error}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CONTENT */}
                <main className="al-main">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={header}
                            initial={{ opacity: 0, y: 24, scale: 0.987, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -12, scale: 0.987 }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}