'use client';

import Link from 'next/link';
import { FileText, ShieldAlert, Zap, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="container" style={{ paddingTop: '8vh' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', maxWidth: '1000px', margin: '0 auto 8rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.8rem',
          padding: '0.6rem 1.2rem',
          background: 'rgba(99, 102, 241, 0.1)',
          borderRadius: '9999px',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          marginBottom: '2.5rem',
          color: '#818cf8',
          fontSize: '0.9rem',
          fontWeight: 700
        }}>
          <Zap size={16} />
          POWERED BY NEXT.JS 15 & MONGODB
        </div>

        <h1 style={{
          fontSize: 'clamp(3rem, 8vw, 5.5rem)',
          marginBottom: '2rem',
          lineHeight: 1.1,
          background: 'linear-gradient(to bottom right, #fff 30%, #9ca3af 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.5))'
        }}>
          Enterprise-Grade <span style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Issue Resolution.</span>
        </h1>

        <p style={{
          fontSize: '1.4rem',
          color: 'var(--text-muted)',
          maxWidth: '800px',
          margin: '0 auto 4rem',
          lineHeight: 1.6
        }}>
          Automate your complaint management workflow with our high-performance platform. Engineered for clarity, speed, and total transparency.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Link href={user.role === 'admin' ? '/admin' : '/submit'} className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
              Go to Dashboard <ArrowRight size={20} />
            </Link>
          ) : (
            <>
              <Link href="/register" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                Start Now — It's Free <ArrowRight size={20} />
              </Link>
              <Link href="/login" className="btn btn-outline" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
        <div className="glass-card" style={{ padding: '3.5rem' }}>
          <div style={{ width: '60px', height: '60px', background: '#6366f1', borderRadius: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'white' }}>
            <FileText size={30} />
          </div>
          <h3>Structured Submissions</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Our smart form captures every critical detail, ensuring admins have everything they need to start resolving immediately.
          </p>
          <ul style={{ listStyle: 'none', marginTop: '2rem', display: 'grid', gap: '1rem' }}>
            {['Rich Text Details', 'Priority Matrix', 'Categorization'].map(item => (
              <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--success)" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '3.5rem' }}>
          <div style={{ width: '60px', height: '60px', background: '#a855f7', borderRadius: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'white' }}>
            <ShieldAlert size={30} />
          </div>
          <h3>Admin Control Room</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            A high-fidelity dashboard for managers to filter, prioritize, and track resolution status across the entire organization.
          </p>
          <ul style={{ listStyle: 'none', marginTop: '2rem', display: 'grid', gap: '1rem' }}>
            {['Real-time Updates', 'Bulk Deletion', 'Status Management'].map(item => (
              <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--success)" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '3.5rem' }}>
          <div style={{ width: '60px', height: '60px', background: '#ec4899', borderRadius: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'white' }}>
            <Globe size={30} />
          </div>
          <h3>Global Notifications</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Integrated with Resend for lightning-fast email alerts. Stay informed when a complaint is logged or status is changed.
          </p>
          <ul style={{ listStyle: 'none', marginTop: '2rem', display: 'grid', gap: '1rem' }}>
            {['Edge Delivery', 'HTML Templates', 'Secure Auth'].map(item => (
              <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--success)" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
