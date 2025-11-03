

import type { Patient, Appointment, Remedy, CaseHistoryEntry, Doctor, Service, CommonDisease, DoctorPatient } from './types';
import placeholderData from './placeholder-images.json';
const { placeholderImages } = placeholderData;

export const patient: Patient = {
  id: '1',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  avatarUrl: placeholderImages.find(img => img.id === 'patient-avatar-1')?.imageUrl || '',
  dob: '1990-05-21',
  bloodType: 'O+',
};

export const appointments: Appointment[] = [
  {
    id: '1',
    practitioner: 'Dr. Evelyn Reed',
    specialty: 'Homeopathy',
    date: '2024-08-15',
    time: '10:00 AM',
    status: 'Upcoming',
    patientName: 'Jane Doe',
    patientId: '1',
  },
  {
    id: '2',
    practitioner: 'Dr. Deepesh Gautam Gholap',
    specialty: 'Homeopathy',
    date: '2024-08-22',
    time: '02:30 PM',
    status: 'Upcoming',
    patientName: 'John Smith',
    patientId: '2',
  },
  {
    id: '3',
    practitioner: 'Dr. Evelyn Reed',
    specialty: 'Homeopathy',
    date: '2024-07-10',
    time: '11:00 AM',
    status: 'Past',
    patientName: 'Jane Doe',
    patientId: '1',
  },
  {
    id: '4',
    practitioner: 'Dr. Anya Sharma',
    specialty: 'Nutrition',
    date: '2024-06-18',
    time: '09:00 AM',
    status: 'Past',
    patientName: 'Emily White',
    patientId: '3',
  },
];

export const caseHistory: CaseHistoryEntry[] = [
  {
    id: 'ch1',
    title: 'Initial Consultation',
    date: '2024-07-10',
    content: `Patient presents with a chief complaint of chronic migraines, occurring 2-3 times per week for the past 6 months. Pain is described as throbbing, localized to the right temple, and often accompanied by nausea and photophobia. Onset is typically in the late afternoon. Patient also reports intermittent insomnia and a general feeling of anxiety. Constitutional assessment reveals a tendency to feel cold, a preference for salty foods, and a history of seasonal allergies. Patient is a 34-year-old female, working as a graphic designer. High-stress job.`,
    patientName: 'Jane Doe',
    diagnosis: 'Chronic Migraine',
    prescribedRemedies: [{ name: 'Belladonna', potency: '30C' }],
    status: 'In Progress',
  },
  {
    id: 'ch2',
    title: 'First Follow-up',
    date: '2024-07-24',
    content: `Patient reports a slight decrease in the frequency of migraines to 1-2 times per week since starting the initial remedy. The intensity of the headaches remains the same. Sleep has improved slightly, with fewer nights of waking. Anxiety levels are still high, particularly around work deadlines. No new symptoms reported.`,
    patientName: 'Jane Doe',
    diagnosis: 'Chronic Migraine (Improving)',
    prescribedRemedies: [{ name: 'Natrum Muriaticum', potency: '200C' }],
    status: 'In Progress',
  },
  {
    id: 'ch3',
    title: 'Symptom Update: Acute Cold',
    date: '2024-08-01',
    content: `Patient developed an acute cold two days ago. Symptoms include a runny nose with clear, watery discharge, frequent sneezing, and a mild sore throat. Patient feels tired and chilly. No fever.`,
    patientName: 'Jane Doe',
    diagnosis: 'Acute Coryza',
    prescribedRemedies: [{ name: 'Aconite', potency: '30C' }],
    status: 'In Progress',
  },
  {
    id: 'ch4',
    title: 'New Patient: John Smith',
    date: '2024-08-02',
    content: `New patient consultation for chronic digestive issues. Reports bloating and gas after meals for the last year. Symptoms are worse with fatty foods.`,
    patientName: 'John Smith',
    diagnosis: 'Chronic Dyspepsia',
    prescribedRemedies: [{ name: 'Nux Vomica', potency: '30C' }],
    status: 'Completed',
    remarks: 'Patient reports significant improvement in digestive health. Advised on dietary changes. No further treatment needed at this time.'
  }
];

export const remedies: Remedy[] = [
  {
    id: 'rem1',
    name: 'Aconite',
    description: 'For sudden onset of symptoms, often after exposure to cold wind. Associated with fear and anxiety.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-aconite')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-aconite')?.imageHint || '',
  },
  {
    id: 'rem2',
    name: 'Belladonna',
    description: 'Characterized by sudden, violent symptoms, high fever, redness, and throbbing pain.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-belladonna')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-belladonna')?.imageHint || '',
  },
  {
    id: 'rem3',
    name: 'Chamomilla',
    description: 'Mainly used for teething children, noted for extreme irritability, and sensitivity to pain.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-chamomilla')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-chamomilla')?.imageHint || '',
  },
  {
    id: 'rem4',
    name: 'Pulsatilla',
    description: 'Suits gentle, mild, and yielding dispositions. Symptoms are changeable. Better in open air.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-pulsatilla')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-pulsatilla')?.imageHint || '',
  },
   {
    id: 'rem5',
    name: 'Nux Vomica',
    description: 'Ideal for ailments from a sedentary lifestyle, over-indulgence, and stress. Often irritable and impatient.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-nux-vomica')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-nux-vomica')?.imageHint || '',
  },
  {
    id: 'rem6',
    name: 'Sulphur',
    description: 'A great "polychrest" remedy for chronic diseases. Often used for skin issues and burning sensations.',
    imageUrl: placeholderImages.find(img => img.id === 'remedy-sulphur')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'remedy-sulphur')?.imageHint || '',
  }
];

