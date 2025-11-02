'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export function UserNav() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (isUserLoading) {
    return (
        <div className="flex items-center gap-2 rounded-md p-2">
            <div className="h-10 w-10 bg-muted rounded-full animate-pulse" />
            <div className="flex flex-col gap-2">
                <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                <div className="h-3 w-32 bg-muted rounded animate-pulse" />
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 rounded-md p-2">
        <Avatar className="h-10 w-10">
          <AvatarImage src={user?.photoURL || undefined} alt={user?.displayName || ''} />
          <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col truncate">
          <span className="font-semibold text-sidebar-foreground">
            {user?.displayName || user?.email}
          </span>
          <span className="text-xs text-sidebar-foreground/70">
            {user?.email}
          </span>
        </div>
      </div>
      <SidebarMenu>
        <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Log Out" className="font-semibold" onClick={handleLogout}>
              <a>
                <LogOut />
                <span>Log Out</span>
              </a>
            </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
