import React, { useMemo } from 'react';
import { merchants } from './data';
import { AlertCircle, CheckCircle2, AlertTriangle, Users, ArrowDownRight, ArrowUpRight, Minus, HelpCircle } from 'lucide-react';

function getRiskLevel(merchant) {
  const rev = merchant.revenueChangePercent;
  const login = merchant.lastLoginDays;
  const tickets = merchant.supportTickets;

  if (rev == null && login == null && tickets == null) return 'Unknown';

  const revSafe = rev ?? 0;
  const loginSafe = login ?? 0;
  const ticketsSafe = tickets ?? 0;

  if (revSafe <= -70 || ticketsSafe >= 10) return 'High';

  let highConditions = 0;
  let mediumConditions = 0;

  if (revSafe <= -40) highConditions++;
  else if (revSafe <= -20) mediumConditions++;

  if (loginSafe >= 30) highConditions++;
  else if (loginSafe >= 14) mediumConditions++;

  if (ticketsSafe >= 5) highConditions++;
  else if (ticketsSafe >= 3) mediumConditions++;

  if (highConditions >= 2) return 'High';
  if (highConditions === 1 || mediumConditions >= 2) return 'Medium';
  
  if (revSafe <= -15 && loginSafe >= 10 && ticketsSafe >= 2) return 'Medium';

  return 'Low';
}

function getRecommendedAction(riskLevel) {
  switch (riskLevel) {
    case 'High':
      return 'Assign Customer Success Manager and schedule a call.';
    case 'Medium':
      return 'Send engagement email with promotional offer.';
    case 'Low':
      return 'Continue monitoring.';
    case 'Unknown':
      return 'Investigate data integration or onboarding status.';
    default:
      return '';
  }
}

function RiskBadge({ level }) {
  const styles = {
    High: 'bg-red-100 text-red-800 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Low: 'bg-green-100 text-green-800 border-green-200',
    Unknown: 'bg-slate-100 text-slate-800 border-slate-200',
  };
  
  const Icon = level === 'High' ? AlertCircle : level === 'Medium' ? AlertTriangle : level === 'Low' ? CheckCircle2 : HelpCircle;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[level]}`}>
      <Icon className="w-3.5 h-3.5" />
      {level}
    </span>
  );
}

export default function App() {
  const processedData = useMemo(() => {
    return merchants.map(m => {
      const risk = getRiskLevel(m);
      return {
        ...m,
        risk,
        action: getRecommendedAction(risk)
      };
    });
  }, []);

  const stats = useMemo(() => {
    return processedData.reduce((acc, curr) => {
      acc.total++;
      if (curr.risk === 'High') acc.high++;
      else if (curr.risk === 'Medium') acc.medium++;
      else if (curr.risk === 'Low') acc.low++;
      else if (curr.risk === 'Unknown') acc.unknown++;
      return acc;
    }, { total: 0, high: 0, medium: 0, low: 0, unknown: 0 });
  }, [processedData]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Merchant Churn Dashboard</h1>
          <p className="text-slate-500 mt-1">Monitor account health and identify at-risk merchants.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total Merchants</p>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users className="w-5 h-5" /></div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mt-4">{stats.total}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">High Risk</p>
              <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertCircle className="w-5 h-5" /></div>
            </div>
            <p className="text-3xl font-bold text-red-600 mt-4">{stats.high}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Medium Risk</p>
              <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg"><AlertTriangle className="w-5 h-5" /></div>
            </div>
            <p className="text-3xl font-bold text-yellow-600 mt-4">{stats.medium}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Low Risk</p>
              <div className="p-2 bg-green-50 text-green-600 rounded-lg"><CheckCircle2 className="w-5 h-5" /></div>
            </div>
            <p className="text-3xl font-bold text-green-600 mt-4">{stats.low}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Unknown</p>
              <div className="p-2 bg-slate-50 text-slate-600 rounded-lg"><HelpCircle className="w-5 h-5" /></div>
            </div>
            <p className="text-3xl font-bold text-slate-600 mt-4">{stats.unknown}</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-sm">
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Merchant Name</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Revenue</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Revenue Change</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Last Login</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Tickets</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Risk</th>
                  <th scope="col" className="py-4 px-6 font-semibold text-slate-600">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {processedData.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-12 text-center text-slate-500 font-medium">No merchants found.</td>
                  </tr>
                ) : processedData.map(merchant => (
                  <tr key={merchant.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-medium text-slate-900">{merchant.merchantName}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{merchant.plan} Plan</p>
                    </td>
                    <td className="py-4 px-6 text-slate-700 font-medium">{formatCurrency(merchant.monthlyRevenue)}</td>
                    <td className="py-4 px-6">
                      <div className={`flex items-center gap-1 font-medium ${(merchant.revenueChangePercent ?? 0) < 0 ? 'text-red-600' : (merchant.revenueChangePercent ?? 0) > 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {(merchant.revenueChangePercent ?? 0) < 0 ? <ArrowDownRight className="w-4 h-4" /> : (merchant.revenueChangePercent ?? 0) > 0 ? <ArrowUpRight className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                        {Math.abs(merchant.revenueChangePercent ?? 0)}%
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600">{(merchant.lastLoginDays ?? 0) === 0 ? 'Today' : `${merchant.lastLoginDays} ${merchant.lastLoginDays === 1 ? 'day' : 'days'} ago`}</td>
                    <td className="py-4 px-6 text-slate-600">{merchant.supportTickets}</td>
                    <td className="py-4 px-6"><RiskBadge level={merchant.risk} /></td>
                    <td className="py-4 px-6 text-slate-600 text-sm whitespace-normal min-w-[200px]">{merchant.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
