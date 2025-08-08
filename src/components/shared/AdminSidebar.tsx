// src/components/shared/AdminSidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, PlusSquare, History } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/scoreboard', label: '记分板', icon: Home },
  { href: '/record-game', label: '记录对局', icon: PlusSquare },
  { href: '/manage-players', label: '玩家管理', icon: Users },
  { href: '/history', label: '对局历史', icon: History },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 bg-gray-50 border-r flex-shrink-0">
      <div className="p-4">
        <h2 className="text-2xl font-bold text-gray-800">Seven Bridge</h2>
        <p className="text-sm text-gray-500">Scorer</p>
      </div>
      <nav className="flex flex-col p-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-gray-700 transition-all hover:bg-gray-200 hover:text-gray-900',
              pathname === link.href && 'bg-gray-200 text-gray-900'
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

