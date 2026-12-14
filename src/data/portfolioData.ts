export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface EducationItem {
  program: string;
  institution: string;
  year: string;
}

export interface CalendarDay {
  day: string;
  blocks: {
    time: string;
    task: string;
  }[];
}

export interface LeadRow {
  leadName: string;
  company: string;
  source: string;
  status: string;
  nextAction: string;
  followUpDate: string;
}

export interface SocialRow {
  day: string;
  platform: string;
  topic: string;
  captionFocus: string;
  engagementTask: string;
}

export const PROFILE = {
  name: 'Rhea Mae Espago',
  roleLine: 'Virtual Assistant | Customer Service | Sales Support',
  location: 'Bacolod, Philippines',
  headline:
    'Reliable administrative, customer, and sales support that keeps your daily operations running smoothly.',
  aboutParagraph:
    'I’m Rhea Mae Espago, a Virtual Assistant based in Bacolod, Philippines, with 6+ years of experience in administrative support, scheduling, lead generation, customer service, and sales. Across remote assistant work, customer care accounts, hotel front desk operations, and clinic support, I focus on keeping schedules organized, communicating clearly with clients, and handling day-to-day details with care so teams and business owners can stay focused on their priorities.',
  email: 'rheamaeespago@gmail.com',
  phone: '+63 945 301 7522',
  phoneHref: 'tel:+639453017522',
  linkedinUrl: 'https://www.linkedin.com/in/rhea-mae-espago-524740242',
  linkedinDisplay: 'linkedin.com/in/rhea-mae-espago-524740242',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'admin',
    index: '01',
    title: 'Admin Support',
    summary:
      'Structured scheduling and day-to-day coordination that keeps your calendar organized and reliable.',
    items: ['Calendar management', 'Appointment setting', 'Booking coordination'],
  },
  {
    id: 'customer',
    index: '02',
    title: 'Customer Support',
    summary:
      'Warm, attentive assistance across channels to resolve requests clearly and promptly.',
    items: [
      'Phone, email, and chat support',
      'Order tracking',
      'Refunds and reservation changes',
    ],
  },
  {
    id: 'sales',
    index: '03',
    title: 'Sales Support',
    summary:
      'Consistent outbound outreach and follow-up to connect prospects with your services.',
    items: ['Cold calling', 'Lead generation', 'Upselling'],
  },
  {
    id: 'social',
    index: '04',
    title: 'Social Media & Engagement',
    summary:
      'Organized content planning and timely replies that keep your audience connected.',
    items: ['Social media marketing', 'Client engagement', 'Inbox and comment follow-up'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Clinic Secretary',
    organization: 'VMA Global College and Training Centers Inc.',
    period: '2026',
  },
  {
    role: 'Front Desk OJT',
    organization: 'Palmas del Mar',
    period: '2026',
  },
  {
    role: 'Virtual Assistant',
    organization: 'PA Star, Georgia',
    period: '2024–2026',
  },
  {
    role: 'Front Desk',
    organization: 'Planta Centro Hotel',
    period: '2024',
  },
  {
    role: 'Customer Service Representative',
    organization: 'Concentrix, Booking.com account',
    period: '2022–2024',
  },
  {
    role: 'Customer Sales Representative',
    organization: 'Transcom, TechStyle account',
    period: '2020–2022',
  },
  {
    role: 'Customer Service Representative',
    organization: 'Panasiatic Solutions Inc.',
    period: '2019–2020',
  },
];

export const TOOLS = [
  {
    name: 'Jobber',
    context: 'Scheduling, job tracking, and client service coordination',
  },
  {
    name: 'TED Forms',
    context: 'Client intake, structured documentation, and record updates',
  },
  {
    name: 'Calendar Systems',
    context: 'Appointment setting, time-block planning, and reminders',
  },
  {
    name: 'Booking Systems',
    context: 'Reservations, date modifications, and confirmation handling',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    program: 'BS Tourism Management',
    institution: 'VMA Global College',
    year: '2022',
  },
  {
    program: 'TVL Cookery',
    institution: 'VMA Global College',
    year: '2018',
  },
];

