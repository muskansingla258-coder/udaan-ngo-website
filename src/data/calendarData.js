/**
 * Activity Calendar Demonstration Data
 * Note: All dates, venues, and activity details are sample records for academic evaluation.
 */

export const eventCategories = [
  { id: 'all', label: 'All Activities' },
  { id: 'education', label: 'Education & Mentorship' },
  { id: 'health', label: 'Health & Nutrition Camps' },
  { id: 'art', label: 'Creative Arts & Theatre' },
  { id: 'volunteer', label: 'Volunteer Meetups' },
  { id: 'drive', label: 'Community Donation Drives' }
];

export const sampleCalendarEvents = [
  {
    id: 'evt-101',
    title: 'Weekend STEM & Coding Bootcamp for Girls',
    category: 'education',
    date: '2026-11-08',
    time: '10:00 AM - 1:30 PM IST',
    mode: 'In-Person',
    location: 'Udaan Community Learning Hub, Sector 14, Gurugram',
    capacity: 35,
    registeredCount: 28,
    facilitator: 'Pooja Iyer (Volunteer Lead, Software Engineer)',
    description: 'An interactive hands-on workshop introducing 25 out-of-school adolescent girls to basic block coding, logic puzzles, and science experiments.',
    agenda: [
      '10:00 AM: Icebreaker & Logic games',
      '11:00 AM: Scratch Block Coding basics',
      '12:15 PM: Hands-on robotics kit demo',
      '01:00 PM: Group presentations & certificates'
    ]
  },
  {
    id: 'evt-102',
    title: 'Free Pediatric & Dental Checkup Camp',
    category: 'health',
    date: '2026-11-14',
    time: '09:00 AM - 3:00 PM IST',
    mode: 'In-Person',
    location: 'Primary Health Sub-center, Bapu Dham Slum, New Delhi',
    capacity: 150,
    registeredCount: 114,
    facilitator: 'Dr. Rohan Verma & Arogya Volunteer Doctors',
    description: 'Full health screenings including pediatric examinations, height/weight tracking, dental hygiene checkups, and distribution of iron & vitamin syrup.',
    agenda: [
      '09:00 AM: Registration & BMI / Growth chart tracking',
      '10:30 AM: Doctor consultations & dental checks',
      '01:00 PM: Distribution of nutritional supplements & oral kits',
      '02:30 PM: Parent counseling on seasonal infection prevention'
    ]
  },
  {
    id: 'evt-103',
    title: 'Voices of Hope: Children’s Art & Street Theatre',
    category: 'art',
    date: '2026-11-20',
    time: '03:30 PM - 6:00 PM IST',
    mode: 'In-Person',
    location: 'Amphitheatre, Central Park, Jaipur',
    capacity: 60,
    registeredCount: 42,
    facilitator: 'Arjun Das (Theatre Director & Creative Arts Mentor)',
    description: 'A vibrant public showcase of street plays (Nukkad Natak) and canvas murals created by Udaan children addressing child safety and right to education.',
    agenda: [
      '03:30 PM: Canvas art exhibition gallery walk',
      '04:15 PM: Street play performance: "Meri Udaan, Meri Pehchaan"',
      '05:00 PM: Interactive Q&A with young artists and audience',
      '05:30 PM: Community high tea and reflection circle'
    ]
  },
  {
    id: 'evt-104',
    title: 'Pan-India Virtual Volunteer Orientation',
    category: 'volunteer',
    date: '2026-11-22',
    time: '05:00 PM - 6:30 PM IST',
    mode: 'Online (Zoom)',
    location: 'Virtual Conference Link (Sent on RSVP)',
    capacity: 200,
    registeredCount: 165,
    facilitator: 'Meera Nambiar (Volunteer Engagement Head)',
    description: 'Comprehensive onboarding for newly registered volunteers across teaching, digital mentorship, content creation, and fundraising.',
    agenda: [
      '05:00 PM: Welcome note & Udaan philosophy',
      '05:20 PM: Child Protection Policy & ethics orientation',
      '05:45 PM: Track breakdown (Teaching vs Digital vs CSR)',
      '06:15 PM: Open Q&A and assignment distribution'
    ]
  },
  {
    id: 'evt-105',
    title: 'Winter Storybook & Stationery Collection Drive',
    category: 'drive',
    date: '2026-11-28',
    time: '10:00 AM - 5:00 PM IST',
    mode: 'In-Person',
    location: 'Select Citywalk Mall Courtyard, Saket, New Delhi',
    capacity: 50,
    registeredCount: 39,
    facilitator: 'Delhi College Chapter Volunteers',
    description: 'Drop off gently-used children\'s storybooks in Hindi & English, notebooks, crayons, geometry sets, and school bags to support 500 rural children.',
    agenda: [
      '10:00 AM: Collection booth opens',
      '12:00 PM: Live storytelling circle for visiting children',
      '02:30 PM: Book sorting, categorizing and cataloging workshop',
      '04:30 PM: Packing for distribution to remote learning centers'
    ]
  },
  {
    id: 'evt-106',
    title: 'Nutrition Awareness & Cooking Demonstration for Mothers',
    category: 'health',
    date: '2026-12-05',
    time: '11:00 AM - 1:00 PM IST',
    mode: 'In-Person',
    location: 'Community Hall, Dharavi Sector 3, Mumbai',
    capacity: 45,
    registeredCount: 38,
    facilitator: 'Nutritionist Shalini K. & Community Workers',
    description: 'Demonstrating affordable, locally-sourced recipes rich in iron, protein, and calcium to prevent stunting and anemia in preschool children.',
    agenda: [
      '11:00 AM: Understanding hidden hunger and deficiency signs',
      '11:30 AM: Live preparation of millet porridge and leafy snacks',
      '12:15 PM: Free distribution of iron-folic acid supplements',
      '12:45 PM: Personal nutritional consultations'
    ]
  },
  {
    id: 'evt-107',
    title: 'Digital Safety & Cyber Resilience for Teens',
    category: 'education',
    date: '2026-12-12',
    time: '04:00 PM - 5:30 PM IST',
    mode: 'Online (Google Meet)',
    location: 'Online Webinar (Link provided on registration)',
    capacity: 100,
    registeredCount: 77,
    facilitator: 'CyberPeace Youth Fellows & Udaan Tech Team',
    description: 'Equipping young students with essential habits to identify online bullying, avoid financial phishing scams, and safeguard digital identity.',
    agenda: [
      '04:00 PM: The Digital Landscape: Risks and Realities',
      '04:25 PM: Privacy settings walkthrough on common platforms',
      '04:50 PM: Where to report cyber harassment safely',
      '05:15 PM: Interactive cyber safety quiz'
    ]
  }
];
