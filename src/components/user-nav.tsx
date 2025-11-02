import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { patient } from '@/lib/data';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

export function UserNav() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 rounded-md p-2">
        <Avatar className="h-10 w-10">
          <AvatarImage src={patient.avatarUrl} alt={patient.name} />
          <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col truncate">
          <span className="font-semibold text-sidebar-foreground">
            {patient.name}
          </span>
          <span className="text-xs text-sidebar-foreground/70">
            {patient.email}
          </span>
        </div>
      </div>
      <SidebarMenu>
        <SidebarMenuItem>
          <Link href="/" passHref legacyBehavior>
            <SidebarMenuButton asChild tooltip="Log Out" className="font-semibold">
              <a>
                <LogOut />
                <span>Log Out</span>
              </a>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
