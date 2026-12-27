/* Editable site content. Phone, email, address and hours are in config.js.
   Text in [square brackets] is shown as a styled placeholder until the
   company supplies the real value. */
const GVN = {
  /* Placement figures. SAMPLE ONLY: replace, then set verified to true to
     remove every "sample data" label from the charts. */
  stats: {
    verified: false,
    years: [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
    placements: [10, 20, 30, 40, 50, 60, 70, 80]
  },

  /* World map on the home page. Every route starts in Dhaka and a new one
     is drawn every routeSeconds. Add a place with its latitude and longitude. */
  routeSeconds: 1,
  origin: { city: 'Dhaka', lat: 23.81, lon: 90.41 },
  routes: [
    { city: 'Singapore', country: 'Singapore', lat: 1.35, lon: 103.82 },
    { city: 'Belgrade', country: 'Serbia', lat: 44.82, lon: 20.46 },
    { city: 'Sydney', country: 'Australia', lat: -33.87, lon: 151.21 },
    { city: 'Ljubljana', country: 'Slovenia', lat: 46.05, lon: 14.51 },
    { city: 'Rome', country: 'Italy', lat: 41.9, lon: 12.5 },
    { city: 'Berlin', country: 'Germany', lat: 52.52, lon: 13.4 },
    { city: 'Bucharest', country: 'Romania', lat: 44.43, lon: 26.1 },
    { city: 'Warsaw', country: 'Poland', lat: 52.23, lon: 21.01 }
  ],

  services: [
    {
      id: 'work-permit', icon: 'briefcase', image: 'assets/images/gallery/factory.svg',
      title: 'European Work Permit Assistance',
      text: 'Guidance through the work permit application for Serbia and Slovenia, from first check to submission.',
      detail: 'We explain what the application involves, help you organise the information the employer and authorities ask for, and keep you informed as it moves forward. The decision always rests with the relevant authority.',
      points: ['Initial profile and eligibility discussion', 'Application preparation and review', 'Status updates at each stage']
    },
    {
      id: 'job-placement', icon: 'handshake', image: 'assets/images/gallery/construction.svg',
      title: 'Job Placement Support',
      text: 'Support in matching your skills to an overseas role, and in understanding an offer before you commit.',
      detail: 'We help you present your experience clearly and understand the offer in front of you: the employer, the role, the pay, the hours and the living arrangements. The employer makes the hiring decision.',
      points: ['CV and skills review', 'Help reading and understanding a job offer', 'Interview preparation']
    },
    {
      id: 'documentation', icon: 'file-check', image: 'assets/images/office/documents.svg',
      title: 'Legal Documentation Assistance',
      text: 'Help collecting, checking and organising the papers your application needs.',
      detail: 'You receive a checklist for your own case, and our documentation team reviews each paper for completeness and consistency before it is submitted. This is administrative help, not legal advice.',
      points: ['A checklist for your own case', 'Translation and attestation guidance', 'Completeness check before submission']
    },
    {
      id: 'departure-arrival', icon: 'plane-landing', image: 'assets/images/gallery/warehouse.svg',
      title: 'Pre-Departure and Post-Arrival Assistance',
      text: 'Guidance before you leave Bangladesh and while you settle into work and daily life abroad.',
      detail: 'The first weeks abroad raise practical questions. We help you prepare for arrival and stay reachable afterwards for guidance on where to turn for local help.',
      points: ['Pre-departure briefing', 'Arrival and accommodation guidance', 'Continued contact with our support team']
    }
  ],
  serviceDisclaimer: 'We assist with applications. We do not guarantee visa or permit approval, employment, or processing times. Decisions are made by employers and government authorities.',

  slides: [
    { img: 'assets/images/gallery/factory.svg', text: 'Factory and production work' },
    { img: 'assets/images/gallery/construction.svg', text: 'Construction and site work' },
    { img: 'assets/images/gallery/warehouse.svg', text: 'Warehouse and logistics' },
    { img: 'assets/images/gallery/hospitality.svg', text: 'Hospitality and service' },
    { img: 'assets/images/gallery/consultation.svg', text: 'Consultation at our office' }
  ],

  /* Clients who have gone abroad: the rotating circle on the home page.
     Use only photos the client has agreed to in writing. For a real person:
     { photo: 'assets/images/clients/name.jpg', name: 'Full name', place: 'Factory worker, Serbia' }
     An entry without a photo shows a coloured placeholder. */
  ringSeconds: 1,
  travellers: Array.from({ length: 18 }, () => ({
    photo: '', name: '[Client name]', place: '[Job, country]'
  })),

  /* Real comments with written permission only. The section stays hidden
     while this list is empty.
     { text: '...', name: 'Full name', place: 'Job, country' } */
  testimonials: [],

  faqs: {
    home: [
      ['Which countries do you focus on?', 'Our main focus is work permit and job placement support for Serbia and Slovenia. Ask us before you apply for anywhere else.'],
      ['Can you guarantee a visa or a job?', 'No. Employers decide who they hire, and government authorities decide on permits and visas. Be careful with anyone who promises otherwise.'],
      ['What documents will I need?', 'It depends on the role, the country and your background. We give you a written checklist for your own case after a first discussion.'],
      ['How long does the process take?', 'Timing depends on the employer and the authorities, so we do not promise a fixed period. We tell you which stage your application is at.'],
      ['How much does it cost?', 'Ask our office for a written fee breakdown before you pay anything. [Published fee schedule to be supplied by the company]']
    ],
    about: [
      ['How can I check that I am dealing with GVN Consortium?', 'Use only the phone, email and address on our Contact page, or visit the office. If someone else contacts you in our name, check with us first.'],
      ['Will I get a receipt for every payment?', 'Always ask for an official written receipt, and keep it with your agreement.'],
      ['Where can I see your licence?', 'Licence details will appear in the licence section of this page once the company supplies them. You can also ask to see the originals at our office.'],
      ['What happens to my personal documents?', 'Our Privacy Policy explains how information is handled. Ask for a list of any originals you leave with us.']
    ]
  },

  /* Sample team profiles. For a real person set name, photo
     (e.g. 'assets/images/team/name.jpg', authorised photos only),
     linkedin (full https address) and sample: false. */
  employees: [
    { role: 'CEO', dept: 'Management', initials: 'CE',
      bio: 'Sets the direction of the company and is accountable for its standards.', expertise: 'Strategy, governance' },
    { role: 'Managing Director', dept: 'Management', initials: 'MD',
      bio: 'Oversees the business and its relationships with partners.', expertise: 'Leadership, partnerships' },
    { role: 'General Manager', dept: 'Management', initials: 'GM',
      bio: 'Coordinates every department and keeps service quality steady.', expertise: 'Planning, service quality' },
    { role: 'Operations Manager', dept: 'Operations', initials: 'OM',
      bio: 'Runs daily office work and improves how it gets done.', expertise: 'Process, scheduling' },
    { role: 'Project Manager', dept: 'Operations', initials: 'PM',
      bio: 'Plans the work, tracks progress and keeps teams aligned.', expertise: 'Planning, coordination' },
    { role: 'Lead Developer', dept: 'Technology', initials: 'LD',
      bio: 'Guides technical decisions and reviews the development team\'s work.', expertise: 'Architecture, code review' },
    { role: 'Frontend Developer', dept: 'Technology', initials: 'FD',
      bio: 'Builds the website pages that visitors use.', expertise: 'HTML, CSS, JavaScript' },
    { role: 'Backend Developer', dept: 'Technology', initials: 'BD',
      bio: 'Builds the services and data systems behind the company\'s software.', expertise: 'APIs, data, security' },
    { role: 'UI/UX Designer', dept: 'Technology', initials: 'UX',
      bio: 'Designs clear, accessible screens.', expertise: 'Interface design, accessibility' },
    { role: 'Documentation Officer', dept: 'Client Services', initials: 'DO',
      bio: 'Reviews client documents for completeness before submission.', expertise: 'Document review, translation guidance' },
    { role: 'Client Support Executive', dept: 'Client Services', initials: 'CS',
      bio: 'Answers client questions and explains each stage.', expertise: 'Client communication' }
  ].map((p, i) => ({ id: i + 1, name: '[Full name]', photo: '', linkedin: '', sample: true, ...p })),
  departments: {
    Management: 'Management', Operations: 'Operations',
    Technology: 'Technology', 'Client Services': 'Client Services'
  },
  jobTypes: { 'Full-time': 'Full-time', 'Part-time': 'Part-time', Contract: 'Contract' },

  jobs: [
    {
      id: 1, title: 'Frontend Developer', dept: 'Technology', type: 'Full-time',
      desc: 'Build and maintain the company website.',
      duties: ['Turn designs into responsive, accessible pages', 'Test across browsers and screen sizes', 'Work with backend developers on integration'],
      needs: ['Good knowledge of HTML, CSS and JavaScript', 'Examples of previous work', '[Experience requirement to be confirmed]']
    },
    {
      id: 2, title: 'Backend Developer', dept: 'Technology', type: 'Contract',
      desc: 'Design and build the services behind the company\'s software.',
      duties: ['Build secure APIs and data models', 'Protect client information', 'Document the system for the team'],
      needs: ['Experience with a server-side language and SQL', 'Understanding of security basics', '[Experience requirement to be confirmed]']
    },
    {
      id: 3, title: 'Data Entry Executive', dept: 'Operations', type: 'Full-time',
      desc: 'Record client information accurately and keep files up to date.',
      duties: ['Enter and check client records', 'Report missing or inconsistent information', 'Keep client information confidential'],
      needs: ['Accurate typing in Bangla and English', 'Working knowledge of spreadsheets', '[Education requirement to be confirmed]']
    },
    {
      id: 4, title: 'Client Support Executive', dept: 'Client Services', type: 'Part-time',
      desc: 'Be the first point of contact for people asking about our services.',
      duties: ['Answer calls, messages and office visits', 'Explain each stage clearly and honestly', 'Pass requests to the right team'],
      needs: ['Clear communication in Bangla and English', 'Patience and a helpful manner', '[Education requirement to be confirmed]']
    }
  ].map(j => ({ location: 'Dhaka, Bangladesh', salary: '[Salary range to be announced]', deadline: '[Deadline to be announced]', ...j })),

  /* Chat assistant: first entry whose keywords match wins. */
  chat: {
    welcome: 'Hello. I am a demo assistant with a few prepared answers about GVN Consortium. What would you like to know?',
    fallback: 'I only have a few prepared answers, and this is not one of them. Please ask our office through the Contact page.',
    suggestions: [
      'What services does GVN Consortium provide?', 'How can I apply for a job?',
      'What documents may be required?', 'How can I contact the office?',
      'Which destinations do you support?'
    ],
    answers: [
      { keys: ['guarantee', 'approv', 'chance', 'sure', 'how long', 'time'], text: 'I cannot predict or promise a visa, a job or a processing time. Employers and government authorities make those decisions.' },
      { keys: ['fee', 'cost', 'price', 'pay', 'money', 'salary'], text: 'I do not have fee or salary information. Ask our office for a written breakdown before you pay anything.' },
      { keys: ['my application', 'my file', 'status', 'track'], text: 'I cannot see any client files. Please contact our office about your application.', link: ['contact.html', 'Open the Contact page'] },
      { keys: ['document', 'paper', 'passport'], text: 'It depends on the role, the country and your background, so I cannot give an official list. Our documentation team prepares a checklist for each case.', link: ['services.html#documentation', 'See documentation help'] },
      { keys: ['destination', 'countr', 'serbia', 'slovenia', 'europe'], text: 'Our focus is Serbia and Slovenia. Ask our office before you plan for any other country.', link: ['services.html', 'See our services'] },
      { keys: ['contact', 'office', 'address', 'phone', 'call', 'email'], text: 'Our office is in Dhaka, Bangladesh. The Contact page has our details and a message form.', link: ['contact.html', 'Open the Contact page'] },
      { keys: ['apply', 'job', 'career', 'vacanc', 'work'], text: 'For work in Serbia or Slovenia, start by requesting a consultation. To join our Dhaka team, see the Career page. The vacancies there are demo entries for now.', link: ['contact.html#consultation', 'Request a consultation'] },
      { keys: ['service', 'help', 'provide', 'offer'], text: 'We offer work permit assistance, job placement support, help with documentation, and guidance before departure and after arrival. Our focus is Serbia and Slovenia.', link: ['services.html', 'See all services'] },
      { keys: ['hello', 'hi', 'salam'], text: 'Hello. Ask me about our services, applying, documents or contacting the office.' }
    ]
  },
};
window.GVN = GVN;
