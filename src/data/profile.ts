/**
 * PROFILE DATA — the single source of truth for every personal fact on the site.
 *
 * Edit this file to update the portfolio. UI components only read from here.
 * Rule: nothing goes in here that Chatush has not confirmed. Items still waiting
 * for verification carry `pending: true` and are hidden from the live site.
 */

/** Prefix for files in /public, so the site also works when served from a sub-path. */
const BASE = import.meta.env.BASE_URL

export type SceneId =
  | 'hero'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'research'
  | 'certifications'
  | 'achievements'
  | 'contact'

export interface Link {
  label: string
  href: string
}

export interface Project {
  slug: string
  title: string
  kicker: string
  summary: string
  problem: string
  solution: string
  highlights: string[]
  metrics: { value: string; label: string }[]
  tech: string[]
  links: Link[]
  /** Demo video in /public, optional */
  video?: { src: string; poster: string }
  featured?: boolean
  pending?: boolean
}

export const person = {
  firstName: 'Chatush Raj',
  lastName: 'Thotamsetty',
  shortName: 'Chatush Raj',
  role: 'M.Sc. AI & Machine Learning · TU Darmstadt',
  tagline: 'Deep learning for medical images, built into software people can use.',
  intro:
    'I design computer vision models for radiographs and retinal scans, and I build the APIs, dashboards and apps that put them in front of people.',
  location: 'Frankfurt am Main, Germany',
  availability: 'Open to HiWi and Werkstudent roles in AI/ML and software engineering',
  email: 'chatushraj@gmail.com',
  github: 'https://github.com/ChatushRaj',
  linkedin: 'https://www.linkedin.com/in/chatush-raj-166683294',
  /** Put the PDF at public/cv/Chatush_Raj_Thotamsetty_CV.pdf, then set to true. */
  cv: { href: `${BASE}cv/Chatush_Raj_Thotamsetty_CV.pdf`, available: false },
  siteUrl: 'https://chatushraj.vercel.app',
}

export const about = {
  heading: 'I take models past the notebook.',
  paragraphs: [
    'I am an M.Sc. student in Artificial Intelligence and Machine Learning at TU Darmstadt and a Deutschlandstipendium scholar. I moved to Germany from India after finishing a B.Tech in Computer Science (AI & ML) at SRM Institute of Science and Technology with a CGPA of 9.31/10 — the first in my family to go to university.',
    'My research is deep learning for medical imaging: grading knee osteoarthritis from X-rays and classifying diabetic retinopathy from OCT scans, with two peer-reviewed conference papers so far. I care about what happens after the accuracy number, so my projects usually ship with a Flask or Express API, a dashboard and sometimes a mobile app.',
    'Next I want to go deeper into vision models, generative AI and large language models — and to work on research that ends up in real clinical and industrial tools.',
  ],
  interests: [
    'Computer vision',
    'Medical imaging',
    'Deep learning',
    'Generative AI & LLMs',
    'AI-powered applications',
    'Full-stack development',
  ],
  facts: [
    { label: 'Based in', value: 'Frankfurt am Main' },
    { label: 'Studying', value: 'M.Sc. AI & ML, TU Darmstadt' },
    { label: 'Languages', value: 'English (C1), Telugu, Hindi, basic Tamil · learning German' },
    { label: 'Also', value: 'Mentoring students applying to German universities' },
  ],
}

export const stats = [
  { value: '80.40%', label: 'five-class knee OA grading accuracy' },
  { value: '2', label: 'peer-reviewed conference papers' },
  { value: '9.31', label: 'B.Tech CGPA out of 10' },
  { value: '96', label: 'automated tests in CampusOS' },
]

