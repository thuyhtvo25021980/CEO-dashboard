import { Bot } from 'lucide-react';

export default function AiInsight({ advantage, risk, action, className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-r from-surface-card to-[#122130] rounded-xl p-5 border border-border-subtle border-l-4 border-l-teal-light shadow-lg ${className}`}>
      {/* Background Icon */}
      <Bot className="absolute -right-4 -bottom-4 text-teal-light/5 w-32 h-32 rotate-12 pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-teal-light/10 rounded-lg">
            <Bot className="w-5 h-5 text-teal-light" />
          </div>
          <h3 className="font-semibold text-text-primary">AI Insight & Recommended Action</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Advantage */}
          {advantage && (
            <div className="bg-surface/30 backdrop-blur-sm rounded-lg p-3 border border-positive/20">
              <p className="text-xs font-semibold text-positive uppercase tracking-wider mb-1">Lợi thế (Advantage)</p>
              <p className="text-sm text-text-secondary">{advantage}</p>
            </div>
          )}
          
          {/* Risk */}
          {risk && (
            <div className="bg-surface/30 backdrop-blur-sm rounded-lg p-3 border border-negative/20">
              <p className="text-xs font-semibold text-negative uppercase tracking-wider mb-1">Rủi ro (Risk)</p>
              <p className="text-sm text-text-secondary">{risk}</p>
            </div>
          )}

          {/* Action */}
          {action && (
            <div className="bg-surface/30 backdrop-blur-sm rounded-lg p-3 border border-amber-brand/20">
              <p className="text-xs font-semibold text-amber-brand uppercase tracking-wider mb-1">Hành động (Action)</p>
              <p className="text-sm text-text-secondary">{action}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
