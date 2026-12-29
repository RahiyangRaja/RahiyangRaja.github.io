// ─────────────────────────────────────────────────────────────
// Everything written on the website lives in this file.
// The CV, logos and project pictures are in the "public" folder.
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
export type CreativeItem = {
  file: string;
  width: number;
  height: number;
  title: string;
  views?: string;
  link?: string;
};
export type CreativeFolder = {
  title: string;
  projects: { title: string; items: CreativeItem[] }[];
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

// Folders, then the projects inside them.
// Each picture needs two files in "public/creative": name.webp (large) and
// name-small.webp (for the grid). Width and height are those of name.webp.
// Optional: views: "10.7K views", and link: "https://..." for a "Watch video"
// button.
const creativeProjects: CreativeFolder[] = [
  {
    title: "Feeds and posters",
    projects: [
      {
        title: "BE Himasta Unpad",
        items: [
          {
            file: "senbora-5",
            width: 643,
            height: 797,
            title: "Senbora Creation, Chapter 5",
          },
          {
            file: "info-loker",
            width: 643,
            height: 798,
            title: "Info Loker",
          },
          {
            file: "apresiasi-math",
            width: 641,
            height: 797,
            title: "Apresiasi Himasta: Mathematics Problem Solving",
          },
          {
            file: "selamat-wisuda",
            width: 637,
            height: 790,
            title: "Selamat Wisuda",
          },
          {
            file: "apresiasi-putra-putri",
            width: 637,
            height: 796,
            title: "Apresiasi Himasta: Putra Putri MIPA",
          },
          {
            file: "apresiasi-pso",
            width: 636,
            height: 797,
            title: "Apresiasi Himasta: Padjadjaran Statistics Olympiad",
          },
          {
            file: "kompas-non-akademik",
            width: 994,
            height: 1246,
            title: "Kompas Non-Akademik",
          },
          {
            file: "jadwal-seminar",
            width: 822,
            height: 1030,
            title: "Jadwal Seminar",
          },
          {
            file: "extend-oprec-statday",
            width: 1096,
            height: 1370,
            title: "Extend Open Recruitment, Statistics Day",
          },
          {
            file: "himasta-madya",
            width: 904,
            height: 1600,
            title: "Kabinet Madya Prakarsa",
          },
          {
            file: "himasta-rekap",
            width: 902,
            height: 1600,
            title: "Rekap Termin",
          },
        ],
      },
      {
        title: "Putra Putri Padjadjaran",
        items: [
          {
            file: "ppp-grand-final",
            width: 1095,
            height: 1452,
            title: "Grand Final",
          },
          {
            file: "ppp-opening",
            width: 1206,
            height: 1600,
            title: "Opening Ceremony",
          },
          {
            file: "ppp-preliminary",
            width: 1206,
            height: 1600,
            title: "Sparkle! Preliminary",
          },
          {
            file: "ppp-additional-class",
            width: 1206,
            height: 1600,
            title: "Recap Additional Class 1",
          },
          {
            file: "ppp-participant",
            width: 1206,
            height: 1600,
            title: "Participant Card",
          },
          {
            file: "ppp-portrait",
            width: 1206,
            height: 1600,
            title: "Participant Portrait",
          },
        ],
      },
      {
        title: "Temanstat",
        items: [
          {
            file: "temanstat-konsul",
            width: 1080,
            height: 1440,
            title: "Butuh Konsul Statistik?",
          },
          {
            file: "temanstat-team",
            width: 1080,
            height: 1440,
            title: "Meet The Team!",
          },
          {
            file: "temanstat-statistik-uji",
            width: 1080,
            height: 1440,
            title: "Cara Cepat Menentukan Statistik Uji",
          },
          {
            file: "temanstat-dasar-101",
            width: 1080,
            height: 1440,
            title: "Statistika Dasar 101",
          },
        ],
      },
      {
        title: "MIPA Awards",
        items: [
          {
            file: "mipa-logo-reveal",
            width: 1062,
            height: 1400,
            title: "Logo Reveal",
          },
          {
            file: "mipa-transparansi",
            width: 1046,
            height: 1399,
            title: "Transparansi Penilaian",
          },
        ],
      },
      {
        title: "Statistics Day",
        items: [
          {
            file: "blazture",
            width: 899,
            height: 1600,
            title: "Blazture",
          },
          {
            file: "seminar-nasional",
            width: 899,
            height: 1600,
            title: "Seminar Nasional Statistika XIII",
          },
          {
            file: "blazture-audition",
            width: 899,
            height: 1600,
            title: "Blazture Music Audition",
          },
        ],
      },
    ],
  },
  {
    title: "Videos",
    projects: [
      {
        title: "BE Himasta Unpad",
        items: [
          {
            file: "company-profile",
            width: 1499,
            height: 841,
            title: "Company Profile, Kabinet Katalisator Harmoni",

            link: "https://www.youtube.com/watch?v=IiQpQM6erUM",
          },
          {
            file: "dies-natalis",
            width: 1495,
            height: 838,
            title: "Dies Natalis 62 Tahun Statistika",

            link: "https://www.youtube.com/watch?v=XKSLhOrAc0Q",
          },
          {
            file: "aftermovie-granus",
            width: 602,
            height: 782,
            title: "Aftermovie Granus",
            views: "10.7K views",
            link: "https://www.instagram.com/reels/DJg_ZSyTrKY/",
          },
          {
            file: "aftermovie-company-visit",
            width: 605,
            height: 824,
            title: "Aftermovie Company Visit",
            views: "4,499 views",
            link: "https://www.instagram.com/reel/DQlzIS3kmSg/",
          },
          {
            file: "senbora-9",
            width: 610,
            height: 822,
            title: "Senbora's Creation, Chapter 9",
            views: "7,216 views",
            link: "https://www.instagram.com/reels/DQPAR_Fj3VG/",
          },
          {
            file: "senbora-8",
            width: 610,
            height: 795,
            title: "Senbora Creation, Chapter 8",
            views: "5,489 views",
            link: "https://www.instagram.com/reel/DPEeJ8Mk2Tn/",
          },
        ],
      },
      {
        title: "Statistics Day",
        items: [
          {
            file: "teaser-elevora",
            width: 716,
            height: 403,
            title: "Teaser, Statistics Day: Elevora",

            link: "https://www.instagram.com/p/DLrcC8uITjL/",
          },
          {
            file: "teaser-blues-jazz",
            width: 718,
            height: 404,
            title: "Teaser, Blues and Jazz Meet The Culture",

            link: "https://www.instagram.com/reel/DNN1HIuz5Bd/",
          },
          {
            file: "teaser-olympiad",
            width: 716,
            height: 403,
            title: "Teaser, Padjadjaran Statistics Olympiad",

            link: "https://www.instagram.com/p/DMFTf0xzHmN/",
          },
        ],
      },
    ],
  },
];

export const site = {
  name: "Rahiyang Raja Niskala Prabasmoro",
  shortName: "Rahiyang Raja",
  headline: "Statistics student at Universitas Padjadjaran",
  intro:
    "I have a strong interest in data analytics, quantitative analysis, and financial modeling, and I use statistical tools to turn raw data into meaningful insights.",

  cv: "cv.pdf",
  // The name the CV gets when someone downloads it
  cvName: "CV Rahiyang Raja Niskala Prabasmoro.pdf",

  facts: [
    { label: "GPA", value: "3.43 / 4.00" },
    { label: "Degree", value: "B.S. in Statistics" },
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
