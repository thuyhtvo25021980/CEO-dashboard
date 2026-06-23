import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Navigate } from 'react-router-dom';
import logoUrl from '../assets/Sunext_logo.jpg';
import { ShieldCheck, BarChart3, TrendingUp, Key, Mail, Lock } from 'lucide-react';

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
      setPassword('••••••••');
    } else if (role === 'CFO') {
      setEmail('cfo@sunext.com.vn');
      setPassword('••••••••');
    } else if (role === 'Sales Director') {
      setEmail('sales@sunext.com.vn');
      setPassword('••••••••');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Update role in global state & localStorage
    setUserRole(selectedRole);
    localStorage.setItem('yenviet_role', selectedRole);

    // Proceed to sign in using selected role
    await signIn(selectedRole);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-orange-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-amber-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative bg-surface-card/60 backdrop-blur-xl border border-border-subtle rounded-3xl w-full max-w-5xl shadow-2xl flex flex-col md:flex-row overflow-hidden min-h-[580px]">
        {/* Left Side: Brand Panel */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-surface-card via-[#152538] to-surface p-8 md:p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border border-border-subtle bg-white shadow-md">
              <img src={logoUrl} alt="Sunext" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-base font-bold text-text-primary leading-none">Sunext</p>
              <p className="text-[10px] text-text-muted">Executive Board</p>
            </div>
          </div>

          <div className="my-8 md:my-0">
            <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 tracking-tight leading-tight">
              {language === 'vi' ? 'Hệ Thống Quản Trị Điều Hành Sunext' : 'Sunext Executive Intelligence Platform'}
            </h1>
            <p className="text-sm text-text-muted mt-4 max-w-md leading-relaxed">
              {language === 'vi' 
                ? 'Công cụ ra quyết định thời gian thực dựa trên phân tích chỉ số kinh doanh đa chiều, kiểm soát rủi ro tài chính và vận hành chuỗi cung ứng.' 
                : 'Real-time decision making engine powered by multi-dimensional business KPI analysis, financial risk control, and supply chain tracking.'}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <TrendingUp size={16} />
                </div>
                <span className="text-xs font-semibold text-text-primary">
                  {language === 'vi' ? 'Phân tích Tăng trưởng Doanh thu & KPIs' : 'Growth Revenue & KPI Analytics'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <BarChart3 size={16} />
                </div>
                <span className="text-xs font-semibold text-text-primary">
                  {language === 'vi' ? 'Kiểm soát Biên Lợi nhuận và Dòng tiền' : 'Financial Margin & Cashflow Control'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <ShieldCheck size={16} />
                </div>
                <span className="text-xs font-semibold text-text-primary">
                  {language === 'vi' ? 'Dự báo Cung ứng & Quản trị Rủi ro vận hành' : 'Operations & Supply Chain Risk Management'}
                </span>
              </div>
            </div>
          </div>

          <div className="text-xs text-text-muted mt-4 md:mt-0 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>v2.0.0 (Secure Production)</span>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#101c2a]">
          <h2 className="text-2xl font-bold text-text-primary tracking-tight">
            {language === 'vi' ? 'Đăng nhập Điều hành' : 'Executive Sign In'}
          </h2>
          <p className="text-text-muted text-xs mt-1 mb-6">
            {language === 'vi' ? 'Chọn phân quyền quản trị của bạn bên dưới' : 'Select your administrative role below'}
          </p>

          {/* Quick Demo Role Selector Cards */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {['CEO', 'CFO', 'Sales Director'].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSelect(role)}
                className={`py-3 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  selectedRole === role
                    ? 'border-orange-500 bg-orange-500/10 text-orange-400 shadow-md'
                    : 'border-border-subtle bg-surface-card/40 text-text-secondary hover:border-text-muted hover:text-text-primary'
                }`}
              >
                <span className="text-xs font-bold whitespace-nowrap">{role === 'Sales Director' ? 'Sales Dir' : role}</span>
                <span className="text-[8px] text-text-muted leading-tight">
                  {role === 'CEO' ? (language === 'vi' ? 'Toàn quyền' : 'Full Access') : 
                   role === 'CFO' ? (language === 'vi' ? 'Tài chính' : 'Finance') : 
                   (language === 'vi' ? 'Kinh doanh' : 'Sales MKT')}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">
                {language === 'vi' ? 'Tài khoản điều hành' : 'Executive Email'}
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-surface-card rounded-xl border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all font-mono"
                  placeholder="name@sunext.com.vn"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">
                {language === 'vi' ? 'Mật mã bảo mật' : 'Security Token / Password'}
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-surface-card rounded-xl border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all font-mono"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 mt-2 text-sm"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Key size={16} />
                  <span>{language === 'vi' ? 'Tiến vào Phòng Điều Hành' : 'Enter Intelligence Room'}</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-border-subtle"></div>
            <span className="flex-shrink mx-4 text-text-muted text-[10px] uppercase font-bold tracking-wider">
              {language === 'vi' ? 'Hoặc đăng nhập với' : 'Or Sign In with'}
            </span>
            <div className="flex-grow border-t border-border-subtle"></div>
          </div>

          {/* Google Login Button */}
          <button
            onClick={() => handleLoginSubmit({ preventDefault: () => {} })}
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-surface-card border border-border-subtle text-text-primary font-medium py-3 px-4 rounded-xl hover:bg-surface-hover transition-all duration-200 shadow-sm text-xs cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.5 33.4 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.2-2.7-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.8 18.8 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.5-2.6-11.3-8l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.7 39.4 44 34 44 24c0-1.3-.2-2.7-.4-3.9z"/>
            </svg>
            <span>Google Workspace Account</span>
          </button>

          <p className="text-text-muted text-[10px] text-center mt-6 uppercase tracking-wider">
            {language === 'vi' ? 'Chỉ nhân viên được ủy quyền. Tất cả truy cập đều được ghi log.' : 'Authorized personnel only. All access is logged.'}
          </p>
        </div>
      </div>
    </div>
  );
}
