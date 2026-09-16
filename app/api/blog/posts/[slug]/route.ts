import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import prisma from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;

    // 1. Try DB
    try {
      const dbPost = await prisma.post.findUnique({
        where: { id: slug },
      });
      if (dbPost) {
        return NextResponse.json({
          title: dbPost.title,
          content: dbPost.content,
          createdAt: dbPost.createdAt,
        });
      }
    } catch (e) {
      // ignore
    }

    // 2. Try file
    const postsDirectory = path.join(process.cwd(), 'app', 'blog');
    const filePath = path.join(postsDirectory, `${slug}.md`);

    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      return NextResponse.json({ content });
    }

    return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch post' },
      { status: 500 }
    );
  }
}
