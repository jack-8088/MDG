

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { caseHistory, appointments, patient as defaultPatient } from '@/lib/data';
import { CaseHistoryAI } from '../components/case-history-ai';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar, Pill, Stethoscope, FileCheck2, Info } from 'lucide-react';
import { CompleteTreatmentDialog } from '../components/complete-treatment-dialog';
import { Button } from '@/components/ui/button';

export default function CaseHistoryDetailPage({ params }: { params: { patientId: string } }) {
  // For this demo, we'll use the hardcoded "Jane Doe" patient data regardless of the ID.
  // In a real app, you would fetch this based on params.patientId.
  const currentPatient = defaultPatient;
  const patientAppointments = appointments.filter(a => a.patientId === currentPatient.id);
  const upcomingAppointments = patientAppointments.filter(a => a.status === 'Upcoming');
  const pastAppointments = patientAppointments.filter(a => a.status === 'Past');
  const patientCaseHistory = caseHistory.filter(h => h.patientName === currentPatient.name);
  
  // Find the most recent case to determine overall status. In a real app, this logic would be more robust.
  const mostRecentCase = patientCaseHistory.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  const isCaseCompleted = mostRecentCase?.status === 'Completed';

  const fullHistoryText = patientCaseHistory.map(entry => `## ${entry.title} (${entry.date})\n\n**Diagnosis:** ${entry.diagnosis}\n\n**Notes:**\n${entry.content}\n\n**Prescribed Remedies:**\n${entry.prescribedRemedies?.map(r => `- ${r.name} (${r.potency})`).join('\n') || 'None'}`).join('\n\n---\n\n');
  
  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={currentPatient.avatarUrl} />
          <AvatarFallback>{currentPatient.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            {currentPatient.name}
          </h1>
          <p className="text-muted-foreground">
            A comprehensive record of consultations and symptom progression.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            {/* Appointments Section */}
            <div>
                 <h2 className="font-headline text-xl font-semibold mb-4 flex items-center"><Calendar className="mr-2 h-5 w-5" /> Appointments</h2>
                 <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-base font-semibold'>Upcoming</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                             {upcomingAppointments.length > 0 ? upcomingAppointments.map(appt => (
                                <div key={appt.id} className="text-sm text-muted-foreground">
                                    <p className="font-medium text-foreground">{new Date(appt.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} @ {appt.time}</p>
                                    <p>with {appt.practitioner}</p>
                                </div>
                             )) : <p className="text-sm text-muted-foreground">No upcoming appointments.</p>}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-base font-semibold'>Past</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {pastAppointments.length > 0 ? pastAppointments.map(appt => (
                                <div key={appt.id} className="text-sm text-muted-foreground">
                                    <p className="font-medium text-foreground">{new Date(appt.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
                                    <p>with {appt.practitioner}</p>
                                </div>
                             )) : <p className="text-sm text-muted-foreground">No past appointments.</p>}
                        </CardContent>
                    </Card>
                 </div>
            </div>
            
            {/* Case Status Section */}
             <div>
                <h2 className="font-headline text-xl font-semibold mb-4 flex items-center"><Info className="mr-2 h-5 w-5" /> Case Status</h2>
                <Card>
                    <CardContent className="pt-6 flex items-center justify-between">
                       <div className='space-y-1'>
                         <CardTitle className="text-base font-semibold">
                            Treatment Status: <Badge variant={isCaseCompleted ? 'secondary' : 'default'}>{mostRecentCase?.status || 'N/A'}</Badge>
                         </CardTitle>
                         {isCaseCompleted && mostRecentCase?.remarks && (
                            <CardDescription>
                                <strong>Doctor's Remark:</strong> {mostRecentCase.remarks}
                            </CardDescription>
                         )}
                       </div>
                        {!isCaseCompleted && (
                            <CompleteTreatmentDialog patientId={currentPatient.id} caseId={mostRecentCase?.id}>
                                <Button>
                                    <FileCheck2 className="mr-2 h-4 w-4" />
                                    Complete Treatment
                                </Button>
                            </CompleteTreatmentDialog>
                        )}
                    </CardContent>
                </Card>
             </div>


            {/* Consultation Timeline Section */}
            <div>
              <h2 className="font-headline text-xl font-semibold mb-4 flex items-center"><Stethoscope className="mr-2 h-5 w-5" /> Consultation Timeline</h2>
              <Accordion type="single" collapsible defaultValue="ch1">
                {patientCaseHistory.map((entry) => (
                  <AccordionItem value={entry.id} key={entry.id}>
                    <AccordionTrigger className="font-semibold">
                      <div className='flex items-center gap-4'>
                        {entry.title} - {new Date(entry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        <Badge variant={entry.status === 'Completed' ? 'secondary' : 'outline'}>{entry.status}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                        <div>
                            <h4 className="font-semibold text-foreground">Health Issues / Symptoms</h4>
                            <p className="whitespace-pre-wrap">{entry.content}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground">Diagnosis</h4>
                            <Badge variant="secondary">{entry.diagnosis || 'N/A'}</Badge>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground flex items-center"><Pill className="mr-2 h-4 w-4" /> Prescribed Remedies</h4>
                            {entry.prescribedRemedies && entry.prescribedRemedies.length > 0 ? (
                                <div className="flex flex-wrap gap-2 mt-2">
                                {entry.prescribedRemedies.map(remedy => (
                                    <Badge key={remedy.name} variant="outline">{remedy.name} {remedy.potency}</Badge>
                                ))}
                                </div>
                            ) : <p>No remedies prescribed for this visit.</p>}
                        </div>
                        {entry.status === 'Completed' && entry.remarks && (
                            <div className="border-t pt-4 mt-4">
                                <h4 className="font-semibold text-foreground">Doctor's Final Remark</h4>
                                <p className='italic'>"{entry.remarks}"</p>
                            </div>
                        )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
        </div>
        
        <div className="lg:col-span-1">
          <CaseHistoryAI fullHistoryText={fullHistoryText} />
        </div>
      </div>
    </div>
  );
}
