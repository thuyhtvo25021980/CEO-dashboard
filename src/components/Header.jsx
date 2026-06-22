import { Search, Bell, LogOut, Menu, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Header({ onMenuToggle }) {
  const { user, signOut } = useAuth();
  const { timePeriod, setTimePeriod, timeValue, setTimeValue, selectedQuarters, setSelectedQuarters, selectedMonths, setSelectedMonths, selectedDays, setSelectedDays, language, setLanguage, t } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [showDaySelect, setShowDaySelect] = useState(false);
  const [showMonthSelect, setShowMonthSelect] = useState(false);

  // Day calculations
  const currentYearNum = parseInt(timeValue.split('-')[0]) || 2026;
  
  const maxDays = selectedMonths.length > 0 ? selectedMonths.reduce((max, m) => {
    const days = new Date(currentYearNum, parseInt(m), 0).getDate();
    return Math.max(max, days);
  }, 0) : 31;

  const daysInMonth = timePeriod === 'Month' ? maxDays : 0;


  return (
    <header className="min-h-[4rem] h-auto md:h-16 bg-surface-card border-b border-border-subtle flex flex-col md:flex-row md:items-center justify-between px-4 lg:px-6 py-2 md:py-0 shrink-0 sticky top-0 z-30 gap-2">
      {/* Top row on Mobile: Logo/Menu & Right actions */}
      <div className="flex items-center justify-between w-full md:w-auto md:flex-1 gap-2">
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-3 flex-1">
          <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover shrink-0">
            <Menu size={20} />
          </button>
          <div className="relative max-w-xs hidden sm:block flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder={t('Search KPIs...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface rounded-lg border border-border-subtle text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-teal-dark focus:ring-1 focus:ring-teal-dark/30 transition-all"
            />
          </div>
        </div>

        {/* Right: Language + Notifications + User */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Selector */}
          <button
            onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
            className="px-2 py-1 text-xs font-bold bg-surface border border-border-subtle rounded-lg text-text-primary hover:bg-surface-hover cursor-pointer"
          >
            {language === 'vi' ? 'EN' : 'VI'}
          </button>

          <button className="relative p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-alert rounded-full" />
          </button>

          <div className="flex items-center gap-2 ml-1 pl-2 border-l border-border-subtle">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-teal-dark flex items-center justify-center text-white text-xs font-bold shrink-0">
                {user?.displayName?.[0] || 'U'}
              </div>
            )}
            <div className="hidden md:block">
              <p className="text-sm font-medium text-text-primary leading-tight">{(user?.displayName || 'User').replace(/Yến Việt|Yen Viet/g, 'Sunext')}</p>
              <p className="text-[10px] text-text-muted">CEO</p>
            </div>
          </div>

          <button
            onClick={signOut}
            className="p-2 rounded-lg text-text-muted hover:text-red-alert hover:bg-red-alert/10 transition-colors cursor-pointer shrink-0"
            title="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Bottom row on Mobile: Time Direct Dropdowns */}
      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-center shrink-0">
        
        {/* Year Dropdown (Moved to left for logical flow Year -> Quarter -> Month) */}
        <div className="flex items-center gap-1 bg-surface border border-border-subtle rounded-lg p-1 shrink-0">
           <span className="text-xs font-semibold text-text-muted px-1 hidden sm:inline">{t('Year')}:</span>
           <select 
             value={
               timeValue.length === 4 ? timeValue : 
               timeValue.split('-')[0]
             } 
             onChange={(e) => {
                const newYear = e.target.value;
                if (timePeriod === 'Month') {
                  const m = timeValue.includes('-') && !timeValue.includes('Q') ? timeValue.split('-')[1] : '01';
                  setTimeValue(`${newYear}-${m}`);
                } else if (timePeriod === 'Quarter') {
                  const q = timeValue.includes('Q') ? timeValue.split('-')[1] : 'Q1';
                  setTimeValue(`${newYear}-${q}`);
                } else {
                  setTimeValue(newYear);
                }
             }}
             className="bg-surface-card text-text-primary text-xs font-bold border border-border-subtle rounded-md px-2 py-1 focus:outline-none cursor-pointer"
           >
              {['2026', '2025', '2024', '2023'].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
           </select>
           <button 
             onClick={() => { 
                setTimePeriod('Year'); 
                setTimeValue(timeValue.split('-')[0] || '2026'); 
             }}
             className={`text-xs font-bold rounded-md px-2 py-1 transition-colors cursor-pointer ml-1 ${timePeriod === 'Year' ? 'bg-teal-dark text-white' : 'text-text-secondary hover:text-text-primary'}`}
           >
             {language === 'vi' ? 'Cả năm' : 'Full Year'}
           </button>
        </div>

        {/* Quarter Dropdown */}
        <DateMultiSelect 
          value={selectedQuarters} 
          options={[
            { value: 'Q1', label: language === 'vi' ? 'Quý 1' : 'Q1' },
            { value: 'Q2', label: language === 'vi' ? 'Quý 2' : 'Q2' },
            { value: 'Q3', label: language === 'vi' ? 'Quý 3' : 'Q3' },
            { value: 'Q4', label: language === 'vi' ? 'Quý 4' : 'Q4' }
          ]} 
          label={t('Quarter')} 
          onChange={(newVal) => {
            setSelectedQuarters(newVal);
            setTimePeriod('Quarter');
          }} 
        />

        {/* Month Dropdown */}
        <DateMultiSelect 
          value={selectedMonths} 
          options={[
            { value: '01', label: 'Jan' },
            { value: '02', label: 'Feb' },
            { value: '03', label: 'Mar' },
            { value: '04', label: 'Apr' },
            { value: '05', label: 'May' },
            { value: '06', label: 'Jun' },
            { value: '07', label: 'Jul' },
            { value: '08', label: 'Aug' },
            { value: '09', label: 'Sep' },
            { value: '10', label: 'Oct' },
            { value: '11', label: 'Nov' },
            { value: '12', label: 'Dec' }
          ]} 
          label={t('Month')} 
          onChange={(newVal) => {
            setSelectedMonths(newVal);
            setTimePeriod('Month');
          }} 
        />

        {/* Day Dropdown */}
        {timePeriod === 'Month' && (
          <DateMultiSelect 
            value={selectedDays} 
            options={Array.from({ length: 31 }, (_, i) => {
              const d = String(i + 1).padStart(2, '0');
              return { value: d, label: d };
            })} 
            label={language === 'vi' ? 'Ngày' : 'Day'} 
            onChange={(newVal) => {
              setSelectedDays(newVal);
            }} 
          />
        )}

      </div>
    </header>
  );
}

