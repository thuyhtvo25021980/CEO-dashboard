import { useCallback, useState } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Bot } from 'lucide-react';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockHumanResources } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import DataTable from '../components/ui/DataTable';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';
import { useTheme } from '../contexts/ThemeContext';

const COLORS = ['#4BB8FA', '#24B1B1', '#9FA1FF', '#E89951', '#F43F5E', '#AEE2FF', '#FF6060', '#22C55E', '#64748B', '#94A3B8', '#1E3348'];

export default function HumanResources() {
  const { language, t } = useTheme();
  const [activeTab, setActiveTab] = useState('Talent Acquisition');
  const mockFn = useCallback(() => mockHumanResources(), []);
  const { data, loading } = useFirestoreCollection('human_resources', mockFn);
  const d = data[0];

  if (loading || !d) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Human Resources')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>
        <SkeletonChart />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Human Resources')}</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {language === 'vi' 
              ? 'Tuyển dụng, tỷ lệ nghỉ việc, chi phí nhân sự và đào tạo' 
              : 'Headcount, turnover, labor costs, and training metrics'}
          </p>
        </div>
        <span className="text-xs text-text-muted bg-surface-card px-3 py-1.5 rounded-full border border-border-subtle">
          Last updated: just now
        </span>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar">
        {['Talent Acquisition', 'C&B', 'HRBP', 'Learning & Development', 'Adminstration'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-teal-light text-teal-light'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-r from-surface-card to-[#122130] rounded-lg border-l-4 border-teal-brand p-4 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Bot size={80} />
        </div>
        <div className="flex items-start gap-3 relative z-10">
          <Bot className="text-teal-brand mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-bold text-text-primary mb-2">AI Insight & Recommended Action</h4>
            <div className="text-xs space-y-1.5">
              <p><span className="text-positive font-semibold">Lợi thế (Advantage):</span> Chi phí đào tạo được kiểm soát tốt, tỷ lệ nghỉ việc (Turnover Rate) của nhân sự nòng cốt duy trì ở mức thấp.</p>
              <p><span className="text-red-alert font-semibold">Rủi ro (Risk):</span> Thời gian tuyển dụng (Time to Hire) kéo dài, tỷ lệ Chi phí nhân sự trên doanh thu (Labor cost/revenue) tăng nhẹ.</p>
              <p><span className="text-amber-brand font-semibold">Hành động (Action):</span> Áp dụng hệ thống AI sàng lọc CV cho vị trí Senior và mở rộng quỹ khen thưởng giới thiệu nhân sự nội bộ (Referral Bonus).</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPIs at the top: Headcount, Turnover Rate, Time to Fill, Visit Adherence */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Headcount')} value={d.headcount} unit={`/ ${d.budget}`} change={parseFloat(((d.headcount / d.budget) * 100 - 100).toFixed(1))} trend="down" />
        <KpiCard label={t('Turnover Rate')} value={d.turnoverRate} unit="%" change={-2.1} trend="down" status="good" />
        <KpiCard label={t('Time to Fill')} value={d.timeToFill} unit="days" change={-3} trend="down" status="good" />
        <KpiCard label={t('Visit Adherence')} value={d.visitAdherence} unit="%" change={1.5} trend="up" status="good" />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label={t('Cost / Hire')} value={(d.costPerHire / 1000000).toFixed(1)} unit="M VND" />
        <KpiCard label={t('Training Spend')} value={d.trainingSpend} unit="B VND" />
        <KpiCard label={t('Courses')} value={d.courses} unit="" />
        <KpiCard label={t('Labor Cost / Revenue')} value={d.laborCostRatio} unit="%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Headcount Trend */}
        <ChartCard title={language === 'vi' ? 'Xu hướng biến động quy mô nhân sự' : 'Headcount Trend vs Budget'} subtitle="Monthly">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={d.headcountTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} domain={[800, 900]} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="actual" stroke="#24B1B1" strokeWidth={2} name="Actual" />
              <Line type="monotone" dataKey="budget" stroke="#E89951" strokeWidth={2} strokeDasharray="5 5" name="Budget" />
              <Legend iconType="line" wrapperStyle={{ fontSize: 11 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Headcount by Department */}
        <ChartCard title={language === 'vi' ? 'Cơ cấu nhân sự theo các phòng ban' : 'Headcount by Department'}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={d.byDepartment} dataKey="count" nameKey="dept" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={2} strokeWidth={0}>
                {d.byDepartment.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: 10 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title={language === 'vi' ? 'Biến động nhân sự và tỷ lệ nghỉ việc chi tiết' : 'Department Details'}>
        <DataTable
          columns={[
            { key: 'dept', label: language === 'vi' ? 'Bộ phận / Phòng ban' : 'Department' },
            { key: 'count', label: language === 'vi' ? 'Nhân sự thực tế' : 'Staff' },
            { key: 'target', label: language === 'vi' ? 'Hạn biên ngân sách' : 'Target' },
            { key: 'turnover', label: language === 'vi' ? 'Tỷ lệ nghỉ việc' : 'Turnover', render: (v) => <span className={v > 12 ? 'text-red-alert font-bold' : v > 8 ? 'text-amber-brand font-bold' : 'text-positive font-bold'}>{v}%</span> },
          ]}
          data={d.byDepartment}
        />
      </ChartCard>


    </div>
  );
}
