/**
 * Donation Centre Demonstration Data
 * Note: All campaign numbers, goals, and raised figures are illustrative demonstration data.
 * No real payments are processed on this academic demonstration platform.
 */

export const donationCampaigns = [
  {
    id: 'camp-education',
    title: 'Bridge the Gap: Send 1,000 Dropouts Back to School',
    tag: 'Education',
    badge: 'Urgent Priority',
    targetAmount: 500000,
    raisedAmount: 382400,
    donorsCount: 342,
    daysLeft: 18,
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
    summary: 'Funding bridge school centers, remedial learning kits, and uniforms for out-of-school children in Rajasthan and Bihar.',
    tangibleImpact: '₹1,500 supports 1 child with books, bag, stationery, and bridge curriculum tuition for 6 months.'
  },
  {
    id: 'camp-nutrition',
    title: 'Project Suposhan: Combat Severe Malnutrition',
    tag: 'Nutrition',
    badge: 'High Impact',
    targetAmount: 350000,
    raisedAmount: 268000,
    donorsCount: 220,
    daysLeft: 24,
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    summary: 'Delivering daily fortified hot meals, micro-nutrient supplements, and growth monitoring to children aged 2 to 6 in urban slums.',
    tangibleImpact: '₹2,500 provides 90 days of fortified nutritional meals and pediatric checkups for a malnourished child.'
  },
  {
    id: 'camp-digital',
    title: 'Digital Wings: Solar-Powered Computer Labs for Remote Villages',
    tag: 'Digital Literacy',
    badge: 'Infrastructure',
    targetAmount: 600000,
    raisedAmount: 435000,
    donorsCount: 184,
    daysLeft: 31,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    summary: 'Equipping 5 rural community schools with solar battery backup, refurbished laptops, and coding curriculum tablets.',
    tangibleImpact: '₹5,000 sponsors 1 digital tablet and 1 year of interactive STEM e-learning software for 4 students.'
  },
  {
    id: 'camp-healthcare',
    title: 'Arogya Express: Mobile Pediatric Clinic On Wheels',
    tag: 'Healthcare',
    badge: 'Lifesaving',
    targetAmount: 450000,
    raisedAmount: 395000,
    donorsCount: 410,
    daysLeft: 11,
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    summary: 'Operating our mobile diagnostic van providing essential emergency medicines, prenatal scans, and vaccines across 28 remote hamlets.',
    tangibleImpact: '₹3,000 covers mobile van fuel, doctor honorarium, and diagnostic test strips for 1 village visit.'
  }
];

export const contributionTiers = [
  {
    amount: 500,
    title: 'Reading Starter Pack',
    impact: 'Provides 4 illustrated storybooks, notebook set, pencils, and eraser kit to an enthusiastic first-generation learner.'
  },
  {
    amount: 1200,
    title: 'One Month Nutrition Basket',
    impact: 'Supplies high-protein pulses, multigrain flour, jaggery, milk powder, and iron tonics for a child and mother.'
  },
  {
    amount: 2500,
    title: 'Back-to-School Comprehensive Kit',
    impact: 'Covers 2 pairs of school uniforms, durable shoes, waterproof backpack, mathematical instrument box, and textbooks.'
  },
  {
    amount: 5000,
    title: 'Quarterly Remedial Coaching',
    impact: 'Funds daily after-school remedial classes by a qualified teacher for 3 children falling behind in grade-level reading and math.'
  },
  {
    amount: 10000,
    title: 'Smart Classroom Tablet Sponsorship',
    impact: 'Sponsors a high-durability educational tablet loaded with interactive science simulations, offline dictionaries, and coding labs.'
  }
];

export const donationFAQs = [
  {
    question: 'Are my donations eligible for tax exemption in India?',
    answer: 'Yes! All eligible donations made to Udaan qualify for a 50% tax deduction under Section 80G of the Indian Income Tax Act. A digitally signed 80G certificate is automatically emailed to the donor.'
  },
  {
    question: 'How do I know where my money is spent?',
    answer: 'We maintain strict financial transparency. 84% of all public contributions go directly toward program execution. Donors receive quarterly photographic and financial progress reports for their chosen initiative.'
  },
  {
    question: 'Can I donate in memory or in honor of someone?',
    answer: 'Absolutely. During donation checkout, you can specify if your contribution is in honor or remembrance of a loved one. We will send a digital tribute certificate to the designated recipient.'
  },
  {
    question: 'Is this donation form actually charging my bank card or UPI?',
    answer: 'No. This website is developed as a Front End Engineering academic project. All donation forms and payment simulations on this site are illustrative demonstrations only; no real banking transactions are executed.'
  }
];
