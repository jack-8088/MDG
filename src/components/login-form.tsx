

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
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect, useState } from "react";
import { useUser } from "@/firebase";
import { Separator } from "./ui/separator";

const DEMO_PATIENT_EMAIL = 'jane.doe@example.com';
const DEMO_DOCTOR_EMAIL = 'd.g.gholap@example.com';
const DEMO_ADMIN_EMAIL = 'admin@example.com';
const DEMO_PASSWORD = 'password123';

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Let the useEffect handle the redirect
    } catch (error: any) {
      // If sign-in fails because the user doesn't exist, try creating them.
      // This is for the demo accounts to work out-of-the-box.
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        if ( (email === DEMO_PATIENT_EMAIL || email === DEMO_DOCTOR_EMAIL || email === DEMO_ADMIN_EMAIL) && password === DEMO_PASSWORD) {
          try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            if (userCredential.user) {
                 toast({
                    title: "Login Successful",
                    description: "Redirecting to your dashboard...",
                });
                if (userCredential.user.email === DEMO_ADMIN_EMAIL) {
                    router.push("/dashboard/admin");
                } else if (userCredential.user.email === DEMO_DOCTOR_EMAIL) {
                    router.push("/dashboard/doctor");
                } else {
                    router.push("/dashboard");
                }
            }
            return;
          } catch (creationError: any) {
             console.error("Demo user creation failed:", creationError);
             toast({
                variant: "destructive",
                title: "Demo Setup Failed",
                description: `Could not create demo user: ${creationError.message}`,
              });
              return;
          }
        }
      }

      console.error("Login failed:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid email or password. Please try again.",
      });
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      toast({
        variant: "destructive",
        title: "Email Required",
        description: "Please enter your email address to reset your password.",
      });
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Password Reset Email Sent",
        description: "Check your inbox for a link to reset your password.",
      });
    } catch (error: any) {
      console.error("Password reset failed:", error);
      toast({
        variant: "destructive",
        title: "Password Reset Failed",
        description: error.message || "Could not send password reset email. Please try again.",
      });
    }
  };
  
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && user) {
        toast({
            title: "Login Successful",
            description: "Redirecting to your dashboard...",
        });
        if (user.email === DEMO_ADMIN_EMAIL) {
            router.push("/dashboard/admin");
        } else if (user.email === DEMO_DOCTOR_EMAIL) {
            router.push("/dashboard/doctor");
        } else {
            router.push("/dashboard");
        }
    }
  }, [user, isUserLoading, router, toast]);

  const setDemoCredentials = (type: 'patient' | 'doctor' | 'admin') => {
    if (type === 'patient') {
      setEmail(DEMO_PATIENT_EMAIL);
      setPassword(DEMO_PASSWORD);
    } else if (type === 'doctor') {
      setEmail(DEMO_DOCTOR_EMAIL);
      setPassword(DEMO_PASSWORD);
    } else if (type === 'admin') {
        setEmail(DEMO_ADMIN_EMAIL);
        setPassword(DEMO_PASSWORD);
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
           <div className="text-xs text-center text-muted-foreground flex justify-between w-full">
            <button type="button" onClick={handlePasswordReset} className="underline">Forgot password?</button>
            <a href="#" className="underline">Request Access</a>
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
             <div className="flex gap-2">
                <Button variant="outline" className="w-full" type="button" onClick={() => setDemoCredentials('admin')}>Login as Admin</Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">(Password for all demo accounts: <span className="font-mono">password123</span>)</p>
          </div>

        </CardFooter>
      </form>
    </Card>
  );
}
