
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Search } from 'lucide-react';
import { PatientActions } from './components/patient-actions';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import type { DoctorPatient } from '@/lib/types';
import { collection, query } from 'firebase/firestore';
import React, { useEffect, useState, useMemo } from 'react';
import { doctorPatients as initialDoctorPatients } from '@/lib/data';
import { setDoc, doc } from 'firebase/firestore';
import { Input } from '@/components/ui/input';


function SeedInitialData() {
    const firestore = useFirestore();
    const { user } = useUser();
  
    useEffect(() => {
      if (user) {
        const seedData = async () => {
          const doctorPatientsCollection = collection(firestore, 'doctors', user.uid, 'patients');
          for (const patient of initialDoctorPatients) {
            // Use patient id if available, otherwise Firestore will generate one
            const patientRef = doc(doctorPatientsCollection, patient.id);
            try {
              await setDoc(patientRef, {
                  name: patient.name,
                  lastActivity: patient.lastActivity,
                  lastVisit: patient.lastVisit,
                  avatarUrl: patient.avatarUrl
              });
            } catch (error) {
              console.error("Error seeding patient data:", error);
            }
          }
        };
        // This is a simple seeding strategy. In a real app you might want this to be more robust,
        // e.g., checking if data already exists to prevent overwriting.
        // For this demo, we'll just run it once on mount if the user is a doctor.
        seedData();
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, firestore]);
  
    return null;
}


function PatientTable({ title, patients, badgeVariant }: { title: string, patients: DoctorPatient[], badgeVariant: 'default' | 'secondary' | 'outline' | 'destructive' | null | undefined }) {
    if (!patients || patients.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">No patients in this category.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[350px]">Patient</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Visit</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {patients.map((patient) => (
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
                                    <Badge variant={badgeVariant}>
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
    )
}

export default function CaseHistorySelectionPage() {
    const firestore = useFirestore();
    const { user } = useUser();
    const [searchTerm, setSearchTerm] = useState('');

    const doctorPatientsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'doctors', user.uid, 'patients'));
    }, [firestore, user]);

    const { data: doctorPatients, isLoading } = useCollection<DoctorPatient>(doctorPatientsQuery);

    const isDoctor = user?.email === 'evelyn.reed@example.com';

    const filteredPatients = useMemo(() => {
        if (!doctorPatients) return [];
        return doctorPatients.filter(patient => 
            patient.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [doctorPatients, searchTerm]);

    const newCases = useMemo(() => filteredPatients.filter(p => p.lastActivity === 'New'), [filteredPatients]);
    const ongoingCases = useMemo(() => filteredPatients.filter(p => p.lastActivity === 'Ongoing'), [filteredPatients]);
    const pastCases = useMemo(() => filteredPatients.filter(p => p.lastActivity === 'Past'), [filteredPatients]);
    

    if (isLoading) {
        return <div>Loading patients...</div>
    }

  return (
    <div className='space-y-6'>
        {isDoctor && <SeedInitialData />}
      <div className="flex items-center justify-between">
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

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
            placeholder="Search by patient name..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-8">
          <PatientTable title="New Cases" patients={newCases} badgeVariant="default" />
          <PatientTable title="Ongoing Cases" patients={ongoingCases} badgeVariant="secondary" />
          <PatientTable title="Past Cases" patients={pastCases} badgeVariant="outline" />
      </div>
    </div>
  );
}
