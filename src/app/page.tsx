
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, Pill, HeartPulse, Microscope, Calendar as CalendarIcon, MapPin, Phone, Mail, Paperclip, Menu } from 'lucide-react';
import { doctors, services, commonDiseases, reviews } from '@/lib/data';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Icons } from '@/components/ui/icons';
import placeholderData from '@/lib/placeholder-images.json';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { DiseaseDetailDialog } from '@/components/disease-detail-dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { StarRating } from '@/components/ui/star-rating';
import Autoplay from "embla-carousel-autoplay"
import { ThemeToggle } from '@/components/theme-toggle';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const { placeholderImages } = placeholderData;

export default function HomePage() {
  const heroImage = placeholderImages.find(p => p.id === 'home-hero');
  const servicesBgImage = placeholderImages.find(p => p.id === 'services-background');
  const [date, setDate] = useState<Date>();
  const [attachment, setAttachment] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAttachment(event.target.files[0]);
    }
  };
  
  const carouselPlugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#doctors", label: "Doctors" },
    { href: "#diseases", label: "Common Diseases" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#book", label: "Book Now" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-6 justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-headline text-lg font-bold whitespace-nowrap text-center">M.D.G Multi Specialty Health Clinic</span>
          </Link>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
             <div className="md:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Open navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom">
                        <SheetHeader>
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <SheetDescription className="sr-only">
                                Main navigation links for the M.D.G Multi Specialty Health Clinic website.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="flex flex-col gap-4 p-6">
                           {navLinks.map(link => (
                                <Link key={link.href} href={link.href} className="font-medium hover:text-primary transition-colors">{link.label}</Link>
                           ))}
                           <hr className="my-2" />
                           <Button asChild>
                               <Link href="/login">Login</Link>
                           </Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
            <Button asChild className="hidden md:flex">
                <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
        <nav className="hidden items-center justify-center gap-4 text-sm font-medium md:flex lg:gap-6 bg-secondary/50 py-2 border-b">
            {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="hover:text-primary transition-colors px-3 py-1 rounded-md">{link.label}</Link>
            ))}
        </nav>
      </header>

      <main className="flex-1">
        <section className="py-6 bg-secondary">
          <div className="container mx-auto flex justify-center">
             <Image src="https://storage.googleapis.com/studioprompt-helper-images/mdg-clinic-logo.jpg" alt="M.D.G Multi Specialty Health Clinic Logo" width={150} height={150} className="rounded-full" />
          </div>
        </section>

        <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
          {heroImage && 
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          }
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative container mx-auto px-4 md:px-6 z-10 flex flex-col items-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
              Holistic Health, Modern Care
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
              Discover a new standard in multi-speciality healthcare. Our expert team is dedicated to your well-being, offering personalized and comprehensive treatment plans.
            </p>
          </div>
           <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-20">
             <Button asChild size="lg" className="h-16 px-12 text-lg font-bold rounded-full shadow-lg transition-transform duration-300 ease-in-out hover:scale-105">
               <Link href="#book">Book Your Appointment</Link>
             </Button>
           </div>
        </section>

        <section id="services" className="relative py-12 md:py-24">
          {servicesBgImage && (
            <Image
              src={servicesBgImage.imageUrl}
              alt={servicesBgImage.description}
              fill
              className="object-cover object-center opacity-20"
              data-ai-hint={servicesBgImage.imageHint}
            />
          )}
          <div className="relative container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Services</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Comprehensive care tailored to your individual needs, from diagnosis to recovery.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {services.map((service) => (
                <Card key={service.title} className="text-center bg-background/80">
                  <CardHeader>
                    <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit">
                      {service.icon === 'Stethoscope' && <Stethoscope className="h-8 w-8" />}
                      {service.icon === 'Pill' && <Pill className="h-8 w-8" />}
                      {service.icon === 'HeartPulse' && <HeartPulse className="h-8 w-8" />}
                      {service.icon === 'Microscope' && <Microscope className="h-8 w-8" />}
                    </div>
                    <CardTitle className="font-headline pt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="doctors" className="relative py-12 md:py-24">
            <Image
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzdGV0aG9zY29wZXxlbnwwfHx8fDE3NjM0MDQxMjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Background image of a stethoscope"
              fill
              className="object-cover object-center opacity-10"
              data-ai-hint="stethoscope medical abstract"
            />
             <div className="absolute inset-0 bg-background/80 z-0" />
          <div className="relative container mx-auto px-4 md:px-6 flex flex-col items-center">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Doctor</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Our experienced and compassionate practitioner is here to guide you on your path to wellness.
              </p>
            </div>
            <div className="max-w-4xl w-full mx-auto">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="overflow-hidden bg-green-100/30 dark:bg-green-900/30 md:flex md:items-center">
                  <div className="p-6 text-center md:text-left md:flex-1">
                    <CardHeader>
                      <CardTitle className="font-headline flex items-center justify-center md:justify-start gap-2">
                        <Stethoscope className="h-8 w-8 text-primary" />
                        {doctor.name}
                      </CardTitle>
                      <CardDescription className="italic">{doctor.specialty}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">"{doctor.bio}"</p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="diseases" className="py-12 md:py-24 bg-blue-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Common Conditions We Address</h2>
              <p className="text-white/80 mt-2 max-w-xl mx-auto">
                Homeopathy can provide relief for a wide range of acute and chronic conditions.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 max-w-6xl mx-auto">
              {commonDiseases.map((disease) => (
                <DiseaseDetailDialog key={disease.id} disease={disease}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer bg-blue-200 text-black border-blue-300 h-full flex flex-col">
                    {disease.imageUrl && (
                      <div className="aspect-video relative">
                         <Image
                            src={disease.imageUrl}
                            alt={disease.name}
                            fill
                            className="object-cover"
                            data-ai-hint={disease.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-base">{disease.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription className="text-xs text-black/70">{disease.symptoms}</CardDescription>
                    </CardContent>
                  </Card>
                </DiseaseDetailDialog>
              ))}
            </div>
          </div>
        </section>
        
        <section id="testimonials" className="py-12 md:py-24 bg-green-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Patients Say</h2>
              <p className="text-white/80 mt-2 max-w-xl mx-auto">
                Real stories from people who have found health and healing with us.
              </p>
            </div>
            <Carousel
              plugins={[carouselPlugin.current]}
              onMouseEnter={carouselPlugin.current.stop}
              onMouseLeave={carouselPlugin.current.reset}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {reviews.map((review) => (
                  <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <Card className="flex flex-col h-full bg-green-100 border-green-200 text-green-900">
                        <CardHeader className="flex-row gap-4 items-center">
                          <Avatar className="h-14 w-14">
                            <AvatarImage src={review.avatarUrl} alt={review.name} />
                            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-lg font-semibold text-green-950">{review.name}</CardTitle>
                            <StarRating rating={review.rating} />
                          </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <p className="text-green-800/90 text-sm italic">"{review.review}"</p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex text-white border-white/50 hover:bg-white/20 hover:text-white" />
              <CarouselNext className="hidden sm:flex text-white border-white/50 hover:bg-white/20 hover:text-white" />
            </Carousel>
          </div>
        </section>

        <section id="book" className="py-12 md:py-24 bg-primary/10">
          <div className="container mx-auto px-4 md:px-6 flex flex-col items-center">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Book an Appointment</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Take the first step towards better health. Fill out the form below to request an appointment.
              </p>
            </div>
            <Card className="max-w-2xl w-full mx-auto shadow-2xl bg-card">
                <CardContent className="pt-6">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" placeholder="John Doe" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">Mobile Number</Label>
                            <Input id="phone" type="tel" placeholder="(+91) 123-456-7890" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="date">Preferred Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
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
                        <div className="space-y-2">
                            <Label htmlFor="time">Preferred Time</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a time slot" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10:00">10:00 AM - 11:00 AM</SelectItem>
                                    <SelectItem value="11:00">11:00 AM - 12:00 PM</SelectItem>
                                    <SelectItem value="12:00">12:00 PM - 01:00 PM</SelectItem>
                                    <SelectItem value="15:00">03:00 PM - 04:00 PM</SelectItem>
                                    <SelectItem value="16:00">04:00 PM - 05:00 PM</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                             <Label htmlFor="message">Reason for Appointment</Label>
                             <Textarea id="message" placeholder="Briefly describe your symptoms or health concerns..." />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="attachment">Attach Media (Photo/Video)</Label>
                            <div className="flex items-center gap-2">
                                <Button asChild variant="outline" className="flex-shrink-0">
                                    <label htmlFor="file-upload" className="cursor-pointer">
                                        <Paperclip className="mr-2 h-4 w-4" />
                                        Choose File
                                    </label>
                                </Button>
                                <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*,video/*" />
                                <span className="text-sm text-muted-foreground truncate flex-grow">
                                    {attachment ? attachment.name : 'No file chosen...'}
                                </span>
                            </div>
                        </div>
                         <div className="md:col-span-2 text-right">
                             <Button type="submit" size="lg">Request Appointment</Button>
                         </div>
                    </form>
                </CardContent>
            </Card>
          </div>
        </section>

        <section id="contact" className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6 flex flex-col items-center">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Contact & Location</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                We're here to help. Reach out to us or visit our clinic.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl w-full mx-auto">
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Our Clinic</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Address</h3>
                        <p className="text-muted-foreground">1, Landmark District sport club, Rajiv Gandhi Nagar opp ONGC building Gate, Mumbai, Maharashtra 400017</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Phone</h3>
                        <p className="text-muted-foreground">(+91) 123-456-7890</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Mail className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-muted-foreground">contact@mdgmultispeciality.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="rounded-lg overflow-hidden aspect-video">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.83541780518!2d72.82786981490108!3d19.07094098709056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c911145f32b7%3A0x15a7824855845239!2sLandmark%20District%20sport%20club!5e0!3m2!1sen!2sin!4v1628085185934!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 md:px-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} M.D.G Multi Specialty Health Clinic. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}


    

    




    

    



















    