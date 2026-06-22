import { useCallback } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockLegalAffairs } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { ShieldCheck, ShieldAlert, ShieldX, Clock, Bot } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const RISK_COLORS = { high: '#FF6060', medium: '#E89951', low: '#22C55E' };

function CertCard({ cert }) {
  const Icon = cert.risk === 'high' ? ShieldX : cert.risk === 'medium' ? ShieldAlert : ShieldCheck;
  const color = RISK_COLORS[cert.risk];
  return (
    <div className="bg-surface-card rounded-xl border border-border-subtle p-4 flex items-start gap-3">
      <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15` }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-text-primary">{cert.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cert.status === 'active' ? 'bg-positive/10 text-positive' : 'bg-amber-brand/10 text-amber-brand'}`}>
            {cert.status}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <Clock size={10} /> {cert.daysUntilExpiry}d until expiry
          </span>
        </div>
        <p className="text-xs text-text-muted mt-1">Expires: {cert.expiryDate}</p>
      </div>
    </div>
  );
}

export default function LegalAffairs() {
  const { language } = useTheme();
  const mockFn = useCallback(() => mockLegalAffairs(), []);
  const { data, loading } = useFirestoreCollection('legal_affairs', mockFn);
  const d = data[0];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">Legal & Corporate Affairs</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <SkeletonChart />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-text-primary">Legal & Corporate Affairs</h1>
        <p className="text-sm text-text-muted mt-0.5">
          {language === 'vi' 
            ? 'Theo dõi rủi ro pháp lý, hợp đồng, và tuân thủ an toàn thực phẩm' 
            : 'Legal risks, contract lifecycle, food safety, and compliance tracking'}
        </p>
      </div>

      {/* AI Insight Block */}
      <div className="bg-gradient-to-r from-surface-card to-[#122130] rounded-lg border-l-4 border-teal-brand p-4 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Bot size={80} />
        </div>
        <div className="flex items-start gap-3 relative z-10">
          <Bot className="text-teal-brand mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-bold text-text-primary mb-2">AI Insight & Recommended Action</h4>
            <div className="text-xs space-y-1.5">
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> Tỷ lệ tuân thủ (Compliance Rate) duy trì 100%, hồ sơ chất lượng VSATTP đầy đủ.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Tồn đọng một số rủi ro pháp lý (Active Risks) xoay quanh điều khoản thanh toán trong hợp đồng đại lý.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Ban hành quy chuẩn hợp đồng đại lý (Standard Template) mới và rà soát lại toàn bộ quy định phạt trả chậm trước quý sau.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Food Safety" value={d.foodSafetyCompliance} unit="%" change={1.2} trend="up" status="good" />
        <KpiCard label="Legal Risks" value={d.legalRiskCount} unit="" status="warning" />
        <KpiCard label="Counterfeit Alerts" value={d.counterfeitWarnings} unit="" status="warning" />
        <KpiCard label="Certifications" value={d.certifications.length} unit="active" />
      </div>

      {/* Certification Cards */}
      <div>
        <h3 className="text-sm font-semibold text-text-primary mb-3">📋 Certification Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {d.certifications.map((cert) => <CertCard key={cert.name} cert={cert} />)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Risk Breakdown by Type">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={d.riskBreakdown} dataKey="count" nameKey="type" cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} strokeWidth={0}>
                {d.riskBreakdown.map((entry) => <Cell key={entry.type} fill={RISK_COLORS[entry.severity]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Food Safety Compliance Trend" subtitle="Monthly Score (%)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={d.complianceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} domain={[88, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <ReferenceLine y={95} stroke="#22C55E" strokeDasharray="5 5" label={{ value: 'Min', fill: '#22C55E', fontSize: 10 }} />
              <Line type="monotone" dataKey="score" stroke="#007979" strokeWidth={2} dot={{ fill: '#007979', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Risk Register">
        <DataTable
          columns={[
            { key: 'type', label: 'Risk Type' },
            { key: 'count', label: 'Count' },
            { key: 'severity', label: 'Severity', render: (v) => (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${v === 'high' ? 'bg-red-alert/10 text-red-alert' : v === 'medium' ? 'bg-amber-brand/10 text-amber-brand' : 'bg-positive/10 text-positive'}`}>
                {v}
              </span>
            )},
          ]}
          data={d.riskBreakdown}
        />
      </ChartCard>
    </div>
  );
}
