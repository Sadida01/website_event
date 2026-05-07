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
  padding: 20px 0;
  border-bottom:1px solid #f0ece6;
}
.kc-item:last-child { border-bottom:none; }

.kc-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background:#1a1a1a;
  color:#fff;
  font-size:10px;
  letter-spacing:.12em;
  text-transform:uppercase;
  padding:8px 16px;
  transition:.25s;
  text-decoration: none;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
}
.kc-btn:hover {
  background:#c9a84c;
  color:#1a1a1a;
}

.kc-badge {
  font-family: 'DM Sans', sans-serif;
  font-size:10px;
  letter-spacing:.1em;
  padding:4px 10px;
  white-space: nowrap;
}

/* ── Mobile overrides ── */
@media (max-width: 640px) {

  /* Header banner */
  .kc-header {
    padding: 28px 20px !important;
  }
  .kc-header h1 {
    font-size: 28px !important;
  }

  /* Panel */
  .kc-panel-body {
    padding: 0 16px !important;
  }

  /* Item row: stack vertically on very small screens */
  .kc-item-row {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 12px !important;
  }

  /* Badge goes to top-right via separate row */
  .kc-item-badge-wrap {
    align-self: flex-start !important;
  }

  /* Meta row wraps naturally */
  .kc-meta {
    gap: 8px !important;
  }

  /* Action button full width feel */
  .kc-action {
    margin-top: 12px !important;
  }
}
`;

export default function RegistrationsIndex({ registrations }) {

    return (
        <UserLayout header="Pendaftaran Saya">
            <Head title="Pendaftaran Saya" />
            <style>{styles}</style>

            <div className="kc-sans" style={{ color:'#1a1a1a' }}>

                {/* HEADER */}
                <div
                    className="kc-header"
                    style={{
                        background:'#0e0e0e',
                        padding: '40px 40px',
                        marginBottom: 24,
                        position:'relative',
                    }}>
                    <div style={{
                        position:'absolute',
                        left:0, top:0, bottom:0,
                        width:3,
                        background:'#c9a84c'
                    }} />

                    <h1 className="kc-display" style={{ fontSize: 36, color:'#fff', lineHeight: 1.1 }}>
                        Pendaftaran <em style={{ color:'#c9a84c' }}>Saya</em>
                    </h1>
                    <p style={{ color:'#777', fontSize: 13, marginTop: 6 }}>
                        Riwayat pendaftaran kompetisi kamu.
                    </p>
                </div>

                {/* EMPTY */}
                {registrations.length === 0 && (
                    <div className="kc-panel" style={{ padding: 40, textAlign:'center' }}>
                        <div style={{ fontSize: 44, marginBottom: 12 }}>📋</div>
                        <p style={{ color:'#9a9a9a', marginBottom: 20, fontSize: 14 }}>
                            Belum ada pendaftaran.
                        </p>
                        <Link href={route('events.index')} className="kc-btn">
                            Lihat Event
                        </Link>
                    </div>
                )}

                {/* LIST */}
                {registrations.length > 0 && (
                    <div className="kc-panel">
                        <div className="kc-panel-body" style={{ padding: '0 24px' }}>
                            {registrations.map(reg => (
                                <RegistrationItem key={reg.id} reg={reg} />
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </UserLayout>
    );
}

/* ── ITEM ── */
function RegistrationItem({ reg }) {

    const isApproved = reg.status === 'approved';
    const isRejected = reg.status === 'rejected';
    const isPending  = reg.status === 'pending';
    const hasSubmission = !!reg.submission;

    const status = isApproved
        ? { label:'Disetujui', color:'#10b981', bg: '#f0fdf4', border: '#bbf7d0' }
        : isRejected
        ? { label:'Ditolak',   color:'#ef4444', bg: '#fef2f2', border: '#fecaca' }
        : { label:'Menunggu',  color:'#c9a84c', bg: '#fffbf0', border: '#fde68a' };

    return (
        <motion.div
            initial={{ opacity:0, y:10 }}
            animate={{ opacity:1, y:0 }}
            className="kc-item">

            {/* Top row: badge on right for mobile too */}
            <div
                className="kc-item-row"
                style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap: 16 }}>

                {/* LEFT */}
                <div style={{ flex:1, minWidth: 0 }}>

                    {/* Event title */}
                    <p style={{
                        fontSize: 14,
                        fontWeight: 500,
                        marginBottom: 8,
                        lineHeight: 1.4,
                        color: '#1a1a1a',
                    }}>
                        {reg.event.title}
                    </p>

                    {/* Meta */}
                    <div
                        className="kc-meta"
                        style={{
                            display:'flex',
                            flexWrap:'wrap',
                            gap: 10,
                            fontSize: 11,
                            color:'#9a9a9a',
                            alignItems: 'center',
                        }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Tag size={11}/> {reg.category.name}
                        </span>

                        {reg.team_name && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Users size={11}/> {reg.team_name}
                            </span>
                        )}

                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={11}/>
                            {new Date(reg.created_at).toLocaleDateString('id-ID', {
                                day: 'numeric', month: 'short', year: 'numeric'
                            })}
                        </span>
                    </div>

                    {/* Actions */}
                    <div className="kc-action">
                        {isApproved && !hasSubmission && (
                            <div style={{ marginTop: 12 }}>
                                <Link
                                    href={route('user.submissions.create', reg.id)}
                                    className="kc-btn">
                                    <Upload size={11}/> Upload Karya
                                </Link>
                            </div>
                        )}

                        {isApproved && hasSubmission && (
                            <div style={{
                                marginTop: 10,
                                display: 'flex', alignItems: 'center', gap: 6,
                                fontSize: 11, color:'#10b981', fontWeight: 500,
                            }}>
                                <CheckCircle2 size={12}/> Sudah upload karya
                            </div>
                        )}

                        {isRejected && reg.rejection_reason && (
                            <div style={{
                                marginTop: 10,
                                fontSize: 11,
                                color:'#ef4444',
                                lineHeight: 1.5,
                                padding: '8px 12px',
                                background: '#fef2f2',
                                borderLeft: '2px solid #ef4444',
                            }}>
                                <span style={{ fontWeight: 500 }}>Alasan:</span> {reg.rejection_reason}
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT: Status badge */}
                <div className="kc-item-badge-wrap" style={{ flexShrink: 0 }}>
                    <span
                        className="kc-badge"
                        style={{
                            background: status.bg,
                            color: status.color,
                            border: `1px solid ${status.border}`,
                            display: 'inline-block',
                        }}>
                        {status.label}
                    </span>
                </div>

            </div>
        </motion.div>
    );
}