function DateMultiSelect({ value, options, label, onChange }) {
  const { language } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt) => {
    let newVal = [...value];
    if (opt === 'all') {
      newVal = ['all'];
    } else {
      newVal = newVal.filter(v => v !== 'all');
      if (newVal.includes(opt)) {
        newVal = newVal.filter(v => v !== opt);
      } else {
        newVal.push(opt);
      }
      if (newVal.length === 0) newVal = ['all'];
    }
    onChange(newVal);
  };

  const displayValue = value.includes('all') 
    ? (language === 'vi' ? 'Tất cả' : 'All')
    : (value.length > 1 ? `${value.length} selected` : value[0]);

  return (
    <div className="relative flex items-center gap-1 bg-surface border border-border-subtle rounded-lg px-2 py-1.5 shrink-0" ref={containerRef}>
      <span className="text-xs font-semibold text-text-muted hidden md:inline">{label}:</span>
      <div 
        className="bg-transparent text-xs font-bold text-text-primary cursor-pointer flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
        style={{ minWidth: '60px', maxWidth: '120px' }}
      >
        <span className="truncate mr-1">{displayValue}</span>
        <ChevronDown size={12} className="text-text-muted shrink-0" />
      </div>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-1 w-48 bg-surface-card border border-border-subtle rounded-md shadow-xl z-50 max-h-60 overflow-y-auto">
          <div 
            className="px-3 py-2 text-xs cursor-pointer hover:bg-surface flex items-center gap-2"
            onClick={() => handleSelect('all')}
          >
            <input type="checkbox" checked={value.includes('all')} readOnly className="accent-teal-brand cursor-pointer" />
            <span className={value.includes('all') ? 'font-bold text-text-primary' : 'text-text-primary'}>{language === 'vi' ? 'Tất cả' : 'All'}</span>
          </div>
          {options.map(opt => (
            <div 
              key={opt.value}
              className="px-3 py-2 text-xs cursor-pointer hover:bg-surface flex items-center gap-2 border-t border-border-subtle"
              onClick={() => handleSelect(opt.value)}
            >
              <input type="checkbox" checked={value.includes(opt.value)} readOnly className="accent-teal-brand cursor-pointer" />
              <span className="text-text-primary">{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
