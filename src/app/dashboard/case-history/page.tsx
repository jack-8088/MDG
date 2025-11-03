
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { doctorPatients } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { PatientActions } from './components/patient-actions';

export default function CaseHistorySelectionPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
            Manage Patients
            </h1>
            <p className="text-muted-foreground">
            View, edit, and manage your patient records.
            </p>
        </div>
        <PatientActions mode="add">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Patient
            </Button>
        </PatientActions>
      </div>

      <Card>
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[350px]">Patient</TableHead>
                        <TableHead>Last Activity</TableHead>
                        <TableHead>Last Visit</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {doctorPatients.map((patient) => (
                        <TableRow key={patient.id}>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={patient.avatarUrl} alt={patient.name} />
                                        <AvatarFallback>{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <div className="font-medium">{patient.name}</div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={patient.lastActivity === 'New Case' ? 'default' : 'secondary'}>
                                    {patient.lastActivity}
                                </Badge>
                            </TableCell>
                            <TableCell>{patient.lastVisit}</TableCell>
                            <TableCell className="text-right">
                               <div className="flex justify-end gap-2">
                                 <Button variant="outline" size="sm" asChild>
                                    <Link href={`/dashboard/case-history/${patient.id}`}>View History</Link>
                                 </Button>
                                 <PatientActions mode="edit" patient={patient}>
                                    <Button variant="ghost" size="sm">Edit</Button>
                                 </PatientActions>
                                 <PatientActions mode="remove" patient={patient}>
                                    <Button variant="destructive" size="sm">Remove</Button>
                                  </PatientActions>
                               </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}

