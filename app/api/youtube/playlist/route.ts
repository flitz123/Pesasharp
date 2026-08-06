import { NextResponse } from 'next/server';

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
            // fall through below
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
            // fall through to the simple extraction below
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
        const key = process.env.YOUTUBE_API_KEY || '';

        if (!playlistId || !key) {
            return NextResponse.json({
                items: [
                    { id: normalizeVideoId('https://youtu.be/zMeRhyf-Rbg?si=k0nELv3EpRwrvG5O'), title: 'The Complete Map to Getting Rich' },
                    { id: normalizeVideoId('https://youtu.be/Q2sCfUkd_QY?si=4gFpwLHoO0iyNm1l'), title: '5 Common Finance Rules That Don’t Apply in Kenya' },
                    { id: normalizeVideoId('https://youtu.be/6wRxJBdu7z4?si=Xn6kgAVcInM_aBWo'), title: 'Beginners Guide to Investing in Shares in Kenya - Nairobi Stock Exchange Investments' },
                    { id: normalizeVideoId('https://youtu.be/zTsAWwv47AU?si=gduMVmTx7HTqrdcU'), title: 'Personal Finance Audit: 19 Questions to ask yourself' },
                    { id: normalizeVideoId('https://youtu.be/HktqGtSaleI?si=Ej9XJ7zq-HWy1pQu'), title: 'Best Investment Options in Kenya' },
                    { id: normalizeVideoId('https://youtu.be/ymiTz5Og9q0?si=_lKWEC7jdPGnjHLU'), title: 'Why Reducing Your Personal Expenses is Not Enough!' },
                ],
            });
        }

        const api = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=25&playlistId=${playlistId}&key=${key}`;
        const r = await fetch(api);
        const j = await r.json();

        const items = (j.items || []).map((it: any) => ({
            id: normalizeVideoId(it.snippet?.resourceId?.videoId || it.snippet?.thumbnails?.default?.url),
            title: it.snippet?.title,
        }));

        return NextResponse.json({ items });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
