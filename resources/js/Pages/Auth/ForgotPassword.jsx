import InputError from '@/Components/InputError';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import Logo from '@/Assets/logo.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-fp-root * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif; }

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
  .kc-input::placeholder { color: #3a3a3a; }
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

  .kc-step {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .kc-step:last-child { border-bottom: none; }
`;

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />
            <style>{styles}</style>

            <div className="kc-fp-root" style={{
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

                {/* Grain texture */}
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    backgroundSize: '200px'
                }} />

                {/* Gold vertical accents */}
                <div style={{ position: 'absolute', top: 0, left: '50%', width: 1, height: '25vh', background: 'linear-gradient(to bottom, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: 0, left: '50%', width: 1, height: '25vh', background: 'linear-gradient(to top, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />

                {/* Corner labels */}
                <div style={{ position: 'absolute', top: 32, left: 40, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2a2a2a', fontWeight: 500, pointerEvents: 'none' }}>
                    Design · Fly · Compete
                </div>
                <div style={{ position: 'absolute', top: 32, right: 40, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2a2a2a', fontWeight: 500, pointerEvents: 'none' }}>
                    © {new Date().getFullYear()}
                </div>

                {/* Main card */}
                <motion.div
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
                    }}
                    className="md:grid-cols-2 grid-cols-1">

                    {/* ── LEFT — Branding ── */}
                    <div style={{
                        background: '#0a0a0a',
                        borderRight: '1px solid rgba(255,255,255,0.06)',
                        padding: '72px 56px',
                        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                        position: 'relative',
                    }} className="hidden md:flex">

                        {/* Gold left border */}
                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: '#c9a84c', opacity: 0.6 }} />

                        <div>
                            {/* Logo */}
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

                            {/* Headline */}
                            <h2 className="kc-display" style={{
                                fontSize: 52, fontWeight: 300, color: '#fff',
                                lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 20
                            }}>
                                Pulihkan<br />
                                Akses<br />
                                <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Akunmu</em>
                            </h2>

                            <div style={{ width: 40, height: 1, background: '#c9a84c', marginBottom: 20 }} />

                            <p style={{ fontSize: 13, color: '#5a5a5a', lineHeight: 1.9, fontWeight: 300, maxWidth: 260 }}>
                                Kami akan mengirimkan tautan aman ke emailmu untuk mereset kata sandi dengan mudah.
                            </p>
                        </div>

                        {/* Steps */}
                        <div style={{ marginTop: 48 }}>
                            <p style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3a3a3a', fontWeight: 500, marginBottom: 16 }}>
                                Langkah Reset
                            </p>
                            {[
                                { num: '01', text: 'Masukkan alamat email akunmu' },
                                { num: '02', text: 'Cek inbox atau folder spam' },
                                { num: '03', text: 'Klik tautan reset di email' },
                                { num: '04', text: 'Buat kata sandi baru' },
                            ].map((item, i) => (
                                <motion.div key={i}
                                    className="kc-step"
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}>
                                    <span className="kc-display" style={{ fontSize: 13, color: '#c9a84c', fontWeight: 400, minWidth: 24, marginTop: 1 }}>{item.num}</span>
                                    <span style={{ fontSize: 13, color: '#4a4a4a', fontWeight: 300, lineHeight: 1.6 }}>{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT — Form ── */}
                    <div style={{ background: '#111', padding: '72px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

                        {/* Header */}
                        <div style={{ marginBottom: 40 }}>
                            <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Pemulihan Akun
                            </span>
                            <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', marginTop: 10 }}>
                                Lupa Kata Sandi?
                            </h1>
                            <div style={{ width: 40, height: 1, background: '#c9a84c', marginTop: 16 }} />
                        </div>

                        {/* Status message */}
                        {status && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    marginBottom: 28, fontSize: 13, color: '#6ee7b7',
                                    background: 'rgba(110,231,183,0.06)',
                                    border: '1px solid rgba(110,231,183,0.15)',
                                    borderLeft: '2px solid #6ee7b7',
                                    padding: '14px 16px', fontWeight: 300, lineHeight: 1.7
                                }}>
                                {status}
                            </motion.div>
                        )}

                        <form onSubmit={submit}>
                            <p style={{ fontSize: 13, color: '#4a4a4a', lineHeight: 1.9, fontWeight: 300, marginBottom: 28 }}>
                                Tidak perlu khawatir. Masukkan alamat email yang terdaftar dan kami akan mengirimkan tautan untuk mereset kata sandimu.
                            </p>

                            <div style={{ marginBottom: 28 }}>
                                <label htmlFor="email" className="kc-label">Alamat Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="kc-input"
                                    placeholder="nama@email.com"
                                    autoFocus
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                {errors.email && (
                                    <p style={{ fontSize: 12, color: '#f87171', marginTop: 6, fontWeight: 300 }}>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Submit */}
                            <motion.button
                                type="submit"
                                disabled={processing}
                                className="kc-btn-submit"
                                whileHover={!processing ? { y: -1 } : {}}
                                whileTap={!processing ? { scale: 0.99 } : {}}>
                                {processing ? 'Mengirim...' : 'Kirim Tautan Reset'}
                                {!processing && <ArrowRight size={14} />}
                            </motion.button>

                            {/* Back to login */}
                            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                                <Link href={route('login')} className="kc-link-gold">
                                    ← Kembali ke Halaman Login
                                </Link>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </GuestLayout>
    );
}