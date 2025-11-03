
'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { CommonDisease } from '@/lib/types';
import { DiseaseActions } from './components/disease-actions';

export default function ManageDiseasesPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');

  const diseasesQuery = useMemoFirebase(() => {
    return collection(firestore, 'commonDiseases');
  }, [firestore]);

  const { data: diseasesData, isLoading } = useCollection<CommonDisease>(diseasesQuery);

  const filteredDiseases = useMemo(() => {
    if (!diseasesData) return [];
    return diseasesData.filter(disease =>
      disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disease.symptoms.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, diseasesData]);

  return (
    <div className='space-y-6'>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Manage Diseases
          </h1>
          <p className="text-muted-foreground">
            Add, edit, or remove disease information from the homepage.
          </p>
        </div>
        <DiseaseActions mode="add">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Disease
          </Button>
        </DiseaseActions>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or symptoms..."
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
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Symptoms</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">Loading diseases...</TableCell>
                </TableRow>
              )}
              {!isLoading && filteredDiseases.map((disease) => (
                <TableRow key={disease.id}>
                  <TableCell>
                    <div className="relative h-12 w-16 rounded-md overflow-hidden">
                        <Image src={disease.imageUrl} alt={disease.name} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{disease.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">{disease.symptoms}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <DiseaseActions mode="edit" disease={disease}>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </DiseaseActions>
                      <DiseaseActions mode="remove" disease={disease}>
                        <Button variant="destructive" size="sm">Remove</Button>
                      </DiseaseActions>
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
