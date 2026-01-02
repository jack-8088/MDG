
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
  HeartPulse,
  Shield,
  Briefcase,
  Bot,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import Image from 'next/image';

const patientNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/appointments', label: 'Appointments', icon: Calendar },
  { href: '/dashboard/telehealth', label: 'Telehealth', icon: Video },
];

const doctorNavItems = [
  { href: '/dashboard/doctor', label: 'Doctor Dashboard', icon: HeartPulse },
  { href: '/dashboard/case-history', label: 'Manage Patients', icon: FileText },
  { href: '/dashboard/repertory-search', label: 'Repertory Search', icon: Search },
  { href: '/dashboard/remedies', label: 'Remedies', icon: Pill },
];

const adminNavItems = [
    { href: '/dashboard/admin/doctors', label: 'Manage Doctors', icon: Briefcase },
    { href: '/dashboard/admin/diseases', label: 'Manage Diseases', icon: Bot },
];

const accountItems = [
    { href: '/dashboard/profile', label: 'Profile', icon: User },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

// A simple (and not very secure) way to check roles for the demo.
// In a real app, this would be based on custom claims or a database lookup.
const DEMO_DOCTOR_EMAIL = 'd.g.gholap@example.com';
const DEMO_ADMIN_EMAIL = 'admin@example.com';

const useRole = () => {
    const { user } = useUser();
    if (user?.email === DEMO_ADMIN_EMAIL) {
        return 'admin';
    }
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

  const renderNav = (items: {href: string, label: string, icon: React.ElementType}[]) => (
    <SidebarMenu>
      {items.map((item) => {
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
      <div>
        {role === 'patient' && renderNav(patientNavItems)}
        {role === 'doctor' && renderNav(doctorNavItems)}
        {role === 'admin' && (
            <>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith('/dashboard/admin')}
                    tooltip={'Admin Dashboard'}
                    className={cn('font-semibold')}
                    onClick={handleLinkClick}
                    >
                    <Link href={'/dashboard/admin'}>
                        <Shield />
                        <span>Admin</span>
                    </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
             {pathname.startsWith('/dashboard/admin') && (
                <div className='ml-4'>
                    {renderNav(adminNavItems)}
                </div>
             )}
            </>
        )}
      </div>
      {renderNav(accountItems)}
  </div>;
}
