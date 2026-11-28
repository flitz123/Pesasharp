import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface PostSummary {
  id: string;
  title: string;
  excerpt: string;
  createdAt: string;
  source: 'database' | 'markdown';
}

export default async function BlogPage() {
  const posts: PostSummary[] = [];

  // 1. Fetch DB posts from Prisma
  try {
    const dbPosts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    });
    for (const p of dbPosts) {
      posts.push({
        id: p.id,
        title: p.title,
        excerpt: p.content.slice(0, 160).replace(/[#*`_]/g, '') + '...',
        createdAt: p.createdAt.toISOString(),
        source: 'database',
      });
    }
  } catch (error) {
    console.warn('Prisma DB posts lookup skipped:', error);
  }

  // 2. Fetch Markdown posts from app/blog
  try {
    const blogDirectory = path.join(process.cwd(), 'app', 'blog');
    if (fs.existsSync(blogDirectory)) {
      const blogFilenames = fs.readdirSync(blogDirectory);
      blogFilenames
        .filter((filename) => filename.endsWith('.md'))
        .forEach((filename) => {
          const filePath = path.join(blogDirectory, filename);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const lines = fileContents.split('\n');
          const titleLine = lines[0] || '';
          const title = titleLine.replace(/#+\s*/, '').replace(/📘/g, '').trim() || 'Untitled Post';
          const excerpt = lines.slice(1, 5).join(' ').replace(/[#*`_]/g, '').slice(0, 160) + '...';
          const id = filename.replace('.md', '');
          const stat = fs.statSync(filePath);
          posts.push({
            id,
            title,
            excerpt,
            createdAt: stat.ctime.toISOString(),
            source: 'markdown',
          });
        });
    }
  } catch (error) {
    console.warn('Markdown blog read skipped:', error);
  }

  // Sort by createdAt descending
  posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 rounded-2xl shadow-lg">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 bg-white/10 text-blue-200 border border-white/15 text-xs font-semibold rounded-full uppercase tracking-wider">
            Insights & Strategy
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            PesaSharp Financial Blog
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            In-depth analysis, book summaries, wealth strategies, and actionable advice to help you navigate personal finance in Kenya.
          </p>
        </div>
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-500">
          No blog posts published yet. Check back shortly!
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                  {post.id === 'crypto-investing-guide'
                    ? 'Crypto Guide'
                    : post.source === 'database'
                      ? 'Article'
                      : 'Book Deep Dive'}
                </span>
                <h2 className="text-lg font-bold text-gray-900 leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs text-gray-400">
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <Link
                  href={`/blog/${post.id}`}
                  className="text-xs sm:text-sm font-bold text-blue-900 hover:text-blue-700 inline-flex items-center gap-1"
                >
                  Read Full Article →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
