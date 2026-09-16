'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';

// Prevent FontAwesome from automatically injecting CSS since we imported it explicitly
config.autoAddCss = false;

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <Link href="/" className="text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
              <span>🇰🇪</span>
              <span>PesaSharp</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Kenya’s modern financial education platform. Free simulators, guides, and tools to help you save, invest, and build wealth.
            </p>
          </div>

          {/* Learning & Guides */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Learning</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/learning" className="hover:text-white transition">Learning Hub</Link>
              </li>
              <li>
                <Link href="/learning/investing" className="hover:text-white transition">Investing Guide</Link>
              </li>
              <li>
                <Link href="/learning/saving" className="hover:text-white transition">Saving Guide</Link>
              </li>
              <li>
                <Link href="/learning/debt" className="hover:text-white transition">Debt Guide</Link>
              </li>
              <li>
                <Link href="/learning/videos" className="hover:text-white transition">Video Masterclasses</Link>
              </li>
            </ul>
          </div>

          {/* Tools & Calculators */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Tools</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/tools" className="hover:text-white transition">All Financial Tools</Link>
              </li>
              <li>
                <Link href="/tools/budget" className="hover:text-white transition">50/30/20 Budget Planner</Link>
              </li>
              <li>
                <Link href="/tools/debt" className="hover:text-white transition">Debt Payoff Calculator</Link>
              </li>
              <li>
                <Link href="/tools/savings" className="hover:text-white transition">Savings Goal Tracker</Link>
              </li>
              <li>
                <Link href="/tools/investments" className="hover:text-white transition">Investment Simulator</Link>
              </li>
            </ul>
          </div>

          {/* Store & Community */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Community</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link href="/digital" className="hover:text-white transition">Digital Books & Playbooks</Link>
              </li>
              <li>
                <Link href="/merch" className="hover:text-white transition">Official Merch Store</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">Financial Blog</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">About Us</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with Social Icons */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} PesaSharp Kenya. All rights reserved.</p>

          <div className="flex items-center space-x-5">
            <a
              href="https://x.com/moneyacademyKE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition text-base"
              aria-label="Twitter X"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a
              href="https://youtube.com/playlist?list=PLwarXDNlUyjJ4R_gaIF_ado0gZ0Undk_M&si=BJGkf5XBpUH_fDrz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-red-500 transition text-base"
              aria-label="YouTube"
            >
              <FontAwesomeIcon icon={faYoutube} />
            </a>
            <a
              href="https://www.instagram.com/simplyougrow/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-pink-500 transition text-base"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
