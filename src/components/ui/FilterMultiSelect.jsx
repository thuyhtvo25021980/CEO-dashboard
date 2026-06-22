import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export default function FilterMultiSelect({ 
  label, 
  options = [], 
  selected = ['all'], 
  onChange,
  className = ''
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    if (value === 'all') {
      onChange(['all']);
      return;
    }

    let newSelected = [...selected];
    
    // Remove 'all' if present
    if (newSelected.includes('all')) {
      newSelected = newSelected.filter(item => item !== 'all');
    }

    // Toggle selection
    if (newSelected.includes(value)) {
      newSelected = newSelected.filter(item => item !== value);
      // If empty after removal, fallback to 'all'
      if (newSelected.length === 0) {
        newSelected = ['all'];
      }
    } else {
      newSelected.push(value);
    }

    onChange(newSelected);
  };

  const getDisplayText = () => {
    if (selected.includes('all') || selected.length === 0) return 'Tất cả';
    if (selected.length === 1) {
      const opt = options.find(o => o.value === selected[0]);
      return opt ? opt.label : selected[0];
    }
    return `Đã chọn (${selected.length})`;
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {label && <label className="block text-xs font-medium text-text-muted mb-1 uppercase tracking-wider">{label}</label>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full min-w-[140px] px-3 py-2 bg-surface-card border border-border-subtle rounded-lg text-sm text-text-primary hover:bg-surface-hover transition-colors"
      >
        <span className="truncate mr-2">{getDisplayText()}</span>
        <ChevronDown size={16} className={`text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full min-w-[200px] mt-1 bg-surface-card border border-border-subtle rounded-lg shadow-xl max-h-60 overflow-y-auto">
          <div className="p-1">
            <button
              onClick={() => handleSelect('all')}
              className="flex items-center w-full px-3 py-2 text-sm text-left rounded-md hover:bg-surface-hover transition-colors"
            >
              <div className={`w-4 h-4 mr-2 rounded border flex items-center justify-center
                ${selected.includes('all') ? 'bg-teal-light border-teal-light text-surface-card' : 'border-border-subtle'}`}
              >
                {selected.includes('all') && <Check size={12} strokeWidth={3} />}
              </div>
              Tất cả
            </button>
            
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className="flex items-center w-full px-3 py-2 text-sm text-left rounded-md hover:bg-surface-hover transition-colors"
              >
                <div className={`w-4 h-4 mr-2 rounded border flex items-center justify-center
                  ${selected.includes(option.value) ? 'bg-teal-light border-teal-light text-surface-card' : 'border-border-subtle'}`}
                >
                  {selected.includes(option.value) && <Check size={12} strokeWidth={3} />}
                </div>
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
