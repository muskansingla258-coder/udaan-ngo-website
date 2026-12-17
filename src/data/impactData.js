/**
 * Impact Page Data File
 * Syllabus Topics:
 * - Complex JavaScript objects and numerical data
 * - Data visualization mapping
 */

export const impactMetrics = [
  {
    id: 'children',
    title: 'Children Impacted',
    subtitle: 'Total reach across all core programs since 2020.',
    value: 124500,
    displayValue: '124,500+',
    progressPercentage: 85,
    goalText: '85% of 2025 Goal',
    type: 'primary'
  },
  {
    id: 'school',
    icon: 'GraduationCap',
    title: 'In School',
    subtitle: 'Children actively enrolled in formal education programs.',
    value: 45200,
    displayValue: '45,200',
    type: 'secondary'
  },
  {
    id: 'malnutrition',
    title: 'Protected from Malnutrition',
    subtitle: 'Infants and children receiving consistent nutritional support.',
    value: 78000,
    displayValue: '78,000',
    type: 'secondary'
  },
  {
    id: 'communities',
    title: 'Communities Engaged',
    subtitle: 'We work at the grassroots level, partnering with local leaders to ensure sustainable change.',
    value: 340,
    displayValue: '340+ Regions',
    type: 'map-card'
  }
];

export const yearlyGrowthData = [
  { year: '2021', value: 45000, label: '45,000' },
  { year: '2022', value: 68000, label: '68,000' },
  { year: '2023', value: 92000, label: '92,000' },
  { year: '2024', value: 124500, label: '124,500' }
];

export const sdgGoals = [
  {
    id: 'sdg-2',
    number: '2',
    title: 'Zero Hunger',
    description: 'Providing daily fortified nutrition and meals to combat child malnutrition.',
    iconColor: '#d64232'
  },
  {
    id: 'sdg-4',
    number: '4',
    title: 'Quality Education',
    description: 'Bridging digital divides and ensuring basic literacy and numeracy for all.',
    iconColor: '#c5192d'
  },
  {
    id: 'sdg-3',
    number: '3',
    title: 'Good Health',
    description: 'Deploying mobile pediatric clinics and maternal wellness camps in remote areas.',
    iconColor: '#4c9f38'
  },
  {
    id: 'sdg-10',
    number: '10',
    title: 'Reduced Inequalities',
    description: 'Empowering marginalized girl children and vulnerable community youth.',
    iconColor: '#dd1367'
  }
];

export const impactReports = [
  {
    id: 'annual-2023',
    title: '2023 Annual Impact Report',
    fileSize: '4.2 MB PDF',
    downloadUrl: '#'
  },
  {
    id: 'financial-q1-2024',
    title: 'Q1 2024 Financial Summary',
    fileSize: '1.8 MB PDF',
    downloadUrl: '#'
  }
];

export const impactMethodologies = [
  {
    id: 'audits',
    title: 'INDEPENDENT AUDITS',
    description: 'Annual verification by third-party evaluators to confirm program efficacy and transparent accounting.'
  },
  {
    id: 'tracking',
    title: 'REAL-TIME TRACKING',
    description: 'Digital systems deployed in the field for immediate data collection, attendance, and health metric tracking.'
  },
  {
    id: 'longitudinal',
    title: 'LONGITUDINAL STUDIES',
    description: 'Tracking children over 5-10 years to measure sustainable educational and economic outcomes.'
  }
];
