export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  whoFor: string;
  sessionLength: string;
}

export const services: Service[] = [
  {
    slug: 'physiotherapy',
    title: 'Physiotherapy',
    short:
      'Hands-on assessment and treatment for everyday aches, recovery after injury, and lasting movement confidence.',
    description:
      'A thorough assessment followed by tailored manual therapy, exercise prescription, and clear education so you understand what is happening and how to keep improving between sessions.',
    whoFor:
      'Adults managing back or neck pain, joint stiffness, post-surgical recovery, or anyone wanting a considered plan for moving well again.',
    sessionLength: '45–60 minutes',
  },
  {
    slug: 'sports-injury-rehab',
    title: 'Sports injury rehab',
    short:
      'Structured return-to-sport pathways for runners, team athletes, and weekend warriors across Brisbane.',
    description:
      'We blend load management, strength progressions, and sport-specific drills so you rebuild capacity without rushing back too soon — or sitting out longer than you need to.',
    whoFor:
      'Active people recovering from sprains, strains, tendinopathy, or overuse injuries who want a clear path back to training and competition.',
    sessionLength: '45–60 minutes',
  },
  {
    slug: 'clinical-pilates',
    title: 'Clinical Pilates',
    short:
      'Small-group and one-to-one reformer sessions guided by physiotherapists, focused on control and calm strength.',
    description:
      'Clinical Pilates at Harbour & Pine is physiotherapist-led. Expect precise cueing, sensible progressions, and programming that respects your history — not a generic fitness class.',
    whoFor:
      'People rebuilding core control after injury or pregnancy, desk workers seeking better posture, and anyone who prefers slow, intelligent strength work.',
    sessionLength: '50 minutes',
  },
  {
    slug: 'ndis-physiotherapy',
    title: 'NDIS physiotherapy',
    short:
      'Participant-centred physiotherapy supporting mobility, independence, and everyday function under NDIS plans.',
    description:
      'We work with participants, support coordinators, and carers to set practical goals, document progress clearly, and deliver therapy that fits real life — at the clinic or in the community when appropriate.',
    whoFor:
      'NDIS participants seeking physiotherapy under Capacity Building or Core supports, including those with neurological, developmental, or musculoskeletal needs.',
    sessionLength: '45–60 minutes (plan-dependent)',
  },
];
