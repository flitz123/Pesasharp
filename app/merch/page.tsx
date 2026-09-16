import Image from 'next/image';

const merchItems = [
  {
    id: '1',
    title: 'PesaSharp Classic Navy Tee',
    category: 'Apparel',
    price: 'Ksh 1,500',
    img: '/merch/1.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '2',
    title: 'Compound Growth Hoodie',
    category: 'Hoodies',
    price: 'Ksh 2,800',
    img: '/merch/2.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '3',
    title: 'PesaSharp Minimalist Cap',
    category: 'Accessories',
    price: 'Ksh 1,200',
    img: '/merch/3.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '4',
    title: 'Financial Freedom Ceramic Mug',
    category: 'Drinkware',
    price: 'Ksh 850',
    img: '/merch/4.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '5',
    title: 'Eco Investor Canvas Tote',
    category: 'Bags',
    price: 'Ksh 950',
    img: '/merch/5.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '6',
    title: 'PesaSharp Premium Sweatshirt',
    category: 'Apparel',
    price: 'Ksh 2,500',
    img: '/merch/6.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '7',
    title: 'Wealth Mindset Graphic Tee',
    category: 'Apparel',
    price: 'Ksh 1,500',
    img: '/merch/7.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '8',
    title: 'Insulated Steel Tumbler',
    category: 'Drinkware',
    price: 'Ksh 1,800',
    img: '/merch/8.png',
    url: '/api/affiliate/jumia',
  },
  {
    id: '9',
    title: 'PesaSharp Signature Snapback',
    category: 'Accessories',
    price: 'Ksh 1,350',
    img: '/merch/9.png',
    url: '/api/affiliate/jumia',
  },
];

export default function MerchPage() {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 rounded-2xl shadow-lg">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 bg-white/10 text-blue-200 border border-white/15 text-xs font-semibold rounded-full uppercase tracking-wider">
            Official Store
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            PesaSharp Merch Collection
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Wear your financial literacy with pride! 100% of merchandise proceeds directly fund free financial literacy tools and community workshops across Kenya.
          </p>
        </div>
      </div>

      {/* Merch Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {merchItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full h-56 bg-gray-50">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-5 space-y-2">
                <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">
                  {item.category}
                </span>
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  {item.title}
                </h2>
                <p className="text-lg font-extrabold text-blue-950">
                  {item.price}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2.5 px-4 rounded-lg shadow text-xs sm:text-sm transition"
              >
                Buy on Partner Store ↗
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Notice */}
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center text-xs text-gray-600">
        Orders are securely fulfilled and delivered nationwide across Kenya via verified partners.
      </div>
    </div>
  );
}
