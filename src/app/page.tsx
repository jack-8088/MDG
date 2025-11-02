import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, Pill, HeartPulse, Microscope } from 'lucide-react';
import { doctors, services, commonDiseases } from '@/lib/data';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Icons } from '@/components/icons';
import placeholderData from '@/lib/placeholder-images.json';
const { placeholderImages } = placeholderData;

export default function HomePage() {
  const heroImage = placeholderImages.find(p => p.id === 'home-hero');
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold">M.D.G Multi-Speciality</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#diseases" className="text-sm font-medium hover:text-primary transition-colors">Common Diseases</Link>
            <Link href="#doctors" className="text-sm font-medium hover:text-primary transition-colors">Doctors</Link>
          </nav>
          <Button asChild>
            <Link href="/login">Book Your Appointment</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
          {heroImage && 
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover -z-10"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          }
          <div className="absolute inset-0 bg-black/50 -z-10" />
          <div className="container px-4 md:px-6">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
              Holistic Health, Modern Care
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
              Discover a new standard in multi-speciality healthcare. Our expert team is dedicated to your well-being, offering personalized and comprehensive treatment plans.
            </p>
            <Button asChild size="lg" className="mt-8 transition-transform duration-300 ease-in-out hover:scale-105">
              <Link href="/login">Book Your Appointment</Link>
            </Button>
          </div>
        </section>

        <section id="services" className="py-12 md:py-24 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Services</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Comprehensive care tailored to your individual needs, from diagnosis to recovery.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <Card key={service.title} className="text-center">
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
        
        <section id="diseases" className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Common Conditions We Address</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Homeopathy can provide relief for a wide range of acute and chronic conditions.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {commonDiseases.map((disease) => (
                <Card key={disease.id} className="overflow-hidden hover:shadow-lg transition-shadow">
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
                  <CardContent>
                    <CardDescription className="text-xs">{disease.symptoms}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="doctors" className="py-12 md:py-24 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Doctors</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Our team of experienced and compassionate practitioners is here to guide you on your path to wellness.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="overflow-hidden text-center">
                  <div className="bg-primary/20 h-32" />
                  <div className="flex justify-center -mt-16">
                    <Avatar className="h-32 w-32 border-4 border-background">
                       <AvatarImage src={doctor.avatarUrl} alt={doctor.name} />
                       <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline">{doctor.name}</CardTitle>
                    <CardDescription>{doctor.specialty}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground px-4">"{doctor.bio}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 md:px-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} M.D.G Multi-Speciality. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
