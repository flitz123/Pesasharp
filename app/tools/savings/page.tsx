'use client';

import { useState } from 'react';

export default function SavingsGoalTracker() {
  const [goalName, setGoalName] = useState('Emergency Fund');
  const [targetAmount, setTargetAmount] = useState<number>(300000);
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(15000);
  const [interestRate, setInterestRate] = useState<number>(10); // 10% in MMF/SACCO

  // Calculate compound savings growth
  const remaining = Math.max(0, targetAmount - currentSavings);
  const monthlyRate = interestRate / 100 / 12;

  let balance = currentSavings;
  let months = 0;
  let totalDeposited = currentSavings;
  let totalInterestEarned = 0;

  if (monthlyDeposit > 0 && remaining > 0) {
    while (balance < targetAmount && months < 360) {
      months++;
      const interest = balance * monthlyRate;
      totalInterestEarned += interest;
      balance += interest + monthlyDeposit;
      totalDeposited += monthlyDeposit;
    }
  }

  const progressPercent = Math.min(100, Math.round((currentSavings / (targetAmount || 1)) * 100));

  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + months);
  const dateString = targetDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">💰</span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Savings Goal & Emergency Fund Tracker
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Map out exactly when you will reach your target fund while factoring in monthly interest yields from Kenyan MMFs and SACCO accounts.
        </p>
      </div>

      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Goal Name / Purpose
          </label>
          <input
            type="text"
            value={goalName}
            onChange={(e) => setGoalName(e.target.value)}
            placeholder="e.g. 6-Month Emergency Fund"
            className="w-full px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Target Goal Amount (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={targetAmount || ''}
            onChange={(e) => setTargetAmount(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 300000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Current Savings Already Saved (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={currentSavings || ''}
            onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 50000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Monthly Contribution (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={monthlyDeposit || ''}
            onChange={(e) => setMonthlyDeposit(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 15000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Expected Annual Yield (%) — e.g. 10% in MMF / SACCO
          </label>
          <input
            type="number"
            min="0"
            step="0.5"
            value={interestRate || ''}
            onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 10"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-gray-700">
          <span>Goal Completion Progress</span>
          <span>{progressPercent}% (Ksh {currentSavings.toLocaleString()} / {targetAmount.toLocaleString()})</span>
        </div>
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            style={{ width: `${progressPercent}%` }}
            className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
          />
        </div>
      </div>

      {/* Projection Cards */}
      {targetAmount > 0 && monthlyDeposit > 0 && (
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
              Estimated Timeline
            </span>
            <p className="text-2xl font-extrabold text-blue-950">
              {months} Months
            </p>
            <p className="text-xs text-gray-600">
              Target reached by <strong>{dateString}</strong>
            </p>
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Compound Growth Bonus
            </span>
            <p className="text-2xl font-extrabold text-emerald-950">
              Ksh {Math.round(totalInterestEarned).toLocaleString()}
            </p>
            <p className="text-xs text-emerald-700 font-medium">
              Free money earned via compound yield
            </p>
          </div>

          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-800">
              Your Contributions
            </span>
            <p className="text-2xl font-extrabold text-purple-950">
              Ksh {Math.round(totalDeposited).toLocaleString()}
            </p>
            <p className="text-xs text-gray-600">
              Total principal you deposited over {months} months
            </p>
          </div>
        </div>
      )}

      {/* Advice Note */}
      <div className="bg-emerald-900 text-white p-4 rounded-xl text-xs space-y-1.5">
        <p className="font-bold text-emerald-200">💡 Smart Savings Automation:</p>
        <p className="text-emerald-100 leading-relaxed">
          Set up a standing order or scheduled M-Pesa automated deposit directly to your Money Market Fund or SACCO on your exact salary date to prevent spending your monthly savings.
        </p>
      </div>
    </div>
  );
}
