import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import Image from 'next/image';
import binanceLogo from '../../../assets/Binance logo.png';

export const dynamic = 'force-dynamic';

export default async function BlogPost({ params }: { params: { id: string } }) {
  const { id } = params;
  const isCryptoArticle = id === 'crypto-investing-guide';

  let title = 'Untitled Post';
  let content = '';
  let createdAt = new Date();

  // 1. Try reading from Database
  try {
    const dbPost = await prisma.post.findUnique({
      where: { id },
    });
    if (dbPost) {
      title = dbPost.title;
      content = dbPost.content;
      createdAt = dbPost.createdAt;
    }
  } catch (err) {
    // skip to file read
  }

  // 2. Try reading from markdown file
  if (!content) {
    let filePath = path.join(process.cwd(), 'app', 'blog', `${id}.md`);
    if (id === 'Posts') {
      filePath = path.join(process.cwd(), 'app', 'admin', 'Posts.md');
    }

    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const lines = fileContents.split('\n');
      const titleLine = lines[0] || '';
      title = titleLine.replace(/#+\s*/, '').replace(/📘/g, '').trim() || 'Untitled Post';
      content = fileContents;
      createdAt = fs.statSync(filePath).ctime;
    }
  }

  if (!content) {
    return notFound();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:text-blue-700"
      >
        ← Back to Blog
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 space-y-6">
        <div className="space-y-3 pb-6 border-b border-gray-100">
          <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded uppercase tracking-wider">
            Finance Article
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
            {title}
          </h1>
          <p className="text-xs text-gray-500">
            Published on{' '}
            {new Date(createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Article Body */}
        <article className="prose prose-slate prose-headings:font-bold prose-a:text-blue-700 prose-img:rounded-xl max-w-none text-sm sm:text-base leading-relaxed text-gray-800 space-y-4">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </article>

        {isCryptoArticle && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <div className="flex items-center gap-4">
              <Image src={binanceLogo} alt="Binance" width={120} height={60} className="h-12 w-auto object-contain" />
              <div>
                <h2 className="text-sm font-bold text-gray-900">Interested in exploring crypto?</h2>
                <p className="mt-1 text-xs text-gray-600">Review Binance’s terms, fees, and risks before opening an account.</p>
              </div>
            </div>
            <a
              href="https://www.binance.com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_0HVGC&utm_medium=app_share_link_whatsapp&utm_source=referral_entrance"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-blue-800"
            >
              Open Low-Fee Account ↗
            </a>
          </div>
        )}

        {/* Author / Community CTA */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50/50 p-6 rounded-xl">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Found this helpful?</h3>
            <p className="text-xs text-gray-600 mt-0.5">
              Explore our interactive financial simulators to put these strategies into practice.
            </p>
          </div>
          <Link
            href="/tools"
            className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow whitespace-nowrap transition"
          >
            Explore Financial Tools →
          </Link>
        </div>
      </div>
    </div>
  );
}
