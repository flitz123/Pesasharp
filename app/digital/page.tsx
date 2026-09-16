import Link from 'next/link';

const digitalProducts = [
  {
    id: 'personal-finance-summaries',
    title: 'Personal Finance Book Summaries',
    desc: 'Key takeaways and action blueprints from top global personal finance bestsellers (Rich Dad Poor Dad, Millionaire Next Door, Simple Path to Wealth).',
    price: 500,
    isFree: false,
    format: 'PDF eBook (65 pages)',
    tag: 'Bestseller',
    file: '/assets/Moneybooks/Personal_Finance_Book_Summaries.pdf',
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money (Kenyan Edition Study Guide)',
    desc: 'Master the behavioral psychology of wealth, greed, saving habits, and risk management with contextualized East African case examples.',
    price: 700,
    isFree: false,
    format: 'PDF eBook & Study Guide',
    tag: 'Recommended',
    file: '/assets/Moneybooks/The Psychology of Money.pdf',
  },
  {
    id: 'the-mountain-is-you',
    title: 'The Mountain Is You: Financial Self-Sabotage Guide',
    desc: 'Break through financial self-sabotage, impulse mobile spending traps, and transform self-destructive money habits into sustainable growth.',
    price: 600,
    isFree: false,
    format: 'PDF Blueprint (45 pages)',
    tag: 'Mindset',
    file: '/assets/Moneybooks/The mountain is you.pdf',
  },
  {
    id: 'the-circle-maker',
    title: 'The Circle Maker (Goal Setting & Purpose Sample)',
    desc: 'A sample guide on intentional goal setting, bold aspirations, and building discipline to achieve your major life dreams.',
    price: 0,
    isFree: true,
    format: 'Free Sample PDF',
    tag: 'Free Sample',
    file: '/assets/Moneybooks/The-Circle-Maker-by-Mark-Batterson-sample.pdf',
  },
];

export default function DigitalProductsPage() {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 rounded-2xl shadow-lg">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 bg-white/10 text-blue-200 border border-white/15 text-xs font-semibold rounded-full uppercase tracking-wider">
            Premium Resources
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Digital Books & Playbooks
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Accelerate your financial education with premium book summaries, mindset blueprints, and downloadable toolkits. Instant access via M-Pesa.
          </p>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {digitalProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-800 px-2.5 py-1 rounded">
                  {item.tag}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  {item.format}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              <div className="pt-2">
                <p className="text-2xl font-extrabold text-blue-950">
                  {item.isFree ? 'FREE' : `Ksh ${item.price.toLocaleString()}`}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              {item.isFree ? (
                <a
                  href={item.file}
                  download
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 px-4 rounded-lg shadow text-sm transition"
                >
                  📥 Download Free Sample
                </a>
              ) : (
                <Link
                  href={`/checkout/${item.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2.5 px-4 rounded-lg shadow text-sm transition"
                >
                  ⚡ Buy with M-Pesa (Ksh {item.price.toLocaleString()})
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Instant Delivery FAQ */}
      <div className="bg-blue-50/60 rounded-xl border border-blue-100 p-6 space-y-2">
        <h3 className="text-sm font-bold text-blue-900">How does delivery work?</h3>
        <p className="text-xs text-blue-800 leading-relaxed">
          Upon entering your M-Pesa phone number and completing the STK push PIN prompt on your phone, your digital download unlocks immediately on screen and a copy is stored in your purchases dashboard.
        </p>
      </div>
    </div>
  );
}
