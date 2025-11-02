import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { appointments } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

function AppointmentList({ status }: { status: 'Upcoming' | 'Past' }) {
  const filteredAppointments = appointments.filter((a) => a.status === status);

  if (filteredAppointments.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border-2 border-dashed">
        <p className="text-muted-foreground">No {status.toLowerCase()} appointments.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {filteredAppointments.map((appt) => (
        <Card key={appt.id}>
          <CardHeader>
            <CardTitle>{appt.practitioner}</CardTitle>
            <CardDescription>{appt.specialty}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span>
                {new Date(appt.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{appt.time}</span>
            </div>
          </CardContent>
          <CardFooter>
            {status === 'Upcoming' && (
              <Button>Reschedule</Button>
            )}
            {status === 'Past' && (
              <Button variant="outline">View Notes</Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

export default function AppointmentsPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight mb-2">
          My Appointments
        </h1>
        <p className="text-muted-foreground mb-6">
          View your upcoming and past appointments.
        </p>
        <Tabs defaultValue="upcoming">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming">
            <AppointmentList status="Upcoming" />
          </TabsContent>
          <TabsContent value="past">
            <AppointmentList status="Past" />
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Book a New Appointment</CardTitle>
            <CardDescription>
              Select a date to see available slots.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={new Date()}
              className="rounded-md border"
            />
          </CardContent>
          <CardFooter>
            <Button className="w-full">Check Availability</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
