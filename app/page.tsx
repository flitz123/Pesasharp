import Link from 'next/link';
import Image from 'next/image';
import hisaLogo from '../assets/Hisa logo.png';
import binanceLogo from '../assets/Binance logo.png';
import fxpesaLogo from '../assets/FxPesa logo.jpeg';

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-blue-900/50">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-semibold px-3 py-1 rounded-full">
            <span>🇰🇪</span>
            <span>Kenya’s Smart Financial Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Master Your Money. <br />
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Build Lasting Wealth in Kenya.
            </span>
          </h1>

          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl">
            Stop guessing your finances. Explore free calculators for SACCOs, MMFs, debt payoff, and the 50/30/20 budget — plus Kenyan video masterclasses and digital guides.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg transition"
            >
              🚀 Launch Financial Tools
            </Link>
            <Link
              href="/learning/videos"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm px-6 py-3 rounded-xl transition"
            >
              🎥 Watch Video Lessons
            </Link>
            <Link
              href="/learning"
              className="inline-flex items-center gap-2 text-blue-200 hover:text-white font-semibold text-sm px-4 py-3 transition"
            >
              Read Free Guides →
            </Link>
          </div>
        </div>

        {/* Decorative subtle background accents */}
        <div className="absolute -right-12 -bottom-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -top-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Quick Navigation Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Everything You Need to Succeed
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Interactive tools, field guides, video academy, and digital resources.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Learning Hub */}
          <Link
            href="/learning"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">📚</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Learning Hub & Guides
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Step-by-step PDF field guides on SACCO dividends, NSE stocks, emergency funds, and SME business finance.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Explore 4 Guides →
            </span>
          </Link>

          {/* Tools & Calculators */}
          <Link
            href="/tools"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">🛠️</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Calculators & Simulators
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                50/30/20 Budget Planner, Debt Payoff Timeline, Savings Goal Estimator, and Multi-Asset Investment Growth charts.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Try 4 Tools →
            </span>
          </Link>

          {/* Video Lessons */}
          <Link
            href="/learning/videos"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">🎥</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Video Masterclasses
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Curated Kenyan personal finance videos covering shares, Treasury bonds, money mindset, and inflation shields.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Watch Videos →
            </span>
          </Link>

          {/* Digital Books */}
          <Link
            href="/digital"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">💻</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Digital Books & Summaries
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Premium finance eBooks and study summaries. Instant automated delivery via M-Pesa checkout.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Browse Books →
            </span>
          </Link>

          {/* Merch Store */}
          <Link
            href="/merch"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">👕</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Official Merch Store
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Wear your financial independence journey with pride. 100% of merchandise proceeds support free education.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Shop Apparel →
            </span>
          </Link>

          {/* Blog */}
          <Link
            href="/blog"
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="text-3xl">✍️</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-900 transition">
                Financial Insights Blog
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Regular articles, book breakdowns, behavioral psychology lessons, and Kenyan market commentaries.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 inline-flex items-center gap-1">
              Read Articles →
            </span>
          </Link>
        </div>
      </div>

      {/* Kenyan Asset Class Comparison Summary */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
        <div>
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded">
            Quick Reference
          </span>
          <h2 className="text-xl font-bold text-gray-900 mt-2">
            Kenyan Wealth Building Channels at a Glance
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1">
            <span className="text-xs font-bold text-blue-900">SACCOs (SASRA)</span>
            <p className="text-lg font-extrabold text-gray-900">10% - 14% p.a.</p>
            <p className="text-xs text-gray-500">High annual dividend yield + loan multiplier.</p>
          </div>

          <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1">
            <span className="text-xs font-bold text-amber-900">Money Market Funds</span>
            <p className="text-lg font-extrabold text-gray-900">9% - 12% p.a.</p>
            <p className="text-xs text-gray-500">Daily compounding + high liquidity for buffers.</p>
          </div>

          <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1">
            <span className="text-xs font-bold text-purple-900">Treasury Bonds</span>
            <p className="text-lg font-extrabold text-gray-900">13% - 16% p.a.</p>
            <p className="text-xs text-gray-500">Tax-free semi-annual infrastructure coupons.</p>
          </div>

          <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1">
            <span className="text-xs font-bold text-emerald-900">NSE Equities</span>
            <p className="text-lg font-extrabold text-gray-900">Capital Growth</p>
            <p className="text-xs text-gray-500">Dividends + capital appreciation in bluechips.</p>
          </div>
        </div>
      </div>

      {/* Partners */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-5">
        <div>
          <span className="text-xs font-bold text-blue-800 uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded">
            Check Out Our Partners
          </span>
          <p className="text-sm text-gray-600 mt-3">
            Explore these financial platforms and services.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <a
            href="https://invite.hisa.co/7fkf/1td8faar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-32 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-blue-300 hover:bg-blue-50"
            aria-label="Visit Hisa"
          >
            <Image src={hisaLogo} alt="Hisa" width={160} height={80} className="h-16 w-auto object-contain" />
          </a>
          <a
            href="https://www.binance.com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_0HVGC&utm_medium=app_share_link_whatsapp&utm_source=referral_entrance"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-32 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-amber-300 hover:bg-amber-50"
            aria-label="Visit Binance"
          >
            <Image src={binanceLogo} alt="Binance" width={160} height={80} className="h-16 w-auto object-contain" />
          </a>
          <a
            href="https://portal.fxpesa.com/live-application/?clickid=375112&affid=C03476222"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-32 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-emerald-300 hover:bg-emerald-50"
            aria-label="Visit FxPesa"
          >
            <Image src={fxpesaLogo} alt="FxPesa" width={160} height={80} className="h-16 w-auto object-contain" />
          </a>
        </div>
        <p className="text-xs text-gray-500">
          Click on logo to visit the platforms and create an account. Good Luck on your financial journey!
        </p>
      </section>
    </div>
  );
}
