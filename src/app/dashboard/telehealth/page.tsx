'use client';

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
import { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const { placeholderImages } = placeholderData;

export default function TelehealthPage() {
  const mainFeed = placeholderImages.find((img) => img.id === 'telehealth-main');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
            variant: 'destructive',
            title: 'Unsupported Browser',
            description: 'Your browser does not support video calls.',
        });
        setHasCameraPermission(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        // Mute/unmute audio tracks based on state
         stream.getAudioTracks().forEach(track => {
           track.enabled = isMicOn;
         });
         // Turn video tracks on/off based on state
         stream.getVideoTracks().forEach(track => {
            track.enabled = isCameraOn;
        });

      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    // Cleanup function to stop media tracks when component unmounts
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [isMicOn, isCameraOn, toast]);

  const toggleMic = () => {
    setIsMicOn(prev => !prev);
  }

  const toggleCamera = () => {
    setIsCameraOn(prev => !prev);
  }
  
  const handleEndCall = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    toast({
        title: "Call Ended",
        description: "Your virtual consultation has ended.",
    });
    // Here you would typically redirect the user
    // router.push('/dashboard/appointments');
  }


  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Virtual Consultation
        </h1>
        <p className="text-muted-foreground">
          with Dr. Deepesh Gautam Gholap - <span className="text-green-600 font-semibold">Live</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative w-full overflow-hidden rounded-lg bg-secondary flex items-center justify-center">
            {/* The user's video feed */}
            <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
            
            {!hasCameraPermission && (
                 <Alert variant="destructive" className="w-auto">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature.
                    </AlertDescription>
                </Alert>
            )}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/50 p-2 backdrop-blur-sm">
            <Button size="icon" variant={isMicOn ? 'ghost' : 'secondary'} className="rounded-full text-white hover:bg-white/20" onClick={toggleMic}>
              {isMicOn ? <Mic /> : <MicOff />}
            </Button>
            <Button size="icon" variant={isCameraOn ? 'ghost' : 'secondary'} className="rounded-full text-white hover:bg-white/20" onClick={toggleCamera}>
              {isCameraOn ? <Video /> : <VideoOff />}
            </Button>
            <Button size="icon" variant="destructive" className="rounded-full" onClick={handleEndCall}>
                <PhoneOff />
            </Button>
          </div>
          <div className="absolute top-4 right-4 h-[120px] w-[180px] overflow-hidden rounded-lg border-2 border-white bg-black">
            {/* The practitioner's video feed (placeholder) */}
            {mainFeed && (
                <Image
                src={mainFeed.imageUrl}
                alt={mainFeed.description}
                fill
                className="object-cover"
                data-ai-hint={mainFeed.imageHint}
                />
            )}
            <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-0.5 rounded">Dr. Deepesh Gautam Gholap</div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="flex flex-col h-full">
            <CardHeader>
              <CardTitle>Chat & Notes</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <div className="flex-1 rounded-lg border p-4 space-y-2 text-sm bg-muted/50">
                <p><span className="font-semibold text-primary">Dr. Gholap:</span> How have you been feeling since our last session?</p>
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
