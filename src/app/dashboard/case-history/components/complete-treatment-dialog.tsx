
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { FileCheck2 } from 'lucide-react';
import React from 'react';

type CompleteTreatmentDialogProps = {
  children: React.ReactNode;
  patientId: string;
  caseId?: string;
};

export function CompleteTreatmentDialog({ children, patientId, caseId }: CompleteTreatmentDialogProps) {
  const { toast } = useToast();
  const [remarks, setRemarks] = useState('');

  const handleCompleteTreatment = async () => {
    if (!caseId) {
        toast({ variant: 'destructive', title: 'Error', description: 'No case selected to complete.' });
        return;
    }
    if (!remarks) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please provide a closing remark.' });
        return;
    }

    // In a real app, you would make an API call here to update the case status in your database.
    // For example: await updateCaseStatus(caseId, { status: 'Completed', remarks: remarks });
    console.log(`Completing treatment for patient ${patientId}, case ${caseId} with remarks: ${remarks}`);

    toast({
      title: 'Treatment Completed',
      description: 'The case has been marked as complete.',
    });

    // You might want to trigger a data refresh here as well.
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileCheck2 /> Complete Treatment
          </DialogTitle>
          <DialogDescription>
            Add a final remark and mark this treatment case as completed. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="remarks">Doctor's Remark</Label>
            <Textarea 
                id="remarks" 
                placeholder="Enter your concluding remarks here..." 
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className='min-h-[120px]'
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="submit" onClick={handleCompleteTreatment}>Confirm & Complete</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
