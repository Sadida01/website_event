import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from '@/Assets/logo.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-reg-root * { box-sizing: border-box; }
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

  /* ═══════════════════════════
     MOBILE OVERRIDES
     ═══════════════════════════ */
  @media (max-width: 767px) {

    /* Full-page wrapper: no centering padding, just scroll */
    .kc-page-wrap {
      align-items: flex-start !important;
      padding: 0 !important;
      min-height: 100vh !important;
    }

    /* Card: single column, no border */
    .kc-card {
      grid-template-columns: 1fr !important;
      border: none !important;
      max-width: 100% !important;
      width: 100% !important;
    }

    /* Hide branding panel */
    .kc-brand-panel { display: none !important; }

    /* Form panel: full width, comfortable padding */
    .kc-form-panel {
      padding: 48px 24px 40px !important;
      min-height: 100vh !important;
      justify-content: flex-start !important;
    }

    /* Mobile logo strip (shown only on mobile) */
    .kc-mobile-logo {
      display: flex !important;
    }

    /* Corner labels hidden on mobile */
    .kc-corner-label { display: none !important; }

    /* Vertical gold accents hidden (irrelevant without split layout) */
    .kc-gold-accent { display: none !important; }
  }
`;

const fields = [
    { id: 'name',                  label: 'Nama Lengkap',     type: 'text',     key: 'name',                  autoComplete: 'name',         placeholder: 'Nama kamu' },
    { id: 'email',                 label: 'Alamat Email',     type: 'email',    key: 'email',                 autoComplete: 'username',     placeholder: 'nama@email.com' },
    { id: 'password',              label: 'Kata Sandi',       type: 'password', key: 'password',              autoComplete: 'new-password', placeholder: '••••••••' },
    { id: 'password_confirmation', label: 'Konfirmasi Sandi', type: 'password', key: 'password_confirmation', autoComplete: 'new-password', placeholder: '••••••••' },
];

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '', email: '', password: '', password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />
            <style>{styles}</style>

            <div
                className="kc-reg-root kc-page-wrap"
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

                {/* Grain texture */}
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    backgroundSize: '200px'
                }} />

                {/* Gold vertical accents */}
                <div className="kc-gold-accent" style={{ position: 'absolute', top: 0, left: '50%', width: 1, height: '25vh', background: 'linear-gradient(to bottom, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />
                <div className="kc-gold-accent" style={{ position: 'absolute', bottom: 0, left: '50%', width: 1, height: '25vh', background: 'linear-gradient(to top, transparent, #c9a84c)', opacity: 0.25, pointerEvents: 'none' }} />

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
                                Mulai<br />
                                Perjalanan<br />
                                <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Bersama Kami</em>
                            </h2>

                            <div style={{ width: 40, height: 1, background: '#c9a84c', marginBottom: 20 }} />

                            <p style={{ fontSize: 13, color: '#5a5a5a', lineHeight: 1.9, fontWeight: 300, maxWidth: 260 }}>
                                Bergabunglah dengan komunitas layangan digital terbesar Indonesia. Pendaftaran gratis, kompetisi nyata.
                            </p>
                        </div>

                        <div style={{ marginTop: 48 }}>
                            {[
                                { num: '01', text: 'Akses semua event kompetisi' },
                                { num: '02', text: 'Penilaian real-time & transparan' },
                                { num: '03', text: 'Feedback langsung dari juri' },
                                { num: '04', text: 'Sertifikat digital pemenang' },
                            ].map((item, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                    style={{
                                        display: 'flex', alignItems: 'flex-start', gap: 16,
                                        padding: '14px 0',
                                        borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                                    }}>
                                    <span className="kc-display" style={{ fontSize: 13, color: '#c9a84c', fontWeight: 400, minWidth: 24, marginTop: 1 }}>{item.num}</span>
                                    <span style={{ fontSize: 13, color: '#4a4a4a', fontWeight: 300, lineHeight: 1.6 }}>{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT — Form ── */}
                    <div
                        className="kc-form-panel"
                        style={{ background: '#111', padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

                        {/* Mobile-only logo strip */}
                        <div
                            className="kc-mobile-logo"
                            style={{
                                display: 'none',
                                alignItems: 'center', gap: 12, marginBottom: 36,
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
                        <div style={{ marginBottom: 32 }}>
                            <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Pendaftaran Baru
                            </span>
                            <h1 className="kc-display" style={{ fontSize: 36, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', marginTop: 8 }}>
                                Buat Akun
                            </h1>
                            <div style={{ width: 36, height: 1, background: '#c9a84c', marginTop: 14 }} />
                        </div>

                        <form onSubmit={submit}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                {fields.map((field) => (
                                    <div key={field.id}>
                                        <label htmlFor={field.id} className="kc-label">{field.label}</label>
                                        <input
                                            id={field.id}
                                            type={field.type}
                                            value={data[field.key]}
                                            className="kc-input"
                                            autoComplete={field.autoComplete}
                                            autoFocus={field.id === 'name'}
                                            placeholder={field.placeholder}
                                            onChange={(e) => setData(field.key, e.target.value)}
                                            required
                                        />
                                        {errors[field.key] && (
                                            <p style={{ fontSize: 11, color: '#f87171', marginTop: 5, fontWeight: 300, letterSpacing: '0.04em' }}>
                                                {errors[field.key]}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <p style={{ fontSize: 11, color: '#3a3a3a', letterSpacing: '0.04em', lineHeight: 1.6, margin: '22px 0' }}>
                                Dengan mendaftar, kamu menyetujui syarat dan ketentuan kompetisi yang berlaku.
                            </p>

                            <motion.button
                                type="submit"
                                disabled={processing}
                                className="kc-btn-submit"
                                whileHover={!processing ? { y: -1 } : {}}
                                whileTap={!processing ? { scale: 0.99 } : {}}>
                                {processing ? 'Memproses...' : 'Daftar Sekarang'}
                                {!processing && <ArrowRight size={14} />}
                            </motion.button>

                            <div style={{ marginTop: 22, paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                                <span style={{ fontSize: 12, color: '#3a3a3a', letterSpacing: '0.06em' }}>Sudah punya akun?{' '}</span>
                                <Link href={route('login')} className="kc-link-gold">
                                    Masuk Sekarang →
                                </Link>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </GuestLayout>
    );
}