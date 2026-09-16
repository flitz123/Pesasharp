'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link';

interface VideoItem {
  id: string;
  title: string;
  category?: string;
}

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch videos');
  return res.json();
};

export default function VideosPage() {
  const { data, error, isLoading } = useSWR<{ items: VideoItem[] }>(
    '/api/youtube/playlist',
    fetcher,
    { revalidateOnFocus: false }
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const items = data?.items || [];

  const categories = ['All', ...Array.from(new Set(items.map((v) => v.category || 'Lesson')))];

  const filteredItems = items.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || video.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Video Academy
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Financial Video Masterclasses
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Watch carefully curated lessons on investing in Kenya, SACCOs, Nairobi Securities Exchange, money psychology, and wealth building.
          </p>
        </div>
      </div>

      {/* Controls & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="w-full sm:w-72">
          <input
            type="text"
            placeholder="Search video lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          />
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
            >
              <div className="aspect-video bg-gray-200" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Grid */}
      {!isLoading && filteredItems.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((v) => (
            <div
              key={v.id}
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <h2 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
                  {v.title}
                </h2>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-50">
                  <span className="font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                    {v.category || 'Kenya Finance'}
                  </span>
                  <a
                    href={`https://youtu.be/${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    Open on YouTube ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredItems.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-3">
          <p className="text-lg font-medium text-gray-800">No videos found</p>
          <p className="text-sm text-gray-500">
            {searchQuery
              ? `No videos match "${searchQuery}". Try a different search term.`
              : 'Video lessons are currently being updated.'}
          </p>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-sm text-blue-600 hover:underline font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-blue-50/50 rounded-xl border border-blue-100">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Want written guides instead?</h3>
          <p className="text-xs text-gray-600">
            Explore step-by-step PDF guides on SACCOs, MMFs, debt payoff, and business budgeting.
          </p>
        </div>
        <Link
          href="/learning"
          className="inline-flex items-center px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg shadow hover:bg-blue-800 transition-colors"
        >
          Explore Learning Hub →
        </Link>
      </div>
    </div>
  );
}
