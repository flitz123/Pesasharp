'use client';

import { useState } from 'react';

export default function DebtPayoffCalculator() {
  const [balance, setBalance] = useState<number>(100000);
  const [annualRate, setAnnualRate] = useState<number>(14);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(8000);
  const [extraPayment, setExtraPayment] = useState<number>(2000);

  const calculatePayoff = (bal: number, rate: number, pmt: number) => {
    if (bal <= 0 || pmt <= 0) return { months: 0, totalInterest: 0, totalPaid: 0, error: null };
    const monthlyRate = rate / 100 / 12;

    const firstMonthInterest = bal * monthlyRate;
    if (pmt <= firstMonthInterest && rate > 0) {
      return {
        months: 0,
        totalInterest: 0,
        totalPaid: 0,
        error: `Monthly payment of Ksh ${pmt.toLocaleString()} is too low to cover monthly interest (Ksh ${Math.round(
          firstMonthInterest
        ).toLocaleString()}). Increase your payment.`,
      };
    }

    let currentBalance = bal;
    let months = 0;
    let totalInterest = 0;

    while (currentBalance > 0 && months < 360) {
      months++;
      const interestForMonth = currentBalance * monthlyRate;
      totalInterest += interestForMonth;
      const principalPaid = Math.min(currentBalance, pmt - interestForMonth);
      currentBalance -= principalPaid;
      if (currentBalance < 0.01) break;
    }

    return {
      months,
      totalInterest: Math.round(totalInterest),
      totalPaid: Math.round(bal + totalInterest),
      error: null,
    };
  };

  const standard = calculatePayoff(balance, annualRate, monthlyPayment);
  const accelerated = calculatePayoff(
    balance,
    annualRate,
    monthlyPayment + (extraPayment > 0 ? extraPayment : 0)
  );

  const monthsSaved =
    !standard.error && !accelerated.error
      ? Math.max(0, standard.months - accelerated.months)
      : 0;
  const interestSaved =
    !standard.error && !accelerated.error
      ? Math.max(0, standard.totalInterest - accelerated.totalInterest)
      : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">🛡️</span>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Debt Payoff Calculator
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Calculate your exact debt-free date and see how modest extra monthly payments slash the interest paid to banks and digital loan apps.
        </p>
      </div>

      {/* Input Grid */}
      <div className="grid sm:grid-cols-2 gap-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Total Debt Balance (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={balance || ''}
            onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 100000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Annual Interest Rate (%)
          </label>
          <input
            type="number"
            min="0"
            step="0.5"
            value={annualRate || ''}
            onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 14 (Bank/SACCO average)"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Standard Monthly Payment (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={monthlyPayment || ''}
            onChange={(e) => setMonthlyPayment(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 8000"
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
            Extra Monthly Payment (Ksh)
          </label>
          <input
            type="number"
            min="0"
            value={extraPayment || ''}
            onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))}
            placeholder="e.g. 2000"
            className="w-full px-3 py-2 text-sm font-semibold border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-emerald-50/30"
          />
        </div>
      </div>

      {/* Error State */}
      {standard.error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
          ⚠️ {standard.error}
        </div>
      )}

      {/* Results Comparison */}
      {!standard.error && standard.months > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Repayment Timeline & Savings
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Standard Plan */}
            <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/50 space-y-3">
              <span className="text-xs font-bold uppercase text-gray-500">
                Standard Repayment (Ksh {monthlyPayment.toLocaleString()}/mo)
              </span>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">
                  {standard.months} Months
                </p>
                <p className="text-xs text-gray-500">
                  ≈ {(standard.months / 12).toFixed(1)} years to debt freedom
                </p>
              </div>
              <div className="text-xs space-y-1 text-gray-600 pt-2 border-t border-gray-200">
                <p>
                  Total Interest: <strong>Ksh {standard.totalInterest.toLocaleString()}</strong>
                </p>
                <p>
                  Total Repaid: <strong>Ksh {standard.totalPaid.toLocaleString()}</strong>
                </p>
              </div>
            </div>

            {/* Accelerated Plan */}
            <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-800">
                  Accelerated Plan (+Ksh {extraPayment.toLocaleString()}/mo)
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  Recommended
                </span>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-950">
                  {accelerated.months} Months
                </p>
                <p className="text-xs text-emerald-700 font-medium">
                  {monthsSaved > 0
                    ? `🎉 Debt-free ${monthsSaved} months sooner!`
                    : 'Same timeline'}
                </p>
              </div>
              <div className="text-xs space-y-1 text-emerald-900 pt-2 border-t border-emerald-200">
                <p>
                  Total Interest: <strong>Ksh {accelerated.totalInterest.toLocaleString()}</strong>
                </p>
                <p className="font-bold text-emerald-800">
                  Interest Saved: Ksh {interestSaved.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kenyan Loan Strategy Note */}
      <div className="bg-slate-900 text-white p-4 rounded-xl text-xs space-y-1.5">
        <p className="font-bold text-amber-300">💡 Debt Payoff Strategies:</p>
        <p className="text-slate-200 leading-relaxed">
          • <strong>Avalanche Method:</strong> Direct all extra payments to the loan with the highest interest rate (usually digital loan apps at 20-30% p.a.). This saves the most money mathematically.
        </p>
        <p className="text-slate-200 leading-relaxed">
          • <strong>Snowball Method:</strong> Pay off the smallest balance first regardless of interest rate to score fast psychological wins.
        </p>
      </div>
    </div>
  );
}
