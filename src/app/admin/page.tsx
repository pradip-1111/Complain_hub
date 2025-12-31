'use client';

import { useState, useEffect } from 'react';
import { Trash2, Filter, RefreshCw, ChevronDown, CheckCircle2, Clock, AlertCircle, Eye, X, BarChart3, Users, Zap, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface Complaint {
    _id: string;
    title: string;
    category: string;
    priority: string;
    status: string;
    dateSubmitted: string;
    description: string;
}

export default function AdminDashboard() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
    const [updating, setUpdating] = useState<string | null>(null);
    const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        if (!authLoading && (!user || user.role !== 'admin')) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    const fetchStats = async () => {
        try {
            const res = await fetch('/api/complaints/stats');
            const data = await res.json();
            if (data.success) setStats(data.data);
        } catch (err) {
            console.error('Failed to fetch stats');
        }
    };

    const fetchComplaints = async () => {
        setLoading(true);
        fetchStats();
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await fetch(`/api/complaints?${query}`);
            const data = await res.json();
            if (data.success) {
                setComplaints(data.data);
            }
        } catch (err) {
            console.error('Failed to fetch complaints');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.role === 'admin') {
            fetchComplaints();
        }
    }, [filters, user]);

    const handleStatusChange = async (id: string, newStatus: string) => {
        setUpdating(id);
        try {
            const res = await fetch(`/api/complaints/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            const data = await res.json();
            if (data.success) {
                setComplaints(complaints.map(c => c._id === id ? { ...c, status: newStatus } : c));
                if (selectedComplaint?._id === id) {
                    setSelectedComplaint({ ...selectedComplaint, status: newStatus });
                }
            } else {
                alert(data.error || 'Failed to update status');
            }
        } catch (err) {
            console.error('Failed to update status');
            alert('An error occurred while updating status.');
        } finally {
            setUpdating(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this complaint? This action cannot be undone.')) return;

        try {
            const res = await fetch(`/api/complaints/${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                setComplaints(complaints.filter(c => c._id !== id));
                if (selectedComplaint?._id === id) setSelectedComplaint(null);
            }
        } catch (err) {
            console.error('Failed to delete complaint');
        }
    };

    if (authLoading || !user || user.role !== 'admin') {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <RefreshCw className="spin" size={32} color="var(--primary)" />
            </div>
        );
    }

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                <div>
                    <span style={{ color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Management Console</span>
                    <h1 style={{ fontSize: '3rem' }}>Admin Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Resolution statistics and active complaint monitoring.</p>
                </div>
                <button className="btn btn-outline" onClick={fetchComplaints} disabled={loading}>
                    <RefreshCw size={18} className={loading ? 'spin' : ''} /> Refresh Data
                </button>
            </div>

            {/* Metrics Grid */}
            <div className="stats-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
            }}>
                <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '1rem', borderRadius: '1rem', color: 'var(--primary)' }}>
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total Cases</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats?.total || 0}</div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '1rem', borderRadius: '1rem', color: 'var(--warning)' }}>
                        <Clock size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pending</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats?.pending || 0}</div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '1rem', borderRadius: '1rem', color: 'var(--success)' }}>
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Resolved</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats?.resolved || 0}</div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ background: 'rgba(239, 68, 68, 0.15)', padding: '1rem', borderRadius: '1rem', color: 'var(--danger)' }}>
                        <Zap size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>High Priority</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats?.highPriority || 0}</div>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem 2rem', marginBottom: '2.5rem', display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Filter size={18} color="var(--primary)" />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>FILTER STATUS</span>
                    <select
                        className="status-select"
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>PRIORITY</span>
                    <select
                        className="status-select"
                        value={filters.priority}
                        onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                    >
                        <option value="All">All Priorities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
            </div>

            <div className="table-container glass-card">
                <table>
                    <thead>
                        <tr>
                            <th>Complaint Details</th>
                            <th>Category</th>
                            <th>Priority</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.length === 0 && !loading ? (
                            <tr>
                                <td colSpan={6} style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>
                                    <Clock size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                                    <p>No complaints found matching current filters.</p>
                                </td>
                            </tr>
                        ) : complaints.map((c) => (
                            <tr key={c._id} style={{ transition: 'background 0.2s ease' }} className="hover-row">
                                <td style={{ maxWidth: '300px' }}>
                                    <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.25rem' }}>{c.title}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {c.description}
                                    </div>
                                </td>
                                <td>
                                    <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{c.category}</span>
                                </td>
                                <td>
                                    <span className={`badge badge-${c.priority.toLowerCase()}`}>
                                        {c.priority}
                                    </span>
                                </td>
                                <td>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{new Date(c.dateSubmitted).toLocaleDateString()}</div>
                                    <div style={{ fontSize: '0.75rem', opacity: 0.5 }}>{new Date(c.dateSubmitted).toLocaleTimeString()}</div>
                                </td>
                                <td>
                                    <select
                                        className={`status-select status-${c.status.replace(' ', '-')}`}
                                        value={c.status}
                                        disabled={updating === c._id}
                                        onChange={(e) => handleStatusChange(c._id, e.target.value)}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                    </select>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => setSelectedComplaint(c)}>
                                            <Eye size={16} />
                                        </button>
                                        <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger)' }} onClick={() => handleDelete(c._id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedComplaint && (
                <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
                    <div className="glass-card modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px', width: '90%', padding: '3rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                            <div>
                                <span className={`badge badge-${selectedComplaint.priority.toLowerCase()}`} style={{ marginBottom: '1rem' }}>
                                    {selectedComplaint.priority} Priority
                                </span>
                                <h2 style={{ fontSize: '2.5rem' }}>{selectedComplaint.title}</h2>
                            </div>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => setSelectedComplaint(null)}>
                                <X size={24} />
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 700 }}>CATEGORY</label>
                                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{selectedComplaint.category}</div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 700 }}>SUBMITTED ON</label>
                                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{new Date(selectedComplaint.dateSubmitted).toLocaleString()}</div>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 700 }}>DESCRIPTION</label>
                            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                                {selectedComplaint.description}
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>UPDATE STATUS</span>
                                <select
                                    className={`status-select status-${selectedComplaint.status.replace(' ', '-')}`}
                                    value={selectedComplaint.status}
                                    onChange={(e) => handleStatusChange(selectedComplaint._id, e.target.value)}
                                    style={{ fontSize: '1rem', padding: '0.75rem 1.5rem' }}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>
                            <button className="btn btn-primary" onClick={() => setSelectedComplaint(null)}>Done</button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .hover-row:hover {
          background: rgba(255, 255, 255, 0.02);
        }
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
        </div>
    );
}
