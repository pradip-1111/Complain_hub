'use client';

import { useState, useEffect } from 'react';
import { Send, FileText, CheckCircle, AlertCircle, RefreshCw, BarChart3, ShieldCheck, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function SubmitComplaint() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [stats, setStats] = useState<any>(null);

    const [formData, setFormData] = useState({
        title: '',
        category: 'Product',
        priority: 'Medium',
        description: ''
    });

    const fetchStats = async () => {
        try {
            const res = await fetch('/api/complaints/stats');
            const data = await res.json();
            if (data.success) setStats(data.data);
        } catch (err) {
            console.error('Failed to fetch stats');
        }
    };

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        } else if (user) {
            fetchStats();
        }
    }, [user, authLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (data.success) {
                setSuccess(true);
                fetchStats();
                setFormData({ title: '', category: 'Product', priority: 'Medium', description: '' });
            } else {
                setError(data.error || 'Failed to submit complaint');
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (authLoading || !user) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <RefreshCw className="spin" size={32} color="var(--primary)" />
            </div>
        );
    }

    if (success) {
        return (
            <div className="container" style={{ textAlign: 'center', paddingTop: '10vh' }}>
                <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem' }}>
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                        <CheckCircle size={40} color="var(--success)" />
                    </div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Submission Received</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                        Your complaint has been logged in our system. Our administrators will review it and update you shortly.
                    </p>
                    <button className="btn btn-primary" onClick={() => setSuccess(false)}>
                        Submit Another Complaint
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '900px' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Support Channel</span>
                <h1 style={{ fontSize: '3.5rem', marginTop: '1rem' }}>Lodge a Complaint</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>Detailed information helps us resolve issues faster.</p>
            </div>

            {/* User Activity Summary */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '4rem'
            }}>
                <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}><BarChart3 size={20} style={{ margin: '0 auto' }} /></div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>My Total</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats?.total || 0}</div>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ color: 'var(--warning)', marginBottom: '0.5rem' }}><Clock size={20} style={{ margin: '0 auto' }} /></div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Awaiting</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats?.pending || 0}</div>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ color: 'var(--success)', marginBottom: '0.5rem' }}><ShieldCheck size={20} style={{ margin: '0 auto' }} /></div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Resolved</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stats?.resolved || 0}</div>
                </div>
            </div>

            <form className="glass-card" onSubmit={handleSubmit} style={{ padding: '3.5rem' }}>
                <div className="form-group">
                    <label htmlFor="title">Direct Title</label>
                    <input
                        type="text"
                        id="title"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Summarize the issue in a few words"
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem' }}>
                    <div className="form-group">
                        <label htmlFor="category">Service Category</label>
                        <select
                            id="category"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="Product">Product Engineering</option>
                            <option value="Service">Customer Service</option>
                            <option value="Support">Technical Support</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Urgency Level</label>
                        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem' }}>
                            {['Low', 'Medium', 'High'].map((p) => (
                                <label key={p} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.6rem',
                                    cursor: 'pointer',
                                    color: formData.priority === p ? 'var(--text)' : 'var(--text-muted)',
                                    fontWeight: formData.priority === p ? 700 : 500,
                                    transition: 'all 0.2s'
                                }}>
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={p}
                                        checked={formData.priority === p}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        style={{ width: 'auto' }}
                                    />
                                    {p}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Detailed Description</label>
                    <textarea
                        id="description"
                        rows={6}
                        required
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Please provide as much context as possible..."
                    ></textarea>
                </div>

                {error && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: '#ef4444', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }} disabled={loading}>
                    {loading ? (
                        <>
                            <RefreshCw size={20} className="spin" /> Processing...
                        </>
                    ) : (
                        <>
                            <Send size={20} /> Dispatch Complaint
                        </>
                    )}
                </button>
            </form>

            <style jsx>{`
        .spin {
          animation: spin 2s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
