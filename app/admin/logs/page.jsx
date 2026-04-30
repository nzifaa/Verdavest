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

// ── Icons ──────────────────────────────────────────────────
const IconGrid  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>;
const IconFile  = () => <svg width="16" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconUsers = () => <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconClock = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconSearch= () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconFilter= () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
const IconDownload = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconChevLeft  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>;
const IconChevRight = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;

// ── Status Badge ───────────────────────────────────────────
const statusMap = {
  selesai:  { bg: 'rgba(185,238,171,1)',           color: 'rgba(63,109,56,1)',  label: 'SELESAI'  },
  penting:  { bg: 'rgba(199,168,78,0.2)',           color: 'rgba(79,61,0,1)',   label: 'PENTING'  },
  terhapus: { bg: 'rgba(255,218,214,1)',             color: 'rgba(147,0,10,1)', label: 'TERHAPUS' },
};

function StatusBadge({ status }) {
  const s = statusMap[status] || statusMap.selesai;
  return (
    <span style={{
      background: s.bg, color: s.color,
      padding: '4px 12px', borderRadius: 4,
      fontSize: 11, fontWeight: 800,
      fontFamily: 'Manrope, sans-serif',
      letterSpacing: '0.06em', whiteSpace: 'nowrap',
    }}>
      {s.label}
    </span>
  );
}

