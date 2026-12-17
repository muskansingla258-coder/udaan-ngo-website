/**
 * Partners and Supporters Demonstration Data
 * Note: All partner profiles, programs, and testimonials are illustrative sample data for academic demonstration.
 */

export const partnerCategories = [
  {
    id: 'academic',
    title: 'Colleges & Academic Institutions',
    badge: 'Youth Leadership',
    description: 'Partnering with university NSS wings, social impact clubs, and departments to deploy trained student mentors for remedial education.',
    forms: [
      'Semester-long volunteer teaching internships',
      'Campus book & digital device donation drives',
      'Action-research projects in child psychology and nutrition'
    ],
    samplePartners: [
      { name: 'Delhi University NSS Cell', type: 'University Partner', projects: '24 Weekend Learning Centers' },
      { name: 'St. Xavier’s Social Service League', type: 'College Chapter', projects: 'Digital Literacy Mentorship' },
      { name: 'IIT Roorkee Community Cell', type: 'Technical Partner', projects: 'Solar-Powered Village Study Kits' }
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate CSR & Philanthropy',
    badge: 'Sustainable Impact',
    description: 'Enabling companies to meet their statutory CSR mandates through transparent, outcome-focused grassroots child empowerment initiatives.',
    forms: [
      'Adopt-a-School infrastructure development',
      'Corporate employee weekend volunteering days',
      'Grant funding for Mobile Pediatric Healthcare Vans'
    ],
    samplePartners: [
      { name: 'NexGen Infotech CSR Trust', type: 'Technology Corporate', projects: '12 Digital Learning Labs' },
      { name: 'Aarav Agro Solutions', type: 'Rural Development Fund', projects: 'Nutritional Kitchen Gardens' },
      { name: 'BluePeak Financial Services', type: 'Employee Giving', projects: 'Girl Child Higher Ed Scholarships' }
    ]
  },
  {
    id: 'community',
    title: 'Grassroots & Healthcare Collaborators',
    badge: 'Field Outreach',
    description: 'Working side-by-side with local anganwadis, self-help groups, and neighborhood community leaders to deliver doorstep impact.',
    forms: [
      'Community maternal health camps & diagnostics',
      'Anti-child-labour monitoring vigilance committees',
      'Nutritional food grain distribution networks'
    ],
    samplePartners: [
      { name: 'Seva Sankalp Community Trust', type: 'District NGO', projects: 'Urban Slum Outreach in Mumbai' },
      { name: 'Arogya Child Clinic Network', type: 'Healthcare Partner', projects: 'Mobile Pediatric Diagnostic Camps' },
      { name: 'Ujjwal Gram Panchayat Collective', type: 'Local Governance', projects: 'Zero-Dropout Village Campaign' }
    ]
  }
];

export const partnershipBenefits = [
  {
    icon: 'ShieldCheck',
    title: '100% Tax Deductible (80G)',
    description: 'All corporate and institutional financial contributions receive verified 80G tax exemption certificates under Indian Income Tax provisions.'
  },
  {
    icon: 'BarChart3',
    title: 'Quarterly Impact Audits',
    description: 'Detailed photographic, programmatic, and financial utilization reports audited by independent third-party evaluators.'
  },
  {
    icon: 'Users',
    title: 'Direct Employee & Student Engagement',
    description: 'Tailored volunteering opportunities, whether online coding mentorship or in-person village teaching bootcamps.'
  },
  {
    icon: 'Award',
    title: 'Brand Alignment & Co-Branding',
    description: 'Shared visibility across our digital publications, annual impact reports, symposiums, and community center plaques.'
  }
];

export const samplePartnerTestimonials = [
  {
    id: 't-1',
    quote: 'Collaborating with Udaan allowed over 180 of our college students to experience grassroots community teaching firsthand. The structure, orientation, and safety protocols were exemplary.',
    author: 'Prof. Sneha Deshpande',
    role: 'NSS Faculty Coordinator, National Degree College',
    tag: 'Academic Partner'
  },
  {
    id: 't-2',
    quote: 'Udaan\'s data-driven approach to CSR reporting gave our corporate governance board complete confidence. Every rupee spent on the mobile science van was tracked with geotagged field reports.',
    author: 'Vikramaditya Sengupta',
    role: 'Head of CSR, Apex Solutions Ltd.',
    tag: 'Corporate CSR'
  }
];
