export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects (7)' },
  { id: 'fullstack', label: 'Web & Full-Stack' },
  { id: 'mobile-ai', label: 'Mobile, AI & UI/UX' },
  { id: 'pm', label: 'Project Management' },
];

export const PROJECTS = [
  {
    id: 'prism',
    title: 'PRISM (Capstone Project)',
    badge: 'AI Developer & UI/UX',
    badgeVariant: 'default',
    featured: true,
    categories: ['mobile-ai'],
    role: 'AI Developer (Syringe Angle Detection) & Main UI/UX Designer',
    description: (
      <>
        Flutter mobile application for nursing students to evaluate injection techniques. Trained
        computer vision AI to detect syringe angles, integrated LLM guidance, completed QA testing,
        produced a 2-minute demo pitch, and placed{' '}
        <strong>1st Runner-Up at Pitch Perfect Season 11</strong>.
      </>
    ),
    stack: ['Flutter', 'Roboflow API', 'MediaPipe', 'Llama 3.3', 'Firebase'],
    links: [
      {
        label: 'Try the App (v3.0.0)',
        href: 'https://github.com/alekzz2005/prism-app/releases/tag/v3.0.0',
        iconId: 'ico-link',
      },
    ],
  },
  {
    id: 'pirmaph',
    title: 'PirmaPH',
    badge: 'Full-Stack Developer',
    badgeVariant: 'default',
    featured: true,
    categories: ['fullstack', 'mobile-ai'],
    role: 'Full-Stack Developer (Web, Android & Backend)',
    description:
      'Barangay and municipal document request & digital services platform featuring a React + Tailwind CSS web app, Kotlin Android client, Java Spring Boot 3.5 REST backend, Spring Security, JWT auth, BCrypt hashing, and PSGC API geographic integration.',
    stack: ['Java Spring Boot', 'React 19', 'Kotlin', 'MySQL / Supabase', 'Render'],
    links: [
      {
        label: 'Open Web App',
        href: 'https://it-342-binagatan-pirma-afgudneb7-alekzz2005s-projects.vercel.app/',
        iconId: 'ico-link',
      },
    ],
    note: 'Note: Backend services might take a few minutes to wake up on initial load.',
  },
  {
    id: 'trackwise',
    title: 'TrackWise',
    badge: 'Full-Stack Developer',
    badgeVariant: 'default',
    featured: true,
    categories: ['fullstack'],
    role: 'Solo Full-Stack Developer (End-to-End Build & Deployment)',
    description:
      'Developed solo from start to finish as a required individual project: a web-based inventory management system for small businesses with automated reporting, interactive profit/loss analytics graphs, data export, OAuth login (Gmail & Facebook), and role-based access (Admin, Manager, Staff).',
    stack: ['Python Django', 'MySQL', 'Supabase', 'Render', 'GitHub'],
    links: [
      {
        label: 'Open Live App',
        href: 'https://trackwise-7hg9.onrender.com/',
        iconId: 'ico-link',
      },
    ],
    note: 'Note: Backend services might take a few minutes to wake up on initial load.',
  },
  {
    id: 'studdy-system',
    title: 'Studdy System',
    badge: 'UI/UX Designer',
    badgeVariant: 'role',
    featured: false,
    categories: ['mobile-ai', 'fullstack'],
    role: 'UI/UX Designer (Interface & Usability)',
    description:
      'Peer-to-peer tutoring platform connecting student tutors and learners with session scheduling and progress tracking. Served as one of the UI/UX designers focused on intuitive interface design and user flow clarity.',
    stack: ['UI/UX Design', 'React', 'Tailwind CSS', 'Spring Boot', 'MySQL'],
  },
  {
    id: 'preppal',
    title: 'PrepPal (IT317 / CSIT327-G6)',
    badge: 'Project Manager',
    badgeVariant: 'role',
    featured: false,
    categories: ['pm', 'fullstack'],
    role: 'Project Manager & Scrum Master',
    description:
      'Led project management and Scrum facilitation for the academic Information Technology team project, coordinating weekly progress check-ins with the development team, organizing backlogs, and tracking course milestones.',
    stack: ['Scrum Master', 'Agile Tracking', 'Backlog Management', 'GitHub'],
  },
  {
    id: 'filmfolio',
    title: 'FilmFolio (Android App)',
    badge: 'Full-Stack Developer',
    badgeVariant: 'role',
    featured: false,
    categories: ['mobile-ai', 'fullstack'],
    role: 'Full-Stack Android Developer',
    description:
      'Introductory Android Studio application for logging watched titles and organizing "To-Watch" lists, built end-to-end with custom activity lifecycle handling, persistent SQLite schemas, and intent-driven navigation.',
    stack: ['Android Studio', 'Kotlin', 'SQLite', 'Android SDK'],
    links: [
      {
        label: 'Download Android APK',
        href: 'https://drive.google.com/file/d/1wtD53TomAa-5gFg18qZaOU2Cav5KlCal/view?usp=sharing',
        iconId: 'ico-link',
      },
    ],
    note: "Demo credentials — Username: 'a' | Password: 'a'",
  },
  {
    id: 'rebirth',
    title: 'Rebirth: The Last Hero',
    badge: 'UI/UX & Creative Team',
    badgeVariant: 'role',
    featured: false,
    categories: ['mobile-ai'],
    role: 'UI/UX Designer & Creative Asset / Sprite Animator',
    description:
      "2D desktop platformer built with Object-Oriented Programming principles in Java. Contributed to the game's UI/UX and served on the creative team animating 2D sprites and visual assets.",
    stack: ['UI/UX Design', 'Sprite Animation', 'Java 2D', 'Game Assets'],
  },
];
