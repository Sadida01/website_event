import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UserCircle2, Lock, Trash2, Settings
} from 'lucide-react';

import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');

.kc-display { font-family: 'Cormorant Garamond', serif; }
.kc-sans { font-family: 'DM Sans', sans-serif; }

.kc-panel {
  background:#fff;
  border:1px solid #e8e4de;
}

.kc-tab {
  font-size:12px;
  letter-spacing:.12em;
  text-transform:uppercase;
  padding:10px;
  flex:1;
  text-align:center;
  transition:.25s;
}
.kc-tab-active {
  background:#1a1a1a;
  color:#c9a84c;
}
.kc-tab-inactive {
  color:#9a9a9a;
}
.kc-tab-inactive:hover {
  color:#1a1a1a;
  background:#f5f1eb;
}
`;

export default function Edit({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;
    const [tab, setTab] = useState('profile');

    return (
        <AuthenticatedLayout
            header={
                <h2 className="flex items-center gap-2 text-gray-800 font-semibold">
                    <Settings size={18}/> Pengaturan
                </h2>
            }
        >
            <Head title="Pengaturan" />
            <style>{styles}</style>

            <div className="kc-sans" style={{ padding:32, color:'#1a1a1a' }}>

                {/* HEADER */}
                <div style={{
                    background:'#0e0e0e',
                    padding:40,
                    marginBottom:32,
                    position:'relative'
                }}>
                    <div style={{
                        position:'absolute',
                        left:0, top:0, bottom:0,
                        width:3,
                        background:'#c9a84c'
                    }} />

                    <h1 className="kc-display" style={{ fontSize:34, color:'#fff' }}>
                        Pengaturan <em style={{ color:'#c9a84c' }}>Akun</em>
                    </h1>
                    <p style={{ color:'#777', fontSize:13 }}>
                        Kelola informasi akun kamu.
                    </p>

                    {/* USER */}
                    <div style={{ marginTop:16 }}>
                        <p style={{ color:'#fff', fontWeight:500 }}>
                            {user.name}
                        </p>
                        <p style={{ color:'#9a9a9a', fontSize:12 }}>
                            {user.email}
                        </p>
                    </div>
                </div>

                {/* TABS */}
                <div className="kc-panel" style={{
                    display:'flex',
                    borderBottom:'1px solid #e8e4de'
                }}>
                    {[
                        { key:'profile', label:'Profil', icon:UserCircle2 },
                        { key:'password', label:'Password', icon:Lock },
                        { key:'danger', label:'Hapus', icon:Trash2 },
                    ].map(t => {
                        const Icon = t.icon;
                        const active = tab === t.key;

                        return (
                            <button
                                key={t.key}
                                onClick={() => setTab(t.key)}
                                className={`kc-tab ${active ? 'kc-tab-active' : 'kc-tab-inactive'}`}
                            >
                                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                                    <Icon size={14}/>
                                    {t.label}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* CONTENT */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={tab}
                        initial={{ opacity:0, y:10 }}
                        animate={{ opacity:1, y:0 }}
                        exit={{ opacity:0, y:-10 }}
                        transition={{ duration:0.25 }}
                        className="kc-panel"
                        style={{ padding:24 }}
                    >

                        {tab === 'profile' && (
                            <>
                                <h2 className="kc-display" style={{ fontSize:22, marginBottom:6 }}>
                                    Informasi Profil
                                </h2>
                                <p style={{ fontSize:12, color:'#9a9a9a', marginBottom:16 }}>
                                    Perbarui nama dan email.
                                </p>

                                <UpdateProfileInformationForm
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                />
                            </>
                        )}

                        {tab === 'password' && (
                            <>
                                <h2 className="kc-display" style={{ fontSize:22, marginBottom:6 }}>
                                    Ubah Password
                                </h2>
                                <p style={{ fontSize:12, color:'#9a9a9a', marginBottom:16 }}>
                                    Gunakan password yang kuat.
                                </p>

                                <UpdatePasswordForm />
                            </>
                        )}

                        {tab === 'danger' && (
                            <>
                                <h2 className="kc-display" style={{ fontSize:22, marginBottom:6, color:'#ef4444' }}>
                                    Hapus Akun
                                </h2>
                                <p style={{ fontSize:12, color:'#9a9a9a', marginBottom:16 }}>
                                    Tindakan ini tidak bisa dibatalkan.
                                </p>

                                <DeleteUserForm />
                            </>
                        )}

                    </motion.div>
                </AnimatePresence>

            </div>
        </AuthenticatedLayout>
    );
}