import { useState, useEffect, useRef } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/Assets/logo.png';
import {
    LayoutDashboard, CalendarDays, ClipboardList,
    Trophy, User, LogOut, Menu, X, ChevronDown
} from 'lucide-react';

const navItems = [
    { label: 'Dashboard',   href: 'user.dashboard',           icon: LayoutDashboard },
    { label: 'Event',       href: 'events.index',             icon: CalendarDays    },
    { label: 'Pendaftaran', href: 'user.registrations.index', icon: ClipboardList   },
    { label: 'Hasil',       href: 'user.results.index',       icon: Trophy          },
];

export default function UserLayout({ children, header }) {
    const { auth, flash } = usePage().props;
    const user = auth?.user;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdown] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [flashVisible, setFlash] = useState(true);
    const [pageLoading, setPageLoading] = useState(false);

    const dropRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handler = (e) => {
            if (dropRef.current && !dropRef.current.contains(e.target)) {
                setDropdown(false);
            }
        };

        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
        setFlash(true);
        const t = setTimeout(() => setFlash(false), 4000);
        return () => clearTimeout(t);
    }, [flash?.success, flash?.error, flash?.info]);

    const handleNavigate = () => {
        setPageLoading(true);
        setTimeout(() => setPageLoading(false), 1600);
    };

    const now = new Date();
    const hour = now.getHours();

    const greeting =
        hour < 11 ? 'Selamat Pagi' :
        hour < 15 ? 'Selamat Siang' :
        hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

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
        <div style={{
            minHeight: '100vh',
            background: '#f5f1eb',
            fontFamily: "'DM Sans', sans-serif",
            position: 'relative',
            overflowX: 'hidden',
        }}>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

                * {
                    box-sizing: border-box;
                }

                .kc-display {
                    font-family: 'Cormorant Garamond', serif !important;
                }

                .kc-navbar {
                    position: sticky;
                    top: 0;
                    z-index: 50;
                    background: rgba(255,255,255,0.78);
                    backdrop-filter: blur(18px);
                    border-bottom: 1px solid rgba(232,228,222,0.7);
                    transition: all 0.35s ease;
                }

                .kc-navbar.scrolled {
                    box-shadow: 0 10px 40px rgba(0,0,0,0.08);
                }

                .kc-nav-inner {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 24px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 68px;
                }

                .kc-nav-link {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 16px;
                    font-size: 12px;
                    font-weight: 500;
                    color: #6b6b6b;
                    text-decoration: none;
                    transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
                    border-radius: 999px;
                    overflow: hidden;
                }

                .kc-nav-link::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, rgba(201,168,76,0.14), rgba(201,168,76,0.04));
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    border-radius: inherit;
                }

                .kc-nav-link:hover::before {
                    opacity: 1;
                }

                .kc-nav-link:hover {
                    color: #1a1a1a;
                    transform: translateY(-2px);
                }

                .kc-nav-link.active {
                    color: #1a1a1a;
                    background: rgba(201,168,76,0.12);
                    box-shadow: inset 0 0 0 1px rgba(201,168,76,0.2);
                }

                .kc-avatar {
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #1a1a1a, #343434);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #c9a84c;
                    font-size: 13px;
                    font-weight: 600;
                    flex-shrink: 0;
                }

                .kc-dropdown-btn {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 6px 10px;
                    background: rgba(255,255,255,0.7);
                    border: 1px solid rgba(232,228,222,0.9);
                    border-radius: 999px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-family: 'DM Sans', sans-serif;
                }

                .kc-dropdown-btn:hover {
                    transform: translateY(-2px);
                    border-color: rgba(201,168,76,0.6);
                    box-shadow: 0 8px 20px rgba(0,0,0,0.05);
                }

                .kc-dropdown-menu {
                    position: absolute;
                    right: 0;
                    top: calc(100% + 10px);
                    width: 240px;
                    background: rgba(255,255,255,0.9);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(232,228,222,0.8);
                    border-radius: 22px;
                    overflow: hidden;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.12);
                    z-index: 100;
                }

                .kc-dropdown-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 13px 18px;
                    font-size: 12px;
                    font-weight: 500;
                    color: #4a4a4a;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    border: none;
                    background: none;
                    width: 100%;
                    cursor: pointer;
                    text-align: left;
                    font-family: 'DM Sans', sans-serif;
                }

                .kc-dropdown-item:hover {
                    background: rgba(201,168,76,0.08);
                    color: #1a1a1a;
                }

                .kc-dropdown-item.danger {
                    color: #ef4444;
                }

                .kc-dropdown-item.danger:hover {
                    background: rgba(239,68,68,0.08);
                }

                .kc-hamburger {
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    border: 1px solid rgba(232,228,222,0.9);
                    background: rgba(255,255,255,0.8);
                    backdrop-filter: blur(14px);
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.25s ease;
                }

                .kc-hamburger:hover {
                    transform: rotate(8deg) scale(1.04);
                    border-color: rgba(201,168,76,0.6);
                }

                .kc-mobile-menu {
                    background: rgba(255,255,255,0.92);
                    backdrop-filter: blur(22px);
                    border-bottom: 1px solid rgba(232,228,222,0.8);
                    overflow: hidden;
                }

                .kc-mobile-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 15px 24px;
                    font-size: 13px;
                    font-weight: 500;
                    color: #6b6b6b;
                    text-decoration: none;
                    transition: all 0.25s ease;
                }

                .kc-mobile-nav-link:hover {
                    background: rgba(201,168,76,0.08);
                    color: #1a1a1a;
                }

                .kc-mobile-nav-link.active {
                    background: rgba(201,168,76,0.12);
                    color: #1a1a1a;
                }

                .kc-flash {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 24px;
                    font-size: 12px;
                    font-weight: 500;
                    backdrop-filter: blur(18px);
                }

                .kc-flash-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .kc-flash.success {
                    background: rgba(240,253,250,0.8);
                    border-bottom: 1px solid #99f6e4;
                    color: #0d9488;
                }

                .kc-flash.error {
                    background: rgba(255,245,245,0.85);
                    border-bottom: 1px solid #fca5a5;
                    color: #dc2626;
                }

                .kc-flash.info {
                    background: rgba(239,246,255,0.85);
                    border-bottom: 1px solid #93c5fd;
                    color: #1d4ed8;
                }

                .kc-loader {
                    position: fixed;
                    inset: 0;
                    z-index: 9999;
                    background: radial-gradient(circle at center, rgba(245,241,235,0.96), rgba(245,241,235,1));
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    gap: 20px;
                    backdrop-filter: blur(10px);
                }

                .kc-loader-ring {
                    width: 90px;
                    height: 90px;
                    border-radius: 50%;
                    border: 2px solid rgba(201,168,76,0.15);
                    border-top-color: #c9a84c;
                }
            `}</style>

            {/* PAGE TRANSITION */}
            <AnimatePresence>
                {pageLoading && (
                    <motion.div
                        className="kc-loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="kc-loader-ring"
                            animate={{ rotate: 360 }}
                            transition={{
                                repeat: Infinity,
                                duration: 1,
                                ease: 'linear'
                            }}
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <p className="kc-display" style={{
                                fontSize: 34,
                                color: '#1a1a1a',
                                fontWeight: 600,
                                letterSpacing: '-0.02em',
                            }}>
                                Opening Experience
                            </p>

                            <p style={{
                                fontSize: 11,
                                color: '#9a9a9a',
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                textAlign: 'center',
                                marginTop: 6,
                            }}>
                                Please wait
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* NAVBAR */}
            <nav className={`kc-navbar${scrolled ? ' scrolled' : ''}`}>
                <div className="kc-nav-inner">

                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={handleNavigate}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            textDecoration: 'none',
                            flexShrink: 0
                        }}
                    >
                        <motion.img
                            src={Logo}
                            whileHover={{
                                rotate: 12,
                                scale: 1.08
                            }}
                            transition={{
                                type: 'spring',
                                stiffness: 260
                            }}
                            style={{
                                width: 38,
                                height: 38,
                                objectFit: 'contain'
                            }}
                        />

                        <div className="hidden sm:block">
                            <p style={{
                                fontWeight: 600,
                                color: '#1a1a1a',
                                fontSize: 13,
                                lineHeight: 1.2
                            }}>
                                Website Event
                            </p>

                            <p style={{
                                fontSize: 9,
                                color: '#c9a84c',
                                letterSpacing: '0.16em',
                                textTransform: 'uppercase',
                                fontWeight: 600
                            }}>
                                Design · Fly · Compete
                            </p>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden md:flex" style={{
                        alignItems: 'center',
                        gap: 8
                    }}>
                        {navItems.map((item, i) => {
                            const active = route().current(item.href);

                            return (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: -14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: i * 0.08,
                                        duration: 0.5
                                    }}
                                >
                                    <Link
                                        href={route(item.href)}
                                        onClick={handleNavigate}
                                        className={`kc-nav-link${active ? ' active' : ''}`}
                                    >
                                        <motion.div
                                            whileHover={{
                                                rotate: -10,
                                                scale: 1.15
                                            }}
                                        >
                                            <item.icon
                                                size={14}
                                                color={active ? '#c9a84c' : '#9a9a9a'}
                                            />
                                        </motion.div>

                                        {item.label}
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* RIGHT */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10
                    }}>

                        {/* Dropdown */}
                        <div ref={dropRef} className="relative hidden md:block">
                            <button
                                className="kc-dropdown-btn"
                                onClick={() => setDropdown(!dropdownOpen)}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.08 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 300
                                    }}
                                    className="kc-avatar"
                                >
                                    {user?.name?.charAt(0).toUpperCase()}
                                </motion.div>

                                <div style={{ textAlign: 'left' }}>
                                    <p style={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        color: '#1a1a1a',
                                        lineHeight: 1.2
                                    }}>
                                        {user?.name?.split(' ')[0]}
                                    </p>

                                    <p style={{
                                        fontSize: 9,
                                        color: '#c9a84c',
                                        letterSpacing: '0.12em',
                                        textTransform: 'uppercase',
                                        fontWeight: 600
                                    }}>
                                        Peserta
                                    </p>
                                </div>

                                <motion.div
                                    animate={{
                                        rotate: dropdownOpen ? 180 : 0
                                    }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 240
                                    }}
                                >
                                    <ChevronDown size={13} color="#9a9a9a" />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {dropdownOpen && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            y: 18,
                                            scale: 0.96,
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
                                            y: 10,
                                            scale: 0.96
                                        }}
                                        transition={{
                                            duration: 0.28,
                                            ease: [0.22,1,0.36,1]
                                        }}
                                        className="kc-dropdown-menu"
                                    >

                                        <div style={{
                                            padding: '14px 18px',
                                            borderBottom: '1px solid rgba(232,228,222,0.8)',
                                            background: 'rgba(250,248,245,0.8)'
                                        }}>
                                            <p style={{
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: '#1a1a1a'
                                            }}>
                                                {user?.name}
                                            </p>

                                            <p style={{
                                                fontSize: 10,
                                                color: '#9a9a9a',
                                                marginTop: 2
                                            }}>
                                                {user?.email}
                                            </p>
                                        </div>

                                        <Link
                                            href={route('profile.edit')}
                                            onClick={() => {
                                                setDropdown(false);
                                                handleNavigate();
                                            }}
                                            className="kc-dropdown-item"
                                        >
                                            <User size={13} color="#9a9a9a" />
                                            Edit Profil
                                        </Link>

                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="kc-dropdown-item danger"
                                        >
                                            <LogOut size={13} />
                                            Keluar
                                        </Link>

                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Mobile */}
                        <button
                            className="kc-hamburger md:hidden"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={mobileOpen ? 'x' : 'menu'}
                                    initial={{
                                        rotate: -120,
                                        opacity: 0,
                                        scale: 0.6
                                    }}
                                    animate={{
                                        rotate: 0,
                                        opacity: 1,
                                        scale: 1
                                    }}
                                    exit={{
                                        rotate: 120,
                                        opacity: 0,
                                        scale: 0.6
                                    }}
                                    transition={{
                                        duration: 0.22
                                    }}
                                >
                                    {mobileOpen
                                        ? <X size={17} color="#6b6b6b" />
                                        : <Menu size={17} color="#6b6b6b" />
                                    }
                                </motion.div>
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                height: 0
                            }}
                            animate={{
                                opacity: 1,
                                height: 'auto'
                            }}
                            exit={{
                                opacity: 0,
                                height: 0
                            }}
                            transition={{
                                duration: 0.35,
                                ease: [0.22,1,0.36,1]
                            }}
                            className="kc-mobile-menu md:hidden"
                        >

                            {navItems.map((item, i) => {
                                const active = route().current(item.href);

                                return (
                                    <motion.div
                                        key={item.href}
                                        initial={{
                                            opacity: 0,
                                            x: -20
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0
                                        }}
                                        transition={{
                                            delay: i * 0.05
                                        }}
                                    >
                                        <Link
                                            href={route(item.href)}
                                            onClick={() => {
                                                setMobileOpen(false);
                                                handleNavigate();
                                            }}
                                            className={`kc-mobile-nav-link${active ? ' active' : ''}`}
                                        >
                                            <item.icon
                                                size={15}
                                                color={active ? '#c9a84c' : '#9a9a9a'}
                                            />

                                            {item.label}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* FLASH */}
            <AnimatePresence>
                {flashVisible && (flash?.success || flash?.error || flash?.info) && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -20,
                            filter: 'blur(10px)'
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: 'blur(0px)'
                        }}
                        exit={{
                            opacity: 0,
                            y: -10
                        }}
                        transition={{
                            duration: 0.35
                        }}
                    >
                        {flash?.success && (
                            <div className="kc-flash success">
                                <span className="kc-flash-dot" style={{
                                    background: '#10b981'
                                }} />
                                {flash.success}
                            </div>
                        )}

                        {flash?.error && (
                            <div className="kc-flash error">
                                <span className="kc-flash-dot" style={{
                                    background: '#ef4444'
                                }} />
                                {flash.error}
                            </div>
                        )}

                        {flash?.info && (
                            <div className="kc-flash info">
                                <span className="kc-flash-dot" style={{
                                    background: '#3b82f6'
                                }} />
                                {flash.info}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* TOPBAR */}
            <div style={{
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(245,241,235,0.9)',
                padding: '10px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                        fontSize: 11,
                        color: '#9a9a9a',
                        fontWeight: 400,
                        letterSpacing: '0.02em'
                    }}
                >
                    {greeting},{' '}
                    <span style={{
                        color: '#1a1a1a',
                        fontWeight: 600
                    }}>
                        {user?.name?.split(' ')[0]}
                    </span>{' '}
                    👋
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    style={{
                        fontSize: 10,
                        color: '#c0bbb4',
                        fontWeight: 400,
                        letterSpacing: '0.04em'
                    }}
                    className="hidden md:block"
                >
                    {timeStr} · {dateStr}
                </motion.p>
            </div>

            {/* CONTENT */}
            <main style={{
                maxWidth: 1280,
                margin: '0 auto',
                padding: '34px 24px 70px'
            }}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={header}
                        initial={{
                            opacity: 0,
                            y: 40,
                            scale: 0.98,
                            filter: 'blur(12px)'
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            filter: 'blur(0px)'
                        }}
                        exit={{
                            opacity: 0,
                            y: -30,
                            scale: 0.98
                        }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22,1,0.36,1]
                        }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}