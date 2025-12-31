'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { LogOut, User, LayoutDashboard, FileText } from 'lucide-react';

export default function Nav() {
    const { user, logout } = useAuth();

    return (
        <nav style={{
            padding: '1.25rem 2.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backdropFilter: 'blur(16px)',
            background: 'rgba(15, 23, 42, 0.4)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            transition: 'all 0.3s ease'
        }}>
            <Link href="/" style={{ fontSize: '1.75rem', fontWeight: 900, color: '#818cf8', letterSpacing: '-0.04em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ padding: '0.5rem', background: '#6366f1', borderRadius: '0.75rem', color: 'white' }}>
                    <FileText size={20} />
                </div>
                ComplaintHub
            </Link>

            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                {user ? (
                    <>
                        {user.role === 'admin' ? (
                            <Link href="/admin" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
                                <LayoutDashboard size={18} /> Admin Dashboard
                            </Link>
                        ) : (
                            <Link href="/submit" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
                                <FileText size={18} /> Submit Complaint
                            </Link>
                        )}

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--border)' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <User size={16} /> {user.name}
                            </span>
                            <button onClick={logout} className="btn-logout" style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#ef4444',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontWeight: 600
                            }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <Link href="/login" style={{ fontWeight: 600, color: 'var(--text)' }}>Login</Link>
                        <Link href="/register" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>Get Started</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
