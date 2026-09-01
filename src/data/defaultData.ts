import {
  ProfileData,
  EducationItem,
  CertificationItem,
  ExperienceItem,
  SkillCategory,
  ProjectItem,
} from '../types';
import avatarImg from '../assets/avatar.jpg';
import weatherAppProofImg from '../assets/images/weather_proof_1788281092399.jpg';

export const initialProfileData: ProfileData = {
  name: 'Baldeep Singh',
  title: 'B.Tech Student (AI & Machine Learning)',
  tagline: 'Computer Science & Engineering Student at Lovely Professional University',
  university: 'Lovely Professional University',
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  specialisation: 'Artificial Intelligence & Machine Learning',
  location: 'Punjab, India',
  email: 'baldeep.singh.aiml@gmail.com',
  phone: '+91 98765 43210',
  linkedin: 'https://linkedin.com/in/baldeep-singh-aiml',
  github: 'https://github.com/baldeep-singh-ai',
  kaggle: 'https://kaggle.com/baldeepsingh',
  avatarUrl: avatarImg,
  bio: 'Computer Science undergraduate student at Lovely Professional University focusing on AI & Machine Learning. Passionate about learning Python, building practical projects, and understanding core data structures and algorithms.',
  aboutDetails: [
    'Pursuing B.Tech in CSE with a specialization in Artificial Intelligence & Machine Learning at LPU.',
    'Learning and practicing core concepts in Python, machine learning, and basic neural networks.',
    'Studying data structures, algorithms, linear algebra, and statistical methods for computer science.',
    'Working on hands-on college assignments, small web apps with FastAPI/Flask, and personal coding projects.',
  ],
  stats: [
    { label: 'Major', value: 'AI & ML', subtext: 'Computer Science' },
    { label: 'University', value: 'LPU', subtext: 'Lovely Professional Univ.' },
    { label: 'Degree', value: 'B.Tech', subtext: 'Undergraduate' },
    { label: 'Focus', value: 'Learning', subtext: 'Python & Machine Learning' },
  ],
};

export const initialEducation: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.Tech - Computer Science & Engineering (AI & ML)',
    field: 'Artificial Intelligence & Machine Learning',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    period: '2022 - 2026',
    gpa: '7.8 CGPA',
    description: '',
    highlights: [],
  },
  {
    id: 'edu-2',
    degree: 'Class XII (Senior Secondary)',
    field: 'Science (Non-Medical / PCM)',
    institution: 'USPC Jain Public School',
    location: 'Punjab, India',
    period: '2020 - 2022',
    gpa: '79%',
    description: '',
    highlights: [],
  },
];

export const initialCertifications: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Python 101 for Data Science',
    issuer: 'Cognitive Class (Powered by IBM Developer Skills Network)',
    date: 'August 5, 2025',
    credentialUrl: 'https://courses.cognitiveclass.ai/certificates/6b66702c1bd34a2ba4bce06dcc8b5dd5',
    badge: 'IBM Skills Network',
    skills: ['Python', 'Data Science', 'Data Analysis', 'PY0101EN'],
  },
  {
    id: 'cert-2',
    title: 'Prompt Engineering for Everyone',
    issuer: 'Cognitive Class (IBM Skills Network)',
    date: 'August 7, 2025',
    credentialUrl: 'https://courses.cognitiveclass.ai/certificates/5d3df97a8db344269c5887a39173ce36',
    badge: 'IBM Skills Network',
    skills: ['Prompt Engineering', 'Generative AI', 'LLMs', 'AI0117EN'],
  },
  {
    id: 'cert-3',
    title: 'Programming Fundamentals using Python - Part 1',
    issuer: 'Infosys Springboard',
    date: 'July 4, 2026',
    credentialUrl: 'https://verify.onwingspan.com',
    badge: 'Infosys',
    skills: ['Python Programming', 'Algorithms', 'Functions', 'Logic Building'],
  },
  {
    id: 'cert-4',
    title: 'Introduction to Cyber Security',
    issuer: 'Infosys Springboard',
    date: 'March 26, 2026',
    credentialUrl: 'https://verify.onwingspan.com',
    badge: 'Infosys',
    skills: ['Cyber Security', 'Information Security', 'Network Fundamentals', 'Threat Mitigation'],
  },
];

