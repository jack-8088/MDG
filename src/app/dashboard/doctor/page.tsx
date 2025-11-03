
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
import { appointments, caseHistory, doctorPatients, doctors } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Activity, Users, Calendar, FileText } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/firebase';


export default function DoctorDashboard() {
  const { user } = useUser();
  
  // In a real app, you would fetch doctor data based on the logged-in user's ID.
  // For this demo, we'll find the doctor from the mock data.
  const doctor = doctors.find(d => d.name.toLowerCase().includes(user?.email?.split('@')[0] || ''));


  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'Upcoming'
  ).slice(0, 4);

  const recentActivity = caseHistory.slice(0, 5);

  return (
    <div className="grid gap-6">
       <div className="mb-6 flex items-center gap-4">
        {doctor && (
            <Avatar className="h-16 w-16">
              <AvatarImage src={doctor.avatarUrl} />
              <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
            </Avatar>
        )}
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Welcome back, {doctor?.name || 'Doctor'}!
          </h1>
          <p className="text-muted-foreground">
            Here's a quick overview of your clinic's activities.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorPatients.length}</div>
            <p className="text-xs text-muted-foreground">
              +2 new patients this month
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
            <p className="text-xs text-muted-foreground">
              {appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length} scheduled for today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Cases</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              3 cases require follow-up
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentActivity.length}</div>
            <p className="text-xs text-muted-foreground">
              New case notes and updates
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>My Patients</CardTitle>
            <CardDescription>
              An overview of your current patients.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctorPatients.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>
                        <Badge variant={p.lastActivity === 'New Case' ? 'default' : 'secondary'}>
                            {p.lastActivity}
                        </Badge>
                    </TableCell>
                    <TableCell>{p.lastVisit}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">View History</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Recent Case Updates</CardTitle>
                <CardDescription>Latest notes from patient consultations.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                {recentActivity.map(activity => (
                    <div key={activity.id} className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                           <AvatarFallback>{activity.patientName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                         <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">{activity.title}</p>
                            <p className="text-sm text-muted-foreground">
                                Patient: {activity.patientName} - {new Date(activity.date).toLocaleDateString()}
                            </p>
                         </div>
                    </div>
                ))}
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
