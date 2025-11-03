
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
        <DialogFooter className="flex-col sm:flex-col sm:space-x-0 items-center gap-4 mt-4 bg-primary/10 p-6 rounded-lg">
          <p className="text-center font-semibold text-primary">
            Consult our doctor, book your appointment today and get relief from day one.
          </p>
          <Button asChild size="lg">
            <Link href="#book">Book Your Appointment</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