export const initialExperience: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'AI / ML Research & Development Intern',
    organization: 'NeuralTech AI Labs',
    location: 'Remote / Hybrid',
    period: 'June 2024 - Present',
    type: 'Research & Internship',
    description:
      'Engineered optimized computer vision pipelines for real-time edge processing and fine-tuned domain-specific LLMs.',
    achievements: [
      'Developed a multi-class defect classification pipeline using PyTorch and ResNet-50, boosting precision by 18.4%.',
      'Optimized model inference latency via TensorRT and ONNX quantification, reducing inference from 84ms to 19ms.',
      'Collaborated with senior researchers on benchmark evaluations and dataset curation for low-light object detection.',
    ],
    techStack: ['PyTorch', 'OpenCV', 'TensorRT', 'FastAPI', 'Docker', 'Python'],
  },
  {
    id: 'exp-2',
    role: 'Student AI Lead & Technical Coordinator',
    organization: 'LPU AI & Machine Learning Society',
    location: 'Lovely Professional University, Punjab',
    period: 'Aug 2023 - Present',
    type: 'Academic Leadership',
    description:
      'Mentoring undergraduate peers in machine learning algorithms, organizing hands-on hackathons, and conducting weekly workshops.',
    achievements: [
      'Conducted 12+ hands-on technical workshops on PyTorch, Hugging Face Transformers, and Computer Vision for 450+ students.',
      'Organized the annual University AI Hackathon with over 80 participating engineering teams.',
    ],
    techStack: ['Python', 'PyTorch', 'Scikit-Learn', 'Git', 'Jupyter Lab'],
  },
];

export const initialSkillCategories: SkillCategory[] = [
  {
    category: 'Technical Skills',
    description: 'Core programming languages, frameworks, algorithms, and web tools',
    skills: [
      { name: 'Python', level: 100, tag: 'Language' },
      { name: 'PyTorch', level: 100, tag: 'Framework' },
      { name: 'Pandas', level: 100, tag: 'Data' },
      { name: 'LLM', level: 100, tag: 'AI' },
      { name: 'DSA', level: 100, tag: 'Core CS' },
      { name: 'C++', level: 100, tag: 'Language' },
      { name: 'Prompting', level: 100, tag: 'AI' },
      { name: 'HTML, CSS, JavaScript', level: 100, tag: 'Web' },
    ],
  },
  {
    category: 'Additional Skills',
    description: 'Foundational game mechanics and computational physics principles',
    skills: [
      { name: 'Game Engine', level: 100, tag: 'Development' },
      { name: 'Physics and Mechanics', level: 100, tag: 'Concepts' },
    ],
  },
  {
    category: 'Soft Skills',
    description: 'Interpersonal, communication, and professional leadership qualities',
    skills: [
      { name: 'Leadership', level: 100, tag: 'Interpersonal' },
      { name: 'Passion', level: 100, tag: 'Mindset' },
      { name: 'Communication', level: 100, tag: 'Collaboration' },
      { name: 'Professionalism', level: 100, tag: 'Work Ethic' },
    ],
  },
];

export const initialProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Outfit Decider from Weather',
    subtitle: 'AI-assisted weather-based wardrobe recommendation application',
    category: 'AI & Cloud',
    description:
      'An intelligent application that analyzes real-time weather conditions and provides personalized outfit suggestions. Built and integrated using Google AI Studio (Gemini) and Firebase for backend authentication and persistent storage.',
    longDescription:
      'Developed a smart lifestyle utility utilizing Google AI Studio prompt pipelines to process current meteorological metrics (temperature, humidity, precipitation forecast) and dynamically generate contextual dress recommendations. Integrated Firebase for cloud data storage and user preference syncing.',
    tags: ['Google AI Studio', 'Gemini AI', 'Firebase', 'TypeScript', 'Tailwind CSS'],
    metrics: ['Real-time Weather Adaptation', 'Prompt-Engineered Recommendations'],
    githubUrl: 'https://github.com/baldeep-singh-ai',
    liveDemoUrl: 'https://github.com/baldeep-singh-ai',
    proofImageUrl: weatherAppProofImg,
    proofTitle: 'Weather Outfit Suggester Live Working Dashboard Proof',
    featured: true,
    image: '',
    architectureDetails: [
      'Engineered contextual prompt pipeline with Google AI Studio to translate live weather parameters into tailored outfit suggestions.',
      'Configured Firebase Firestore database schemas and user session state management.',
      'Designed responsive single-screen user interface for weather queries and wardrobe lookbooks.',
    ],
  },
  {
    id: 'proj-2',
    title: 'Electronic Smart Door Intrusion System',
    subtitle: 'Microcontroller-based electronic security and intrusion detection system',
    category: 'Embedded & Systems',
    description:
      'An embedded hardware and software security system engineered in C++ that detects unauthorized access and door breaches with real-time sensor processing and alert triggers.',
    longDescription:
      'Designed and coded a robust electronic smart door intrusion system using C++. Interfaces with digital magnetic door switches and infrared motion sensors to monitor entry points, identify irregular state changes, and trigger audible/digital alarms in real time.',
    tags: ['C++', 'Embedded Systems', 'Sensors', 'Electronics', 'Hardware Interfacing'],
    metrics: ['Sub-10ms Intrusion Response', 'Real-Time Sensor Monitoring'],
    githubUrl: 'https://github.com/baldeep-singh-ai',
    liveDemoUrl: 'https://github.com/baldeep-singh-ai',
    featured: true,
    image: '',
    architectureDetails: [
      'Developed low-latency C++ event loops for uninterrupted hardware polling and debounced sensor inputs.',
      'Implemented state machine logic to distinguish between authorized badge entries and forced breach triggers.',
      'Integrated electronic audio buzzer and status LED indicator circuit modules.',
    ],
  },
];

