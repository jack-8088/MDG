"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect, useState } from "react";
import { useUser } from "@/firebase";
import { Separator } from "./ui/separator";

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Let the useEffect handle the redirect
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "An unknown error occurred.",
      });
    }
  };

  useEffect(() => {
    if (!isUserLoading && user) {
      toast({
        title: "Login Successful",
        description: "Redirecting to your dashboard...",
      });
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router, toast]);

  const setDemoCredentials = (type: 'patient' | 'doctor') => {
    if (type === 'patient') {
      setEmail('jane.doe@example.com');
      setPassword('password123');
    } else if (type === 'doctor') {
      setEmail('evelyn.reed@example.com');
      setPassword('password123');
    }
  };

  return (
    <Card className="z-10 mt-8 w-full max-w-sm border-2 border-primary/20 bg-card/80 shadow-2xl backdrop-blur-lg">
      <form onSubmit={handleLogin}>
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">M.D.G Portal</CardTitle>
          <CardDescription>Sign in to access your dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="jane.doe@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full font-bold" disabled={isUserLoading}>
            {isUserLoading ? 'Signing In...' : 'Sign In'}
          </Button>
           <div className="text-xs text-center text-muted-foreground">
            <a href="#" className="underline">Forgot password?</a>
          </div>

          <div className="w-full space-y-3 pt-2">
            <div className="relative">
              <Separator />
              <p className="absolute left-1/2 -translate-x-1/2 -top-3 bg-card px-2 text-xs text-muted-foreground">
                Demo Logins
              </p>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" className="w-full" type="button" onClick={() => setDemoCredentials('patient')}>Login as Patient</Button>
                <Button variant="outline" className="w-full" type="button" onClick={() => setDemoCredentials('doctor')}>Login as Doctor</Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">(Password for all demo accounts: <span className="font-mono">password123</span>)</p>
          </div>

        </CardFooter>
      </form>
    </Card>
  );
}
