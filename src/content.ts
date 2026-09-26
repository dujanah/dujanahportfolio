/* ------------------------------------------------------------------
   Everything the site says lives here. Edit this file to update copy.
   ------------------------------------------------------------------ */

export type Edition = 'blanc' | 'noir' | 'rouge' | 'blush';

export const person = {
  name: 'Dujanah Zayn',
  first: 'Dujanah',
  last: 'Zayn',
  email: 'dujanahzaynn@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dujanah-z-350164255/',
  linkedinLabel: 'in/dujanah-z',
  location: 'Toronto, Ontario',
  status: 'Open to new-grad software engineering roles for 2027',
};

export const issue = {
  no: '01',
  season: 'Autumn 2026',
  theme: 'The Software Engineering Issue',
};

/** Cover colourways. `bg` and `ink` only drive the swatch buttons; the real tokens are in global.css. */
export const editions: { id: Edition; label: string; bg: string; ink: string }[] = [
  { id: 'blanc', label: 'Blanc', bg: '#FAF9F7', ink: '#0B0B0B' },
  { id: 'noir', label: 'Noir', bg: '#0B0A0A', ink: '#F3EEE8' },
  { id: 'rouge', label: 'Rouge', bg: '#9E0B20', ink: '#FFF2EC' },
  { id: 'blush', label: 'Blush', bg: '#F1D8D2', ink: '#1C0F11' },
];

export type CoverLine = { kicker: string; head: string; italic: string; deck: string; target: string };

export const coverLines: { left: CoverLine[]; right: CoverLine[] } = {
  left: [
    { kicker: 'The Co-op', head: 'Automation', italic: 'at its finest', deck: 'The Python script speed-up at CIBC', target: 'career' },
    { kicker: 'Open Source (In progress)', head: 'Inside', italic: 'Apache Superset', deck: 'Fixing an open issue in a very large codebase', target: 'in-progress' },
    { kicker: 'Full-Stack', head: 'TickTock &', italic: 'Web Gallery', deck: 'Two finished apps, 23+ REST endpoints', target: 'completed' },
  ],
  right: [
    { kicker: 'Off-Duty', head: 'Early runs,', italic: 'new recipes', deck: 'And a soft spot for hard technical puzzles', target: 'off-duty' },
    { kicker: 'Education', head: 'Class of', italic: '2027', deck: 'Software Engineering at the University of Toronto', target: 'education' },
    { kicker: 'Now Open', head: 'New-grad roles', italic: 'for 2027', deck: 'Software engineering, starting after graduation', target: 'subscribe' },
  ],
};

export const sections = [
  { id: 'cover', title: 'The Cover', deck: `Nº ${issue.no}, ${issue.season}` },
  { id: 'letter', title: "Editor's Letter", deck: 'Welcome to the first issue' },
  { id: 'in-progress', title: 'In Progress', deck: 'Apache Superset and the UTSC Carpool App' },
  { id: 'completed', title: 'Completed', deck: 'TickTock and Web Gallery' },
  { id: 'numbers', title: 'By the Numbers', deck: 'The figures behind the work' },
  { id: 'career', title: 'Career Moves', deck: 'CIBC, BSA and Mathnasium' },
  { id: 'edit', title: 'The Edit', deck: '26 essentials from the toolkit' },
  { id: 'education', title: 'Class of 2027', deck: 'Software Engineering at U of T' },
  { id: 'off-duty', title: 'Off-Duty', deck: 'Runs, walks, recipes and puzzles' },
  { id: 'subscribe', title: 'Subscribe', deck: 'Get in touch' },
] as const;

export const sectionNo = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');

export const letter = {
  quote: 'Graduation is rapidly approaching. What\'s next in store?',
  quoteCredit: 'UOFT, MAY 2027',
  paragraphs: [
    "Welcome to the first issue. I'm Dujanah Zayn, a fourth-year Computer Science student at the University of Toronto in the Software Engineering stream, graduating in May 2027.",
    "As an application developer co-op at CIBC, I automated a team-wide data process with a Python script and cut its runtime by 50%. I've built full-stack apps with React, Node.js and PostgreSQL, and right now I'm contributing to Apache Superset, an open-source data visualization platform within a group.",
    'Before that, I spent two and a half years teaching math to more than 50 students, one on one. It taught me to adapt an explanation to the person in front of me.',
    "This issue collects my projects, my experience and what I do away from the keyboard. I'm looking for new-grad software engineering roles for 2027, so if something here catches your eye, the last page has my details.",
  ],
};

export type ProjectState = 'progress' | 'complete';

export type Look = {
  no: string;
  state: ProjectState;
  initial: string;
  title: string;
  deck: string;
  when: string;
  status: string;
  credits: string;
  body: string;
  materials: string[];
  stat?: { value: string; label: string };
};

