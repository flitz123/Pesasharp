import prisma from '@/lib/prisma';
import CheckoutForm from '@/components/CheckoutForm';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const CATALOG_FALLBACK: Record<string, { id: string; title: string; desc: string; price: number; type: string }> = {
  'personal-finance-summaries': {
    id: 'personal-finance-summaries',
    title: 'Personal Finance Book Summaries',
    desc: 'Key summaries of top personal finance bestsellers to accelerate your learning.',
    price: 500,
    type: 'ebook',
  },
  'psychology-of-money': {
    id: 'psychology-of-money',
    title: 'The Psychology of Money Study Guide',
    desc: 'Deep-dive behavioral finance lessons contextualized for Kenya.',
    price: 700,
    type: 'ebook',
  },
  'the-mountain-is-you': {
    id: 'the-mountain-is-you',
    title: 'The Mountain Is You: Financial Blueprint',
    desc: 'Overcoming financial self-sabotage and building disciplined wealth habits.',
    price: 600,
    type: 'ebook',
  },
};

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  let product: any = null;

  try {
    product = await prisma.product.findUnique({
      where: { id: params.id },
    });
  } catch (error) {
    console.warn('Prisma lookup failed, checking local catalog fallback:', error);
  }

  if (!product && CATALOG_FALLBACK[params.id]) {
    product = CATALOG_FALLBACK[params.id];
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Product Not Found</h1>
        <p className="text-sm text-gray-600">
          The item you are attempting to checkout is unavailable or has expired.
        </p>
        <Link
          href="/digital"
          className="inline-block bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 transition"
        >
          ← Back to Digital Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/digital"
        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:text-blue-700"
      >
        ← Back to Digital Products
      </Link>
      <CheckoutForm product={product} />
    </div>
  );
}
