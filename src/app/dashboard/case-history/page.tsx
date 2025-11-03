
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { doctorPatients } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

export default function CaseHistorySelectionPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Select a Patient
        </h1>
        <p className="text-muted-foreground">
          Choose a patient to view their detailed case history.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctorPatients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-lg transition-shadow">
             <CardHeader className="flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={patient.avatarUrl} alt={patient.name} />
                    <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-headline text-lg">{patient.name}</CardTitle>
                    <CardDescription>Last visit: {patient.lastVisit}</CardDescription>
                </div>
             </CardHeader>
            <CardContent>
                <Button asChild className="w-full">
                    <Link href="/dashboard/case-history/1">View History</Link>
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
