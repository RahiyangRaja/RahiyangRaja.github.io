// ─────────────────────────────────────────────────────────────
// Everything written on the website lives in this file.
// Photo, CV and project pictures are in the "public" folder.
// ─────────────────────────────────────────────────────────────

type Project = {
  title: string;
  description: string;
  tools: string[];
  team?: string;
  image?: string;
  live?: string;
  code?: string;
};
export type Entry = {
  role: string;
  place: string;
  period: string;
  summary: string;
};
type CreativeProject = {
  title: string;
  description: string;
  tools: string[];
  image?: string;
  link?: string;
};
type Skill = { name: string; logo?: string };
type Certificate = {
  title: string;
  issuer: string;
  year: string;
  link?: string;
};

const projects: Project[] = [
  {
    title: "Tipologi Kesenjangan Gender Provinsi",
    description:
      "Compares K-Means, Fuzzy C-Means, and Ward clustering to build a typology of gender inequality across 38 Indonesian provinces, using eight standardized indicators. Models are evaluated with Silhouette, Davies-Bouldin, and Adjusted Rand Index.",
    tools: ["Python", "Clustering"],
    team: "Group project, team of six",
    image: "projects/gender.jpg",
    live: "https://rahiyangraja.github.io/Tipologi-Kesenjangan-Gender-Provinsi/",
    code: "https://github.com/RahiyangRaja/Tipologi-Kesenjangan-Gender-Provinsi",
  },
  {
    title: "ASEAN Financial Resilience",
    description:
      "Partial proportional odds model on Global Findex 2021 microdata for 5,359 adults in six ASEAN countries, explaining who can raise emergency funds within 30 days, with a probability simulator in an interactive bilingual dashboard.",
    tools: ["R", "Ordinal regression"],
    team: "With Febrianggi Caesar Immanuel",
    image: "projects/asean.jpg",
    live: "https://febrianggi.github.io/financial-resilience/",
    code: "https://github.com/Febrianggi/financial-resilience",
  },
  {
    title: "Pemodelan VIX dan Kurs JISDOR",
    description:
      "Models the daily dynamics between the VIX and the JISDOR USD/IDR exchange rate with a VARI(1) model, using 470 observations from October 2024 to September 2026. Covers Granger causality, impulse responses, variance decomposition, and a five-day forecast.",
    tools: ["R", "Time series"],
    team: "With Yumna Mauroi Fahrezi",
    image: "projects/vix.jpg",
    live: "https://rahiyangraja.github.io/Pemodelan-VIX-Kurs_JISDOR-VARI/",
    code: "https://github.com/RahiyangRaja/Pemodelan-VIX-Kurs_JISDOR-VARI",
  },
  {
    title: "Anjuran Berhenti Merokok dan Upaya Berhenti",
    description:
      "Applies survey-weighted logistic regression to test whether health worker advice to quit is associated with quit attempts among 838 Indonesian smokers who visited health care, using GATS 2021 data. Evaluated with Rao-Scott tests, the Archer-Lemeshow test, and weighted AUC.",
    tools: ["R", "Survey analysis"],
    team: "With Rayyan Ilyas Fadani",
    image: "projects/gats.jpg",
    live: "https://rahiyangraja.github.io/Anjuran-Berhenti-Merokok-GATS/",
    code: "https://github.com/RahiyangRaja/Anjuran-Berhenti-Merokok-GATS",
  },
];

const work: Entry[] = [
  {
    role: "Freelance Data Consultant",
    place: "Temanstat",
    period: "Oct 2026 to present",
    summary:
      "Analyze client datasets for trends and recommendations, and help clients choose the right statistical methods for their research.",
  },
  {
    role: "Surveyor",
    place: "Rumah Sakit Hasan Sadikin",
    period: "Jun 2026",
    summary:
      "Gathered and documented respondent feedback on healthcare services to support the assessment of service quality.",
  },
  {
    role: "Enumerator",
    place: "Kementerian Pendidikan Dasar dan Menengah",
    period: "Feb 2026 to Mar 2026",
    summary:
      "Verified and validated school data across the Sumedang region for accuracy, completeness, and consistency.",
  },
];

const organizations: Entry[] = [
  {
    role: "Vice Chairman",
    place: "Badan Eksekutif Himasta FMIPA Unpad",
    period: "Dec 2025 to Dec 2026",
    summary:
      "Led 121 executive board members and supervised 61 programs for student skills, personal development, and community involvement.",
  },
  {
    role: "Media and Information Staff",
    place: "Badan Eksekutif Himasta FMIPA Unpad",
    period: "Jan 2025 to Nov 2025",
    summary:
      "Helped produce over 60 pieces of official content, specializing in creating and editing video.",
  },
  {
    role: "Head of Media and Information",
    place: "Unit Kegiatan Mahasiswa Basket MIPA",
    period: "Apr 2025 to Nov 2025",
    summary:
      "Led a division of two members producing the organization's posts, posters, banners, and videos.",
  },
];

const certificates: Certificate[] = [
  {
    title:
      "From Zero to Insights: Mastering Spatiotemporal Analysis in Data Science",
    issuer: "Workshop RASIO 10.0, BE Himasta Unpad",
    year: "Aug 2026",
  },
  {
    title:
      "AI-Assisted Scientific Writing: Strategi Menulis Paper Ilmiah yang Efektif tanpa Melanggar Etika Akademik",
    issuer:
      "Workshop Seminar Nasional Statistika XIV, Departemen Statistika Unpad",
    year: "Aug 2026",
  },
];

// The section says "Coming soon" until you add something here, for example:
// { title: "Name", description: "What it is", tools: ["Figma"],
//   image: "creative/file.jpg", link: "https://..." },
const creativeProjects: CreativeProject[] = [];

export const site = {
  name: "Rahiyang Raja Niskala Prabasmoro",
  shortName: "Rahiyang Raja",
  headline: "Statistics student at Universitas Padjadjaran",
  intro:
    "I have a strong interest in data analytics, quantitative analysis, and financial modeling, and I use statistical tools to turn raw data into meaningful insights.",

  photo: "photo.jpg",
  cv: "cv.pdf",
  // The name the CV gets when someone downloads it
  cvName: "CV Rahiyang Raja Niskala Prabasmoro.pdf",

  facts: [
    { label: "GPA", value: "3.43 / 4.00" },
    { label: "Degree", value: "B.S. in Statistics" },
    { label: "Expected graduation", value: "December 2027" },
    { label: "Based in", value: "Bandung, Indonesia" },
  ],
  interests: [
    "Financial analysis",
    "Data preparation",
    "Machine learning",
    "Dashboards",
  ],

  projects,
  work,
  organizations,
  certificates,
  creativeProjects,

  // Logos are in "public/skills". Leave logo out if a skill has none.
  skills: [
    { name: "R", logo: "skills/rstudio.svg" },
    { name: "Excel", logo: "skills/excel.svg" },
    { name: "Python", logo: "skills/python.svg" },
    { name: "SQL", logo: "skills/sql.png" },
    { name: "Figma", logo: "skills/figma.svg" },
    { name: "Canva", logo: "skills/canva.png" },
    { name: "CapCut", logo: "skills/capcut.png" },
    { name: "DaVinci Resolve", logo: "skills/davinci-resolve.png" },
    { name: "Adobe Audition", logo: "skills/audition.png" },
  ] as Skill[],

  contact: {
    email: "rahiyangniskala@gmail.com",
    linkedin: "https://www.linkedin.com/in/rahiyangraja/",
    github: "https://github.com/RahiyangRaja",
  },
};