// ── Sidebar ────────────────────────────────────────────────
function Sidebar({ active }) {
  const router = useRouter();
  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: <IconGrid />,  href: '/admin/dashboard' },
    { key: 'articles',  label: 'Articles',  icon: <IconFile />,  href: '/admin/articles'  },
    { key: 'admins',    label: 'Admins',    icon: <IconUsers />, href: '/admin/profile'    },
  ];
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    document.cookie = 'admin_token=; max-age=0; path=/';
    router.push('/admin/login');
  };
  return (
    <aside style={{ width:256, minHeight:'100vh', background:'#18402f', padding:'32px 16px', display:'flex', flexDirection:'column', position:'fixed', top:0, left:0, zIndex:100, boxShadow:'0 25px 50px rgba(24,64,47,0.2)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:40, padding:'0 0 0 16px' }}>
        <div style={{ width:40, height:40, background:'#745b00', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 0 0 8 0"/><path d="M12 8v4"/></svg>
        </div>
        <div>
          <div style={{ color:'#faf9f4', fontSize:20, fontWeight:800, lineHeight:1.2 }}>Verdavest</div>
          <div style={{ color:'rgba(250,249,244,0.6)', fontSize:10 }}>Ecological Ledger</div>
        </div>
      </div>
      <nav style={{ flex:1 }}>
        {navItems.map(item => (
          <Link key={item.key} href={item.href} style={{ textDecoration:'none' }}>
            <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', borderRadius:4, marginBottom:4, background: active===item.key ? '#2d5a27' : 'transparent', color: active===item.key ? '#faf9f4' : 'rgba(250,249,244,0.6)', cursor:'pointer', fontFamily:'Manrope, sans-serif', fontSize:14, fontWeight:500 }}>
              {item.icon}{item.label}
            </div>
          </Link>
        ))}
      </nav>
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:16 }}>
        <Link href="/admin/logs" prefetch={false} style={{ textDecoration:'none' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', borderRadius:4, background: active==='logs' ? '#2d5a27' : 'transparent', color: active==='logs' ? '#faf9f4' : 'rgba(250,249,244,0.6)', fontFamily:'Manrope, sans-serif', fontSize:14, fontWeight:500, cursor:'pointer' }}>
            <IconClock /> Logs
          </div>
        </Link>
        <div onClick={handleLogout} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', borderRadius:4, marginTop:4, color:'rgba(250,249,244,0.4)', fontFamily:'Manrope, sans-serif', fontSize:14, fontWeight:500, cursor:'pointer' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Keluar
        </div>
      </div>
    </aside>
  );
}

// ── Topbar ─────────────────────────────────────────────────
function Topbar({ admin }) {
  return (
    <header style={{ position:'fixed', top:0, left:256, right:0, height:64, zIndex:90, background:'rgba(250,249,244,0.9)', backdropFilter:'blur(8px)', boxShadow:'0 1px 2px rgba(0,0,0,0.05)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 32px', gap:16 }}>
      <div style={{ flex:1, height:36, background:'#f2f1ea', borderRadius:12, display:'flex', alignItems:'center', gap:10, padding:'0 16px', maxWidth:600 }}>
        <span style={{ color:'rgba(0,42,27,0.4)' }}><IconSearch /></span>
        <span style={{ color:'rgba(0,42,27,0.3)', fontSize:14, fontFamily:'Manrope, sans-serif' }}>Cari arsip...</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <span style={{ color:'#002a1b', fontSize:12, fontWeight:700, fontFamily:'Manrope, sans-serif' }}>{admin?.name || 'Administrator'}</span>
        <div style={{ width:36, height:36, borderRadius:12, background:'#745b00', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
      </div>
    </header>
  );
}

// ── Log Row ────────────────────────────────────────────────
function LogRow({ log }) {
  const date = log.created_at ? new Date(log.created_at) : null;
  const dateStr = date ? date.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) : '-';
  const timeStr = date ? date.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' }) + ' WIB' : '-';

  const iconBg = log.status === 'selesai' ? 'rgba(59,105,52,0.1)' : log.status === 'terhapus' ? 'rgba(220,50,50,0.1)' : 'rgba(116,91,0,0.1)';
  const iconColor = log.status === 'selesai' ? '#3b6934' : log.status === 'terhapus' ? '#dc3232' : '#745b00';

  return (
    <div style={{ display:'flex', alignItems:'center', gap:16, padding:'20px 24px', borderBottom:'1px solid #f2f1ea', background:'#fff' }}>
      {/* Icon */}
      <div style={{ width:40, height:40, borderRadius:4, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <div style={{ width:13, height:16, background:iconColor, borderRadius:2 }} />
      </div>

      {/* Action + desc */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ color:'#002a1b', fontSize:15, fontWeight:700, fontFamily:'Manrope, sans-serif', marginBottom:3 }}>
          {log.action}
        </div>
        <div style={{ color:'#414844', fontSize:13, fontFamily:'Manrope, sans-serif', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
          {log.description}
        </div>
      </div>

      {/* Time */}
      <div style={{ textAlign:'right', flexShrink:0, minWidth:100 }}>
        <div style={{ color:'#002a1b', fontSize:13, fontWeight:600, fontFamily:'Manrope, sans-serif' }}>{dateStr}</div>
        <div style={{ color:'rgba(0,42,27,0.5)', fontSize:11, fontFamily:'Manrope, sans-serif', marginTop:3 }}>{timeStr}</div>
      </div>

      {/* Badge */}
      <div style={{ flexShrink:0, minWidth:90, textAlign:'right' }}>
        <StatusBadge status={log.status} />
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────
export default function LogsPage() {
  const router = useRouter();
  const [admin, setAdmin]   = useState(null);
  const [logs, setLogs]     = useState([]);
  const [meta, setMeta]     = useState(null);
  const [page, setPage]     = useState(1);
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) { router.push('/admin/login'); return; }
    setAdmin(getAdmin());
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [page, filter]);

  const fetchLogs = async () => {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ page });
      if (filter) params.append('status', filter);
      if (search) params.append('search', search);

      const res = await fetch(`${API}/api/admin/logs?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) { router.push('/admin/login'); return; }
      const data = await res.json();
      setLogs(data.data || []);
      setMeta(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleExport = async () => {
    const token = getToken();
    const res = await fetch(`${API}/api/admin/logs/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `verdavest-logs-${Date.now()}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  const totalPages = meta?.last_page || 1;
  const from = meta?.from || 0;
  const to   = meta?.to   || 0;
  const total = meta?.total || 0;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'Manrope',sans-serif; background:#faf9f4; }
        a { text-decoration:none; }
        .skeleton { background:linear-gradient(90deg,#f0ede4 25%,#e8e4db 50%,#f0ede4 75%); background-size:200% 100%; animation:shimmer 1.2s infinite; border-radius:6px; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .log-row-hover:hover { background:#faf9f4 !important; }
        .page-btn { width:32px; height:32px; border-radius:4px; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; font-family:'Manrope',sans-serif; font-size:13px; font-weight:600; transition:background 0.15s; }
      `}</style>

      <Sidebar active="logs" />
      <Topbar admin={admin} />

      <main style={{ marginLeft:256, paddingTop:64 }}>
        <div style={{ padding:'48px 48px' }}>

          {/* Header */}
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:40 }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                <div style={{ width:3, height:14, background:'#745b00', borderRadius:2 }} />
                <span style={{ color:'#745b00', fontSize:12, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase' }}>
                  Archival Records
                </span>
              </div>
              <h1 style={{ color:'#002a1b', fontSize:48, fontWeight:800, lineHeight:1 }}>
                Riwayat Aktivitas
              </h1>
            </div>

            {/* Buttons */}
            <div style={{ display:'flex', gap:12 }}>
              {/* Filter */}
              <div style={{ position:'relative' }}>
                <select
                  value={filter}
                  onChange={e => { setFilter(e.target.value); setPage(1); }}
                  style={{
                    appearance:'none', padding:'10px 36px 10px 14px',
                    background:'#e9e8e3', border:'none', borderRadius:6,
                    fontFamily:'Manrope, sans-serif', fontSize:14, fontWeight:700,
                    color:'#002a1b', cursor:'pointer', outline:'none',
                  }}
                >
                  <option value="">Semua Status</option>
                  <option value="selesai">Selesai</option>
                  <option value="penting">Penting</option>
                  <option value="terhapus">Terhapus</option>
                </select>
                <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', pointerEvents:'none', color:'#002a1b' }}>
                  <IconFilter />
                </span>
              </div>

              {/* Export */}
              <button onClick={handleExport} style={{
                display:'flex', alignItems:'center', gap:8,
                padding:'10px 18px', background:'#18402f', border:'none',
                borderRadius:6, fontFamily:'Manrope, sans-serif', fontSize:14,
                fontWeight:700, color:'#faf9f4', cursor:'pointer',
              }}>
                <IconDownload /> Ekspor Log
              </button>
            </div>
          </div>

          {/* Table */}
          <div style={{ background:'#fff', borderRadius:16, overflow:'hidden', boxShadow:'0 1px 2px rgba(0,0,0,0.05)' }}>
            {/* Table header */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 140px 120px', padding:'12px 24px', background:'#f5f4ef', borderBottom:'1px solid #eee' }}>
              {['AKSI', 'WAKTU', 'STATUS'].map(h => (
                <span key={h} style={{ color:'#414844', fontSize:11, fontWeight:800, letterSpacing:'0.08em', fontFamily:'Manrope, sans-serif' }}>{h}</span>
              ))}
            </div>

            {/* Rows */}
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={{ padding:'20px 24px', borderBottom:'1px solid #f2f1ea', display:'flex', gap:16, alignItems:'center' }}>
                  <div className="skeleton" style={{ width:40, height:40, borderRadius:4, flexShrink:0 }} />
                  <div style={{ flex:1 }}>
                    <div className="skeleton" style={{ height:14, width:'40%', marginBottom:8 }} />
                    <div className="skeleton" style={{ height:12, width:'60%' }} />
                  </div>
                  <div className="skeleton" style={{ width:80, height:14 }} />
                  <div className="skeleton" style={{ width:70, height:22, borderRadius:4 }} />
                </div>
              ))
            ) : logs.length > 0 ? (
              logs.map((log, i) => <LogRow key={i} log={log} />)
            ) : (
              <div style={{ padding:48, textAlign:'center', color:'rgba(0,42,27,0.4)', fontSize:14 }}>
                Belum ada riwayat aktivitas
              </div>
            )}

            {/* Pagination */}
            {!loading && logs.length > 0 && (
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 24px', borderTop:'1px solid #f2f1ea' }}>
                <span style={{ color:'rgba(0,42,27,0.5)', fontSize:12, fontFamily:'Manrope, sans-serif', fontWeight:600, letterSpacing:'0.05em' }}>
                  MENAMPILKAN {from}-{to} DARI {total.toLocaleString('id-ID')} CATATAN
                </span>
                <div style={{ display:'flex', gap:4, alignItems:'center' }}>
                  <button className="page-btn" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}
                    style={{ background: page===1 ? '#f2f1ea' : '#e9e8e3', color:'#002a1b', opacity: page===1 ? 0.4 : 1 }}>
                    <IconChevLeft />
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                    <button key={p} className="page-btn" onClick={() => setPage(p)}
                      style={{ background: page===p ? '#18402f' : '#f2f1ea', color: page===p ? '#faf9f4' : '#002a1b', fontWeight: page===p ? 700 : 500 }}>
                      {p}
                    </button>
                  ))}
                  <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}
                    style={{ background: page===totalPages ? '#f2f1ea' : '#e9e8e3', color:'#002a1b', opacity: page===totalPages ? 0.4 : 1 }}>
                    <IconChevRight />
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </>
  );
}
