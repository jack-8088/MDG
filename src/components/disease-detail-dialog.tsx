
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
import type { CommonDisease } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';

type DiseaseDetailDialogProps = {
  disease: CommonDisease;
  children: React.ReactNode;
};

export function DiseaseDetailDialog({ disease, children }: DiseaseDetailDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl p-0">
        <DialogClose asChild>
            <Button variant="ghost" size="icon" className="absolute left-4 top-4 rounded-full h-8 w-8 z-20 bg-background/50 hover:bg-background/80">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Button>
        </DialogClose>
        <DialogHeader className="space-y-0">
          {disease.imageUrl && (
            <div className="relative aspect-video rounded-t-lg overflow-hidden">
              <Image
                src={disease.imageUrl}
                alt={disease.name}
                fill
                className="object-cover"
                data-ai-hint={disease.imageHint}
              />
            </div>
          )}
           <div className='p-6 pb-2'>
                <DialogTitle className="font-headline text-2xl">{disease.name}</DialogTitle>
                <DialogDescription>
                    <span className="font-semibold">Common Symptoms:</span> {disease.symptoms}
                </DialogDescription>
           </div>
        </DialogHeader>
        <div className="prose prose-sm max-w-none text-muted-foreground px-6 pb-6">
          <p>{disease.description}</p>
        </div>
        <DialogFooter className="flex-col sm:flex-row sm:items-center sm:justify-center gap-4 bg-primary/10 p-6 rounded-b-lg">
          <div className="text-center">
            <p className="font-semibold text-primary">
              Consult our doctor, book your appointment today and get relief from day one.
            </p>
          </div>
          <div className="flex w-full items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="#book">Book Your Appointment</Link>
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
