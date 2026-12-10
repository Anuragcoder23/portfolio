export const profile = {
  name: 'Anurag Kumar',
  title: 'PMO | Technical Project Management | AI & Automation',
  email: 'anuragjee1000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anurag-kumar-11b38820b/',
  location: 'Noida, India',
  resume: `${import.meta.env.BASE_URL}Anurag_Kumar_Resume.pdf`,
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'reporting', label: 'Reporting' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: 50, suffix: '+', label: 'Projects Released' },
  { value: 30, suffix: '', label: 'Team Members Coordinated' },
  { value: 7, suffix: '', label: 'Custom Claude Skills Created' },
]

export const capabilities = [
  { title: 'Project Leadership', text: 'Cross-functional coordination from requirements to launch.' },
  { title: 'Technical Understanding', text: 'WordPress, React.js, CMS platforms, APIs and integrations.' },
  { title: 'AI Implementation', text: 'Practical AI workflows that reduce manual effort.' },
  { title: 'Operational Excellence', text: 'Reporting, escalation handling and delivery visibility.' },
]

export const experience = [
  {
    company: 'Growth99',
    role: 'PMO',
    period: 'November 2024 – Present',
    progression: ['Project Manager', 'Project Management Lead', 'PMO'],
    points: [
      'Coordinate approximately 30 cross-functional team members.',
      'Managed approximately 30 website and technical projects at Growth99.',
      'Coordinate Development, Design, QA, SEO and Operations.',
      'Work with US clients and internal stakeholders.',
      'Prepare approximately 10 client monthly reports, including visual reports and escalation reports.',
      'Introduce AI-enabled workflows and operational improvements.',
      'Work across WordPress, React.js, CMS platforms, APIs, integrations and automation projects.',
    ],
  },
  {
    company: 'Value4 Brand',
    role: 'Project Manager',
    period: 'September 2024 – November 2024',
    points: [
      'Managed SEO and online reputation management projects.',
      'Coordinated project execution, resources and milestones to support premium client requirements and delivery.',
    ],
  },
]

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Uttarakhand Technical University',
  period: '2020 – July 2024',
}

export const claudeSkills = [
  'Business name and contact detail consistency',
  'Navigation and dead-link checks',
  'Trademark link verification',
  'Content mismatch and special character checks',
  'Spelling, grammar and punctuation',
  'Image relevance and optimization',
  'UI/UX consistency and responsive checks',
]

export const reporting = [
  'Monthly client performance reports',
  'Visual management reports',
  'Project escalation reports',
  'Project progress and delivery reporting',
  'Data organization and analysis',
]

export const skillGroups = [
  {
    title: 'Project Management',
    items: ['PMO', 'Technical Project Management', 'Project Delivery', 'Cross-functional Team Coordination', 'Stakeholder Management', 'Client Communication', 'Escalation Management', 'Process Improvement'],
  },
  {
    title: 'Technical Skills',
    items: ['WordPress', 'React.js', 'Next.js', 'CMS Platforms', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'REST APIs', 'Integrations'],
  },
  {
    title: 'AI & Automation',
    items: ['Claude', 'ChatGPT', 'Grok', 'Custom Claude Skills', 'MCP Integrations', 'AI Workflow Design', 'Google Apps Script', 'Process Automation'],
  },
  {
    title: 'Analytics & Reporting',
    items: ['Microsoft Excel', 'Google Sheets', 'Power BI', 'Data Visualization', 'Client Reporting', 'Project Reporting'],
  },
]
