'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://verdavest-api.test';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('admin_token');
}
function getAdmin() {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem('admin_user')); } catch { return null; }
}

// ── Icons ─────────────────────────────────────────────────────────────────────
const IconGrid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
);
const IconFile = () => (
  <svg width="16" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);
const IconUsers = () => (
  <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconClock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEdit = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconTrash = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);
const IconPlus = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

// ── Sidebar ────────────────────────────────────────────────────────────────────
function Sidebar({ active }) {
  const router = useRouter();
  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: <IconGrid />, href: '/admin/dashboard' },
    { key: 'articles',  label: 'Articles',  icon: <IconFile />, href: '/admin/articles' },
    { key: 'admins',    label: 'Admins',    icon: <IconUsers />, href: '/admin/profile' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  };

  return (
    <aside style={{
      width: 256, minHeight: '100vh', background: '#18402f',
      padding: '32px 16px', display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, zIndex: 100,
      boxShadow: '0px 25px 50px rgba(24,64,47,0.2)',
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40, padding: '0 0 0 16px' }}>
        <div style={{
          width: 40, height: 40, background: '#745b00', borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 0 0 8 0"/><path d="M12 8v4"/>
          </svg>
        </div>
        <div>
          <div style={{ color: '#faf9f4', fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>Verdavest</div>
          <div style={{ color: 'rgba(250,249,244,0.6)', fontSize: 10, fontWeight: 400 }}>Ecological Ledger</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        {navItems.map(item => (
          <Link key={item.key} href={item.href} style={{ textDecoration: 'none' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 16px', borderRadius: 4, marginBottom: 4,
              background: active === item.key ? '#2d5a27' : 'transparent',
              color: active === item.key ? '#faf9f4' : 'rgba(250,249,244,0.6)',
              cursor: 'pointer', transition: 'background 0.15s',
              fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 500,
            }}>
              {item.icon}
              {item.label}
            </div>
          </Link>
        ))}
      </nav>

      {/* Logs + Logout */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 16 }}>
        <Link href="/admin/logs" style={{ textDecoration: 'none' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 16px', borderRadius: 4,
            color: 'rgba(250,249,244,0.6)',
            fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 500,
            cursor: 'pointer',
          }}>
            <IconClock /> Logs
          </div>
        </Link>
        <div onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 16px', borderRadius: 4, marginTop: 4,
          color: 'rgba(250,249,244,0.4)',
          fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 500,
          cursor: 'pointer',
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Keluar
        </div>
      </div>
    </aside>
  );
}

// ── Topbar ─────────────────────────────────────────────────────────────────────
function Topbar({ admin }) {
  return (
    <header style={{
      position: 'fixed', top: 0, left: 256, right: 0, height: 64, zIndex: 90,
      background: 'rgba(250,249,244,0.9)', backdropFilter: 'blur(8px)',
      boxShadow: '0px 1px 2px rgba(0,0,0,0.05)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px', gap: 16,
    }}>
      <div style={{
        flex: 1, height: 36, background: '#f2f1ea', borderRadius: 12,
        display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px',
        maxWidth: 600,
      }}>
        <span style={{ color: 'rgba(0,42,27,0.4)' }}><IconSearch /></span>
        <span style={{ color: 'rgba(0,42,27,0.3)', fontSize: 14, fontFamily: 'Manrope, sans-serif' }}>Cari arsip...</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ color: '#002a1b', fontSize: 12, fontWeight: 700, fontFamily: 'Manrope, sans-serif' }}>
          {admin?.name || 'Administrator'}
        </span>
        <div style={{
          width: 36, height: 36, borderRadius: 12, background: '#745b00',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>
    </header>
  );
}

// ── Activity Item ──────────────────────────────────────────────────────────────
function ActivityItem({ item }) {
  const isGreen = item.status === 'selesai';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '24px', borderBottom: '1px solid #f2f1ea',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12, flexShrink: 0,
        background: isGreen ? 'rgba(59,105,52,0.1)' : 'rgba(116,91,0,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 18, height: 18, background: isGreen ? '#3b6934' : '#745b00', borderRadius: 2 }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ color: '#002a1b', fontSize: 16, fontWeight: 700, fontFamily: 'Manrope, sans-serif', marginBottom: 4 }}>
          {item.action}
        </div>
        <div style={{ color: '#414844', fontSize: 14, fontFamily: 'Manrope, sans-serif' }}>
          {item.description}
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ color: '#002a1b', fontSize: 12, fontWeight: 700, fontFamily: 'Manrope, sans-serif' }}>
          {item.created_at ? new Date(item.created_at).toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) : 'Baru Saja'}
        </div>
        <div style={{ color: '#414844', fontSize: 10, fontFamily: 'Manrope, sans-serif', marginTop: 4 }}>
          {item.admin?.name || 'System'}
        </div>
      </div>
    </div>
  );
}