export const looks: Look[] = [
  {
    no: '01',
    state: 'progress',
    initial: 'S',
    title: 'Apache Superset',
    deck: 'Open source, on a very large codebase',
    when: 'Sep 2026 – Present',
    status: 'In progress',
    credits: 'Team project · Engineering Large Software Systems',
    body: "Contributing to Apache Superset, an open-source data visualization platform, as part of a student engineering team. I'm navigating a large, unfamiliar codebase to scope and fix an open issue through the project's fork-and-pull-request code review process.",
    materials: ['Python', 'Flask', 'React', 'TypeScript', 'Docker', 'Git'],
  },
  {
    no: '02',
    state: 'progress',
    initial: 'C',
    title: 'UTSC Carpool App',
    deck: 'Designed with the students who will use it',
    when: 'Fall 2026',
    status: 'In progress',
    credits: 'Team of six · Human–Computer Interaction',
    body: "A carpool app for students at U of T Scarborough. We're gathering requirements through interviews, surveys and observation, then building an interactive prototype and evaluating it with students.",
    materials: ['User research', 'Prototyping', 'Usability testing'],
  },
  {
    no: '01',
    state: 'complete',
    initial: 'T',
    title: 'TickTock',
    deck: 'A planner built around mental health',
    when: 'Apr 2025',
    status: 'Deployed',
    credits: 'Group project',
    body: 'A full-stack planner app built with React, Node.js and PostgreSQL, containerized with Docker and deployed on AWS. I designed and implemented its REST API.',
    materials: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    stat: { value: '15+', label: 'REST API endpoints' },
  },
  {
    no: '02',
    state: 'complete',
    initial: 'W',
    title: 'Marketing Campaign',
    deck: 'Bangladeshi Students Association',
    when: 'Dec 2025',
    status: 'Complete',
    credits: 'Solo project',
    body: 'Personally carried out a 1-week long campaign on social media to raise funds for climate change in Bangladesh.',
    materials: ['Initiative', 'Leadership', 'Community', 'Social Media'],
    stat: { value: '$250', label: 'fundraised' },
  },
];

export const numbers = [
  { to: 5, suffix: ' hrs', label: 'A team-wide data process, transformed by a script from up to two days', source: 'CIBC' },
  { to: 6, suffix: '+', label: 'Years in programming', source: 'Personal' },
  { to: 15, suffix: '+', label: 'REST API endpoints designed and built', source: 'TickTock' },
  { to: 200, suffix: '%', label: 'Growth in social media engagement in one week', source: "Bangladeshi Students' Association" },
  { to: 50, suffix: '+', label: 'Students taught math one on one', source: 'Mathnasium' },
  { to: 250, suffix: '$', label: 'Fundraised in 1 week', source: 'UTSC' },
];

export const career = [
  {
    org: 'CIBC',
    role: 'Application Developer Co-op',
    when: 'May – Dec 2025',
    place: 'Toronto, Ontario',
    points: [
      'Automated a team-wide data manipulation process with a Python script, reducing runtime from up to 2 days to 5 hours.',
      'Scheduled automated validation jobs to monitor data reliability, flagging issues across 20+ tables.',
      'Enhanced 2 existing data-validation frameworks written by other engineers and resolved 3+ issues.',
    ],
    tags: ['Python', 'Automation', 'Data validation'],
  },
  {
    org: "Bangladeshi Students' Association",
    role: 'Marketing Lead & Web Developer',
    when: 'Sep 2023 – Aug 2025',
    place: 'Toronto, Ontario',
    points: [
      'Grew social media engagement by 200% and raised $250 for a Climate Disaster Resiliency initiative with a one-week online marketing campaign.',
      "Built the organization's website.",
    ],
    tags: ['Marketing', 'Web development', 'Leadership'],
  },
  {
    org: 'Mathnasium Learning Centre',
    role: 'K–12 Learning Instructor',
    when: 'Sep 2022 – Apr 2025',
    place: 'Pickering, Ontario',
    points: [
      "Explained math concepts to 50+ K–12 students one on one, adapting each explanation to the student's level and learning style.",
    ],
    tags: ['Teaching', 'Communication'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL', 'C', 'HTML/CSS'] },
  { group: 'Frameworks & APIs', items: ['React', 'Node.js', 'Express', 'RESTful APIs'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'NoSQL (NeDB)'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'AWS', 'Azure', 'Linux', 'CI/CD', 'GitHub Actions'] },
  { group: 'Testing & Version Control', items: ['Unit testing', 'Test automation', 'Git', 'Debugging'] },
  { group: 'Concepts', items: ['Agile/Scrum', 'Object-oriented design', 'Data structures & algorithms'] },
];

export const tickerWords = ['Java', 'Python', 'JavaScript', 'SQL', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'AWS', 'Azure', 'Linux', 'GitHub Actions', 'Git'];

export const education = {
  school: 'University of Toronto',
  degree: 'B.S. in Computer Science',
  stream: 'Software Engineering Stream',
  expected: 'Expected May 2027',
  courses: [
    { term: 'Fall 2026', name: 'Engineering Large Software Systems' },
    { term: 'Fall 2026', name: 'Computer and Network Security' },
    { term: 'Fall 2026', name: 'Database System Technology' },
    { term: 'Fall 2026', name: 'Human–Computer Interaction' },
    { term: 'Fall 2026', name: 'Social Impact of Information Technology' },
    { term: 'Winter 2027', name: 'Artificial Intelligence', next: true },
  ],
};

export const offDuty = [
  { title: 'Early-morning runs', text: 'I run early in the morning, before the rest of the day starts.' },
  { title: 'Walks', text: "I go on walks whenever I can. It's the easiest way to reset." },
  { title: 'Nature', text: 'Parks, trails and anywhere green. I spend time outdoors whenever I get the chance.' },
  { title: 'Recipe experiments', text: 'I try new recipes and keep experimenting until something works.' },
  { title: 'Technical puzzles', text: 'The harder the puzzle, the more satisfying it is to solve.' },
  { title: 'Trying new things', text: "I'm always exploring new concepts and activities'." },
  { title: 'Reading', text: "My favorite book is Gone Girl." },
];
