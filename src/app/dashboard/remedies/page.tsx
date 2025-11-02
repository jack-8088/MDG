import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { remedies } from '@/lib/data';
import { Search } from 'lucide-react';

export default function RemediesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Remedy Database
        </h1>
        <p className="text-muted-foreground">
          Browse and search the extensive materia medica.
        </p>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search for a remedy..." className="pl-10 max-w-sm" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {remedies.map((remedy) => (
          <Card key={remedy.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {remedy.imageUrl && (
              <div className="aspect-video relative">
                 <Image
                    src={remedy.imageUrl}
                    alt={remedy.name}
                    fill
                    className="object-cover"
                    data-ai-hint={remedy.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline">{remedy.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{remedy.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
