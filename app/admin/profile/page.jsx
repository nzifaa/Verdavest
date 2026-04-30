'use client';

import { useEffect, useState, useRef } from 'react';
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

const IconGrid   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>;
const IconFile   = () => <svg width="16" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconUsers  = () => <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconClock  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconSearch = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconEdit2  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const IconTrash  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>;
const IconEye    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconEyeOff = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
const IconLock   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const IconUser2  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconSave   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;

function Sidebar({ active }) {
  const router = useRouter();
  const navItems = [
    { key:'dashboard', label:'Dashboard', icon:<IconGrid />,  href:'/admin/dashboard' },
    { key:'articles',  label:'Articles',  icon:<IconFile />,  href:'/admin/articles'  },
    { key:'admins',    label:'Admins',    icon:<IconUsers />, href:'/admin/profile'    },
  ];
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    document.cookie = 'admin_token=; max-age=0; path=/';
    router.push('/admin/login');
  };
  return (
    <aside style={{width:256,minHeight:'100vh',background:'#18402f',padding:'32px 16px',display:'flex',flexDirection:'column',position:'fixed',top:0,left:0,zIndex:100}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:40,padding:'0 0 0 16px'}}>
        <div style={{width:40,height:40,background:'#745b00',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 0 0 8 0"/><path d="M12 8v4"/></svg>
        </div>
        <div>
          <div style={{color:'#faf9f4',fontSize:20,fontWeight:800,lineHeight:1.2}}>Verdavest</div>
          <div style={{color:'rgba(250,249,244,0.6)',fontSize:10}}>Ecological Ledger</div>
        </div>
      </div>
      <nav style={{flex:1}}>
        {navItems.map(item => (
          <Link key={item.key} href={item.href} prefetch={false} style={{textDecoration:'none'}}>
            <div style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',borderRadius:4,marginBottom:4,background:active===item.key?'#2d5a27':'transparent',color:active===item.key?'#faf9f4':'rgba(250,249,244,0.6)',cursor:'pointer',fontFamily:'Manrope,sans-serif',fontSize:14,fontWeight:500}}>
              {item.icon}{item.label}
            </div>
          </Link>
        ))}
      </nav>
      <div style={{borderTop:'1px solid rgba(255,255,255,0.08)',paddingTop:16}}>
        <Link href="/admin/logs" prefetch={false} style={{textDecoration:'none'}}>
          <div style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',borderRadius:4,color:'rgba(250,249,244,0.6)',fontFamily:'Manrope,sans-serif',fontSize:14,fontWeight:500,cursor:'pointer'}}>
            <IconClock/> Logs
          </div>
        </Link>
        <div onClick={handleLogout} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',marginTop:4,color:'rgba(250,249,244,0.4)',fontFamily:'Manrope,sans-serif',fontSize:14,fontWeight:500,cursor:'pointer'}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Keluar
        </div>
      </div>
    </aside>
  );
}

