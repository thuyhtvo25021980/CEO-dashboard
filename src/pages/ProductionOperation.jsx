import { useCallback, useState } from 'react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { Bot } from 'lucide-react';
import { useFirestoreCollection } from '../hooks/useFirestore';
import { mockProductionOperation } from '../data/mockData';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import { SkeletonCard, SkeletonChart } from '../components/ui/SkeletonLoader';

const WASTE_COLORS = ['#FF6060', '#E89951', '#24B1B1', '#39B1D1'];

import { useTheme } from '../contexts/ThemeContext';

export default function ProductionOperation() {
  const mockFn = useCallback(() => mockProductionOperation(), []);
  const { data, loading } = useFirestoreCollection('production_operation', mockFn);
  const { timePeriod, t, language } = useTheme();
  const [activeTab, setActiveTab] = useState('Production');
  const [activeSubTab, setActiveSubTab] = useState('QA');

  const getKpisByTab = (d, activeTab, activeSubTab) => {
    if (activeTab === 'Production') {
      return [
        ...d.kpis,
        { key: "otif", label: "OTIF", value: 95.2, unit: "%", change: 1.5, trend: "up", status: "good" },
        { key: "oee", label: "OEE", value: 82.5, unit: "%", change: 2.1, trend: "up", status: "good" },
        { key: "availability", label: "Availability", value: 91.0, unit: "%", change: -0.5, trend: "down", status: "warning" },
        { key: "performance_rate", label: "Performance Rate", value: 88.5, unit: "%", change: 1.0, trend: "up", status: "good" },
        { key: "rir", label: "RIR", value: 0.12, unit: "%", change: -0.05, trend: "down", status: "good" },
      ];
    }
    if (activeTab === 'Engineering / Maintenance') {
      return [
        { key: "unplanned_downtime", label: "Unplanned Downtime", value: 4.5, unit: "hrs", change: -1.2, trend: "down", status: "good" },
        { key: "mtbf", label: "MTBF", value: 320, unit: "hrs", change: 15, trend: "up", status: "good" },
        { key: "mttr", label: "MTTR", value: 2.1, unit: "hrs", change: -0.3, trend: "down", status: "good" },
        { key: "material_yield", label: "Material Yield", value: 96.5, unit: "%", change: 0.5, trend: "up", status: "good" },
        { key: "overfill", label: "Overfill", value: 1.2, unit: "%", change: -0.1, trend: "down", status: "good" },
      ];
    }
    if (activeTab === 'Quality') {
      if (activeSubTab === 'QA') {
        return [
          { key: "fpy", label: "First Pass Yield", value: 96.8, unit: "%", change: 1.1, trend: "up", status: "good" },
          { key: "rft", label: "Right First Time", value: 98.2, unit: "%", change: 0.5, trend: "up", status: "good" },
          { key: "defect_rate", label: "Defect Rate", value: 1.2, unit: "%", change: -0.3, trend: "down", status: "good" },
          { key: "customer_complaint", label: "Customer Complaint Rate", value: 0.05, unit: "%", change: 0.01, trend: "down", status: "warning" },
        ];
      } else {
        return [
          { key: "testing_accuracy", label: "Testing Accuracy", value: 99.9, unit: "%", change: 0.1, trend: "up", status: "good" },
          { key: "rework_rate", label: "Rework Rate", value: 1.5, unit: "%", change: -0.2, trend: "down", status: "good" },
        ];
      }
    }
    if (activeTab === 'Production Planning') {
      return [
        { key: "plan_adherence", label: "Plan Adherence", value: 94.5, unit: "%", change: 1.2, trend: "up", status: "good" },
      ];
    }
    if (activeTab === 'Sustainability / ESG') {
      return [
        { key: "energy_per_unit", label: "Energy per unit", value: 1.45, unit: "kWh", change: -0.05, trend: "down", status: "good" },
        { key: "water_per_unit", label: "Water per unit", value: 4.2, unit: "L", change: -0.1, trend: "down", status: "good" },
      ];
    }
    return [];
  };

  if (loading || !data[0]) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-text-primary">{t('Manufacturing')}</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[...Array(9)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <SkeletonChart className="lg:col-span-2" />
          <SkeletonChart />
        </div>
      </div>
    );
  }

  const d = data[0];

  // Transform data based on timePeriod selection
  let displayProductionTrend = d.productionTrend;
  let displayLaborProductivityTrend = d.laborProductivityTrend;

  if (timePeriod === 'Quarter') {
    displayProductionTrend = [
      { month: 'Q1', actual: parseFloat((d.productionTrend.slice(0, 3).reduce((acc, item) => acc + item.actual, 0) / 3).toFixed(1)), target: 94.0 },
      { month: 'Q2', actual: parseFloat((d.productionTrend.slice(3, 6).reduce((acc, item) => acc + item.actual, 0) / 3).toFixed(1)), target: 94.0 },
      { month: 'Q3', actual: parseFloat((d.productionTrend.slice(6, 9).reduce((acc, item) => acc + item.actual, 0) / 3).toFixed(1)), target: 94.0 },
      { month: 'Q4', actual: parseFloat((d.productionTrend.slice(9, 12).reduce((acc, item) => acc + item.actual, 0) / 3).toFixed(1)), target: 94.0 },
    ];
    displayLaborProductivityTrend = [
      { month: 'Q1', value: parseFloat((d.laborProductivityTrend.slice(0, 3).reduce((acc, item) => acc + item.value, 0) / 3).toFixed(1)) },
      { month: 'Q2', value: parseFloat((d.laborProductivityTrend.slice(3, 6).reduce((acc, item) => acc + item.value, 0) / 3).toFixed(1)) },
      { month: 'Q3', value: parseFloat((d.laborProductivityTrend.slice(6, 9).reduce((acc, item) => acc + item.value, 0) / 3).toFixed(1)) },
      { month: 'Q4', value: parseFloat((d.laborProductivityTrend.slice(9, 12).reduce((acc, item) => acc + item.value, 0) / 3).toFixed(1)) },
    ];
  } else if (timePeriod === 'Year') {
    displayProductionTrend = [
      { month: '2026', actual: parseFloat((d.productionTrend.reduce((acc, item) => acc + item.actual, 0) / 12).toFixed(1)), target: 94.0 },
    ];
    displayLaborProductivityTrend = [
      { month: '2026', value: parseFloat((d.laborProductivityTrend.reduce((acc, item) => acc + item.value, 0) / 12).toFixed(1)) },
    ];
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">{t('Manufacturing')}</h1>
          <p className="text-sm text-text-muted mt-0.5">Manufacturing metrics, line efficiency, and quality adherence ({timePeriod} view)</p>
        </div>
        <span className="text-xs text-text-muted bg-surface-card px-3 py-1.5 rounded-full border border-border-subtle">
          Last updated: just now
        </span>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar">
        {['Production', 'Engineering / Maintenance', 'Quality', 'Production Planning', 'Sustainability / ESG'].map((tab) => (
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

      {activeTab === 'Quality' && (
        <div className="flex border-b border-border-subtle overflow-x-auto no-scrollbar bg-surface/30 mt-1">
          {['QA', 'QC'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`whitespace-nowrap px-4 py-1.5 text-xs font-semibold border-b-2 transition-colors ${
                activeSubTab === tab
                  ? 'border-teal-light text-teal-light bg-teal-dark/10'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold text-text-primary mt-6">{t(activeTab === 'Quality' ? `Quality - ${activeSubTab}` : activeTab)}</h2>
        <p className="text-sm text-text-muted mt-0.5">
          {language === 'vi' 
            ? (activeTab === 'Production' ? 'Điều hành sản xuất, tối ưu hiệu suất và OEE' :
               activeTab === 'Engineering / Maintenance' ? 'Bảo trì thiết bị, chi phí và tỷ lệ sửa chữa' :
               activeTab === 'Quality' ? 'Đảm bảo và kiểm soát chất lượng, tỷ lệ lỗi và phế phẩm' :
               activeTab === 'Production Planning' ? 'Lên kế hoạch sản xuất và quản lý năng lực' :
               'Phát triển bền vững, tiêu thụ năng lượng và tác động môi trường')
            : `${activeTab} overview and key performance metrics`}
        </p>
      </div>

      <div className="bg-gradient-to-r from-surface-card to-[#122130] rounded-lg border-l-4 border-teal-500 p-4 shadow-sm relative overflow-hidden mt-6">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Bot size={80} />
        </div>
        <div className="flex items-start gap-3 relative z-10">
          <Bot className="text-teal-500 mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-bold text-text-primary mb-2">AI Insight & Recommended Action</h4>
            <div className="text-xs space-y-1.5">
              <p><span className="text-green-500 font-semibold">Lợi thế (Advantage):</span> Năng suất thiết bị tổng thể (OEE) vượt 80%, thời gian dừng máy giảm.</p>
              <p><span className="text-red-500 font-semibold">Rủi ro (Risk):</span> Tỷ lệ phế phẩm (Scrap rate) ở khâu đóng gói tăng, gây thất thoát vật liệu.</p>
              <p><span className="text-amber-500 font-semibold">Hành động (Action):</span> Triển khai bảo trì dự đoán (Predictive Maintenance) tự động cho khâu đóng gói và tổ chức đào tạo lại thao tác máy.</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {getKpisByTab(d, activeTab, activeSubTab).map((kpi) => (
          <KpiCard
            key={kpi.key}
            label={kpi.label}
            value={kpi.value}
            unit={kpi.unit}
            change={kpi.change}
            trend={kpi.trend}
            status={kpi.status}
          />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Production Adherence Trend */}
        <ChartCard title="Production Adherence vs Target" subtitle="Monthly Actual (%) vs Target (94%)" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={displayProductionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis domain={[90, 100]} stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="actual" fill="#24B1B1" name="Actual Adherence" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="#1E3348" name="Target" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Waste Rate by Category */}
        <ChartCard title="Waste by Material Category" subtitle="Percentage distribution (%)">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={d.wasteByCategory}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                strokeWidth={0}
              >
                {d.wasteByCategory.map((entry, index) => (
                  <Cell key={index} fill={WASTE_COLORS[index % WASTE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Labor Productivity Trend */}
      <div className="grid grid-cols-1 gap-4">
        <ChartCard title="Labor Productivity Trend" subtitle="Monthly cases per man-hour">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={displayLaborProductivityTrend}>
              <defs>
                <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39B1D1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#39B1D1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3348" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#162230', border: '1px solid #1E3348', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#39B1D1" fill="url(#prodGrad)" strokeWidth={2} name="Cases / Hour" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
