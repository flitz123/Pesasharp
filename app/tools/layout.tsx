'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const toolsNav = [
  { name: 'Overview', href: '/tools', icon: '📊' },
  { name: '50/30/20 Budget', href: '/tools/budget', icon: '📝' },
  { name: 'Debt Payoff Calculator', href: '/tools/debt', icon: '🛡️' },
  { name: 'Savings Goal Tracker', href: '/tools/savings', icon: '💰' },
  { name: 'Investment Simulator', href: '/tools/investments', icon: '📈' },
];

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      {/* Top Navigation Tabs for mobile & tablet */}
      <div className="flex md:hidden overflow-x-auto pb-2 gap-2 border-b border-gray-200">
        {toolsNav.map((tool) => {
          const isActive = pathname === tool.href;
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className={`whitespace-nowrap px-3 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
                isActive
                  ? 'bg-blue-900 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>{tool.icon}</span>
              <span>{tool.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Main Grid: Sidebar for Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="hidden md:block col-span-1 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2">
              Financial Suite
            </h2>
            <nav className="flex flex-col space-y-1">
              {toolsNav.map((tool) => {
                const isActive = pathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2.5 ${
                      isActive
                        ? 'bg-blue-900 text-white font-semibold shadow-sm'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-blue-900'
                    }`}
                  >
                    <span>{tool.icon}</span>
                    <span>{tool.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white p-4 rounded-xl shadow-sm space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Need Assistance?
            </h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Read our comprehensive guides in the Learning Hub to master these calculations.
            </p>
            <Link
              href="/learning"
              className="inline-block text-xs font-semibold text-white underline pt-1 hover:text-blue-200"
            >
              Go to Learning Hub →
            </Link>
          </div>
        </aside>

        {/* Content Area */}
        <div className="col-span-1 md:col-span-3">
          {children}
        </div>
      </div>
    </div>
  );
}
