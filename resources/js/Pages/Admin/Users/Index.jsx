import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Filter, Trash2, Search } from 'lucide-react';

/* ── Shared style tokens (mirrors Dashboard.jsx) ── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .kc-adm * { box-sizing: border-box; }
  .kc-display { font-family: 'Cormorant Garamond', serif !important; }

  /* ── Filter Panel ── */
  .kc-panel {
    background: #fff;
    border: 1px solid #e8e4de;
    overflow: hidden;
  }
  .kc-panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 28px;
    border-bottom: 1px solid #e8e4de;
  }

  /* ── Table ── */
  .kc-table {
    width: 100%;
    border-collapse: collapse;
    font-family: 'DM Sans', sans-serif;
  }
  .kc-table th {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    color: #9a9a9a;
    padding: 12px 20px;
    text-align: left;
    border-bottom: 1px solid #e8e4de;
    background: #faf8f5;
  }
  .kc-table td {
    padding: 16px 20px;
    border-bottom: 1px solid #f5f1eb;
    vertical-align: middle;
  }
  .kc-table tbody tr:last-child td { border-bottom: none; }
  .kc-table tbody tr { transition: background 0.15s; }
  .kc-table tbody tr:hover { background: #faf8f5; }

  /* ── Avatar ── */
  .kc-avatar {
    width: 36px; height: 36px;
    background: #1a1a1a;
    display: flex; align-items: center; justify-content: center;
    color: #c9a84c;
    font-size: 13px; font-weight: 500;
    flex-shrink: 0;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.04em;
  }

  /* ── Role badge ── */
  .kc-role-badge {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-weight: 500;
    border: 1px solid;
    padding: 3px 10px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    outline: none;
  }
  .kc-role-admin { color: #c9a84c; border-color: #c9a84c; background: rgba(201,168,76,0.07); }
  .kc-role-jury  { color: #10b981; border-color: #10b981; background: rgba(16,185,129,0.07); }
  .kc-role-user  { color: #6366f1; border-color: #6366f1; background: rgba(99,102,241,0.07); }

  /* ── Input ── */
  .kc-input {
    width: 100%;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 300;
    color: #1a1a1a;
    border: 1px solid #e8e4de;
    background: #fff;
    padding: 9px 14px;
    outline: none;
    border-radius: 0;
    transition: border-color 0.2s;
  }
  .kc-input:focus { border-color: #c9a84c; }

  /* ── Label ── */
  .kc-label {
    display: block;
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-weight: 500;
    color: #9a9a9a;
    margin-bottom: 6px;
  }

  /* ── Apply Button ── */
  .kc-btn-apply {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 6px;
    background: #1a1a1a; color: #fff;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 10px 20px; border: none; cursor: pointer;
    transition: background 0.2s; border-radius: 0;
    white-space: nowrap;
  }
  .kc-btn-apply:hover { background: #c9a84c; color: #1a1a1a; }

  /* ── Delete Button ── */
  .kc-btn-delete {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex; align-items: center; gap: 5px;
    background: transparent; color: #ef4444;
    font-size: 9px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 6px 12px; border: 1px solid #fca5a5; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .kc-btn-delete:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

  /* ── Mobile card ── */
  .kc-mobile-card {
    border: 1px solid #e8e4de;
    padding: 20px;
    background: #fff;
    transition: border-color 0.2s;
    margin-bottom: 1px;
  }
  .kc-mobile-card:hover { border-color: #c9a84c; }

  /* ── Stat chip ── */
  .kc-stat-chip {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 300;
    color: #9a9a9a;
  }
  .kc-stat-chip strong {
    color: #1a1a1a;
    font-weight: 500;
  }
`;

const stagger = { show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const ROLE_CLASS = {
    admin: 'kc-role-admin',
    jury:  'kc-role-jury',
    user:  'kc-role-user',
};

export default function UsersIndex({ users, filters }) {
    const [search, setSearch]       = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || '');

    function applyFilter() {
        router.get(route('admin.users.index'), { search, role: roleFilter }, { preserveState: true });
    }

    function changeRole(userId, newRole) {
        if (confirm(`Ubah role menjadi "${newRole}"?`)) {
            router.patch(route('admin.users.role', userId), { role: newRole });
        }
    }

    function deleteUser(user) {
        if (confirm(`Hapus ${user.name}?`)) {
            router.delete(route('admin.users.destroy', user.id));
        }
    }

    return (
        <AdminLayout header="Manajemen Pengguna">
            <Head title="Pengguna" />
            <style>{styles}</style>

            <div className="kc-adm" style={{ fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a' }}>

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

                    {/* Grain */}
                    <div style={{
                        position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                            ✦ Panel Administrator
                        </span>
                        <h1 className="kc-display" style={{ fontSize: 40, fontWeight: 300, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
                            Manajemen <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Pengguna</em>
                        </h1>
                        <p style={{ fontSize: 13, color: '#5a5a5a', fontWeight: 300 }}>
                            Total <strong style={{ color: '#c9a84c' }}>{users.total}</strong> pengguna terdaftar dalam sistem.
                        </p>
                    </div>

                    <motion.div
                        animate={{ rotate: [0, 6, -4, 0], y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden md:block"
                        style={{ fontSize: 64, position: 'relative', zIndex: 1 }}>
                        👥
                    </motion.div>
                </motion.div>

                {/* ── Filter Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="kc-panel"
                    style={{ marginBottom: 1 }}>

                    <div className="kc-panel-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <Filter size={14} color="#c9a84c" />
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                Filter
                            </span>
                        </div>
                        <h2 className="kc-display" style={{ fontSize: 20, fontWeight: 400, color: '#1a1a1a' }}>
                            Cari Pengguna
                        </h2>
                    </div>

                    <div style={{ padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <label className="kc-label">Nama / Email</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    className="kc-input"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && applyFilter()}
                                    placeholder="Cari nama atau email..."
                                    style={{ paddingLeft: 36 }}
                                />
                                <Search size={13} color="#c0bbb4" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                            </div>
                        </div>

                        <div style={{ minWidth: 160 }}>
                            <label className="kc-label">Role</label>
                            <select
                                className="kc-input"
                                value={roleFilter}
                                onChange={e => setRoleFilter(e.target.value)}
                            >
                                <option value="">Semua Role</option>
                                <option value="admin">Admin</option>
                                <option value="jury">Juri</option>
                                <option value="user">User</option>
                            </select>
                        </div>

                        <button className="kc-btn-apply" onClick={applyFilter}>
                            <Filter size={11} />
                            Terapkan
                        </button>
                    </div>
                </motion.div>

                {/* ── Table Panel ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="kc-panel">

                    <div className="kc-panel-header">
                        <div>
                            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', fontWeight: 500 }}>
                                ✦ Data Pengguna
                            </span>
                            <h2 className="kc-display" style={{ fontSize: 22, fontWeight: 400, color: '#1a1a1a', marginTop: 2 }}>
                                Daftar Pengguna
                            </h2>
                        </div>
                        <div style={{
                            background: '#1a1a1a', color: '#c9a84c',
                            fontSize: 11, fontWeight: 500,
                            letterSpacing: '0.1em', textTransform: 'uppercase',
                            padding: '5px 14px',
                            fontFamily: "'DM Sans', sans-serif",
                        }}>
                            {users.total} pengguna
                        </div>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        <table className="kc-table">
                            <thead>
                                <tr>
                                    <th>Pengguna</th>
                                    <th>Role</th>
                                    <th>Registrasi</th>
                                    <th>Karya</th>
                                    <th>Bergabung</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence>
                                    {users.data.map((user, i) => (
                                        <UserRow
                                            key={user.id}
                                            user={user}
                                            index={i}
                                            onChangeRole={changeRole}
                                            onDelete={deleteUser}
                                        />
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden" style={{ padding: '16px 20px 24px' }}>
                        {users.data.map((user, i) => (
                            <MobileUserCard
                                key={user.id}
                                user={user}
                                index={i}
                                onChangeRole={changeRole}
                                onDelete={deleteUser}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    {users.last_page > 1 && (
                        <div style={{
                            padding: '16px 28px',
                            borderTop: '1px solid #e8e4de',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}>
                            <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                                Halaman {users.current_page} dari {users.last_page}
                            </span>
                            <div style={{ display: 'flex', gap: 4 }}>
                                {users.links.map((link, i) => (
                                    <button
                                        key={i}
                                        onClick={() => link.url && router.get(link.url)}
                                        disabled={!link.url}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        style={{
                                            fontFamily: "'DM Sans', sans-serif",
                                            fontSize: 11,
                                            padding: '5px 10px',
                                            border: '1px solid',
                                            borderColor: link.active ? '#c9a84c' : '#e8e4de',
                                            background: link.active ? '#c9a84c' : 'transparent',
                                            color: link.active ? '#1a1a1a' : '#9a9a9a',
                                            cursor: link.url ? 'pointer' : 'default',
                                            transition: 'all 0.15s',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>

            </div>
        </AdminLayout>
    );
}

/* ── Desktop Row ── */
function UserRow({ user, index, onChangeRole, onDelete }) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}>
            {/* Name + Email */}
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="kc-avatar">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>
                            {user.name}
                        </p>
                        <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300 }}>
                            {user.email}
                        </p>
                    </div>
                </div>
            </td>

            {/* Role Selector */}
            <td>
                <select
                    value={user.role}
                    onChange={e => onChangeRole(user.id, e.target.value)}
                    className={`kc-role-badge ${ROLE_CLASS[user.role] || 'kc-role-user'}`}
                >
                    <option value="admin">Admin</option>
                    <option value="jury">Juri</option>
                    <option value="user">User</option>
                </select>
            </td>

            {/* Registrations */}
            <td>
                <span className="kc-display" style={{ fontSize: 22, fontWeight: 300, color: '#1a1a1a' }}>
                    {user.registrations_count}
                </span>
            </td>

            {/* Submissions */}
            <td>
                <span className="kc-display" style={{ fontSize: 22, fontWeight: 300, color: '#1a1a1a' }}>
                    {user.submissions_count}
                </span>
            </td>

            {/* Joined */}
            <td>
                <span style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, letterSpacing: '0.04em', fontFamily: "'DM Sans', sans-serif" }}>
                    {new Date(user.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    })}
                </span>
            </td>

            {/* Delete */}
            <td>
                <button className="kc-btn-delete" onClick={() => onDelete(user)}>
                    <Trash2 size={11} />
                    Hapus
                </button>
            </td>
        </motion.tr>
    );
}

/* ── Mobile Card ── */
function MobileUserCard({ user, index, onChangeRole, onDelete }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="kc-mobile-card">

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div className="kc-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1a1a', marginBottom: 2 }}>
                        {user.name}
                    </p>
                    <p style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {user.email}
                    </p>
                </div>
                <select
                    value={user.role}
                    onChange={e => onChangeRole(user.id, e.target.value)}
                    className={`kc-role-badge ${ROLE_CLASS[user.role] || 'kc-role-user'}`}
                    style={{ flexShrink: 0 }}
                >
                    <option value="admin">Admin</option>
                    <option value="jury">Juri</option>
                    <option value="user">User</option>
                </select>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                <span className="kc-stat-chip">Registrasi: <strong>{user.registrations_count}</strong></span>
                <span className="kc-stat-chip">Karya: <strong>{user.submissions_count}</strong></span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#c0bbb4', fontWeight: 300, fontFamily: "'DM Sans', sans-serif" }}>
                    {new Date(user.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    })}
                </span>
                <button className="kc-btn-delete" onClick={() => onDelete(user)}>
                    <Trash2 size={11} />
                    Hapus
                </button>
            </div>
        </motion.div>
    );
}