import { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/Assets/logo.png';
import {
    LayoutDashboard, CalendarDays, Users, ClipboardList,
    Image, Megaphone, BarChart3, LogOut, ChevronLeft,
    CheckCircle2, XCircle,
} from 'lucide-react';

/* ─────────────────── styles ─────────────────── */
const layoutStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; }

  .al-display { 
    font-family: 'Cormorant Garamond', serif !important; 
  }

  /* Sidebar */
  .al-sidebar {
    background:
      radial-gradient(circle at top left, rgba(201,168,76,0.12), transparent 30%),
      linear-gradient(180deg, #0b0b0b 0%, #121212 100%);
    backdrop-filter: blur(20px);
  }

  /* Sidebar nav item */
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

  .al-nav-item:hover::before {
    opacity: 1;
  }

  .al-nav-item:hover {
    transform: translateX(4px);
    background: rgba(255,255,255,0.03);
  }

  .al-nav-item.al-active {
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.18);
    box-shadow:
      0 10px 30px rgba(0,0,0,0.35),
      inset 0 1px 0 rgba(255,255,255,0.04);
  }

  /* Nav label */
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

  .al-nav-item:hover .al-nav-label {
    color: #ffffff;
  }

  .al-nav-item.al-active .al-nav-label {
    color: #f3d98b;
  }

  /* Topbar */
  .al-topbar {
    background: rgba(255,255,255,0.75);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(232,228,222,0.9);
    padding: 0 32px;
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  /* Flash */
  .al-flash-success {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 22px;
    background: rgba(240,253,244,0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid #bbf7d0;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; color: #166534; font-weight: 500;
    letter-spacing: 0.02em;
  }

  .al-flash-error {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 22px;
    background: rgba(254,242,242,0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid #fecaca;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; color: #991b1b; font-weight: 500;
    letter-spacing: 0.02em;
  }

  /* Collapse btn */
  .al-collapse-btn {
    position: absolute;
    right: -12px;
    top: 78px;
    width: 26px;
    height: 26px;
    border-radius: 999px;
    background: #111;
    border: 1px solid rgba(201,168,76,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 20;
    transition: all .25s ease;
    box-shadow: 0 10px 20px rgba(0,0,0,0.35);
  }

  .al-collapse-btn:hover {
    background: #c9a84c;
    transform: scale(1.08);
  }

  /* Glass cards */
  .al-glass {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255,255,255,0.04);
  }

  /* Grain texture */
  .al-grain {
    position: absolute;
    inset: 0;
    opacity: 0.035;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 180px;
  }

  /* Scrollbar */
  .al-nav-scroll {
    scrollbar-width: none;
  }

  .al-nav-scroll::-webkit-scrollbar {
    display: none;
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
    const [flashVisible, setFlash] = useState(true);
    const [currentTime, setTime] = useState(new Date());

    useEffect(() => {
        const t = setInterval(() => setTime(new Date()), 60000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        setFlash(true);
        const t = setTimeout(() => setFlash(false), 4000);
        return () => clearTimeout(t);
    }, [flash?.success, flash?.error]);

    const sidebarW = collapsed ? 82 : 250;

    return (
        <div
            style={{
                display: 'flex',
                height: '100vh',
                overflow: 'hidden',
                background: '#f5f1eb',
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <style>{layoutStyles}</style>

            {/* ═════════ SIDEBAR ═════════ */}
            <motion.aside
                className="al-sidebar"
                animate={{ width: sidebarW }}
                transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    flexShrink: 0,
                    overflow: 'hidden',
                    borderRight: '1px solid rgba(255,255,255,0.04)',
                }}
            >
                <div className="al-grain" />

                {/* top gold line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        transformOrigin: 'left',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        background:
                            'linear-gradient(90deg,#c9a84c,transparent)',
                        zIndex: 3,
                    }}
                />

                {/* Logo */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: collapsed ? '22px 0' : '22px 22px',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                        position: 'relative',
                        zIndex: 2,
                    }}
                >
                    <motion.img
                        src={Logo}
                        animate={{
                            width: collapsed ? 30 : 38,
                            rotate: collapsed ? -360 : 0,
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                            objectFit: 'contain',
                            flexShrink: 0,
                            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.35))',
                        }}
                    />

                    <AnimatePresence mode="wait">
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, x: -10, filter: 'blur(10px)' }}
                                transition={{ duration: 0.45 }}
                                style={{ overflow: 'hidden' }}
                            >
                                <p
                                    className="al-display"
                                    style={{
                                        fontSize: 20,
                                        color: '#fff',
                                        lineHeight: 1,
                                        fontWeight: 500,
                                    }}
                                >
                                    Website Event
                                </p>

                                <p
                                    style={{
                                        fontSize: 9,
                                        letterSpacing: '0.22em',
                                        textTransform: 'uppercase',
                                        color: '#c9a84c',
                                        marginTop: 5,
                                        fontWeight: 600,
                                    }}
                                >
                                    Elite Admin Panel
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* NAV */}
                <nav
                    className="al-nav-scroll"
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        padding: '16px 0',
                        position: 'relative',
                        zIndex: 2,
                    }}
                >
                    {!collapsed && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                fontSize: 9,
                                letterSpacing: '0.24em',
                                textTransform: 'uppercase',
                                color: '#4a4a4a',
                                padding: '0 22px 10px',
                                fontWeight: 600,
                            }}
                        >
                            Navigation
                        </motion.p>
                    )}

                    {navItems.map((item, index) => {
                        const active = route().current(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={route(item.href)}
                                style={{ textDecoration: 'none', display: 'block' }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        delay: index * 0.05,
                                        duration: 0.35,
                                    }}
                                    whileHover={{
                                        scale: 1.02,
                                    }}
                                    whileTap={{
                                        scale: 0.97,
                                    }}
                                    className={`al-nav-item ${active ? 'al-active' : ''}`}
                                    style={{
                                        justifyContent: collapsed ? 'center' : 'flex-start',
                                        gap: collapsed ? 0 : 14,
                                    }}
                                >
                                    {active && (
                                        <motion.div
                                            layoutId="admin-active-pill"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 300,
                                                damping: 28,
                                            }}
                                            style={{
                                                position: 'absolute',
                                                inset: 0,
                                                borderRadius: 14,
                                                background:
                                                    'linear-gradient(90deg, rgba(201,168,76,0.12), rgba(255,255,255,0.02))',
                                                zIndex: 0,
                                            }}
                                        />
                                    )}

                                    <motion.div
                                        animate={{
                                            rotate: active ? [0, -8, 8, 0] : 0,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                        }}
                                        style={{
                                            position: 'relative',
                                            zIndex: 1,
                                        }}
                                    >
                                        <item.icon
                                            size={17}
                                            color={active ? '#f3d98b' : '#555'}
                                            strokeWidth={active ? 2.1 : 1.7}
                                        />
                                    </motion.div>

                                    <AnimatePresence>
                                        {!collapsed && (
                                            <motion.span
                                                initial={{ opacity: 0, x: -8 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -8 }}
                                                transition={{ duration: 0.25 }}
                                                className="al-nav-label"
                                                style={{
                                                    position: 'relative',
                                                    zIndex: 1,
                                                }}
                                            >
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
                <div
                    style={{
                        borderTop: '1px solid rgba(255,255,255,0.04)',
                        position: 'relative',
                        zIndex: 2,
                    }}
                >
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.35 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: '18px 20px',
                                }}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.08 }}
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 12,
                                        background:
                                            'linear-gradient(135deg,#c9a84c,#f3d98b)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: '#111',
                                        boxShadow:
                                            '0 10px 20px rgba(201,168,76,0.25)',
                                    }}
                                >
                                    {auth.user?.name?.charAt(0).toUpperCase()}
                                </motion.div>

                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 600,
                                            color: '#f3f3f3',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                        }}
                                    >
                                        {auth.user?.name}
                                    </p>

                                    <p
                                        style={{
                                            fontSize: 9,
                                            letterSpacing: '0.16em',
                                            textTransform: 'uppercase',
                                            color: '#666',
                                            marginTop: 3,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Administrator
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Logout */}
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            padding: 0,
                        }}
                    >
                        <motion.div
                            whileHover={{
                                x: 3,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            className="al-nav-item"
                            style={{
                                justifyContent: collapsed ? 'center' : 'flex-start',
                            }}
                        >
                            <LogOut size={16} color="#777" />

                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="al-nav-label"
                                    >
                                        Keluar
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </Link>
                </div>

                {/* Collapse button */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="al-collapse-btn"
                >
                    <motion.div
                        animate={{
                            rotate: collapsed ? 180 : 0,
                        }}
                        transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <ChevronLeft
                            size={12}
                            color={collapsed ? '#111' : '#c9a84c'}
                        />
                    </motion.div>
                </button>
            </motion.aside>

            {/* ═════════ MAIN ═════════ */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
            >

                {/* TOPBAR */}
                <header className="al-topbar">

                    {/* left */}
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                    >
                        <p
                            style={{
                                fontSize: 9,
                                letterSpacing: '0.22em',
                                textTransform: 'uppercase',
                                color: '#c9a84c',
                                fontWeight: 700,
                                marginBottom: 4,
                            }}
                        >
                            ✦ Premium Administration
                        </p>

                        <h1
                            className="al-display"
                            style={{
                                fontSize: 26,
                                fontWeight: 500,
                                color: '#111',
                                lineHeight: 1,
                            }}
                        >
                            {header}
                        </h1>
                    </motion.div>

                    {/* right */}
                    <motion.div
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 24,
                        }}
                    >
                        <div
                            style={{
                                textAlign: 'right',
                            }}
                            className="hidden md:block"
                        >
                            <p
                                style={{
                                    fontSize: 15,
                                    fontWeight: 700,
                                    color: '#111',
                                }}
                            >
                                {currentTime.toLocaleTimeString('id-ID', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </p>

                            <p
                                style={{
                                    fontSize: 10,
                                    color: '#888',
                                    letterSpacing: '0.08em',
                                    marginTop: 3,
                                }}
                            >
                                {currentTime.toLocaleDateString('id-ID', {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                })}
                            </p>
                        </div>

                        <div
                            style={{
                                width: 1,
                                height: 34,
                                background: '#e5dfd8',
                            }}
                            className="hidden md:block"
                        />

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 14,
                                background:
                                    'linear-gradient(135deg,#111,#2a2a2a)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#c9a84c',
                                fontSize: 14,
                                fontWeight: 700,
                                boxShadow:
                                    '0 12px 24px rgba(0,0,0,0.15)',
                            }}
                        >
                            {auth.user?.name?.charAt(0).toUpperCase()}
                        </motion.div>
                    </motion.div>
                </header>

                {/* FLASH */}
                <AnimatePresence>
                    {flashVisible && flash?.success && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -10,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -10,
                            }}
                            transition={{
                                duration: 0.35,
                            }}
                        >
                            <div className="al-flash-success">
                                <CheckCircle2 size={15} />
                                {flash.success}
                            </div>
                        </motion.div>
                    )}

                    {flashVisible && flash?.error && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -10,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -10,
                            }}
                            transition={{
                                duration: 0.35,
                            }}
                        >
                            <div className="al-flash-error">
                                <XCircle size={15} />
                                {flash.error}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CONTENT */}
                <main
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '30px 34px',
                        background:
                            'radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 20%), #f5f1eb',
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={header}
                            initial={{
                                opacity: 0,
                                y: 26,
                                scale: 0.985,
                                filter: 'blur(12px)',
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: 'blur(0px)',
                            }}
                            exit={{
                                opacity: 0,
                                y: -14,
                                scale: 0.985,
                                filter: 'blur(10px)',
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}