// ── Article Row ────────────────────────────────────────────────────────────────
function ArticleRow({ article }) {
  const catColor = article.category?.color === 'amber' ? '#745b00' : '#3b6934';
  const catBg    = article.category?.color === 'amber' ? 'rgba(116,91,0,0.1)' : 'rgba(59,105,52,0.1)';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '0 24px', height: 82,
      borderBottom: '1px solid #f2f1ea', background: '#fff',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 4, background: catBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <div style={{ width: 13, height: 16, background: catColor, borderRadius: 2 }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: '#002a1b', fontSize: 16, fontWeight: 700, fontFamily: 'Manrope, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {article.title}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(27,28,25,0.7)', fontSize: 14, fontFamily: 'Manrope, sans-serif', flexShrink: 0 }}>
        <div style={{ width: 15, height: 15, background: 'rgba(27,28,25,0.7)', borderRadius: '50%' }} />
        <span>Anonim</span>
      </div>
      <div style={{ width: 120, textAlign: 'center', color: 'rgba(0,42,27,0.6)', fontSize: 14, fontFamily: 'Manrope, sans-serif', flexShrink: 0 }}>
        {article.created_at ? new Date(article.created_at).toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) : '-'}
      </div>
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        {[IconEye, IconEdit, IconTrash].map((Icon, i) => (
          <button key={i} style={{
            width: 32, height: 32, borderRadius: 4, border: 'none',
            background: 'transparent', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: 'rgba(0,42,27,0.4)',
          }}>
            <Icon />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const adminData = getAdmin();
    if (!token) { router.push('/admin/login'); return; }
    setAdmin(adminData);

    fetch(`${API}/api/admin/dashboard`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    })
      .then(r => { if (r.status === 401) { router.push('/admin/login'); } return r.json(); })
      .then(d => setData(d))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Manrope', sans-serif; background: #faf9f4; }
        a { text-decoration: none; }
        button { font-family: 'Manrope', sans-serif; }
        .section-card { background: #fff; border-radius: 8px; box-shadow: 0px 1px 2px rgba(0,0,0,0.05); overflow: hidden; margin-bottom: 24px; }
        .section-header { display: flex; align-items: center; justify-content: space-between; padding: 0 0 16px; }
        .section-title { color: #002a1b; font-size: 24px; font-weight: 800; }
        .section-link  { color: #002a1b; font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: underline; }
        .fab { width: 56px; height: 56px; background: #745b00; border-radius: 12px; display: flex; align-items: center; justify-content: center; position: fixed; bottom: 32px; right: 32px; cursor: pointer; box-shadow: 0 8px 24px rgba(116,91,0,0.35); border: none; color: white; z-index: 200; }
        .skeleton { background: linear-gradient(90deg, #f0ede4 25%, #e8e4db 50%, #f0ede4 75%); background-size: 200% 100%; animation: shimmer 1.2s infinite; border-radius: 6px; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
      `}</style>

      <Sidebar active="dashboard" />
      <Topbar admin={admin} />

      <main style={{ marginLeft: 256, paddingTop: 64 }}>
        <div style={{ padding: '48px 48px 48px' }}>
          {/* Page title */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ color: '#745b00', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
              Ringkasan Ekosistem
            </div>
            <h1 style={{ color: '#002a1b', fontSize: 48, fontWeight: 800, lineHeight: 1 }}>
              Dashboard Admin
            </h1>
          </div>

          {loading ? (
            <div>
              <div className="skeleton" style={{ height: 200, marginBottom: 24 }} />
              <div className="skeleton" style={{ height: 280 }} />
            </div>
          ) : (
            <>
              {/* Aktivitas Terkini */}
              <div className="section-header">
                <span className="section-title">Aktivitas Terkini</span>
                <Link href="/admin/logs" prefetch={false} className="section-link">Lihat Semua</Link>
              </div>
              <div className="section-card" style={{ marginBottom: 40 }}>
                {data?.recent_activity?.length > 0 ? (
                  data.recent_activity.slice(0, 2).map((item, i) => (
                    <ActivityItem key={i} item={item} />
                  ))
                ) : (
                  <div style={{ padding: 32, textAlign: 'center', color: 'rgba(0,42,27,0.4)', fontSize: 14 }}>
                    Belum ada aktivitas
                  </div>
                )}
              </div>

              {/* Artikel Terbaru */}
              <div className="section-header">
                <span className="section-title">Artikel Terbaru</span>
                <Link href="/admin/articles" prefetch={false} className="section-link">Lihat Semua</Link>
              </div>
              <div className="section-card">
                {data?.latest_articles?.length > 0 ? (
                  data.latest_articles.map((article, i) => (
                    <ArticleRow key={i} article={article} />
                  ))
                ) : (
                  <div style={{ padding: 32, textAlign: 'center', color: 'rgba(0,42,27,0.4)', fontSize: 14 }}>
                    Belum ada artikel
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* FAB tambah */}
      <button className="fab" onClick={() => router.push('/admin/articles/create')}>
        <IconPlus />
      </button>
    </>
  );
}
