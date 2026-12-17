/**
 * Learning Hub Educational Resources & Interactive Quizzes Data
 */

export const learningTopics = [
  { id: 'all', label: 'All Topics' },
  { id: 'safety', label: 'Child Safety & Rights' },
  { id: 'digital', label: 'Digital Literacy' },
  { id: 'nutrition', label: 'Nutrition & Health' },
  { id: 'hygiene', label: 'Hygiene & Life Skills' }
];

export const educationalArticles = [
  {
    id: 'art-child-safety-1',
    topic: 'safety',
    topicLabel: 'Child Safety & Rights',
    title: 'Understanding Safe & Unsafe Touch: A Guide for Parents and Mentors',
    readTime: '4 min read',
    ageGroup: 'Ages 5-12 / Parents & Educators',
    summary: 'Simple, non-threatening metaphors and communication rules to empower children to recognize boundary violations and seek help immediately.',
    content: `Child safety begins with open dialogue. Children should understand that their body belongs entirely to them. By teaching the "Swimsuit Rule" — areas covered by swimwear are private — children learn an intuitive boundary. 

Key Rules to Teach Children:
1. No Secrets About Touch: If anyone asks you to keep a secret about how they touched you, tell a trusted adult immediately.
2. The "NO - GO - TELL" Protocol: Say a firm NO, GO away immediately to a public or safe spot, and TELL a trusted grown-up until someone listens.
3. Trust Your Feelings: If someone's behavior makes your stomach feel funny or you feel scared, you do not have to be polite; your safety comes first.

Remember: Children should never feel guilty or responsible for another person's wrongful behavior.`,
    takeaways: [
      'Empower children with the 3-step NO - GO - TELL rule',
      'Normalize discussing feelings without shame or punishment',
      'Identify 3 trusted adults ("Safety Circle") in advance'
    ]
  },
  {
    id: 'art-digital-literacy-1',
    topic: 'digital',
    topicLabel: 'Digital Literacy',
    title: 'Spotting Phishing, Fake Giveaways, and Online Scams: A Teen Handbook',
    readTime: '5 min read',
    ageGroup: 'Ages 11-18 / Students',
    summary: 'With growing smartphone access among youth, learn how to identify manipulated links, malicious downloads, and deceptive social media contests.',
    content: `The internet offers boundless knowledge, but young digital explorers must know how to spot deceptive traps. From fake gaming currency links to fraudulent quiz sites asking for parent OTPs, cyber hygiene is an indispensable modern life skill.

Golden Rules for Smart Web Browsing:
1. The "Too Good To Be True" Test: Free brand smartphones, unlimited game coins, or unexpected cash rewards are always phishing lures.
2. Inspect the URL: Check the domain name carefully. Phishing websites often replace letters (e.g. using a zero instead of the letter 'o' or an extra hyphen).
3. Guard Private Credentials: Never share OTPs, Aadhaar numbers, parents' bank cards, or home addresses in exchange for survey completions or downloads.
4. Two-Factor Authentication (2FA): Always turn on secondary verification for social media and email accounts.`,
    takeaways: [
      'Never input personal OTPs or passwords into shared public links',
      'Verify links before clicking using link preview or search',
      'Report abusive or extortion attempts to National Cyber Crime portal (1930)'
    ]
  },
  {
    id: 'art-nutrition-1',
    topic: 'nutrition',
    topicLabel: 'Nutrition & Health',
    title: 'The Rainbow Plate: Essential Micronutrients for Growing Children',
    readTime: '3 min read',
    ageGroup: 'All Ages / Families',
    summary: 'How incorporating diverse, colorful, and inexpensive local seasonal produce prevents anemia, cognitive fatigue, and recurring infections.',
    content: `Proper childhood nutrition does not require expensive imported superfoods. India's traditional agricultural biodiversity provides abundant, highly nutritious staples right in our local markets.

The Secret of the Rainbow Plate:
- Green (Spinach, Moringa / Drumstick leaves, Fenugreek): Rich in iron, dietary fiber, and folic acid to prevent childhood anemia.
- Orange & Yellow (Carrots, Pumpkin, Papaya, Mango): High in beta-carotene (Vitamin A) for clear eyesight and immune resistance.
- Red (Tomatoes, Beetroot, Pomegranate): Packed with antioxidants and Vitamin C that boosts iron absorption.
- White & Brown (Millets like Ragi/Bajra, Pulses, Curd): Calcium for strong bone density and sustained low-glycemic energy throughout school hours.`,
    takeaways: [
      'Include drumstick leaves or local greens in weekly meals',
      'Millets like Ragi offer 10x the calcium of refined white rice',
      'Pair plant-based iron foods with Vitamin C for optimal absorption'
    ]
  },
  {
    id: 'art-hygiene-1',
    topic: 'hygiene',
    topicLabel: 'Hygiene & Life Skills',
    title: 'The Science of Handwashing: Halting Preventable Childhood Illnesses',
    readTime: '3 min read',
    ageGroup: 'Children & Community Caregivers',
    summary: 'Proper hand hygiene with soap and water remains the single most cost-effective intervention against diarrheal disease and respiratory infections.',
    content: `Handwashing with soap is like an invisible vaccine. Studies by the World Health Organization (WHO) confirm that regular handwashing reduces diarrheal risk by over 40% and acute respiratory infections by 23% among young school-age children.

The 20-Second Technique:
1. Wet hands with clean running water and apply soap generously.
2. Rub palms together to create rich foam.
3. Interlace fingers to clean the spaces between fingers.
4. Rub the backs of fingers, thumbs, and clean under fingernails.
5. Rinse thoroughly and dry with a clean personal towel or air dry.

Critical Moments to Wash:
- Before eating or serving meals
- After using the restroom
- After returning home from school, playgrounds, or public transit
- After handling domestic pets or cleaning chores`,
    takeaways: [
      'Soap destroys the lipid membrane of common bacteria and viruses',
      'Washing for 20 seconds (the time to sing "Happy Birthday" twice) is critical',
      'Community handwashing stations in schools reduce absenteeism by 30%'
    ]
  }
];

