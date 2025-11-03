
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
  HeartPulse
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, role: 'patient' },
  { href: '/dashboard/doctor', label: 'Doctor Dashboard', icon: HeartPulse, role: 'doctor' },
  { href: '/dashboard/appointments', label: 'Appointments', icon: Calendar, role: 'all' },
  { href: '/dashboard/case-history', label: 'Case History', icon: FileText, role: 'all' },
  { href: '/dashboard/telehealth', label: 'Telehealth', icon: Video, role: 'all' },
  { href: '/dashboard/repertory-search', label: 'Repertory Search', icon: Search, role: 'all' },
  { href: '/dashboard/remedies', label: 'Remedies', icon: Pill, role: 'all' },
];

const accountItems = [
    { href: '/dashboard/profile', label: 'Profile', icon: User, role: 'all' },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings, role: 'all' },
]

// A simple (and not very secure) way to check roles for the demo.
// In a real app, this would be based on custom claims or a database lookup.
const DEMO_DOCTOR_EMAIL = 'evelyn.reed@example.com';
const useRole = () => {
    const { user } = useUser();
    if (user?.email === DEMO_DOCTOR_EMAIL) {
        return 'doctor';
    }
    return 'patient';
}


export function DashboardNav() {
  const pathname = usePathname();
  const role = useRole();
  const { setOpenMobile, isMobile } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const renderNav = (items: typeof navItems) => (
    <SidebarMenu>
      {items.filter(item => item.role === 'all' || item.role === role).map((item) => {
        const isActive = pathname === item.href;
        return (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={item.label}
              className={cn('font-semibold')}
              onClick={handleLinkClick}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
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
