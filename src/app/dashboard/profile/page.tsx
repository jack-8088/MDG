import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { patient } from '@/lib/data';
import { Pen } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          My Profile
        </h1>
        <p className="text-muted-foreground">
          View and manage your personal information.
        </p>
      </div>

      <Card>
        <CardHeader className="flex-row gap-6 space-y-0">
          <Avatar className="h-20 w-20">
            <AvatarImage src={patient.avatarUrl} />
            <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col justify-center">
            <CardTitle className="font-headline text-2xl">{patient.name}</CardTitle>
            <CardDescription>{patient.email}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={patient.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue={patient.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" defaultValue={patient.dob} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="blood">Blood Type</Label>
              <Input id="blood" defaultValue={patient.bloodType} />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <Button>
                <Pen className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
