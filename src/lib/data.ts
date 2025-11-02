import type { Patient, Appointment, Remedy, CaseHistoryEntry, Doctor, Service } from './types';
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
  },
  {
    id: '2',
    practitioner: 'Dr. Marcus Thorne',
    specialty: 'Acupuncture',
    date: '2024-08-22',
    time: '02:30 PM',
    status: 'Upcoming',
  },
  {
    id: '3',
    practitioner: 'Dr. Evelyn Reed',
    specialty: 'Homeopathy',
    date: '2024-07-10',
    time: '11:00 AM',
    status: 'Past',
  },
  {
    id: '4',
    practitioner: 'Dr. Anya Sharma',
    specialty: 'Nutrition',
    date: '2024-06-18',
    time: '09:00 AM',
    status: 'Past',
  },
];

export const caseHistory: CaseHistoryEntry[] = [
  {
    id: 'ch1',
    title: 'Initial Consultation',
    date: '2024-07-10',
    content: `Patient presents with a chief complaint of chronic migraines, occurring 2-3 times per week for the past 6 months. Pain is described as throbbing, localized to the right temple, and often accompanied by nausea and photophobia. Onset is typically in the late afternoon. Patient also reports intermittent insomnia and a general feeling of anxiety. Constitutional assessment reveals a tendency to feel cold, a preference for salty foods, and a history of seasonal allergies. Patient is a 34-year-old female, working as a graphic designer. High-stress job.`,
  },
  {
    id: 'ch2',
    title: 'First Follow-up',
    date: '2024-07-24',
    content: `Patient reports a slight decrease in the frequency of migraines to 1-2 times per week since starting the initial remedy. The intensity of the headaches remains the same. Sleep has improved slightly, with fewer nights of waking. Anxiety levels are still high, particularly around work deadlines. No new symptoms reported.`,
  },
  {
    id: 'ch3',
    title: 'Symptom Update: Acute Cold',
    date: '2024-08-01',
    content: `Patient developed an acute cold two days ago. Symptoms include a runny nose with clear, watery discharge, frequent sneezing, and a mild sore throat. Patient feels tired and chilly. No fever.`,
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
    name: 'Dr. Marcus Thorne',
    specialty: 'Acupuncture & Herbal Medicine',
    bio: 'Dr. Thorne integrates traditional Chinese medicine with modern techniques for holistic healing.',
    avatarUrl: placeholderImages.find(img => img.id === 'doctor-avatar-2')?.imageUrl || '',
  },
  {
    id: 'doc3',
    name: 'Dr. Anya Sharma',
    specialty: 'Naturopathic Nutrition',
    bio: 'Dr. Sharma specializes in creating personalized nutrition plans to address underlying health issues.',
    avatarUrl: placeholderImages.find(img => img.id === 'doctor-avatar-3')?.imageUrl || '',
  },
];
