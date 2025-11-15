
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { appointments, patient } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, TestTube2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { WellnessChart } from './components/wellness-chart';
import { useUser } from '@/firebase';
import DoctorDashboard from './doctor/page';
import AdminDashboard from './admin/page';

// A simple (and not very secure) way to check roles for the demo.
// In a real app, this would be based on custom claims or a database lookup.
const DEMO_DOCTOR_EMAIL = 'evelyn.reed@example.com';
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


function PatientDashboard() {
  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'Upcoming'
  ).slice(0, 3);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-3">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Welcome back, {patient.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a quick overview of your health dashboard.
        </p>
      </div>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
          <CardDescription>
            You have {upcomingAppointments.length} upcoming appointments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Practitioner</TableHead>
                <TableHead className="hidden sm:table-cell">Specialty</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingAppointments.map((appt) => (
                <TableRow key={appt.id}>
                  <TableCell className="font-medium">
                    {appt.practitioner}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary">{appt.specialty}</Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(appt.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} at {appt.time}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/dashboard/telehealth">Join Call</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              From Dr. Reed and Dr. Thorne
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Latest Lab Results</CardTitle>
            <TestTube2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Ready</div>
            <p className="text-xs text-muted-foreground">
              Blood panel from Aug 5, 2024
            </p>
          </CardContent>
        </Card>
      </div>

      <WellnessChart />

    </div>
  );
}

export default function DashboardPage() {
  const role = useRole();
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return <div>Loading...</div>; // Or a proper skeleton loader
  }
  
  if (role === 'admin') {
    return <AdminDashboard />;
  }
  if (role === 'doctor') {
    return <DoctorDashboard />;
  }

  return <PatientDashboard />;
}