export const SAMPLE_WEEKLY_CALENDAR: CalendarDay[] = [
  {
    day: 'Monday',
    blocks: [
      { time: '09:00 AM', task: 'Inbox & inquiry triage' },
      { time: '11:00 AM', task: 'Client consultation call (Jordan Patel)' },
      { time: '02:00 PM', task: 'Jobber service booking confirmations' },
      { time: '04:00 PM', task: 'Follow-up reminders' },
    ],
  },
  {
    day: 'Tuesday',
    blocks: [
      { time: '09:30 AM', task: 'Prospect outreach calls' },
      { time: '01:00 PM', task: 'Weekly calendar audit & rescheduling' },
      { time: '03:30 PM', task: 'TED Forms intake review' },
    ],
  },
  {
    day: 'Wednesday',
    blocks: [
      { time: '09:00 AM', task: 'Reservation & appointment updates' },
      { time: '11:30 AM', task: 'Team sync' },
      { time: '02:00 PM', task: 'Lead list updates' },
    ],
  },
  {
    day: 'Thursday',
    blocks: [
      { time: '09:00 AM', task: 'Customer email & chat support block' },
      { time: '01:30 PM', task: 'Sales follow-up calls' },
      { time: '04:00 PM', task: 'Social media post scheduling' },
    ],
  },
  {
    day: 'Friday',
    blocks: [
      { time: '09:30 AM', task: 'Booking reconciliation' },
      { time: '01:00 PM', task: 'Next-week calendar prep' },
      { time: '03:30 PM', task: 'End-of-week summary notes' },
    ],
  },
];

export const SAMPLE_LEAD_SHEET: LeadRow[] = [
  {
    leadName: 'Hannah Brooks',
    company: 'Northview Home Care',
    source: 'Cold Call',
    status: 'Interested',
    nextAction: 'Send service overview & booking link',
    followUpDate: 'Mon, Mar 16',
  },
  {
    leadName: 'Daniel Reyes',
    company: 'Coastline Suites',
    source: 'Referral',
    status: 'Contacted',
    nextAction: 'Follow up on scheduling needs',
    followUpDate: 'Tue, Mar 17',
  },
  {
    leadName: 'Claire Bennett',
    company: 'Oakridge Wellness',
    source: 'Web Form',
    status: 'Consultation Booked',
    nextAction: 'Confirm calendar invite',
    followUpDate: 'Wed, Mar 18',
  },
  {
    leadName: 'Marco Silva',
    company: 'Harbor Lawn Co.',
    source: 'Cold Call',
    status: 'Follow-Up Needed',
    nextAction: 'Second outreach call',
    followUpDate: 'Thu, Mar 19',
  },
];

export const SAMPLE_EMAIL_REPLY = {
  subject: 'Updated Reservation Confirmation — Reference #BK-4082',
  to: 'Elena Navarro <elena.navarro@example.com>',
  from: 'Rhea Mae Espago <rheamaeespago@gmail.com>',
  body: `Hi Elena,

Thank you for reaching out! I’ve updated your reservation as requested.

Updated Booking Details:
• Reference: #BK-4082
• Original Dates: April 10 – April 12
• New Dates: April 17 – April 19
• Room Type: Standard Queen Room

Your updated confirmation has been applied in our booking system, and no further action is needed on your end. Please reply to this email or give us a call if you need any additional adjustments ahead of your stay.

Warm regards,
Rhea Mae Espago`,
};

export const SAMPLE_SOCIAL_CALENDAR: SocialRow[] = [
  {
    day: 'Monday',
    platform: 'Instagram',
    topic: 'Service Spotlight (Carousel)',
    captionFocus: 'Highlight weekly booking availability & easy scheduling',
    engagementTask: 'Reply to comments & DMs',
  },
  {
    day: 'Wednesday',
    platform: 'Facebook',
    topic: 'Helpful Tip (Single Graphic)',
    captionFocus: 'Quick checklist for preparing ahead of an appointment',
    engagementTask: 'Answer inquiry messages',
  },
  {
    day: 'Friday',
    platform: 'LinkedIn',
    topic: 'Behind-the-Scenes Update',
    captionFocus: 'How organized calendars keep client service seamless',
    engagementTask: 'Follow up on post engagement',
  },
];
