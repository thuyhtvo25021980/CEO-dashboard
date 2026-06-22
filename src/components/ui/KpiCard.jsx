import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KpiCard({ label, value, unit, change, trend, status, className = '' }) {
  const trendColor = trend === 'up' ? 'text-positive' : trend === 'down' ? 'text-negative' : 'text-text-muted';
  const statusBorder = status === 'warning' ? 'border-l-red-alert' : status === 'good' ? 'border-l-positive' : 'border-l-teal-dark';

  return (
    <div className={`bg-surface-card rounded-xl p-3 sm:p-5 border border-border-subtle border-l-4 ${statusBorder} hover:bg-surface-hover transition-all duration-200 ${className}`}>
      <p className="text-text-secondary text-[10px] sm:text-xs font-medium uppercase tracking-wider mb-2">{label}</p>
      <div className="flex items-end gap-2">
        <span className="text-xl sm:text-2xl font-bold text-text-primary">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        {unit && <span className="text-text-muted text-xs sm:text-sm mb-0.5">{unit}</span>}
      </div>
      {change !== undefined ? (
        <div className={`flex items-center gap-1 mt-2 text-sm ${trendColor}`}>
          {trend === 'up' ? <TrendingUp size={14} /> : trend === 'down' ? <TrendingDown size={14} /> : <Minus size={14} />}
          <span className="font-medium">{change > 0 ? '+' : ''}{change}%</span>
          <span className="text-text-muted text-xs ml-1">vs LY</span>
        </div>
      ) : (
        <div className="h-5 mt-2"></div>
      )}
    </div>
  );
}
