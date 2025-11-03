

import type { Patient, Appointment, Remedy, CaseHistoryEntry, Doctor, Service, CommonDisease, DoctorPatient, Review } from './types';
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
    description: 'The common cold is a viral infection of your nose and throat (upper respiratory tract). It\'s usually harmless, although it might not feel that way. Many types of viruses can cause a common cold. Homeopathy can help reduce the severity and duration of symptoms.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-common-cold')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-common-cold')?.imageHint || '',
  },
  {
    id: 'dis2',
    name: 'Influenza (Flu)',
    symptoms: 'Fever, chills, muscle aches, fatigue, cough.',
    description: 'Influenza is a viral infection that attacks your respiratory system — your nose, throat and lungs. Influenza is commonly called the flu, but it\'s not the same as stomach "flu" viruses that cause diarrhea and vomiting. Homeopathic remedies can be very effective in treating the flu, especially when taken at the onset of symptoms.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-flu')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-flu')?.imageHint || '',
  },
  {
    id: 'dis3',
    name: 'Allergies',
    symptoms: 'Itchy eyes, sneezing, runny nose, rash.',
    description: 'Allergies are an overreaction of the immune system to substances that generally do not affect other individuals. These substances, or allergens, can include pollen, dust mites, mold spores, pet dander, food, insect stings and medicines. Homeopathy aims to correct this oversensitivity.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-allergies')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-allergies')?.imageHint || '',
  },
  {
    id: 'dis4',
    name: 'Headache',
    symptoms: 'Throbbing or constant pain in the head.',
    description: 'Headaches are a very common condition that most people will experience many times during their lives. The main symptom of a headache is a pain in your head or face. Homeopathy offers a variety of remedies for different types of headaches, whether they are tension-type, migraines, or cluster headaches.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-headache')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-headache')?.imageHint || '',
  },
  {
    id: 'dis5',
    name: 'Eczema',
    symptoms: 'Dry, itchy, inflamed skin.',
    description: 'Eczema (atopic dermatitis) is a condition that causes your skin to become dry, red, itchy and bumpy. It’s one of the most common skin conditions. Homeopathy treats eczema from the inside out, looking at the person’s overall constitution to address the root cause of the skin condition.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-eczema')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-eczema')?.imageHint || '',
  },
    {
    id: 'dis6',
    name: 'Acne',
    symptoms: 'Pimples, blackheads, and cysts on the skin.',
    description: 'Acne is a skin condition that occurs when your hair follicles become plugged with oil and dead skin cells. It causes whiteheads, blackheads or pimples. Homeopathic treatment for acne is constitutional, focusing on the individual\'s unique set of symptoms and overall health to restore balance.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-acne')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-acne')?.imageHint || '',
  },
  {
    id: 'dis7',
    name: 'Asthma',
    symptoms: 'Wheezing, shortness of breath, chest tightness.',
    description: 'Asthma is a chronic disease that affects your lungs. It causes inflammation and narrowing of the airways, making breathing difficult. Homeopathy can be a supportive therapy to help manage symptoms, reduce the frequency of attacks, and improve overall lung function.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-asthma')?.imageUrl || '',
    imageHint: "asthma inhaler",
  },
  {
    id: 'dis8',
    name: 'Arthritis',
    symptoms: 'Joint pain, stiffness, and swelling.',
    description: 'Arthritis is the swelling and tenderness of one or more joints. The main symptoms of arthritis are joint pain and stiffness, which typically worsen with age. Homeopathic remedies are selected based on the specific joint symptoms, the type of pain, and the person\'s overall condition.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-arthritis')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-arthritis')?.imageHint || '',
  },
  {
    id: 'dis9',
    name: 'Insomnia',
    symptoms: 'Difficulty falling or staying asleep.',
    description: 'Insomnia is a common sleep disorder that can make it hard to fall asleep, hard to stay asleep, or cause you to wake up too early and not be able to get back to sleep. Homeopathy addresses the underlying causes of sleeplessness, such as anxiety, stress, or pain.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-insomnia')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-insomnia')?.imageHint || '',
  },
  {
    id: 'dis10',
    name: 'Digestive Issues',
    symptoms: 'Bloating, gas, indigestion, or heartburn.',
    description: 'Digestive issues encompass a wide range of conditions that affect the gastrointestinal tract. Symptoms can be chronic or acute. Homeopathy offers various remedies for digestive complaints, tailored to the specific symptoms and food triggers of the individual.',
    imageUrl: placeholderImages.find(img => img.id === 'disease-digestion')?.imageUrl || '',
    imageHint: placeholderImages.find(img => img.id === 'disease-digestion')?.imageHint || '',
  },
];


export const doctorPatients: DoctorPatient[] = [
  { 
    id: '1', 
    name: 'Jane Doe', 
    lastActivity: 'Ongoing', 
    lastVisit: '2024-07-24', 
    avatarUrl: placeholderImages.find(img => img.id === 'patient-avatar-1')?.imageUrl || ''
  },
  { 
    id: '2', 
    name: 'John Smith', 
    lastActivity: 'New', 
    lastVisit: '2024-08-02', 
    avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '3', 
    name: 'Emily White', 
    lastActivity: 'Past', 
    lastVisit: '2024-06-18', 
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjI0MDMzNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '4', 
    name: 'Michael Brown', 
    lastActivity: 'New', 
    lastVisit: '2024-05-30',
    avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];


export const reviews: Review[] = [
    {
      id: 'rev1',
      name: 'Priya Sharma',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjQwNTQ3OXww&ixlib=rb-4.1.0&q=80&w=200',
      rating: 5,
      review: "Dr. Gholap is incredibly patient and knowledgeable. The clinic is clean and the staff is very welcoming. My chronic migraines have significantly reduced."
    },
    {
      id: 'rev2',
      name: 'Amit Patel',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=200',
      rating: 5,
      review: "A fantastic experience. Dr. Reed took the time to understand my issues completely. The homeopathic treatment has worked wonders for my son's allergies."
    },
    {
      id: 'rev3',
      name: 'Sunita Rao',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjQwNTQ3OXww&ixlib=rb-4.1.0&q=80&w=200',
      rating: 4,
      review: "Very professional and caring doctors. The appointment booking process was smooth. The only downside is the waiting time can be a bit long sometimes."
    },
    {
      id: 'rev4',
      name: 'Rajesh Kumar',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=200',
      rating: 5,
      review: "The best homeopathic clinic in Mumbai. I came here for my digestive issues and the treatment was very effective. Highly recommend their services."
    },
     {
      id: 'rev5',
      name: 'Anjali Desai',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjQwNTQ3OXww&ixlib=rb-4.1.0&q=80&w=200',
      rating: 5,
      review: "I've been visiting for my skin problems and have seen a remarkable improvement. The doctors are not only experts but also very compassionate."
    },
    {
      id: 'rev6',
      name: 'Vikram Singh',
      avatarUrl: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjQwMzM1fDA&ixlib=rb-4.1.0&q=80&w=200',
      rating: 5,
      review: "The telehealth consultations are so convenient. Dr. Reed is just as attentive and thorough online as she is in person. A game-changer for my busy schedule."
    },
    {
      id: 'rev7',
      name: 'Nisha Gupta',
      avatarUrl: 'https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjI0MDU0Nzl8MA&ixlib=rb-4.1.0&q=80&w=200',
      rating: 4.5,
      review: "A wonderful and holistic approach to healthcare. The entire team makes you feel comfortable. I'm very happy with the progress in my treatment."
    }
  ];

