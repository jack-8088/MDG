
'use client';

import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Doctor } from '@/lib/types';
import { DoctorActions } from './components/doctor-actions';

export default function ManageDoctorsPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');

  const doctorsQuery = useMemoFirebase(() => {
    return collection(firestore, 'doctors');
  }, [firestore]);

  const { data: doctorsData, isLoading } = useCollection<Doctor>(doctorsQuery);

  const filteredDoctors = useMemo(() => {
    if (!doctorsData) return [];
    return doctorsData.filter(doctor =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, doctorsData]);

  return (
    <div className='space-y-6'>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Manage Doctors
          </h1>
          <p className="text-muted-foreground">
            Add, edit, or remove doctor profiles from the application.
          </p>
        </div>
        <DoctorActions mode="add">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Doctor
          </Button>
        </DoctorActions>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or specialty..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[350px]">Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">Loading doctors...</TableCell>
                </TableRow>
              )}
              {!isLoading && filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={doctor.avatarUrl} alt={doctor.name} />
                        <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{doctor.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{doctor.specialty}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                       <DoctorActions mode="edit" doctor={doctor}>
                          <Button variant="ghost" size="sm">Edit</Button>
                       </DoctorActions>
                       <DoctorActions mode="remove" doctor={doctor}>
                          <Button variant="destructive" size="sm">Remove</Button>
                       </DoctorActions>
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
