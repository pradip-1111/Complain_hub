import { AuthProvider } from '@/context/AuthContext';
import Nav from '@/components/Nav';
import './globals.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>ComplaintHub | Resolve Issues Faster</title>
        <meta name="description" content="A premium platform for managing and resolving complaints efficiently." />
      </head>
      <body>
        <AuthProvider>
          <Nav />
          <main>{children}</main>
          <footer style={{
            padding: '6rem 2rem 4rem',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            borderTop: '1px solid var(--border)',
            marginTop: '4rem',
            background: 'rgba(15, 23, 42, 0.2)'
          }}>
            <p>&copy; {new Date().getFullYear()} ComplaintHub. Engineered for Excellence.</p>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <span style={{ fontSize: '0.8rem' }}>Next.js 15</span>
              <span style={{ fontSize: '0.8rem' }}>MongoDB Atlas</span>
              <span style={{ fontSize: '0.8rem' }}>Resend</span>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
