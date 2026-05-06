import UserLayout from '@/Layouts/UserLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import {
    Search, MapPin, Clock, Tag,
    ArrowRight, ChevronLeft, ChevronRight,
    Hourglass, ClipboardCheck, XCircle,
    Eye, Play, CheckCircle2, Lock
} from 'lucide-react';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');

.kc-display { font-family: 'Cormorant Garamond', serif; }
.kc-sans { font-family: 'DM Sans', sans-serif; }

.kc-card {
    background:#fff;
    border:1px solid #e8e4de;
    transition: all .25s;
}
.kc-card:hover {
    border-color:#c9a84c;
    transform: translateY(-4px);
}

.kc-btn {
    background:#1a1a1a;
    color:#fff;
    font-size:12px;
    letter-spacing:.12em;
    text-transform:uppercase;
    padding:10px;
    text-align:center;
    transition:.25s;
}
.kc-btn:hover {
    background:#c9a84c;
    color:#1a1a1a;
}

.kc-btn-disabled {
    background:#f0ece6;
    color:#9a9a9a;
    font-size:12px;
    padding:10px;
    text-align:center;
}
`;

/* ── Status event ── */
const STATUS_CFG = {
    open:     { label: 'Buka',        dot: '●', badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', pulse: true  },
    closed:   { label: 'Ditutup',     dot: '●', badge: 'bg-red-100 text-red-600 border-red-200',            pulse: false },
    ongoing:  { label: 'Berlangsung', dot: '●', badge: 'bg-blue-100 text-blue-700 border-blue-200',         pulse: true  },
    finished: { label: 'Selesai',     dot: '●', badge: 'bg-gray-100 text-gray-500 border-gray-200',         pulse: false },
    draft:    { label: 'Draft',       dot: '●', badge: 'bg-yellow-100 text-yellow-700 border-yellow-200',   pulse: false },
};

/* ── Status registrasi user ── */
const REG_CFG = {
    pending: {
        label:    'Menunggu Persetujuan',
        sublabel: 'Pendaftaran sedang diproses admin',
        icon:     Hourglass,
        cls:      'bg-amber-50 text-amber-700 border-amber-200',
        iconCls:  'text-amber-500',
    },
    approved: {
        label:    'Sudah Terdaftar ✓',
        sublabel: 'Pendaftaran disetujui — lihat dashboard',
        icon:     ClipboardCheck,
        cls:      'bg-emerald-50 text-emerald-700 border-emerald-200',
        iconCls:  'text-emerald-500',
    },
    rejected: {
        label:    'Pendaftaran Ditolak',
        sublabel: 'Lihat alasan di dashboard',
        icon:     XCircle,
        cls:      'bg-red-50 text-red-600 border-red-200',
        iconCls:  'text-red-500',
    },
};

/* ── Tabs ── */
const TABS = [
    { key: 'all',      label: 'Semua Event',   icon: Eye          },
    { key: 'open',     label: 'Sedang Buka',   icon: Play         },
    { key: 'ongoing',  label: 'Berlangsung',   icon: CheckCircle2 },
    { key: 'finished', label: 'Sudah Selesai', icon: Lock         },
];

export default function EventsIndex({ events, filters, myRegistrations = {} }) {
    const [search,    setSearch] = useState(filters.search || '');
    const [activeTab, setTab]    = useState('all');

    function doSearch(e) {
        e.preventDefault();
        router.get(route('events.index'), { search }, { preserveState: true });
    }

    return (
        <UserLayout header="Event">
            <Head title="Event" />
            <style>{styles}</style>

            <div className="kc-sans" style={{ color: '#1a1a1a' }}>

                {/* ── HEADER ── */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        background: '#0e0e0e',
                        padding: 40,
                        marginBottom: 32,
                        position: 'relative'
                    }}>

                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#c9a84c' }} />

                    <h1 className="kc-display" style={{ fontSize: 36, color: '#fff' }}>
                        Daftar <em style={{ color: '#c9a84c' }}>Event</em>
                    </h1>
                    <p style={{ color: '#777', fontSize: 13 }}>
                        Pilih kompetisi dan tunjukkan kemampuan terbaikmu.
                    </p>
                </motion.div>

                {/* ── SEARCH ── */}
                <form onSubmit={doSearch} style={{ display: 'flex', gap: 10, marginBottom: 32 }}>
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Cari event..."
                        style={{
                            flex: 1,
                            border: '1px solid #e8e4de',
                            padding: 12,
                            fontSize: 13
                        }}
                    />
                    <button className="kc-btn">
                        <Search size={14} /> Cari
                    </button>
                </form>

                {/* ── LIST EVENT ── */}
                {events.data.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 60, color: '#9a9a9a' }}>
                        Tidak ada event tersedia.
                    </div>
                ) : (
                    <motion.div
                        initial="hidden"
                        animate="show"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))',
                            gap: 1,
                            background: '#e8e4de'
                        }}>
                        <AnimatePresence>
                            {events.data.map(event => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* ── PAGINATION ── */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 32 }}>
                    {events.prev_page_url && (
                        <Link href={events.prev_page_url} className="kc-btn">
                            <ChevronLeft size={14} /> Prev
                        </Link>
                    )}
                    {events.next_page_url && (
                        <Link href={events.next_page_url} className="kc-btn">
                            Next <ChevronRight size={14} />
                        </Link>
                    )}
                </div>

            </div>
        </UserLayout>
    );
}

/* ── CARD ── */
function EventCard({ event }) {
    const isOpen = event.status === 'open';

    return (
        <motion.div className="kc-card" style={{ padding: 20 }}>

            {/* IMAGE */}
            {event.poster ? (
                <img src={`/storage/${event.poster}`} style={{ width: '100%', height: 140, objectFit: 'cover', marginBottom: 16 }} />
            ) : (
                <div style={{ height: 140, background: '#f0ece6', marginBottom: 16 }} />
            )}

            {/* TITLE */}
            <h3 style={{ fontWeight: 500, marginBottom: 6 }}>
                {event.title}
            </h3>

            {/* LOCATION */}
            {event.location && (
                <p style={{ fontSize: 12, color: '#9a9a9a', marginBottom: 6 }}>
                    <MapPin size={12} /> {event.location}
                </p>
            )}

            {/* CATEGORY */}
            {event.categories?.map(cat => (
                <span key={cat.id} style={{
                    fontSize: 11,
                    background: '#f0ece6',
                    padding: '3px 8px',
                    marginRight: 4
                }}>
                    {cat.name}
                </span>
            ))}

            <div style={{ height: 20 }} />

            {/* BUTTON */}
            {isOpen ? (
                <Link href={route('user.registrations.create', event.id)} className="kc-btn">
                    Daftar <ArrowRight size={12} />
                </Link>
            ) : (
                <div className="kc-btn-disabled">
                    Ditutup
                </div>
            )}
        </motion.div>
    );
}