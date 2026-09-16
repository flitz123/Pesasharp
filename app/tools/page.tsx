import Link from 'next/link';

const toolsList = [
  {
    href: '/tools/budget',
    title: '50/30/20 Budget Planner',
    icon: '📝',
    desc: 'Calculate your exact monthly distribution for Needs (50%), Wants (30%), and Savings/Investments (20%).',
    highlight: 'Instant allocation breakdown',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    href: '/tools/debt',
    title: 'Debt Payoff Calculator',
    icon: '🛡️',
    desc: 'Model payoff timelines for digital loans, bank facilities, and credit cards. Discover interest saved with extra payments.',
    highlight: 'Debt-free timeline estimation',
    color: 'from-rose-600 to-red-600',
  },
  {
    href: '/tools/savings',
    title: 'Savings Goal Tracker',
    icon: '💰',
    desc: 'Set an emergency fund or asset goal and see exactly how many months it will take based on your monthly contributions.',
    highlight: 'Target date projection',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    href: '/tools/investments',
    title: 'Investment Simulator & Analyzer',
    icon: '📈',
    desc: 'Simulate compound growth comparing Kenyan SACCO dividends (10-12%), MMF yields (8-10%), and NSE returns (12%).',
    highlight: 'Interactive Recharts graph',
    color: 'from-amber-600 to-orange-600',
  },
];

export default function ToolsOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Financial Tools & Calculators</h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          Select a tool below to calculate your budget, simulate multi-year investment growth, track savings milestones, or build a fast debt payoff strategy.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {toolsList.map((tool) => (
          <div
            key={tool.href}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{tool.icon}</span>
                <span className="text-[11px] font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full">
                  {tool.highlight}
                </span>
              </div>
              <h2 className="text-lg font-bold text-gray-900">{tool.title}</h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {tool.desc}
              </p>
            </div>

            <Link
              href={tool.href}
              className="inline-flex items-center justify-center w-full py-2.5 px-4 bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition"
            >
              Open Calculator →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
