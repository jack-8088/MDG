

export type Patient = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  dob: string;
  bloodType: string;
};

export type Appointment = {
  id: string;
  practitioner: string;
  specialty: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Past' | 'Canceled';
  patientName?: string;
  patientId?: string;
};

export type Remedy = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type CaseHistoryEntry = {
  id: string;
  title: string;
  date: string;
  content: string;
  patientName?: string;
  diagnosis?: string;
  prescribedRemedies?: { name: string; potency: string }[];
  status: 'In Progress' | 'Completed';
  remarks?: string;
};

export type Service = {
  title: string;
  description: string;
  icon: 'Stethoscope' | 'Pill' | 'HeartPulse' | 'Microscope';
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  avatarUrl: string;
};

export type CommonDisease = {
  id: string;
  name: string;
  symptoms: string;
  description?: string;
  imageUrl: string;
  imageHint: string;
};

export type DoctorPatient = {
  id: string;
  name: string;
  lastActivity: 'New' | 'Ongoing' | 'Past';
  lastVisit: string;
  avatarUrl: string;
};

export type FirebasePatient = {
  id: string;
  name: string;
  lastActivity: 'New' | 'Ongoing' | 'Past';
  lastVisit: string;
  avatarUrl: string;
}

export type Review = {
    id: string;
    name: string;
    avatarUrl: string;
    rating: number;
    review: string;
};
