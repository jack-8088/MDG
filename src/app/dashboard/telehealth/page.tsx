import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import placeholderData from '@/lib/placeholder-images.json';
import { PhoneOff, Mic, MicOff, Video, VideoOff, Send } from 'lucide-react';
const { placeholderImages } = placeholderData;

export default function TelehealthPage() {
  const mainFeed = placeholderImages.find((img) => img.id === 'telehealth-main');
  const secondaryFeed = placeholderImages.find((img) => img.id === 'telehealth-secondary');

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Virtual Consultation
        </h1>
        <p className="text-muted-foreground">
          with Dr. Evelyn Reed - <span className="text-green-600 font-semibold">Live</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative aspect-video w-full overflow-hidden rounded-lg bg-secondary">
          {mainFeed && (
            <Image
              src={mainFeed.imageUrl}
              alt={mainFeed.description}
              fill
              className="object-cover"
              data-ai-hint={mainFeed.imageHint}
            />
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/50 p-2 backdrop-blur-sm">
            <Button size="icon" variant="ghost" className="rounded-full text-white hover:bg-white/20"><Mic /></Button>
            <Button size="icon" variant="ghost" className="rounded-full text-white hover:bg-white/20"><Video /></Button>
            <Button size="icon" variant="destructive" className="rounded-full"><PhoneOff /></Button>
          </div>
          <div className="absolute top-4 right-4 h-[120px] w-[180px] overflow-hidden rounded-lg border-2 border-white">
            {secondaryFeed && (
                <Image
                src={secondaryFeed.imageUrl}
                alt={secondaryFeed.description}
                fill
                className="object-cover"
                data-ai-hint={secondaryFeed.imageHint}
                />
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="flex flex-col h-full">
            <CardHeader>
              <CardTitle>Chat & Notes</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <div className="flex-1 rounded-lg border p-4 space-y-2 text-sm bg-muted/50">
                <p><span className="font-semibold text-primary">Dr. Reed:</span> How have you been feeling since our last session?</p>
                <p className="text-right"><span className="font-semibold text-accent-foreground">You:</span> Much better, thank you! The headaches are less frequent.</p>
              </div>
              <div className="relative">
                <Input placeholder="Type a message..." className="pr-10" />
                <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
               <Textarea placeholder="Private notes for this session..." />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
