import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const FALLBACK_VIDEOS = [
  {
    id: 'zMeRhyf-Rbg',
    title: 'The Complete Map to Getting Rich',
    category: 'Wealth Building',
  },
  {
    id: 'Q2sCfUkd_QY',
    title: '5 Common Finance Rules That Don’t Apply in Kenya',
    category: 'Kenya Finance',
  },
  {
    id: '6wRxJBdu7z4',
    title: 'Beginners Guide to Investing in Shares in Kenya - Nairobi Securities Exchange',
    category: 'NSE & Stocks',
  },
  {
    id: 'zTsAWwv47AU',
    title: 'Personal Finance Audit: 19 Questions to Ask Yourself',
    category: 'Budgeting & Mindset',
  },
  {
    id: 'HktqGtSaleI',
    title: 'Best Investment Options in Kenya (MMF, SACCOs, Bonds)',
    category: 'Investing',
  },
  {
    id: 'ymiTz5Og9q0',
    title: 'Why Reducing Your Personal Expenses is Not Enough!',
    category: 'Income Growth',
  },
];

function normalizePlaylistId(value: string | undefined) {
  if (!value) return '';
  const raw = value.trim();
  if (!raw) return '';

  if (/^https?:\/\//i.test(raw) || raw.startsWith('www.')) {
    try {
      const url = new URL(raw.includes('://') ? raw : `https://${raw}`);
      const listId = url.searchParams.get('list');
      if (listId) return listId;

      const segments = url.pathname.split('/').filter(Boolean);
      return segments[segments.length - 1] || '';
    } catch {
      // fall through
    }
  }

  const match = raw.match(/list=([A-Za-z0-9_-]+)/i);
  if (match) return match[1];

  return raw;
}

function normalizeVideoId(value: string | undefined) {
  if (!value) return '';
  const raw = value.trim();
  if (!raw) return '';

  if (/^https?:\/\//i.test(raw) || raw.startsWith('www.')) {
    try {
      const url = new URL(raw.includes('://') ? raw : `https://${raw}`);
      if (url.hostname.includes('youtube.com') || url.hostname.includes('youtu.be')) {
        if (url.pathname.includes('/embed/')) {
          return url.pathname.split('/embed/')[1]?.split('/')[0] || '';
        }
        if (url.pathname.startsWith('/shorts/')) {
          return url.pathname.split('/shorts/')[1]?.split('/')[0] || '';
        }
        return url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop() || '';
      }
    } catch {
      // fall through
    }
  }

  const match = raw.match(/[A-Za-z0-9_-]{11}/);
  return match ? match[0] : raw;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const playlistId = normalizePlaylistId(
      searchParams.get('playlistId') ||
        process.env.NEXT_PUBLIC_YT_PLAYLIST_ID ||
        'PLwarXDNlUyjJ4R_gaIF_ado0gZ0Undk_M'
    );
    const key = (process.env.YOUTUBE_API_KEY || '').trim();

    const isPlaceholderKey =
      !key ||
      key === 'your_google_api_key' ||
      key.startsWith('your_') ||
      key.includes('placeholder');

    if (isPlaceholderKey || !playlistId) {
      return NextResponse.json({ items: FALLBACK_VIDEOS });
    }

    const api = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=25&playlistId=${encodeURIComponent(
      playlistId
    )}&key=${encodeURIComponent(key)}`;

    const r = await fetch(api, { next: { revalidate: 3600 } });
    if (!r.ok) {
      console.warn(`YouTube API returned status ${r.status}, using fallback videos`);
      return NextResponse.json({ items: FALLBACK_VIDEOS });
    }

    const j = await r.json();
    if (!j.items || !Array.isArray(j.items) || j.items.length === 0) {
      return NextResponse.json({ items: FALLBACK_VIDEOS });
    }

    const items = j.items
      .map((it: any) => {
        const videoId = normalizeVideoId(
          it.snippet?.resourceId?.videoId || it.snippet?.thumbnails?.default?.url
        );
        const title = it.snippet?.title || 'Financial Lesson';
        if (!videoId || title === 'Private video' || title === 'Deleted video') {
          return null;
        }
        return {
          id: videoId,
          title,
          category: 'Video Lesson',
        };
      })
      .filter(Boolean);

    return NextResponse.json({ items: items.length > 0 ? items : FALLBACK_VIDEOS });
  } catch (err: any) {
    console.error('YouTube route error:', err);
    return NextResponse.json({ items: FALLBACK_VIDEOS });
  }
}

