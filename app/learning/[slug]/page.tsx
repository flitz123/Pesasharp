'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

interface GuideData {
  path: string;
  title: string;
  subtitle: string;
  icon: string;
  intro: string[];
  keyTakeaways: string[];
  relatedTools: { name: string; href: string; desc: string }[];
}

const pdfMap: Record<string, GuideData> = {
  investing: {
    path: '/docs/Investing_Guide.pdf',
    title: 'Investing in Kenya: Beginner to Pro',
    subtitle: 'Learn how to build sustainable wealth through SACCOs, NSE equities, MMFs, Treasury Bills and Real Estate.',
    icon: '📈',
    intro: [
      'Understand the difference between saving, speculating, and investing in Kenya.',
      'Explore licensed SACCOs and how dividend calculations work.',
      'How to open a CDS account and start investing on the Nairobi Securities Exchange (NSE).',
      'Money Market Funds (MMFs) and Treasury infrastructure for compound growth.',
    ],
    keyTakeaways: [
      'Diversify across risk profiles: emergency buffer (MMF) + high dividend (SACCO) + growth (NSE).',
      'Always verify SACCO registration with SASRA and fund managers with CMA.',
      'Start early to harness the power of compounding interest in Kenyan Shillings.',
    ],
    relatedTools: [
      {
        name: 'Investment Analyzer',
        href: '/tools/investments',
        desc: 'Compare compound growth across SACCOs, MMFs, and NSE stocks.',
      },
      {
        name: 'Savings Goal Tracker',
        href: '/tools/savings',
        desc: 'Plan your monthly contributions to reach target investment milestones.',
      },
    ],
  },
  saving: {
    path: '/docs/Saving_Guide.pdf',
    title: 'Saving & Emergency Funds Playbook',
    subtitle: 'Step-by-step framework to build resilient emergency reserves and automate your monthly savings.',
    icon: '💰',
    intro: [
      'Learn the 3-tier savings hierarchy: Emergency buffer, Short-term goals, Sinking funds.',
      'How to compute your true 3-6 month emergency fund based on essential living expenses.',
      'Avoid high inflation drag by utilizing yield-bearing liquid mobile accounts and MMFs.',
    ],
    keyTakeaways: [
      'Automate your savings on payday before discretionary spending occurs.',
      'Keep emergency funds liquid but separate from daily transaction accounts.',
      'Protect your savings from impulsive mobile borrowing.',
    ],
    relatedTools: [
      {
        name: 'Savings Goal Tracker',
        href: '/tools/savings',
        desc: 'Calculate months needed to hit your target emergency fund.',
      },
      {
        name: '50/30/20 Budget Planner',
        href: '/tools/budget',
        desc: 'Allocate at least 20% of your income toward savings and debt elimination.',
      },
    ],
  },
  debt: {
    path: '/docs/Debt_Management_Guide.pdf',
    title: 'Debt Elimination & Loan Management',
    subtitle: 'Proven tactics to escape digital loan traps, negotiate with lenders, and become debt-free faster.',
    icon: '🛡️',
    intro: [
      'Identify high-cost debt traps like annualized mobile apps and unregulated micro-lenders.',
      'Compare Avalanche (highest interest first) vs. Snowball (smallest balance first) repayment.',
      'Strategies for loan consolidation and restructuring with formal SACCOs or banks.',
    ],
    keyTakeaways: [
      'Never borrow from digital apps to service existing digital loans.',
      'Focus extra payments on one loan at a time for maximum momentum.',
      'Preserve your CRB status by communicating with creditors proactively.',
    ],
    relatedTools: [
      {
        name: 'Debt Payoff Calculator',
        href: '/tools/debt',
        desc: 'Calculate exact payoff months and interest saved with extra payments.',
      },
      {
        name: 'Budget Planner',
        href: '/tools/budget',
        desc: 'Find surplus funds in your monthly budget to accelerate debt payments.',
      },
    ],
  },
  business: {
    path: '/docs/Business_Finance_Guide.pdf',
    title: 'SME & Business Finance Guide',
    subtitle: 'Master cash flow management, startup budgeting, record keeping, and growth capital.',
    icon: '🚀',
    intro: [
      'Separate personal finances strictly from business accounts from day one.',
      'Understand cash flow cycles, gross vs. net margins, and working capital requirements.',
      'Explore funding opportunities: Hustler Fund, SME credit lines, and SACCO business loans.',
    ],
    keyTakeaways: [
      'Cash is king: track daily cash flow, not just monthly invoices or revenues.',
      'Reinvest early profits before increasing personal lifestyle drawings.',
      'Maintain clean bookkeeping to unlock institutional loans and grants.',
    ],
    relatedTools: [
      {
        name: 'Budget Planner',
        href: '/tools/budget',
        desc: 'Plan monthly operating expenses and projected business revenues.',
      },
      {
        name: 'Investment Analyzer',
        href: '/tools/investments',
        desc: 'Project returns on reinvested business profits.',
      },
    ],
  },
};

