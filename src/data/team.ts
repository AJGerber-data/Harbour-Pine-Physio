export interface Practitioner {
  name: string;
  initials: string;
  role: string;
  bio: string;
  focus: string[];
  variant: 'willow' | 'rowan' | 'mira';
}

export const team: Practitioner[] = [
  {
    name: 'Elise Hawthorne',
    initials: 'EH',
    role: 'Principal Physiotherapist',
    bio: 'Elise founded Harbour & Pine after a decade in hospital orthopaedics and private practice. She favours unhurried assessments and plans you can actually stick to.',
    focus: ['Spinal care', 'Post-operative rehab', 'Clinical Pilates'],
    variant: 'willow',
  },
  {
    name: 'James Okonkwo',
    initials: 'JO',
    role: 'Senior Physiotherapist',
    bio: 'James specialises in sports and running-related injuries. He previously worked with community football clubs across south-east Queensland.',
    focus: ['Sports injury', 'Running gait', 'Strength rehab'],
    variant: 'rowan',
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Physiotherapist & NDIS Lead',
    bio: 'Priya brings a calm, collaborative style to NDIS physiotherapy. She is known for clear communication with participants, families, and support teams.',
    focus: ['NDIS supports', 'Neurological physio', 'Falls prevention'],
    variant: 'mira',
  },
];
