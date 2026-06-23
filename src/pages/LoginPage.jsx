import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Navigate } from 'react-router-dom';
import logoUrl from '../assets/Sunext_logo.jpg';
import { Mail, Lock, Key } from 'lucide-react';

export default function LoginPage() {
  const { user, signIn, loading } = useAuth();
  const { language, setUserRole } = useTheme();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user) return <Navigate to="/" replace />;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Default to CEO role since selector is removed
    const defaultRole = 'CEO';
    setUserRole(defaultRole);
    localStorage.setItem('yenviet_role', defaultRole);

    await signIn(defaultRole);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans select-none">
      {/* Subtle light background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Main light card */}
      <div className="w-full max-w-[400px] bg-white border border-slate-100 rounded-2xl p-8 shadow-xl relative z-10 flex flex-col items-center">
        
        {/* Logo */}
        <div className="w-14 h-14 rounded-xl overflow-hidden flex items-center justify-center border border-slate-100 bg-white shadow-sm mb-5">
          <img src={logoUrl} alt="Sunext" className="w-full h-full object-contain" />
        </div>

        {/* Heading */}
        <h1 className="text-xl font-bold text-slate-800 text-center">Sunext Board</h1>
        <p className="text-slate-400 text-xs text-center mt-1 mb-8">
          {language === 'vi' ? 'Hệ thống quản trị điều hành doanh nghiệp' : 'Executive Business Intelligence Platform'}
        </p>

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="w-full space-y-4">
          <div>
            <div className="relative">
              <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all"
                placeholder={language === 'vi' ? 'Tài khoản Email' : 'Email account'}
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all"
                placeholder={language === 'vi' ? 'Mật khẩu' : 'Password'}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 mt-4 text-xs"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Key size={14} />
                <span>{language === 'vi' ? 'Tiến Vào Phòng Điều Hành' : 'Enter Intelligence Room'}</span>
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-4 items-center w-full">
          <div className="flex-grow border-t border-slate-100"></div>
          <span className="flex-shrink mx-3 text-slate-400 text-[9px] uppercase font-bold tracking-wider">
            {language === 'vi' ? 'Hoặc' : 'Or'}
          </span>
          <div className="flex-grow border-t border-slate-100"></div>
        </div>

        {/* Google Login Button */}
        <button
          onClick={() => handleLoginSubmit({ preventDefault: () => {} })}
          type="button"
          className="w-full flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-600 font-medium py-2.5 rounded-xl hover:bg-slate-50 hover:text-slate-800 transition-all duration-200 text-[11px] cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.5 33.4 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.2-2.7-.4-3.9z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.8 18.8 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.5-2.6-11.3-8l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.7 39.4 44 34 44 24c0-1.3-.2-2.7-.4-3.9z"/>
          </svg>
          <span>Google Workspace Account</span>
        </button>

        <p className="text-slate-400 text-[9px] text-center mt-6 uppercase tracking-wider">
          {language === 'vi' ? 'Chỉ nhân viên được ủy quyền' : 'Authorized Personnel Only'}
        </p>
      </div>
    </div>
  );
}
