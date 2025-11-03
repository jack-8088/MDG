
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { Briefcase, Bot, Users } from 'lucide-react';
  
export default function AdminDashboard() {
  // In a real app, these numbers would come from your database.
  const stats = {
    doctors: 12,
    diseases: 45,
    patients: 230,
  };

  return (
    <div className="grid gap-6">
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage all application data from this central hub.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.doctors}</div>
            <p className="text-xs text-muted-foreground">
              +1 new doctor this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Managed Diseases</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.diseases}</div>
            <p className="text-xs text-muted-foreground">
              +5 new entries this quarter
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.patients}</div>
            <p className="text-xs text-muted-foreground">
              +20 new sign-ups this month
            </p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Quick links to manage your application data.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/dashboard/admin/doctors" className="flex flex-col items-center justify-center p-6 rounded-lg border bg-card hover:bg-accent transition-colors">
                <Briefcase className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Manage Doctors</h3>
            </Link>
             <Link href="/dashboard/admin/diseases" className="flex flex-col items-center justify-center p-6 rounded-lg border bg-card hover:bg-accent transition-colors">
                <Bot className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">Manage Diseases</h3>
            </Link>
             <Link href="/dashboard/case-history" className="flex flex-col items-center justify-center p-6 rounded-lg border bg-card hover:bg-accent transition-colors">
                <Users className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">View Patients</h3>
            </Link>
        </CardContent>
       </Card>
    </div>
  );
}

import Link from 'next/link';
