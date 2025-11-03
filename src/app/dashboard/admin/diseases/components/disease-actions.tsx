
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
import type { CommonDisease } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { addDoc, collection, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import React, { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';

type DiseaseActionsProps = {
    mode: 'add' | 'edit' | 'remove';
    children: React.ReactNode;
    disease?: CommonDisease;
};

export function DiseaseActions({ mode, children, disease }: DiseaseActionsProps) {
    const { toast } = useToast();
    const firestore = useFirestore();
    
    const [name, setName] = useState(disease?.name || '');
    const [symptoms, setSymptoms] = useState(disease?.symptoms || '');
    const [description, setDescription] = useState(disease?.description || '');
    const [imageUrl, setImageUrl] = useState(disease?.imageUrl || '');
    const [imageHint, setImageHint] = useState(disease?.imageHint || '');


    const handleAction = async () => {
        if (!firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'Firestore is not available.' });
            return;
        }

        const diseasesCollection = collection(firestore, 'commonDiseases');

        try {
            if (mode === 'add') {
                const newDisease = { name, symptoms, description, imageUrl, imageHint };
                await addDoc(diseasesCollection, newDisease);
                toast({ title: 'Disease Added', description: `${name} has been added.` });
            } else if (mode === 'edit' && disease) {
                const diseaseRef = doc(firestore, 'commonDiseases', disease.id);
                await setDoc(diseaseRef, { name, symptoms, description, imageUrl, imageHint }, { merge: true });
                toast({ title: 'Disease Updated', description: `Details for ${name} have been updated.` });
            } else if (mode === 'remove' && disease) {
                const diseaseRef = doc(firestore, 'commonDiseases', disease.id);
                await deleteDoc(diseaseRef);
                toast({ title: 'Disease Removed', description: `${disease.name} has been removed.` });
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
                            This action cannot be undone. This will permanently remove the record for <span className="font-bold">{disease?.name}</span>.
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
    
    const title = mode === 'add' ? 'Add New Disease' : `Edit ${disease?.name}`;
    const descriptionText = mode === 'add' ? 'Enter the details for the new disease.' : `Update the details for ${disease?.name}.`;

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {mode === 'add' ? <PlusCircle/> : <Edit/>}
                        {title}
                    </DialogTitle>
                    <DialogDescription>{descriptionText}</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="symptoms" className="text-right">Symptoms</Label>
                        <Input id="symptoms" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="imageUrl" className="text-right">Image URL</Label>
                        <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="imageHint" className="text-right">Image Hint</Label>
                        <Input id="imageHint" value={imageHint} onChange={(e) => setImageHint(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="description" className="text-right mt-2">Description</Label>
                        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" minRows={5}/>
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
