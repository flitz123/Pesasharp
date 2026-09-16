'use client';

import { useState } from 'react';

export default function BudgetPlanner() {
  const [income, setIncome] = useState<number>(60000);

  const needs = income * 0.5;
  const wants = income * 0.3;
  const savings = income * 0.2;

  const presets = [30000, 50000, 80000, 120000, 200000];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">📝</span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            50/30/20 Budget Planner
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          The 50/30/20 rule is the gold standard for personal budgeting. Allocate 50% for essential needs, 30% for lifestyle wants, and 20% for savings & investments.
        </p>
      </div>

      {/* Income Input */}
      <div className="space-y-3 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
          Monthly Take-Home Income (Ksh)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-sm font-semibold text-gray-400">
            Ksh
          </span>
          <input
            type="number"
            min="0"
            value={income || ''}
            onChange={(e) => setIncome(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 60000"
            className="w-full pl-14 pr-4 py-2.5 text-base font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white"
          />
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-gray-500">Quick select:</span>
          {presets.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setIncome(amt)}
              className={`text-xs px-2.5 py-1 rounded-md transition ${
                income === amt
                  ? 'bg-blue-900 text-white font-semibold'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              Ksh {amt.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Allocation Bar */}
      {income > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-gray-700">
            <span>Budget Allocation Breakdown</span>
            <span>Total: Ksh {income.toLocaleString()}</span>
          </div>
          <div className="w-full h-5 rounded-full overflow-hidden flex bg-gray-200 shadow-inner">
            <div
              style={{ width: '50%' }}
              className="bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold"
              title="50% Needs"
            >
              50%
            </div>
            <div
              style={{ width: '30%' }}
              className="bg-amber-500 flex items-center justify-center text-[10px] text-white font-bold"
              title="30% Wants"
            >
              30%
            </div>
            <div
              style={{ width: '20%' }}
              className="bg-emerald-600 flex items-center justify-center text-[10px] text-white font-bold"
              title="20% Savings & Debt"
            >
              20%
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-gray-600 pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
              <span>Needs (50%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span>Wants (30%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
              <span>Savings & Investments (20%)</span>
            </div>
          </div>
        </div>
      )}

      {/* Allocation Cards */}
      {income > 0 && (
        <div className="grid sm:grid-cols-3 gap-4">
          {/* Needs */}
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Needs (50%)
              </span>
              <span className="text-lg">🏠</span>
            </div>
            <p className="text-xl font-extrabold text-blue-950">
              Ksh {needs.toLocaleString()}
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Rent/Mortgage, Groceries, Water, Electricity, Commute/Fare, Health insurance.
            </p>
          </div>

          {/* Wants */}
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Wants (30%)
              </span>
              <span className="text-lg">☕</span>
            </div>
            <p className="text-xl font-extrabold text-amber-950">
              Ksh {wants.toLocaleString()}
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Dining out, Netflix, Weekend outings, Shopping, Hobbies, Non-essential gadgets.
            </p>
          </div>

          {/* Savings */}
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Savings (20%)
              </span>
              <span className="text-lg">💰</span>
            </div>
            <p className="text-xl font-extrabold text-emerald-950">
              Ksh {savings.toLocaleString()}
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Emergency buffer (MMF), SACCO deposits, NSE shares, Pension, Extra debt payoff.
            </p>
          </div>
        </div>
      )}

      {/* Pro Tips */}
      <div className="bg-blue-900 text-white p-4 rounded-xl text-xs space-y-1.5">
        <p className="font-bold">💡 Kenyan Financial Tip:</p>
        <p className="text-blue-100 leading-relaxed">
          If your rent alone exceeds 30% of your net income, adjust your discretionary wants down to 20% to safeguard your 20% monthly savings and avoid reliance on digital loan apps.
        </p>
      </div>
    </div>
  );
}
