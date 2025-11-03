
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
import type { Doctor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { addDoc, collection, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import React, { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';

type DoctorActionsProps = {
    mode: 'add' | 'edit' | 'remove';
    children: React.ReactNode;
    doctor?: Doctor;
};

export function DoctorActions({ mode, children, doctor }: DoctorActionsProps) {
    const { toast } = useToast();
    const firestore = useFirestore();
    
    const [name, setName] = useState(doctor?.name || '');
    const [specialty, setSpecialty] = useState(doctor?.specialty || '');
    const [bio, setBio] = useState(doctor?.bio || '');
    const [avatarUrl, setAvatarUrl] = useState(doctor?.avatarUrl || '');

    const handleAction = async () => {
        if (!firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'Firestore is not available.' });
            return;
        }

        const doctorsCollection = collection(firestore, 'doctors');

        try {
            if (mode === 'add') {
                const newDoctor = { name, specialty, bio, avatarUrl };
                await addDoc(doctorsCollection, newDoctor);
                toast({ title: 'Doctor Added', description: `${name} has been added.` });
            } else if (mode === 'edit' && doctor) {
                const doctorRef = doc(firestore, 'doctors', doctor.id);
                await setDoc(doctorRef, { name, specialty, bio, avatarUrl }, { merge: true });
                toast({ title: 'Doctor Updated', description: `Details for ${name} have been updated.` });
            } else if (mode === 'remove' && doctor) {
                const doctorRef = doc(firestore, 'doctors', doctor.id);
                await deleteDoc(doctorRef);
                toast({ title: 'Doctor Removed', description: `${doctor.name} has been removed.` });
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
                            This action cannot be undone. This will permanently remove the record for <span className="font-bold">{doctor?.name}</span>.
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
    
    const title = mode === 'add' ? 'Add New Doctor' : `Edit ${doctor?.name}`;
    const description = mode === 'add' ? 'Enter the details for the new doctor.' : `Update the details for ${doctor?.name}.`;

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
                        <Label htmlFor="specialty" className="text-right">Specialty</Label>
                        <Input id="specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="avatarUrl" className="text-right">Avatar URL</Label>
                        <Input id="avatarUrl" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="bio" className="text-right mt-2">Bio</Label>
                        <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} className="col-span-3" />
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
