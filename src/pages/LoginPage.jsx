import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Navigate } from 'react-router-dom';
import logoUrl from '../assets/Sunext_logo.jpg';
import { Mail, Lock, Key } from 'lucide-react';

export default function LoginPage() {
  const { user, signIn, loading } = useAuth();
  const { language, setUserRole } = useTheme();
  
  const [email, setEmail] = useState('ceo@sunext.com.vn');
  const [password, setPassword] = useState('••••••••');
  const [selectedRole, setSelectedRole] = useState('CEO');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-10 h-10 border-3 border-teal-dark border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user) return <Navigate to="/" replace />;

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'CEO') {
      setEmail('ceo@sunext.com.vn');
    } else if (role === 'CFO') {
      setEmail('cfo@sunext.com.vn');
    } else if (role === 'Sales Director') {
      setEmail('sales@sunext.com.vn');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Update role in global state
    setUserRole(selectedRole);
    localStorage.setItem('yenviet_role', selectedRole);

    await signIn(selectedRole);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#0F1923] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans select-none">
      {/* Very subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-[420px] bg-[#162230]/40 backdrop-blur-xl border border-border-subtle/80 rounded-2xl p-8 shadow-2xl relative z-10 flex flex-col items-center">
        
        {/* Logo */}
        <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center border border-border-subtle bg-white shadow-sm mb-5">
          <img src={logoUrl} alt="Sunext" className="w-full h-full object-contain" />
        </div>

        {/* Heading */}
        <h1 className="text-xl font-bold text-text-primary text-center">Sunext Board</h1>
        <p className="text-text-muted text-xs text-center mt-1 mb-8">
          {language === 'vi' ? 'Hệ thống quản trị điều hành doanh nghiệp' : 'Executive Business Intelligence Platform'}
        </p>

        {/* Minimal Role Tabs */}
        <div className="w-full bg-[#0F1923]/60 rounded-xl p-1 flex gap-1 mb-6 border border-border-subtle/40">
          {['CEO', 'CFO', 'Sales Director'].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => handleRoleSelect(role)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedRole === role
                  ? 'bg-[#162230] text-orange-400 border border-border-subtle'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {role === 'Sales Director' ? 'Sales Dir' : role}
            </button>
          ))}
        </div>

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="w-full space-y-4">
          <div>
            <div className="relative">
              <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#0F1923]/40 rounded-xl border border-border-subtle text-xs text-text-primary placeholder-[#64748B] focus:outline-none focus:border-orange-500/80 transition-all font-mono"
                placeholder="Email account"
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#0F1923]/40 rounded-xl border border-border-subtle text-xs text-text-primary placeholder-[#64748B] focus:outline-none focus:border-orange-500/80 transition-all font-mono"
                placeholder="Password"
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
          <div className="flex-grow border-t border-border-subtle/50"></div>
          <span className="flex-shrink mx-3 text-text-muted text-[9px] uppercase font-bold tracking-wider">
            {language === 'vi' ? 'Hoặc' : 'Or'}
          </span>
          <div className="flex-grow border-t border-border-subtle/50"></div>
        </div>

        {/* Google Login Button */}
        <button
          onClick={() => handleLoginSubmit({ preventDefault: () => {} })}
          type="button"
          className="w-full flex items-center justify-center gap-2.5 bg-[#0F1923]/40 border border-border-subtle/50 text-text-secondary font-medium py-2.5 rounded-xl hover:bg-surface-hover hover:text-text-primary transition-all duration-200 text-[11px] cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.5 33.4 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.2-2.7-.4-3.9z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.8 18.8 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.5-2.6-11.3-8l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.7 39.4 44 34 44 24c0-1.3-.2-2.7-.4-3.9z"/>
          </svg>
          <span>Google Workspace Account</span>
        </button>

        <p className="text-text-muted/60 text-[9px] text-center mt-6 uppercase tracking-wider">
          {language === 'vi' ? 'Chỉ nhân viên được ủy quyền' : 'Authorized Personnel Only'}
        </p>
      </div>
    </div>
  );
}