function Topbar({ admin }) {
  return (
    <header style={{position:'fixed',top:0,left:256,right:0,height:64,zIndex:90,background:'rgba(250,249,244,0.9)',backdropFilter:'blur(8px)',boxShadow:'0 1px 2px rgba(0,0,0,0.05)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px'}}>
      <div style={{flex:1,height:36,background:'#f2f1ea',borderRadius:12,display:'flex',alignItems:'center',gap:10,padding:'0 16px',maxWidth:600}}>
        <span style={{color:'rgba(0,42,27,0.4)'}}><IconSearch/></span>
        <span style={{color:'rgba(0,42,27,0.3)',fontSize:14,fontFamily:'Manrope,sans-serif'}}>Cari arsip...</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <span style={{color:'#002a1b',fontSize:12,fontWeight:700,fontFamily:'Manrope,sans-serif'}}>{admin?.name||'Administrator'}</span>
        <Link href="/admin/profile" prefetch={false} style={{width:36,height:36,borderRadius:12,background:'#745b00',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </Link>
      </div>
    </header>
  );
}

function PasswordInput({ placeholder, value, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{position:'relative'}}>
      <input
        type={show?'text':'password'}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{width:'100%',height:52,background:'rgba(239,238,233,0.5)',border:'none',borderRadius:4,padding:'0 48px 0 16px',fontFamily:'Manrope,sans-serif',fontSize:15,fontWeight:500,color:'#002a1b',outline:'none'}}
        onFocus={e=>e.target.style.boxShadow='0 0 0 2px rgba(0,42,27,0.15)'}
        onBlur={e=>e.target.style.boxShadow='none'}
      />
      <button type="button" onClick={()=>setShow(!show)} style={{position:'absolute',right:14,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'rgba(0,42,27,0.4)',display:'flex',padding:0}}>
        {show?<IconEyeOff/>:<IconEye/>}
      </button>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{marginBottom:20}}>
      <label style={{display:'block',fontSize:11,fontWeight:800,color:'rgba(0,42,27,0.6)',letterSpacing:'0.08em',textTransform:'uppercase',fontFamily:'Manrope,sans-serif',marginBottom:8}}>{label}</label>
      {children}
      {hint && <p style={{margin:'6px 0 0',fontSize:11,color:'rgba(0,42,27,0.4)',fontFamily:'Manrope,sans-serif'}}>{hint}</p>}
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const fileRef = useRef();
  const [admin, setAdmin] = useState(null);
  const [form, setForm] = useState({ name:'', email:'' });
  const [passwords, setPasswords] = useState({ current:'', new_password:'', confirm:'' });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) { router.push('/admin/login'); return; }
    const a = getAdmin();
    if (a) { setAdmin(a); setForm({ name:a.name||'', email:a.email||'' }); }
    fetch(`${API}/api/admin/profile`, { headers:{ Authorization:`Bearer ${token}` } })
      .then(r=>r.json()).then(data=>{
        setAdmin(data);
        setForm({ name:data.name||'', email:data.email||'' });
        if (data.avatar) setAvatarPreview(data.avatar);
      }).catch(console.error);
  }, []);

  const showToast = (msg, type='success') => {
    setToast({ msg, type });
    setTimeout(()=>setToast(null), 3000);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const token = getToken();
    setSaving(true);
    try {
      if (avatarFile) {
        const fd = new FormData();
        fd.append('avatar', avatarFile);
        await fetch(`${API}/api/admin/profile/avatar`, { method:'POST', headers:{ Authorization:`Bearer ${token}` }, body:fd });
      }
      const body = { name:form.name, email:form.email };
      if (passwords.new_password) {
        if (passwords.new_password !== passwords.confirm) { showToast('Konfirmasi kata sandi tidak cocok.','error'); setSaving(false); return; }
        body.password = passwords.new_password;
        body.password_confirmation = passwords.confirm;
      }
      const res = await fetch(`${API}/api/admin/profile`, { method:'PUT', headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'application/json' }, body:JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) { showToast(data.message||'Gagal menyimpan.','error'); return; }
      const updated = { ...admin, name:data.name, email:data.email };
      localStorage.setItem('admin_user', JSON.stringify(updated));
      setAdmin(updated);
      setPasswords({ current:'', new_password:'', confirm:'' });
      showToast('Profil berhasil disimpan!');
    } catch { showToast('Gagal terhubung ke server.','error'); }
    finally { setSaving(false); }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Manrope',sans-serif;background:#faf9f4}
        a{text-decoration:none}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes slideIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      <Sidebar active="admins"/>
      <Topbar admin={admin}/>

      {toast && (
        <div style={{position:'fixed',top:80,right:32,zIndex:999,background:toast.type==='error'?'#dc2626':'#2d5a27',color:'#fff',padding:'12px 20px',borderRadius:8,fontFamily:'Manrope,sans-serif',fontSize:14,fontWeight:600,boxShadow:'0 4px 20px rgba(0,0,0,0.15)',animation:'slideIn 0.2s ease'}}>
          {toast.msg}
        </div>
      )}

      <main style={{marginLeft:256,paddingTop:64}}>
        <div style={{padding:'48px'}}>
          <div style={{marginBottom:40}}>
            <div style={{color:'#745b00',fontSize:12,fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:8}}>Pengaturan Akun</div>
            <h1 style={{color:'#002a1b',fontSize:48,fontWeight:800,lineHeight:1}}>Profil Admin</h1>
          </div>

          <form onSubmit={handleSave}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,marginBottom:32}}>

              {/* Informasi Pribadi */}
              <div style={{background:'#fff',borderRadius:12,padding:32,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:28}}>
                  <span style={{color:'#745b00'}}><IconUser2/></span>
                  <span style={{color:'rgba(0,42,27,0.7)',fontSize:11,fontWeight:800,letterSpacing:'0.1em',textTransform:'uppercase',fontFamily:'Manrope,sans-serif'}}>Informasi Pribadi</span>
                </div>

                {/* Avatar */}
                <div style={{display:'flex',gap:20,marginBottom:32,alignItems:'flex-start'}}>
                  <div style={{width:96,height:96,borderRadius:12,overflow:'hidden',flexShrink:0,background:'rgba(0,42,27,0.08)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                    {avatarPreview
                      ? <img src={avatarPreview} alt="Avatar" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                      : <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(0,42,27,0.3)" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    }
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:8}}>
                    <button type="button" onClick={()=>fileRef.current?.click()} style={{display:'flex',alignItems:'center',gap:8,padding:'12px 20px',background:'#18402f',border:'none',borderRadius:6,color:'#faf9f4',fontSize:14,fontWeight:700,fontFamily:'Manrope,sans-serif',cursor:'pointer'}}>
                      <IconEdit2/> Ubah Foto Profil
                    </button>
                    <button type="button" onClick={()=>{setAvatarFile(null);setAvatarPreview(null);}} style={{display:'flex',alignItems:'center',gap:8,padding:'12px 20px',background:'transparent',border:'1.5px solid #dc2626',borderRadius:6,color:'#dc2626',fontSize:14,fontWeight:700,fontFamily:'Manrope,sans-serif',cursor:'pointer'}}>
                      <IconTrash/> Hapus
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={e=>{const f=e.target.files[0];if(f){setAvatarFile(f);setAvatarPreview(URL.createObjectURL(f));}}}/>
                  </div>
                </div>

                <Field label="Nama Panggilan">
                  <div style={{position:'relative'}}>
                    <span style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'rgba(0,42,27,0.4)',display:'flex'}}><IconUser2/></span>
                    <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama panggilan"
                      style={{width:'100%',height:52,background:'rgba(239,238,233,0.5)',border:'none',borderRadius:4,padding:'0 16px 0 40px',fontFamily:'Manrope,sans-serif',fontSize:15,fontWeight:500,color:'#002a1b',outline:'none'}}
                      onFocus={e=>e.target.style.boxShadow='0 0 0 2px rgba(0,42,27,0.15)'} onBlur={e=>e.target.style.boxShadow='none'}/>
                  </div>
                </Field>

                <Field label="Email">
                  <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email"
                    style={{width:'100%',height:52,background:'rgba(239,238,233,0.5)',border:'none',borderRadius:4,padding:'0 16px',fontFamily:'Manrope,sans-serif',fontSize:15,fontWeight:500,color:'#002a1b',outline:'none'}}
                    onFocus={e=>e.target.style.boxShadow='0 0 0 2px rgba(0,42,27,0.15)'} onBlur={e=>e.target.style.boxShadow='none'}/>
                </Field>
              </div>

              {/* Keamanan Akun */}
              <div style={{background:'#fff',borderRadius:12,padding:32,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:28}}>
                  <span style={{color:'#745b00'}}><IconLock/></span>
                  <span style={{color:'rgba(0,42,27,0.7)',fontSize:11,fontWeight:800,letterSpacing:'0.1em',textTransform:'uppercase',fontFamily:'Manrope,sans-serif'}}>Keamanan Akun</span>
                </div>

                <Field label="Kata Sandi Saat Ini">
                  <PasswordInput placeholder="••••••••••••" value={passwords.current} onChange={e=>setPasswords({...passwords,current:e.target.value})}/>
                </Field>
                <Field label="Kata Sandi Baru" hint="Minimal 12 karakter dengan kombinasi simbol.">
                  <PasswordInput placeholder="Kata sandi baru" value={passwords.new_password} onChange={e=>setPasswords({...passwords,new_password:e.target.value})}/>
                </Field>
                <Field label="Konfirmasi Kata Sandi Baru">
                  <PasswordInput placeholder="Ulangi kata sandi baru" value={passwords.confirm} onChange={e=>setPasswords({...passwords,confirm:e.target.value})}/>
                </Field>

                <div style={{marginTop:16,padding:16,background:'rgba(116,91,0,0.06)',borderRadius:8,borderLeft:'3px solid #745b00'}}>
                  <p style={{fontSize:12,color:'rgba(0,42,27,0.6)',fontFamily:'Manrope,sans-serif',lineHeight:1.6}}>Biarkan kosong jika tidak ingin mengubah kata sandi.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{display:'flex',justifyContent:'flex-end',gap:16}}>
              <button type="button" onClick={()=>router.push('/admin/dashboard')} style={{padding:'0 32px',height:52,background:'transparent',border:'none',fontFamily:'Manrope,sans-serif',fontSize:15,fontWeight:700,color:'rgba(0,42,27,0.5)',cursor:'pointer'}}>
                Batalkan
              </button>
              <button type="submit" disabled={saving} style={{display:'flex',alignItems:'center',gap:10,padding:'0 40px',height:52,background:'#745b00',border:'none',borderRadius:6,fontFamily:'Manrope,sans-serif',fontSize:15,fontWeight:700,color:'#fff',cursor:saving?'not-allowed':'pointer',opacity:saving?0.7:1,boxShadow:'0 8px 10px rgba(116,91,0,0.2)'}}>
                {saving
                  ? <><div style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin 0.7s linear infinite'}}/> Menyimpan...</>
                  : <><IconSave/> Simpan Perubahan</>
                }
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