export const repertorySearchResults = [
  { rubric: 'HEAD - PAIN - throbbing - Temples - right', remedies: ['Belladonna', 'Sanguinaria', 'Glonoinum'] },
  { rubric: 'HEAD - PAIN - Afternoon', remedies: ['Lycopodium', 'Belladonna', 'Pulsatilla'] },
  { rubric: 'MIND - ANXIETY - general', remedies: ['Arsenicum album', 'Aconite', 'Gelsemium'] },
  { rubric: 'STOMACH - NAUSEA - Headache - during', remedies: ['Ipecacuanha', 'Nux vomica', 'Cocculus'] },
  { rubric: 'SLEEP - SLEEPLESSNESS - general', remedies: ['Coffea cruda', 'Nux vomica', 'Chamomilla'] },
  { rubric: 'GENERALS - CHILL - tendency to', remedies: ['Arsenicum album', 'Psorinum', 'Silicea'] },
  { rubric: 'GENERALS - FOOD and DRINKS - salt - desire for', remedies: ['Natrum muriaticum', 'Phosphorus', 'Carcinosinum'] },
];

export const wellnessData = [
  { month: 'Mar', score: 65 },
  { month: 'Apr', score: 68 },
  { month: 'May', score: 72 },
  { month: 'Jun', score: 70 },
  { month: 'Jul', score: 75 },
  { month: 'Aug', score: 82 },
];

export const services: Service[] = [
  {
    title: 'General Consultation',
    description: 'Comprehensive evaluation of your health concerns with our expert practitioners.',
    icon: 'Stethoscope',
  },
  {
    title: 'Homeopathic Remedies',
    description: 'Personalized remedy plans to stimulate your body\'s natural healing abilities.',
    icon: 'Pill',
  },
  {
    title: 'Wellness Programs',
    description: 'Customized programs to help you achieve your long-term health and wellness goals.',
    icon: 'HeartPulse',
  },
  {
    title: 'Advanced Diagnostics',
    description: 'Utilizing modern diagnostic tools to get a complete picture of your health.',
    icon: 'Microscope',
  },
];

export const doctors: Doctor[] = [
  {
    id: 'doc1',
    name: 'Dr. Evelyn Reed',
    specialty: 'Classical Homeopathy',
    bio: 'With over 15 years of experience, Dr. Reed is a renowned expert in treating chronic conditions through homeopathy.',
    avatarUrl: placeholderImages.find(img => img.id === 'doctor-avatar-1')?.imageUrl || '',
  },
  {
    id: 'doc2',
    name: 'Dr. Deepesh Gautam Gholap',
    specialty: 'MD(Hom), PGDN, HYPNOSIS, Psychology Counseling',
    bio: 'Dr. Gholap integrates traditional homeopathy with modern techniques for holistic healing.',
    avatarUrl: placeholderImages.find(img => img.id === 'doctor-avatar-2')?.imageUrl || '',
  },
];

export const commonDiseases: CommonDisease[] = [
  {
    id: 'dis1',
    name: 'Common Cold',
    symptoms: 'Runny nose, sneezing, sore throat, cough.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-common-cold')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-common-cold')?.imageHint || '',
  },
  {
    id: 'dis2',
    name: 'Influenza (Flu)',
    symptoms: 'Fever, chills, muscle aches, fatigue, cough.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-flu')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-flu')?.imageHint || '',
  },
  {
    id: 'dis3',
    name: 'Allergies',
    symptoms: 'Itchy eyes, sneezing, runny nose, rash.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-allergies')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-allergies')?.imageHint || '',
  },
  {
    id: 'dis4',
    name: 'Headache',
    symptoms: 'Throbbing or constant pain in the head.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-headache')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-headache')?.imageHint || '',
  },
  {
    id: 'dis5',
    name: 'Eczema',
    symptoms: 'Dry, itchy, inflamed skin.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-eczema')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-eczema')?.imageHint || '',
  },
    {
    id: 'dis6',
    name: 'Acne',
    symptoms: 'Pimples, blackheads, and cysts on the skin.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-acne')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-acne')?.imageHint || '',
  },
  {
    id: 'dis7',
    name: 'Asthma',
    symptoms: 'Wheezing, shortness of breath, chest tightness.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-asthma')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-asthma')?.imageHint || '',
  },
  {
    id: 'dis8',
    name: 'Arthritis',
    symptoms: 'Joint pain, stiffness, and swelling.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-arthritis')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-arthritis')?.imageHint || '',
  },
  {
    id: 'dis9',
    name: 'Insomnia',
    symptoms: 'Difficulty falling or staying asleep.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-insomnia')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-insomnia')?.imageHint || '',
  },
  {
    id: 'dis10',
    name: 'Digestive Issues',
    symptoms: 'Bloating, gas, indigestion, or heartburn.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-digestion')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-digestion')?.imageHint || '',
  },
];


export const doctorPatients: DoctorPatient[] = [
  { 
    id: '1', 
    name: 'Jane Doe', 
    lastActivity: 'Follow-up', 
    lastVisit: '2024-07-24', 
    avatarUrl: placeholderImages.find(img => img.id === 'patient-avatar-1')?.imageUrl || ''
  },
  { 
    id: '2', 
    name: 'John Smith', 
    lastActivity: 'New Case', 
    lastVisit: '2024-08-02', 
    avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '3', 
    name: 'Emily White', 
    lastActivity: 'Prescription Refill', 
    lastVisit: '2024-06-18', 
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjI0MDMzNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '4', 
    name: 'Michael Brown', 
    lastActivity: 'Initial Consultation', 
    lastVisit: '2024-05-30',
    avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];
