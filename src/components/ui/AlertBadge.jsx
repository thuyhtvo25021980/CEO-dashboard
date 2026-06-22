import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';

const config = {
  red: { icon: AlertTriangle, bg: 'bg-red-alert/10', text: 'text-red-alert', border: 'border-red-alert/30', label: 'Critical' },
  orange: { icon: AlertCircle, bg: 'bg-amber-brand/10', text: 'text-amber-brand', border: 'border-amber-brand/30', label: 'Warning' },
  yellow: { icon: Info, bg: 'bg-[#FACC15]/10', text: 'text-[#FACC15]', border: 'border-[#FACC15]/30', label: 'Watch' },
  green: { icon: CheckCircle, bg: 'bg-positive/10', text: 'text-positive', border: 'border-positive/30', label: 'Normal' },
};

export default function AlertBadge({ level = 'green', message, dept, time }) {
  const c = config[level] || config.green;
  const Icon = c.icon;

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border ${c.bg} ${c.border}`}>
      <Icon size={18} className={`${c.text} mt-0.5 shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary leading-snug">{message}</p>
        <div className="flex items-center gap-2 mt-1.5">
          {dept && <span className="text-xs text-text-muted">{dept}</span>}
          {time && <span className="text-xs text-text-muted">• {time}</span>}
        </div>
      </div>
      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${c.bg} ${c.text} shrink-0`}>
        {c.label}
      </span>
    </div>
  );
}
