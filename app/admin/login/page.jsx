'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://verdavest-api.test'}/api/admin/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Email atau kata sandi salah.');
        return;
      }
      localStorage.setItem('admin_token', data.token);
      localStorage.setItem('admin_user', JSON.stringify(data.admin));
      document.cookie = `admin_token=${data.token}; path=/; max-age=86400`
      router.push('/admin/dashboard');
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .root {
          min-height: 100vh;
          background: #faf9f4;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Manrope', sans-serif;
          padding: 24px;
        }

        .card {
          display: flex;
          width: 100%;
          max-width: 900px;
          min-height: 520px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0px 25px 50px rgba(0,0,0,0.25);
        }

        /* LEFT PANEL */
        .left {
          flex: 0 0 55%;
          position: relative;
          background: #18402f;
          padding: 64px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .left-bg {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80') center/cover no-repeat;
          opacity: 0.4;
        }
        .left-overlay {
          position: absolute;
          inset: 0;
          background: #18402f;
          opacity: 0.7;
        }
        .left > * { position: relative; z-index: 1; }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-box {
          width: 40px;
          height: 40px;
          background: #faf9f4;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .brand-box svg { width: 24px; height: 24px; }
        .brand-name {
          font-size: 24px;
          font-weight: 800;
          color: #fff;
          letter-spacing: 0.01em;
        }

        .tagline-wrap {
          margin-top: 48px;
          flex: 1;
        }
        .tagline-main {
          font-size: 52px;
          font-weight: 800;
          color: #fff;
          line-height: 1.15;
        }
        .tagline-accent {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.15;
          background: linear-gradient(90deg, #c8972a 0%, #f0c060 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .tagline-desc {
          margin-top: 24px;
          font-size: 18px;
          font-weight: 500;
          color: #82ac96;
          line-height: 1.6;
          max-width: 380px;
        }

        /* RIGHT PANEL */
        .right {
          flex: 0 0 45%;
          background: #faf9f4;
          padding: 64px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .form-title {
          font-size: 30px;
          font-weight: 800;
          color: #002a1b;
          line-height: 1.2;
          margin-bottom: 8px;
        }
        .form-sub {
          font-size: 14px;
          font-weight: 400;
          color: #414844;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .field { margin-bottom: 16px; }
        .field-label {
          display: block;
          font-size: 11px;
          font-weight: 800;
          color: rgba(0,42,27,0.6);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }
        .input-wrap {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          background: rgba(0,42,27,0.4);
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .input-icon svg { width: 12px; height: 12px; }
        .field-input {
          width: 100%;
          height: 52px;
          background: #f5f4ef;
          border: none;
          border-radius: 4px;
          padding: 0 48px;
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #414844;
          outline: none;
          transition: box-shadow 0.2s;
        }
        .field-input::placeholder { color: rgba(65,72,68,0.4); }
        .field-input:focus { box-shadow: 0 0 0 2px rgba(0,42,27,0.2); }
        .field-input.has-error { box-shadow: 0 0 0 2px rgba(200,50,50,0.3); }

        .toggle-btn {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          color: rgba(0,42,27,0.4);
          display: flex;
        }
        .toggle-btn svg { width: 16px; height: 16px; }

        .error-box {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 4px;
          padding: 10px 14px;
          font-size: 13px;
          color: #dc2626;
          margin-bottom: 16px;
        }

        .btn-login {
          width: 100%;
          height: 52px;
          background: #745b00;
          border: none;
          border-radius: 4px;
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.06em;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 24px;
          box-shadow: 0px 8px 10px rgba(116,91,0,0.2);
          transition: background 0.2s, transform 0.1s;
        }
        .btn-login:hover:not(:disabled) { background: #634f00; }
        .btn-login:active:not(:disabled) { transform: scale(0.99); }
        .btn-login:disabled { opacity: 0.65; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 640px) {
          .left { display: none; }
          .right { flex: 1; padding: 40px 28px; }
        }
      `}</style>

      <div className="root">
        <div className="card">

          {/* LEFT */}
          <div className="left">
            <div className="left-bg" />
            <div className="left-overlay" />

            <div className="brand">
              <div className="brand-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="#18402f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
                  <path d="M12 8v4l3 3"/>
                  <path d="M8 12a4 4 0 0 1 8 0"/>
                </svg>
              </div>
              <span className="brand-name">Verdavest</span>
            </div>

            <div className="tagline-wrap">
              <div className="tagline-main">Edukasi Pintar</div>
              <div className="tagline-accent">Investasi Hijau.</div>
              <p className="tagline-desc">
                Tempat edukasi pintar yang presisi untuk pengelolaan aset lingkungan masa depan. Selamat datang kembali di portal administrasi.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="right">
            <h1 className="form-title">Admin Login - Verdavest</h1>
            <p className="form-sub">
              Silakan masukkan kredensial Anda untuk mengakses{'\n'}dasbor Verdavest.
            </p>

            {error && <div className="error-box">{error}</div>}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="field">
                <label className="field-label">Email Administrator</label>
                <div className="input-wrap">
                  <span className="input-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </span>
                  <input
                    className={`field-input${error ? ' has-error' : ''}`}
                    type="email"
                    name="email"
                    placeholder="admin@verdavest.eco"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="field">
                <label className="field-label">Kata Sandi</label>
                <div className="input-wrap">
                  <span className="input-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </span>
                  <input
                    className={`field-input${error ? ' has-error' : ''}`}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                  />
                  <button type="button" className="toggle-btn" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-login" disabled={loading}>
                {loading ? (
                  <><div className="spinner" /> Memproses...</>
                ) : (
                  <>
                    MASUK KE SISTEM
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </>
  );
}
