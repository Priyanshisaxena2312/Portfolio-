// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit freely.
// ─────────────────────────────────────────────────────────────
export const profile = {
  first: 'PRIYANSHI',
  full: 'Priyanshi Saxena',
  role: 'AI & ML · Full-Stack Developer',
  tagline:
    'Third-year B.Tech (AI & ML) student building responsive web applications and AI-enabled products with React.js, JavaScript, and Python.',
  email: 'priyanshisaxenapna@gmail.com',
  github: 'https://github.com/Priyanshisaxena2312',
  linkedin: 'https://www.linkedin.com/in/priyanshi-saxena-964380324',
  codolio: 'https://codolio.com/profile/priyanshisaxena2312', // ← replace with your Codolio profile URL
  resume: 'resume.pdf',
  location: 'Greater Noida, India',
}

export const about = {
  manifesto:
    'Third-year AI & ML undergrad who loves building. I combine React.js frontend engineering with full-stack fundamentals and practical AI solutions to ship responsive web apps.',
  socials: [
    {
      id: 'linkedin' as const,
      name: 'LinkedIn',
      handle: 'priyanshi-saxena',
      url: 'https://www.linkedin.com/in/priyanshi-saxena-964380324',
    },
    {
      id: 'github' as const,
      name: 'GitHub',
      handle: '@Priyanshisaxena2312',
      url: 'https://github.com/Priyanshisaxena2312',
    },
    {
      id: 'codolio' as const,
      name: 'Codolio',
      handle: 'Coding Profile',
      url: 'https://codolio.com/', // ← replace with your Codolio profile URL
    },
  ],
}

export const projects = [
  {
    no: '01',
    name: 'Studywell',
    kind: 'Full-Stack · ML',
    desc: 'Open-source Smart Study Planner with interactive timetables, Pomodoro focus tracking, SM-2 spaced repetition, ML difficulty & study-time estimation, and offline-resilient FastAPI + SQLite sync.',
    tech: ['React 18', 'FastAPI', 'SQLite', 'SQLAlchemy', 'SM-2 ML', 'Recharts'],
    link: 'https://github.com/Priyanshisaxena2312/Study-Planner',
    live: 'https://study-planner-omega-five.vercel.app/',
    visual: 'planner' as const,
  },
  {
    no: '02',
    name: 'Forum Hub',
    kind: 'Full-Stack · AI',
    desc: 'Reddit-inspired discussion platform with interactive debates, community features, and an AI agent to analyze discussions and generate insights.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    link: 'https://github.com/Priyanshisaxena2312/Forum',
    live: 'https://forum.infinityfree.io/',
    visual: 'gauge' as const,
  },
  {
    no: '03',
    name: 'Pixora',
    kind: 'AI · Discovery',
    desc: 'AI-powered image discovery and curation platform with image search, AI tagging, color-based filtering, and personalized recommendations.',
    tech: ['React.js', 'AI Tagging', 'Color Filtering'],
    link: 'https://github.com/Priyanshisaxena2312/image-gallery',
    live: 'https://image-gallery-chi-three.vercel.app/',
    visual: 'outfit' as const,
  },
  {
    no: '04',
    name: 'Smart Traffic',
    kind: 'AI / ML · Web',
    desc: 'AI-powered traffic management prototype predicting traffic conditions and estimating travel time with real-time traffic insights.',
    tech: ['AI / ML', 'Data Visualization', 'Web Tech'],
    link: 'https://github.com/Priyanshisaxena2312/Smart-Traffic-Prediction',
    live: 'https://smart-traffic-prediction-eta.vercel.app/',
    visual: 'heatmap' as const,
  },
]

export const skills = [
  'React.js', 'JavaScript', 'Python', 'Java', 'C++', 'PHP', 'Django', 'Spring Boot',
  'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas', 'NLP', 'Deep Learning', 'Figma', 'Git',
]

export const skillGroups = [
  { k: 'Languages', v: 'Python · Java · C · C++ · JavaScript · PHP · HTML · CSS' },
  { k: 'Frameworks & Tools', v: 'React.js · React Native · Django · Spring Boot · Streamlit · Git · Figma' },
  { k: 'AI / ML', v: 'NumPy · Pandas · TensorFlow · Scikit-learn · Matplotlib · NLP · Deep Learning' },
  { k: 'Core', v: 'DSA · DBMS · Operating Systems · OOP · Artificial Intelligence · ML' },
]
