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
};