export default function LearningCategory() {
  const params = useParams();
  const category = (params?.slug as string) || '';
  const guide = pdfMap[category];

  if (!guide) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100 max-w-lg mx-auto space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Guide Not Found</h1>
        <p className="text-sm text-gray-600">
          The guide you are looking for does not exist or has moved.
        </p>
        <Link
          href="/learning"
          className="inline-block bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 transition"
        >
          ← Back to Learning Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/learning"
          className="text-xs sm:text-sm font-semibold text-blue-900 hover:text-blue-700 inline-flex items-center gap-1.5"
        >
          ← All Guides
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={guide.path}
            download
            className="inline-flex items-center gap-1.5 bg-blue-900 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg shadow hover:bg-blue-800 transition"
          >
            📥 Download PDF Guide
          </a>
        </div>
      </div>

      {/* Guide Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{guide.icon}</span>
          <div>
            <span className="text-xs font-bold text-blue-800 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">
              PesaSharp Field Guide
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              {guide.title}
            </h1>
          </div>
        </div>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          {guide.subtitle}
        </p>

        {/* What You'll Learn & Key Takeaways Grid */}
        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              📘 What You Will Learn
            </h2>
            <ul className="space-y-2">
              {guide.intro.map((point, i) => (
                <li key={i} className="text-xs sm:text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 bg-blue-50/50 p-4 rounded-lg border border-blue-100/60">
            <h2 className="text-sm font-bold text-blue-900 uppercase tracking-wider">
              💡 Key Takeaways
            </h2>
            <ul className="space-y-2">
              {guide.keyTakeaways.map((point, i) => (
                <li key={i} className="text-xs sm:text-sm text-blue-950 flex items-start gap-2">
                  <span className="text-blue-800 font-bold">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* PDF Document Viewer */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-700">Document Preview</span>
          <a
            href={guide.path}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-700 hover:underline font-medium"
          >
            Open in new tab ↗
          </a>
        </div>
        <div className="w-full h-[650px] bg-gray-100">
          <iframe
            src={`${guide.path}#toolbar=1`}
            className="w-full h-full border-0"
            title={guide.title}
          />
        </div>
      </div>

      {/* Related Interactive Financial Tools */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Apply What You Learned with Interactive Tools
          </h2>
          <p className="text-xs text-gray-500">
            Put theory into practice with our free Kenyan financial calculators.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {guide.relatedTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-sm bg-gray-50/50 hover:bg-white transition flex flex-col justify-between space-y-2"
            >
              <div>
                <h3 className="text-sm font-bold text-blue-900">{tool.name}</h3>
                <p className="text-xs text-gray-600 mt-1">{tool.desc}</p>
              </div>
              <span className="text-xs font-semibold text-blue-700 pt-2 inline-flex items-center gap-1">
                Launch Calculator →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
