import Link from "next/link";

const guides = [
  {
    slug: "investing",
    title: "Investing Guide",
    subtitle: "Grow wealth via SACCOs, NSE stocks, MMFs & Real Estate",
    icon: "📈",
    tags: ["SACCOs", "NSE", "MMFs", "Compounding"],
    readTime: "8 min read",
    tool: { name: "Investment Analyzer", href: "/tools/investments" },
  },
  {
    slug: "saving",
    title: "Saving Guide",
    subtitle: "Master emergency funds, automated savings & mobile funds",
    icon: "💰",
    tags: ["Emergency Fund", "50/30/20", "Automation"],
    readTime: "6 min read",
    tool: { name: "Savings Goal Tracker", href: "/tools/savings" },
  },
  {
    slug: "debt",
    title: "Debt Management Guide",
    subtitle: "Crush mobile loans, credit traps & high interest safely",
    icon: "🛡️",
    tags: ["Avalanche", "Snowball", "Loan Consolidation"],
    readTime: "7 min read",
    tool: { name: "Debt Payoff Calculator", href: "/tools/debt" },
  },
  {
    slug: "business",
    title: "Business Finance Guide",
    subtitle: "SME cash flow, startup budgeting & funding strategies",
    icon: "🚀",
    tags: ["Cash Flow", "SME Grants", "Working Capital"],
    readTime: "9 min read",
    tool: { name: "Budget Planner", href: "/tools/budget" },
  },
];

export default function LearningHome() {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 rounded-2xl shadow-lg">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 bg-white/10 text-blue-200 border border-white/15 text-xs font-semibold rounded-full uppercase tracking-wider">
            Knowledge Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Financial Literacy & Guides
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Free, practical guides tailored for Kenyans. Master your finances step-by-step with practical strategies, embedded PDF playbooks, and interactive tools.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/learning/videos"
              className="inline-flex items-center gap-2 bg-white text-blue-900 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold shadow hover:bg-blue-50 transition"
            >
              🎥 Watch Video Lessons
            </Link>
            <Link
              href="/tools/budget"
              className="inline-flex items-center gap-2 bg-blue-800/80 hover:bg-blue-800 text-white border border-blue-600/40 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition"
            >
              🛠 Explore Financial Tools
            </Link>
          </div>
        </div>
      </div>

      {/* Guide Cards Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {guides.map((g) => (
          <div
            key={g.slug}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{g.icon}</span>
                <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2.5 py-1 rounded-full">
                  {g.readTime}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{g.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{g.subtitle}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {g.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-blue-50 text-blue-800 font-medium px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <Link
                href={`/learning/${g.slug}`}
                className="text-sm font-bold text-blue-900 hover:text-blue-700 inline-flex items-center gap-1"
              >
                Read Guide →
              </Link>
              <Link
                href={g.tool.href}
                className="text-xs text-gray-500 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 px-2.5 py-1 rounded border border-gray-200 transition"
              >
                Use {g.tool.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
