import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from '@/Assets/logo.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-login-root * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif; }
  .kc-sans { font-family: 'DM Sans', sans-serif; }

  .kc-input {
    font-family: 'DM Sans', sans-serif;
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    color: #fff;
    font-size: 14px;
    font-weight: 300;
    padding: 12px 16px;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    border-radius: 0;
  }
  .kc-input::placeholder { color: #4a4a4a; }
  .kc-input:focus { border-color: #c9a84c; background: rgba(201,168,76,0.04); }

  .kc-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    color: #6b6b6b;
    display: block;
    margin-bottom: 8px;
  }

  .kc-btn-submit {
    font-family: 'DM Sans', sans-serif;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: #c9a84c;
    color: #0e0e0e;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 15px 32px;
    border: none;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    border-radius: 0;
  }
  .kc-btn-submit:hover:not(:disabled) { background: #b8943e; transform: translateY(-1px); }
  .kc-btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

  .kc-link {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    letter-spacing: 0.08em;
    color: #5a5a5a;
    text-decoration: none;
    transition: color 0.2s;
    font-weight: 400;
  }
  .kc-link:hover { color: #c9a84c; }

  .kc-link-gold {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    letter-spacing: 0.08em;
    color: #c9a84c;
    text-decoration: none;
    transition: color 0.2s;
    font-weight: 500;
  }
  .kc-link-gold:hover { color: #e0c070; }

  /* ═══════════════════════════
     MOBILE OVERRIDES
     ═══════════════════════════ */
  @media (max-width: 767px) {

    /* Page wrap: no centering, allow scroll */
    .kc-page-wrap {
      align-items: flex-start !important;
      padding: 0 !important;
    }

    /* Card: single column, no border/shadow */
    .kc-card {
      grid-template-columns: 1fr !important;
      border: none !important;
      max-width: 100% !important;
      width: 100% !important;
    }

    /* Hide branding panel */
    .kc-brand-panel { display: none !important; }

    /* Form panel: full viewport height, comfortable padding */
    .kc-form-panel {
      padding: 48px 24px 40px !important;
      min-height: 100vh !important;
      justify-content: flex-start !important;
    }

    /* Mobile logo strip */
    .kc-mobile-logo { display: flex !important; }

    /* Hide corner labels */
    .kc-corner-label { display: none !important; }

    /* Hide gold accents */
    .kc-gold-accent { display: none !important; }

    /* Remember / forgot row: stack on very narrow */
    .kc-remember-row {
      flex-wrap: wrap !important;
      gap: 12px !important;
    }
  }
`;

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <GuestLayout>
            <Head title="Login" />
            <style>{styles}</style>

            <div
                className="kc-login-root kc-page-wrap"
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#0e0e0e',
                    padding: '40px 24px',
                    position: 'relative',
                    overflow: 'hidden',
                    fontFamily: "'DM Sans', sans-serif",
                }}>

                {/* Grain texture overlay */}
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    backgroundSize: '200px'
                }} />

                {/* Gold vertical accents */}
                <div className="kc-gold-accent" style={{ position: 'absolute', top: 0, left: '50%', width: 1, height: '30vh', background: 'linear-gradient(to bottom, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />
                <div className="kc-gold-accent" style={{ position: 'absolute', bottom: 0, left: '50%', width: 1, height: '30vh', background: 'linear-gradient(to top, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />

                {/* Corner labels */}
                <div className="kc-corner-label" style={{ position: 'absolute', top: 32, left: 40, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2a2a2a', fontWeight: 500 }}>
                    Design · Fly · Compete
                </div>
                <div className="kc-corner-label" style={{ position: 'absolute', top: 32, right: 40, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2a2a2a', fontWeight: 500 }}>
                    © {new Date().getFullYear()}
                </div>

                {/* Main card */}
                <motion.div
                    className="kc-card"
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'relative', zIndex: 10,
                        width: '100%', maxWidth: 960,
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        border: '1px solid rgba(255,255,255,0.07)',
                        overflow: 'hidden',
                    }}>

                    {/* ── LEFT — Branding (desktop only) ── */}
                    <div
                        className="kc-brand-panel"
                        style={{
                            background: '#0a0a0a',
                            borderRight: '1px solid rgba(255,255,255,0.06)',
                            padding: '72px 56px',
                            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                            position: 'relative',
                        }}>

                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: '#c9a84c', opacity: 0.6 }} />

                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}>
                                <img src={Logo} style={{ width: 40, height: 40, objectFit: 'contain' }} alt="Logo" />
                                <div>
                                    <p className="kc-display" style={{ fontSize: 20, fontWeight: 600, color: '#fff', letterSpacing: '0.02em', lineHeight: 1 }}>
                                        Website Event
                                    </p>
                                    <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500, marginTop: 3 }}>
                                        Design · Fly · Compete
                                    </p>
                                </div>
                            </div>

                            <h2 className="kc-display" style={{
                                fontSize: 52, fontWeight: 300, color: '#fff',
                                lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 20
                            }}>
                                Selamat<br />
                                Datang<br />
                                <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Kembali</em>
                            </h2>

                            <div style={{ width: 40, height: 1, background: '#c9a84c', marginBottom: 20 }} />

                            <p style={{ fontSize: 13, color: '#5a5a5a', lineHeight: 1.9, fontWeight: 300, maxWidth: 260 }}>
                                Masuk dan lanjutkan perjalanan kompetisi layangan digitalmu bersama ribuan peserta terbaik Indonesia.
                            </p>
                        </div>

                        {/* Stats */}
                        <div style={{ marginTop: 48 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(255,255,255,0.05)' }}>
                                {[
                                    { value: '1200+', label: 'Peserta' },
                                    { value: '48+',   label: 'Event' },
                                    { value: '98%',   label: 'Kepuasan' },
                                    { value: '34',    label: 'Kota' },
                                ].map((s, i) => (
                                    <div key={i} style={{ background: '#0a0a0a', padding: '20px 16px', textAlign: 'center' }}>
                                        <div className="kc-display" style={{ fontSize: 28, fontWeight: 300, color: '#fff', lineHeight: 1 }}>{s.value}</div>
                                        <div style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#4a4a4a', marginTop: 6, fontWeight: 500 }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT — Form ── */}
                    <div
                        className="kc-form-panel"
                        style={{ background: '#111', padding: '72px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

                        {/* Mobile-only logo strip */}
                        <div
                            className="kc-mobile-logo"
                            style={{
                                display: 'none',
                                alignItems: 'center', gap: 12,
                                marginBottom: 36,
                                paddingBottom: 24,
                                borderBottom: '1px solid rgba(255,255,255,0.06)',
                            }}>
                            <img src={Logo} style={{ width: 32, height: 32, objectFit: 'contain' }} alt="Logo" />
                            <div>
                                <p className="kc-display" style={{ fontSize: 17, fontWeight: 600, color: '#fff', lineHeight: 1 }}>
                                    Website Event
                                </p>
                                <p style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500, marginTop: 3 }}>
                                    Design · Fly · Compete
                                </p>
                            </div>
                        </div>

                        {/* Header */}
                        <div style={{ marginBottom: 36 }}>
                            <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Portal Masuk
                            </span>
                            <h1 className="kc-display" style={{ fontSize: 36, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', marginTop: 8 }}>
                                Log In
                            </h1>
                            <div style={{ width: 36, height: 1, background: '#c9a84c', marginTop: 14 }} />
                        </div>

                        {status && (
                            <div style={{
                                marginBottom: 20, fontSize: 13, color: '#6ee7b7',
                                background: 'rgba(110,231,183,0.08)',
                                border: '1px solid rgba(110,231,183,0.15)',
                                padding: '12px 16px', fontWeight: 300
                            }}>
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit}>
                            <div style={{ marginBottom: 20 }}>
                                <label htmlFor="email" className="kc-label">Alamat Email</label>
                                <input
                                    id="email" type="email" value={data.email}
                                    className="kc-input"
                                    autoComplete="username" autoFocus
                                    placeholder="nama@email.com"
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                {errors.email && (
                                    <p style={{ fontSize: 11, color: '#f87171', marginTop: 5, fontWeight: 300 }}>{errors.email}</p>
                                )}
                            </div>

                            <div style={{ marginBottom: 20 }}>
                                <label htmlFor="password" className="kc-label">Kata Sandi</label>
                                <input
                                    id="password" type="password" value={data.password}
                                    className="kc-input"
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                {errors.password && (
                                    <p style={{ fontSize: 11, color: '#f87171', marginTop: 5, fontWeight: 300 }}>{errors.password}</p>
                                )}
                            </div>

                            {/* Remember + Forgot */}
                            <div
                                className="kc-remember-row"
                                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        style={{ accentColor: '#c9a84c', borderRadius: 0 }}
                                    />
                                    <span style={{ fontSize: 12, color: '#5a5a5a', letterSpacing: '0.05em', fontWeight: 300 }}>Ingat saya</span>
                                </label>

                                {canResetPassword && (
                                    <Link href={route('password.request')} className="kc-link">
                                        Lupa kata sandi?
                                    </Link>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={processing}
                                className="kc-btn-submit"
                                whileHover={!processing ? { y: -1 } : {}}
                                whileTap={!processing ? { scale: 0.99 } : {}}>
                                {processing ? 'Memproses...' : 'Masuk'}
                                {!processing && <ArrowRight size={14} />}
                            </motion.button>

                            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                                <span style={{ fontSize: 12, color: '#3a3a3a', letterSpacing: '0.06em' }}>Belum punya akun?{' '}</span>
                                <Link href={route('register')} className="kc-link-gold">
                                    Daftar Gratis →
                                </Link>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </GuestLayout>
    );
}