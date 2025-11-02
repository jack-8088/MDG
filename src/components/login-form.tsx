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

export function LoginForm() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd have validation and an API call here.
    // For this demo, we'll just redirect.
    router.push("/dashboard");
  };

  return (
    <Card className="z-10 mt-8 w-full max-w-sm border-2 border-primary/20 bg-card/80 shadow-2xl backdrop-blur-lg">
      <form onSubmit={handleLogin}>
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">HomeoCare Hub Portal</CardTitle>
          <CardDescription>Sign in to access your dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="jane.doe@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required defaultValue="password" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full font-bold">Sign In</Button>
          <Button variant="link" size="sm" className="text-muted-foreground">
            Forgot password?
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