export const education = [
  {
    period: 'Oct 2026 — present',
    degree: 'M.Sc. Artificial Intelligence and Machine Learning',
    school: 'Technical University of Darmstadt',
    place: 'Darmstadt, Germany',
    notes: ['Deutschlandstipendium scholarship holder, 2026–27'],
  },
  {
    period: 'Sep 2022 — May 2026',
    degree: 'B.Tech Computer Science and Engineering (AI & ML)',
    school: 'SRM Institute of Science and Technology',
    place: 'Kattankulathur, India',
    notes: [
      'CGPA 9.31 / 10 — First Class with Distinction',
      'Best Project award, Techknow 2022–23',
      'Final-year project: knee osteoarthritis grading (published, IconDeepCom 2026)',
    ],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Programming languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
  { group: 'Machine learning', items: ['scikit-learn', 'Data analysis', 'Model evaluation', 'Jupyter', 'Kaggle & Colab GPUs'] },
  { group: 'Deep learning', items: ['PyTorch', 'CNN architectures', 'Attention modules', 'EfficientNetV2', 'MobileNetV2', 'Focal loss & TTA'] },
  { group: 'Computer vision', items: ['OpenCV', 'YOLOv5', 'Medical image classification', 'Object detection'] },
  { group: 'Generative AI & LLMs', items: ['Gemini API', 'Oracle OCI Generative AI (certified)', 'LLM-assisted apps'] },
  { group: 'Backend', items: ['Flask', 'Node.js', 'Express', 'REST APIs', 'JWT & Argon2 auth', 'Zod'] },
  { group: 'Frontend & mobile', items: ['React', 'Next.js', 'Tailwind CSS', 'React Native (Expo)', 'Java Swing'] },
  { group: 'Databases', items: ['MySQL', 'SQLAlchemy', 'Drizzle ORM', 'JDBC'] },
  { group: 'Tools & platforms', items: ['Git & GitHub', 'Google Colab', 'MATLAB', 'Linux', 'VS Code'] },
]

export const projects: Project[] = [
  {
    slug: 'knee-osteoarthritis-grading',
    title: 'Knee osteoarthritis severity grading',
    kicker: 'Medical imaging · Research',
    summary:
      'An EfficientNetV2-S backbone with a multi-scale attention module I designed (MSCCM) grades knee X-rays on the five-level Kellgren–Lawrence scale, wrapped in a clinical-style web and mobile system.',
    problem:
      'Grading knee osteoarthritis from X-rays is slow and subjective; the early grades are hard to tell apart even for radiologists.',
    solution:
      'EfficientNetV2-S plus MSCCM — parallel 1×1, 3×3 and 5×5 convolutions with cross-spatial and cross-channel attention and feature fusion — classifies five grades (Healthy, Doubtful, Minimal, Moderate, Severe). Three-way test-time augmentation stabilises predictions.',
    highlights: [
      'Flask API with role-based access for admins, doctors and patients',
      'Next.js dashboard, Expo React Native app and PDF reports',
      'Gemini assistant that explains results in plain language',
      'Published at IconDeepCom 2026 (79.35%); retrained model with released weights reaches 80.40% with TTA',
    ],
    metrics: [
      { value: '80.40%', label: 'five-class test accuracy with test-time augmentation' },
      { value: '99.8%', label: 'severe cases graded correctly' },
      { value: '5', label: 'Kellgren–Lawrence grades' },
    ],
    tech: ['PyTorch', 'EfficientNetV2', 'Flask', 'Next.js', 'React Native', 'SQLAlchemy', 'Gemini'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/OA_Detection' }],
    featured: true,
  },
  {
    slug: 'diabetic-retinopathy-oct',
    title: 'Diabetic retinopathy from OCT images',
    kicker: 'Medical imaging · IEEE publication',
    summary:
      'Prediction and classification of diabetic retinopathy from optical coherence tomography scans with a MobileNetV2-based model, published at IEEE ICDICI 2025.',
    problem:
      'Diabetic retinopathy is a leading cause of preventable blindness, and screening OCT scans by hand does not scale.',
    solution:
      'A lightweight MobileNetV2 classifier trained on retinal OCT images, chosen so the approach can run on modest hardware.',
    highlights: ['Peer-reviewed, IEEE ICDICI 2025, pp. 840–845', 'Co-authored with U. Sakthi and A. S. D. S. Rao'],
    metrics: [{ value: 'IEEE', label: 'ICDICI 2025' }],
    tech: ['Python', 'Deep learning', 'MobileNetV2', 'OCT imaging'],
    links: [{ label: 'Paper (DOI)', href: 'https://doi.org/10.1109/ICDICI66477.2025.11135394' }],
    featured: true,
  },
  {
    slug: 'campusos',
    title: 'CampusOS',
    kicker: 'Full-stack platform',
    summary:
      'A campus platform for students, faculty and admins: feed, notices, events with RSVPs, placements, marketplace, polls and study groups, with a dashboard per role.',
    problem: 'Campus information is scattered across group chats, notice boards and spreadsheets.',
    solution:
      'One typed monorepo: React + TypeScript front end, Express + Drizzle ORM back end on a hand-written 35-table MySQL schema, with secure auth and automated tests.',
    highlights: [
      'Argon2id hashing; access token in memory, refresh token in an httpOnly cookie',
      'Integrity enforced in the database: 53 foreign keys, 12 CHECK constraints',
      '96 automated tests covering validation, routing, security headers and schema',
    ],
    metrics: [
      { value: '35', label: 'MySQL tables' },
      { value: '96', label: 'automated tests' },
      { value: '3', label: 'role dashboards' },
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Express', 'Drizzle ORM', 'MySQL', 'Zod'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/CampusOS' }],
    video: { src: `${BASE}videos/campusos-demo.mp4`, poster: `${BASE}videos/campusos-demo.jpg` },
    featured: true,
  },
  {
    slug: 'pcb-defect-detection',
    title: 'PCB defect detection',
    kicker: 'Computer vision · Object detection',
    summary:
      'A YOLOv5s detector for six manufacturing defects on printed circuit boards, with a reproducible data pipeline and a per-class error analysis.',
    problem: 'Manual inspection of circuit boards misses tiny defects and does not keep up with production.',
    solution:
      'Pascal VOC annotations converted to YOLO format, an 80/20 split and YOLOv5s fine-tuned at 416 px; the analysis explains why the smallest defects are hardest at low resolution.',
    highlights: ['Six classes: missing hole, mouse bite, open circuit, short, spur, spurious copper'],
    metrics: [
      { value: '0.575', label: 'mAP@0.5, all classes' },
      { value: '0.973', label: 'mAP@0.5, missing hole' },
    ],
    tech: ['PyTorch', 'YOLOv5', 'OpenCV', 'Google Colab'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/PCB-Defect-Detection' }],
  },
  {
    slug: 'petmate',
    title: 'PetMate',
    kicker: 'Full-stack platform',
    summary:
      'Adoption and rescue management for rescue organisations, pet centres and admins, each with their own dashboard and server-side permissions.',
    problem: 'Small rescue organisations track animals and adoption requests by hand.',
    solution: 'A React front end on an Express API with role-based permissions enforced on the server, backed by MySQL.',
    highlights: ['Separate dashboards for rescuers, pet centres and admins'],
    metrics: [{ value: '27', label: 'API routes' }],
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/Pet-Mate' }],
    video: { src: `${BASE}videos/petmate-demo.mp4`, poster: `${BASE}videos/petmate-demo.jpg` },
  },
  {
    slug: 'stock-management-system',
    title: 'Stock management system',
    kicker: 'Desktop application',
    summary:
      'Inventory, billing and supplier management for a seeds and fertilizers store, with transactional checkout and returns.',
    problem: 'A retail store needed stock, billing and supplier records in one place instead of paper ledgers.',
    solution: 'A hand-built Java Swing interface over MySQL through JDBC, with transactions so a sale and its stock update succeed or fail together.',
    highlights: ['Transactional checkout and returns', 'Supplier and inventory management'],
    metrics: [],
    tech: ['Java', 'Swing', 'JDBC', 'MySQL'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/Stock-Management-System' }],
    video: { src: `${BASE}videos/stock-demo.mp4`, poster: `${BASE}videos/stock-demo.jpg` },
  },
  {
    slug: 'visionaid-ai',
    title: 'VisionAid AI',
    kicker: 'Accessibility · OCR',
    summary:
      'An OCR accessibility assistant for visually impaired students: extracts text from images and reads it aloud, with a history of past scans.',
    problem: 'Visually impaired students cannot read printed or photographed study material on their own.',
    solution: 'Tesseract OCR and Gemini Flash behind a Flask service orchestrated with n8n, with text-to-speech output and a web interface.',
    highlights: ['Text and audio output', 'History of past scans', 'Software only'],
    metrics: [],
    tech: ['Python', 'Tesseract', 'Gemini Flash', 'Flask', 'n8n', 'Text-to-speech'],
    links: [],
    // Waiting for code/screenshots from Chatush before it goes live.
    pending: true,
  },
]

export const experience = [
  {
    period: 'May 2026 — present',
    role: 'Application mentor',
    org: 'Independent',
    place: 'Remote',
    points: ['Helping students in India prepare applications to German universities.'],
  },
  {
    period: 'Aug 2025 — Feb 2026',
    role: 'Data Analyst Intern',
    org: 'SkillCortex AI',
    place: 'Remote',
    points: ['Data analysis internship alongside the final year of my B.Tech; completed with a recommendation letter.'],
  },
  {
    period: 'Jun 2024 — Jul 2024',
    role: 'Volunteer caretaker',
    org: 'Sri Sathyeshwara Seva Ashramam',
    place: 'Jadcherla, India',
    points: ['One month of volunteer service (seva).'],
  },
]

export const publications = [
  {
    year: '2026',
    title: 'Automated Osteoarthritis Detection and Severity Grading from Knee X-rays Using Deep Learning',
    authors: 'A. S. D. S. Rao, T. C. Raj, T. Illakiya',
    venue:
      'IconDeepCom 2026 — SRM Institute of Science and Technology with Southern Taiwan University of Science and Technology',
    topics: ['Knee X-ray', 'EfficientNetV2', 'Attention'],
    links: [{ label: 'Code', href: 'https://github.com/ChatushRaj/OA_Detection' }],
  },
  {
    year: '2025',
    title: 'Prediction and Classification of Diabetic Retinopathy by Optical Coherence Tomography Images',
    authors: 'U. Sakthi, T. C. Raj, A. S. D. S. Rao',
    venue: 'IEEE ICDICI 2025, pp. 840–845',
    topics: ['Retinal OCT', 'MobileNetV2', 'Classification'],
    links: [{ label: 'DOI 10.1109/ICDICI66477.2025.11135394', href: 'https://doi.org/10.1109/ICDICI66477.2025.11135394' }],
  },
]

export const researchInterests = [
  'Medical image analysis',
  'Attention mechanisms for vision',
  'Efficient models for modest hardware',
  'Generative AI and LLMs in applications',
]

export interface Certification {
  title: string
  issuer: string
  date: string
  credentialUrl?: string
  image?: string
  pending?: boolean
}

/** 11 verified so far; Chatush mentioned 13 — the remaining two await his list. */
export const certifications: Certification[] = [
  { title: 'Oracle Cloud Infrastructure 2024 Generative AI Certified Professional', issuer: 'Oracle', date: 'Jul 2024' },
  { title: 'AI/ML for Geodata Analysis', issuer: 'IIRS, ISRO', date: 'Aug 2024' },
  { title: 'Data Mining — Elite (73%)', issuer: 'NPTEL', date: '2025' },
  { title: 'Introduction to Machine Learning', issuer: 'NPTEL', date: '2024' },
  { title: 'Programming in Java', issuer: 'NPTEL', date: '2023' },
  { title: 'Computer Architecture', issuer: 'NPTEL', date: '2023' },
  { title: 'Digital Image Processing', issuer: 'Great Learning', date: 'Apr 2024' },
  { title: 'Introduction to Databases', issuer: 'Meta (Coursera)', date: 'Apr 2024' },
  { title: 'Deep Learning Onramp', issuer: 'MathWorks', date: 'Mar 2024' },
  { title: 'Image Processing Onramp', issuer: 'MathWorks', date: 'Feb 2024' },
  { title: 'MATLAB Onramp', issuer: 'MathWorks', date: 'Feb 2024' },
]

export const achievements = [
  { year: '2026', title: 'Deutschlandstipendium', detail: 'Merit scholarship, TU Darmstadt, Department of Computer Science (2026–27).' },
  { year: '2026', title: 'First Class with Distinction', detail: 'B.Tech CSE (AI & ML), SRM IST — CGPA 9.31 / 10.' },
  { year: '2026', title: 'Conference presentation', detail: 'Presented knee OA grading research at IconDeepCom 2026.' },
  { year: 'IELTS', title: 'Academic 7.0 (C1)', detail: 'English language proficiency.' },
  { year: '2023', title: "OODP HACK'23", detail: 'Hackathon participant, SRM IST.' },
  { year: '2022', title: 'Best Project, Techknow 2022–23', detail: 'SRM IST — fingerprint-based security system.' },
]

export const sections: { id: SceneId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Confusion matrix of the published knee OA model (79.35%) on 2,000 test X-rays.
 * Rows: true Kellgren–Lawrence grade, columns: predicted grade.
 */
export const oaConfusion = {
  labels: ['Healthy', 'Doubtful', 'Minimal', 'Moderate', 'Severe'],
  matrix: [
    [227, 116, 53, 4, 0],
    [49, 332, 19, 0, 0],
    [61, 34, 270, 35, 0],
    [3, 1, 31, 359, 6],
    [0, 0, 0, 1, 399],
  ],
}
