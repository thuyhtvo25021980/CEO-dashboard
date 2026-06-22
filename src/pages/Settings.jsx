import { useTheme } from '../contexts/ThemeContext';
import { toast } from 'react-toastify';
import { Shield, Database, RefreshCw, Key } from 'lucide-react';

export default function Settings() {
  const { language, t, userRole, setUserRole } = useTheme();

  const handleResetData = () => {
    toast.success(
      language === 'vi' 
        ? 'Tất cả dữ liệu giả lập đã được đặt lại về trạng thái ban đầu!' 
        : 'All mock data has been reset to defaults!',
      { theme: 'dark' }
    );
  };

  const handleSaveConnection = (e) => {
    e.preventDefault();
    toast.success(
      language === 'vi' 
        ? 'Đã lưu cấu hình cơ sở dữ liệu!' 
        : 'Database configuration saved successfully!',
      { theme: 'dark' }
    );
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-text-primary">{t('Settings')}</h1>
        <p className="text-sm text-text-muted mt-0.5">
          {language === 'vi' 
            ? 'Quản lý phân quyền, cấu hình dữ liệu và tham số hoạt động hệ thống' 
            : 'Manage role access, database configuration, and system variables'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Role & Permissions Card */}
        <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-teal-light w-5 h-5" />
            <h3 className="text-sm font-semibold text-text-primary">{t('Role Management')}</h3>
          </div>
          
          <p className="text-xs text-text-muted mb-4 leading-relaxed">
            {language === 'vi'
              ? 'Thay đổi vai trò để mô phỏng phân quyền xem các tầng dữ liệu của từng Giám đốc bộ phận.'
              : 'Switch roles to simulate data visibility restrictions for different department directors.'}
          </p>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-text-secondary">
              {t('Active Role')}
            </label>
            <select
              value={userRole}
              onChange={(e) => {
                setUserRole(e.target.value);
                toast.info(`${language === 'vi' ? 'Đã đổi quyền sang' : 'Switched access permissions to'}: ${e.target.value}`);
              }}
              className="w-full bg-surface text-xs font-bold text-text-primary border border-border-subtle rounded-lg px-3 py-2.5 focus:outline-none focus:border-teal-dark cursor-pointer"
            >
              <option value="CEO">CEO (Tổng Giám Đốc) - {language === 'vi' ? 'Xem 9 layers' : 'View all 9 layers'}</option>
              <option value="CFO">CFO (Giám Đốc Tài Chính) - {language === 'vi' ? 'Chỉ xem Tài chính' : 'View Finance & Overview'}</option>
              <option value="Sales Director">Sales Director (Giám Đốc Bán Hàng) - {language === 'vi' ? 'Chỉ xem Sales & MKT' : 'View Sales/MKT & Overview'}</option>
            </select>
          </div>
        </div>

        {/* Database configuration */}
        <div className="bg-surface-card rounded-xl border border-border-subtle p-5">
          <div className="flex items-center gap-2 mb-4">
            <Database className="text-sky-brand w-5 h-5" />
            <h3 className="text-sm font-semibold text-text-primary">{t('Database Settings')}</h3>
          </div>

          <form onSubmit={handleSaveConnection} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1">
                {t('Connection Status')}
              </label>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-positive animate-pulse" />
                <span className="text-positive font-bold">{t('Connected')} (Mock Mode)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1">
                Firestore Project ID
              </label>
              <input
                type="text"
                defaultValue="yenviet-intelligence-production"
                disabled
                className="w-full bg-surface text-xs text-text-muted border border-border-subtle rounded-lg px-3 py-2 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-teal-dark hover:bg-teal-light text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              {language === 'vi' ? 'Lưu cấu hình' : 'Save Config'}
            </button>
          </form>
        </div>

        {/* Data Actions */}
        <div className="bg-surface-card rounded-xl border border-border-subtle p-5 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <RefreshCw className="text-amber-brand w-5 h-5" />
            <h3 className="text-sm font-semibold text-text-primary">{t('Data Actions')}</h3>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold text-text-primary mb-1">
                {t('Reset mock data to default')}
              </h4>
              <p className="text-[11px] text-text-muted leading-relaxed">
                {language === 'vi'
                  ? 'Khôi phục toàn bộ các số liệu KPI, biểu đồ và cảnh báo giả lập về cấu hình gốc để chuẩn bị thuyết trình.'
                  : 'Revert all simulated KPI numbers, trends, and alerts back to default settings for presentation prep.'}
              </p>
            </div>
            <button
              onClick={handleResetData}
              className="px-4 py-2.5 bg-red-alert/15 hover:bg-red-alert/25 text-red-alert border border-red-alert/30 text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0"
            >
              {t('Reset mock data to default')}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
