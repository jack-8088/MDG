import Image from 'next/image';
import { LoginForm } from '@/components/login-form';
import { Icons } from '@/components/icons';
import placeholderData from '@/lib/placeholder-images.json';
const { placeholderImages } = placeholderData;


export default function LoginPage() {
  const loginBg = placeholderImages.find(
    (image) => image.id === 'login-background'
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {loginBg && (
        <Image
          src={loginBg.imageUrl}
          alt={loginBg.description}
          fill
          className="object-cover object-center"
          data-ai-hint={loginBg.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      <div className="relative z-10 flex flex-col items-center space-y-4 text-center text-primary-foreground [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">
        <Image src="https://storage.googleapis.com/studioprompt-helper-images/mdg-clinic-logo.jpg" alt="M.D.G Multi Specialty Health Clinic Logo" width={64} height={64} className="h-16 w-16 rounded-full" />
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-center">
          M.D.G Multi Specialty Health Clinic
        </h1>
        <p className="max-w-md text-lg text-primary-foreground/90">
          Your journey to holistic wellness starts here.
        </p>
      </div>
      <LoginForm />
    </main>
  );
}

    