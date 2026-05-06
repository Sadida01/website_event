import UserLayout from '@/Layouts/UserLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Calendar, Tag, Users, Clock, Upload, CheckCircle2, XCircle } from 'lucide-react';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');

.kc-display { font-family: 'Cormorant Garamond', serif; }
.kc-sans { font-family: 'DM Sans', sans-serif; }

.kc-panel {
  background:#fff;
  border:1px solid #e8e4de;
}

.kc-item {
  padding:18px 0;
  border-bottom:1px solid #f0ece6;
}

.kc-item:last-child { border-bottom:none; }

.kc-btn {
  background:#1a1a1a;
  color:#fff;
  font-size:11px;
  letter-spacing:.12em;
  text-transform:uppercase;
  padding:7px 14px;
  transition:.25s;
}
.kc-btn:hover {
  background:#c9a84c;
  color:#1a1a1a;
}

.kc-badge {
  font-size:10px;
  letter-spacing:.1em;
  padding:4px 10px;
}
`;

export default function RegistrationsIndex({ registrations }) {

    return (
        <UserLayout header="Pendaftaran Saya">
            <Head title="Pendaftaran Saya" />
            <style>{styles}</style>

            <div className="kc-sans" style={{ color:'#1a1a1a' }}>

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

                    <h1 className="kc-display" style={{ fontSize:36, color:'#fff' }}>
                        Pendaftaran <em style={{ color:'#c9a84c' }}>Saya</em>
                    </h1>
                    <p style={{ color:'#777', fontSize:13 }}>
                        Riwayat pendaftaran kompetisi kamu.
                    </p>
                </div>

                {/* EMPTY */}
                {registrations.length === 0 && (
                    <div className="kc-panel" style={{ padding:50, textAlign:'center' }}>
                        <div style={{ fontSize:50, marginBottom:10 }}>📋</div>
                        <p style={{ color:'#9a9a9a', marginBottom:20 }}>
                            Belum ada pendaftaran.
                        </p>
                        <Link href={route('events.index')} className="kc-btn">
                            Lihat Event
                        </Link>
                    </div>
                )}

                {/* LIST */}
                {registrations.length > 0 && (
                    <div className="kc-panel" style={{ padding:'0 28px' }}>
                        {registrations.map(reg => (
                            <RegistrationItem key={reg.id} reg={reg} />
                        ))}
                    </div>
                )}

            </div>
        </UserLayout>
    );
}

/* ITEM */
function RegistrationItem({ reg }) {

    const isApproved = reg.status === 'approved';
    const isRejected = reg.status === 'rejected';
    const isPending  = reg.status === 'pending';
    const hasSubmission = !!reg.submission;

    const status = isApproved
        ? { label:'Disetujui', color:'#10b981' }
        : isRejected
        ? { label:'Ditolak', color:'#ef4444' }
        : { label:'Menunggu', color:'#c9a84c' };

    return (
        <motion.div
            initial={{ opacity:0, y:10 }}
            animate={{ opacity:1, y:0 }}
            className="kc-item"
        >

            <div style={{ display:'flex', justifyContent:'space-between', gap:20 }}>

                {/* LEFT */}
                <div style={{ flex:1, minWidth:0 }}>

                    <p style={{
                        fontSize:14,
                        fontWeight:500,
                        marginBottom:4
                    }}>
                        {reg.event.title}
                    </p>

                    <div style={{
                        display:'flex',
                        flexWrap:'wrap',
                        gap:12,
                        fontSize:12,
                        color:'#9a9a9a'
                    }}>
                        <span><Tag size={12}/> {reg.category.name}</span>

                        {reg.team_name && (
                            <span><Users size={12}/> {reg.team_name}</span>
                        )}

                        <span>
                            <Clock size={12}/> {
                                new Date(reg.created_at).toLocaleDateString('id-ID')
                            }
                        </span>
                    </div>

                    {/* ACTION */}
                    {isApproved && !hasSubmission && (
                        <div style={{ marginTop:10 }}>
                            <Link
                                href={route('user.submissions.create', reg.id)}
                                className="kc-btn"
                            >
                                <Upload size={12}/> Upload
                            </Link>
                        </div>
                    )}

                    {isApproved && hasSubmission && (
                        <div style={{
                            marginTop:10,
                            fontSize:11,
                            color:'#10b981'
                        }}>
                            ✓ Sudah upload karya
                        </div>
                    )}

                    {isRejected && reg.rejection_reason && (
                        <div style={{
                            marginTop:10,
                            fontSize:11,
                            color:'#ef4444'
                        }}>
                            Ditolak: {reg.rejection_reason}
                        </div>
                    )}

                </div>

                {/* RIGHT STATUS */}
                <div style={{ textAlign:'right' }}>
                    <span
                        className="kc-badge"
                        style={{
                            background:'#f0ece6',
                            color:status.color
                        }}
                    >
                        {status.label}
                    </span>
                </div>

            </div>

        </motion.div>
    );
}