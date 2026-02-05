'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/', label: 'AI 번호생성', icon: '🎰' },
  { href: '/calculators/probability', label: '확률 계산기', icon: '🎯' },
  { href: '/calculators/prize', label: '당첨금 계산기', icon: '💰' },
  { href: '/calculators/tax', label: '세금 계산기', icon: '🧾' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="w-full border-b border-white/10 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-yellow-600/20 text-yellow-400 shadow-lg shadow-yellow-600/10'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
