
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
  } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DoctorPatient, FirebasePatient } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Edit, Calendar as CalendarIcon } from 'lucide-react';
import { addDoc, collection, doc, serverTimestamp, setDoc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useUser } from '@/firebase';
import React, { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


type PatientActionsProps = {
    mode: 'add' | 'edit' | 'remove';
    children: React.ReactNode;
    patient?: DoctorPatient;
};

export function PatientActions({ mode, children, patient }: PatientActionsProps) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const { user } = useUser();
    
    const [name, setName] = useState(patient?.name || '');
    const [date, setDate] = useState<Date | undefined>(patient?.lastVisit ? new Date(patient.lastVisit) : new Date());
    const [status, setStatus] = useState<'New' | 'Ongoing' | 'Past'>(patient?.lastActivity || 'New');


    const handleAction = async () => {
        if (!user || !firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in and Firestore must be available.' });
            return;
        }

        if (!name || !date) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please fill out all fields.' });
            return;
        }

        const doctorPatientsCollection = collection(firestore, 'doctors', user.uid, 'patients');
        const lastVisit = format(date, 'yyyy-MM-dd');

        try {
            if (mode === 'add') {
                const newPatient: Omit<FirebasePatient, 'id'> = {
                    name,
                    lastVisit,
                    lastActivity: status,
                    avatarUrl: `https://picsum.photos/seed/${name.replace(/\s/g, '')}/200/200`
                };
                await addDoc(doctorPatientsCollection, newPatient);
                toast({ title: 'Patient Added', description: `${name} has been added to your patient list.` });
            } else if (mode === 'edit' && patient) {
                const patientRef = doc(firestore, 'doctors', user.uid, 'patients', patient.id);
                await setDoc(patientRef, { name, lastVisit, lastActivity: status }, { merge: true });
                toast({ title: 'Patient Updated', description: `Details for ${name} have been updated.` });
            } else if (mode === 'remove' && patient) {
                const patientRef = doc(firestore, 'doctors', user.uid, 'patients', patient.id);
                await deleteDoc(patientRef);
                toast({ title: 'Patient Removed', description: `${patient.name} has been removed from your list.` });
            }
        } catch (error: any) {
            console.error("Firestore error:", error);
            toast({ variant: 'destructive', title: 'Error', description: error.message || 'An error occurred. Please try again.' });
        }
    }

    if (mode === 'remove') {
        return (
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    {children}
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove the patient record for <span className="font-bold">{patient?.name}</span>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleAction}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        );
    }
    
    const title = mode === 'add' ? 'Add New Patient' : `Edit ${patient?.name}`;
    const description = mode === 'add' ? 'Enter the details for the new patient.' : `Update the details for ${patient?.name}.`;


    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {mode === 'add' ? <PlusCircle/> : <Edit/>}
                        {title}
                    </DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Case Status</Label>
                        <Select onValueChange={(value: 'New' | 'Ongoing' | 'Past') => setStatus(value)} defaultValue={status}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select case status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="New">New</SelectItem>
                                <SelectItem value="Ongoing">Ongoing</SelectItem>
                                <SelectItem value="Past">Past</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="lastVisit" className="text-right">Last Visit</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "col-span-3 justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button type="submit" onClick={handleAction}>Save Changes</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
