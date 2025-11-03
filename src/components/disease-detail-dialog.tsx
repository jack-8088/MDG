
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
import { Badge } from '@/components/ui/badge';
import type { CommonDisease } from '@/lib/types';
import { Separator } from './ui/separator';

type DiseaseDetailDialogProps = {
  disease: CommonDisease;
  children: React.ReactNode;
};

export function DiseaseDetailDialog({ disease, children }: DiseaseDetailDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          {disease.imageUrl && (
            <div className="relative aspect-video rounded-t-lg overflow-hidden mb-4 -mt-6 -mx-6">
              <Image
                src={disease.imageUrl}
                alt={disease.name}
                fill
                className="object-cover"
                data-ai-hint={disease.imageHint}
              />
            </div>
          )}
          <DialogTitle className="font-headline text-2xl">{disease.name}</DialogTitle>
          <DialogDescription>
            <span className="font-semibold">Common Symptoms:</span> {disease.symptoms}
          </DialogDescription>
        </DialogHeader>
        <div className="prose prose-sm max-w-none text-muted-foreground">
          <p>{disease.description}</p>
        </div>
        <DialogFooter className="flex-col sm:flex-row sm:items-center sm:justify-center gap-4 mt-4 bg-primary/10 p-6 rounded-lg">
          <div className="text-center">
            <p className="font-semibold text-primary">
              Consult our doctor, book your appointment today and get relief from day one.
            </p>
          </div>
          <div className="flex w-full items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="#book">Book Your Appointment</Link>
            </Button>
            <DialogClose asChild>
              <Button variant="outline" size="lg">
                Back
              </Button>
            </DialogClose>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