export const sampleQuizQuestions = [
  {
    id: 'q1',
    question: 'What is the recommended minimum duration for washing hands with soap and water to effectively kill pathogens?',
    options: [
      '5 seconds with warm water',
      '20 seconds covering palms, backs, and finger gaps',
      '1 minute without soap',
      '10 seconds with water only'
    ],
    correctIndex: 1,
    explanation: 'Washing hands thoroughly with soap for at least 20 seconds breaks down the oily membrane surrounding germs, removing them completely.'
  },
  {
    id: 'q2',
    question: 'Which indigenous Indian millet is known for having exceptionally high calcium content for bone development in growing kids?',
    options: [
      'Ragi (Finger Millet)',
      'Refined Maida (White Flour)',
      'Polished White Rice',
      'Cornflour'
    ],
    correctIndex: 0,
    explanation: 'Ragi (Finger Millet) contains roughly 344 mg of calcium per 100g, making it one of the richest plant-based calcium sources.'
  },
  {
    id: 'q3',
    question: 'What does the "NO - GO - TELL" rule in child safety teach a child to do when encountering an unsafe touch or boundary violation?',
    options: [
      'Keep it a secret to avoid getting in trouble',
      'Wait for several days before telling anyone',
      'Say a loud NO, GO away immediately, and TELL a trusted adult',
      'Argue with the person and stay in the room'
    ],
    correctIndex: 2,
    explanation: 'The NO-GO-TELL protocol empowers children to reject unacceptable touch decisively, leave the vulnerable area, and report the event immediately.'
  },
  {
    id: 'q4',
    question: 'If a link on social media promises "Free 1,000 Diamonds in your game if you enter your parent’s phone number and OTP", what should you do?',
    options: [
      'Enter the OTP quickly before the offer expires',
      'Share the link with 10 classmates to get double rewards',
      'Never enter the OTP; recognize it as a phishing scam and alert a parent',
      'Give the OTP but only once'
    ],
    correctIndex: 2,
    explanation: 'OTPs (One-Time Passwords) should never be shared for giveaways. Fraudulent websites use fake gaming rewards to siphon bank funds or compromise accounts.'
  }
];
