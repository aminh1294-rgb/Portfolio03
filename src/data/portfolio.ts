export const CV_PATH = '/assets/HO-THI-THANH-HUNG-IT-BA.pdf'
export const CV_FILENAME = 'HO-THI-THANH-HUNG-IT-BA.pdf'

export const contact = {
  email: 'thanhhung.htth.99@gmail.com',
  phone: '0783599073',
  phoneDisplay: '+84 783 599 073',
  location: 'Da Nang, Vietnam',
} as const

export const profile = {
  firstName: 'Ho Thi',
  lastName: 'Thanh Hung',
  role: 'Business Analyst',
} as const

export const roles = [
  'Business Analyst',
  'Product Owner',
  'Requirement Specialist',
  'UI/UX Collaborator',
] as const

export const skills = {
  modeling: [
    'Business Process Modeling Notation (BPMN)',
    'Use Case',
    'Flow Diagram',
  ],
  mockup: ['Figma', 'Axure', 'Whimsical'],
  management: ['Google Sheets', 'Jira'],
  processModeling: ['MS Visio', 'Draw.io', 'FigJam'],
} as const

export const experiences = [
  {
    id: 'iotlink-ba',
    company: 'IOTLINK Company',
    period: { start: '2021-06', end: null },
    projects: [
      {
        id: 'dung-quat-ez',
        nameKey: 'dungQuatEz' as const,
        teamSize: 15,
        roleKey: 'ba' as const,
        bulletKeys: [
          'dungQuatEz1',
          'dungQuatEz2',
          'dungQuatEz3',
          'dungQuatEz4',
          'dungQuatEz5',
          'dungQuatEz6',
          'dungQuatEz7',
        ] as const,
      },
      {
        id: 'map4d',
        nameKey: 'map4d' as const,
        teamSize: 20,
        roleKey: 'po' as const,
        bulletKeys: [
          'map4d1',
          'map4d2',
          'map4d3',
          'map4d4',
          'map4d5',
          'map4d6',
          'map4d7',
          'map4d8',
          'map4d9',
        ] as const,
      },
      {
        id: 'dong-hoi',
        nameKey: 'dongHoi' as const,
        teamSize: 10,
        roleKey: 'ba' as const,
        bulletKeys: [
          'dongHoi1',
          'dongHoi2',
          'dongHoi3',
          'dongHoi4',
          'dongHoi5',
        ] as const,
      },
    ],
  },
] as const

export const education = {
  major: 'Information Technology',
  school:
    'Vietnam-Korean University of Information and Communication Technology – University of Danang',
  period: { start: '2017-09', end: '2022' },
} as const

export const navLinks = [
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'experience', key: 'experience' },
  { id: 'education', key: 'education' },
  { id: 'contact', key: 'contact' },
] as const
