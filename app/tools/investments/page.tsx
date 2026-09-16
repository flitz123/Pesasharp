'use client';

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from 'recharts';
import { shillings } from '@/lib/format';

interface ProjectionPoint {
  year: string;
  sacco: number;
  mmf: number;
  nse: number;
  bonds: number;
  cash: number;
}

export default function InvestmentAnalyzer() {
  const [initialAmount, setInitialAmount] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(5000);
  const [years, setYears] = useState<number>(10);
  const [market, setMarket] = useState<any>(null);

  useEffect(() => {
    fetch('/api/market')
      .then((r) => r.json())
      .then((data) => setMarket(data))
      .catch(() => {});
  }, []);

  // Rates in Kenya: SACCO (11% p.a.), MMF (9.5% p.a.), NSE (13% p.a.), IFB Bonds (14% p.a.), Cash/Bank (2% p.a.)
  const generateComparisonData = (): ProjectionPoint[] => {
    const data: ProjectionPoint[] = [];

    let saccoBal = initialAmount;
    let mmfBal = initialAmount;
    let nseBal = initialAmount;
    let bondsBal = initialAmount;
    let cashBal = initialAmount;

    for (let yr = 0; yr <= years; yr++) {
      data.push({
        year: yr === 0 ? 'Start' : `Yr ${yr}`,
        sacco: Math.round(saccoBal),
        mmf: Math.round(mmfBal),
        nse: Math.round(nseBal),
        bonds: Math.round(bondsBal),
        cash: Math.round(cashBal),
      });

      // Compound annually with 12 months of contributions
      for (let m = 0; m < 12; m++) {
        saccoBal = (saccoBal + monthlyContribution) * (1 + 0.11 / 12);
        mmfBal = (mmfBal + monthlyContribution) * (1 + 0.095 / 12);
        nseBal = (nseBal + monthlyContribution) * (1 + 0.13 / 12);
        bondsBal = (bondsBal + monthlyContribution) * (1 + 0.14 / 12);
        cashBal = (cashBal + monthlyContribution) * (1 + 0.02 / 12);
      }
    }

    return data;
  };

  const chartData = generateComparisonData();
  const finalPoint = chartData[chartData.length - 1] || chartData[0];
  const totalInvested = initialAmount + monthlyContribution * 12 * years;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">📈</span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Kenyan Investment Simulator & Growth Analyzer
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Simulate and compare multi-year wealth accumulation across SACCOs, Money Market Funds (MMFs), NSE Equities, and Infrastructure Bonds.
        </p>
      </div>

      {/* Inputs */}
      <div className="grid sm:grid-cols-3 gap-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Initial Capital (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={initialAmount || ''}
            onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 50000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Monthly Addition (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={monthlyContribution || ''}
            onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 5000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Investment Horizon (Years)
          </label>
          <input
            type="number"
            min="1"
            max="40"
            value={years || ''}
            onChange={(e) => setYears(Math.min(40, Math.max(1, Number(e.target.value))))}
            placeholder="e.g. 10"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>
      </div>

      {/* Chart Section */}
      <div className="space-y-2">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
          Multi-Asset Growth Trajectory ({years} Years)
        </h2>
        <div className="h-[360px] w-full bg-slate-50/50 p-3 rounded-xl border border-gray-100">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" fontSize={11} />
              <YAxis
                stroke="#6b7280"
                fontSize={11}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(v: any) => shillings(Number(v))}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '0.5rem',
                  border: '1px solid #e5e7eb',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Line
                type="monotone"
                dataKey="bonds"
                name="Treasury Bonds (14% p.a.)"
                stroke="#7c3aed"
                strokeWidth={2.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="nse"
                name="NSE Stocks (13% p.a.)"
                stroke="#059669"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="sacco"
                name="SACCO Dividends (11% p.a.)"
                stroke="#1e40af"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="mmf"
                name="Money Market Fund (9.5% p.a.)"
                stroke="#d97706"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="cash"
                name="Normal Bank Account (2% p.a.)"
                stroke="#9ca3af"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Outcome Cards at Horizon */}
      <div className="space-y-2">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
          Projected Value at Year {years} (Total Invested: Ksh {totalInvested.toLocaleString()})
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40">
            <span className="text-xs font-bold text-purple-900 uppercase">Treasury Bonds</span>
            <p className="text-xl font-extrabold text-purple-950 mt-1">
              Ksh {finalPoint.bonds.toLocaleString()}
            </p>
            <p className="text-xs text-purple-700 mt-1">
              +Ksh {(finalPoint.bonds - totalInvested).toLocaleString()} gain
            </p>
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40">
            <span className="text-xs font-bold text-emerald-900 uppercase">NSE Equities</span>
            <p className="text-xl font-extrabold text-emerald-950 mt-1">
              Ksh {finalPoint.nse.toLocaleString()}
            </p>
            <p className="text-xs text-emerald-700 mt-1">
              +Ksh {(finalPoint.nse - totalInvested).toLocaleString()} gain
            </p>
          </div>

          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40">
            <span className="text-xs font-bold text-blue-900 uppercase">SACCO Deposits</span>
            <p className="text-xl font-extrabold text-blue-950 mt-1">
              Ksh {finalPoint.sacco.toLocaleString()}
            </p>
            <p className="text-xs text-blue-700 mt-1">
              +Ksh {(finalPoint.sacco - totalInvested).toLocaleString()} gain
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40">
            <span className="text-xs font-bold text-amber-900 uppercase">MMF (Liquid)</span>
            <p className="text-xl font-extrabold text-amber-950 mt-1">
              Ksh {finalPoint.mmf.toLocaleString()}
            </p>
            <p className="text-xs text-amber-700 mt-1">
              +Ksh {(finalPoint.mmf - totalInvested).toLocaleString()} gain
            </p>
          </div>
        </div>
      </div>

      {/* Market Snapshot & External Links */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs">
        <div>
          <span className="font-bold text-gray-800">Ready to invest in Kenya?</span>
          <p className="text-gray-500">
            Research licensed fund managers via the Capital Markets Authority (CMA) and SASRA.
          </p>
        </div>
        <a
          href="https://ken.en.fxpesa.finance/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-blue-800 transition whitespace-nowrap"
        >
          Open Low-Fee Account ↗
        </a>
      </div>
    </div>
  );
}
