'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Video,
  Search,
  Pill,
  Settings,
  User,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/appointments', label: 'Appointments', icon: Calendar },
  { href: '/dashboard/case-history', label: 'Case History', icon: FileText },
  { href: '/dashboard/telehealth', label: 'Telehealth', icon: Video },
  { href: '/dashboard/repertory-search', label: 'Repertory Search', icon: Search },
  { href: '/dashboard/remedies', label: 'Remedies', icon: Pill },
];

const accountItems = [
    { href: '/dashboard/profile', label: 'Profile', icon: User },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export function DashboardNav() {
  const pathname = usePathname();

  const renderNav = (items: typeof navItems) => (
    <SidebarMenu>
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <SidebarMenuItem key={item.label}>
            <Link href={item.href} passHref legacyBehavior>
              <SidebarMenuButton
                asChild
                isActive={isActive}
                tooltip={item.label}
                className={cn('font-semibold')}
              >
                <a>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return <div className="flex flex-col justify-between h-full">
      {renderNav(navItems)}
      {renderNav(accountItems)}
  </div>;
}
