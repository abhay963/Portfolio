import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  vetcareai,
  html,
  css,
  reactjs,
  docuscan,
  redux,
  tailwind,
  drivehub,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  bihar,
  notes,
  fanta,qr,random,resume,weather,
  carrent,
  jobit,
  tripguide,
  threejs,
  netflix,
  gdarena,
  langChat,
  empcopilot,
  geeksforgeeks,
  sihstaff,
  movieml
} from "../assets";
export const navLinks = [
  {
    id: "about",
    title: "About",
  },

  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];








const experiences = [
  {
  title: "Campus Mantri (Official Campus Representative)",
  company_name: "GeeksforGeeks",
  icon: geeksforgeeks,
  
  date: "Jan 2026 – Present",
  points: [
    "Appointed as official GeeksforGeeks Campus Mantri at CEC Mohali.",
    "Promoting coding culture and technical initiatives across campus.",
    "Organizing workshops, coding contests, and tech events.",
   
  ],
},

  {
    title: "Software Development Engineer Intern",
    company_name: "Bluestock Fintech",
    icon: starbucks, // Replace with Bluestock logo if available
    iconBg: "#383E56",
    date: "Jan 2025 – Feb 2025",
   points: [
  "Developed features for a MERN-stack fintech dashboard, including user authentication and data visualization.",
  "Built and tested REST APIs using Node.js and Express.js for smooth data communication between frontend and backend.",
  "Collaborated with team members using GitHub and participated in agile sprint discussions and code reviews."
],

  },
 

];









const projects = [
{
  name: "DocuScan",
  description:
    "AI-powered document intelligence platform that extracts text from PDFs using OCR and transforms unstructured documents into structured JSON through intelligent AI-based entity recognition.",
  tags: [
    { name: "react", color: "blue-text-gradient" },
    { name: "python", color: "green-text-gradient" },
    { name: "fastapi", color: "pink-text-gradient" },
    { name: "tesseract.js", color: "orange-text-gradient" },
    { name: "groq", color: "blue-text-gradient" },
    { name: "ocr", color: "green-text-gradient" },
  ],
  image: docuscan,
  source_code_link: "https://github.com/abhay963/DocuScan",
  live_demo_link: "https://docu-scan-red.vercel.app/",
},
  {
    name: "Employee Copilot",
    description:
      "AI-powered workplace assistant for contextual employee support, intelligent knowledge retrieval, and workflow automation across company tools.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "langchain", color: "green-text-gradient" },
      { name: "langgraph", color: "pink-text-gradient" },
      { name: "gemini", color: "orange-text-gradient" },
    ],
    image: empcopilot,
    source_code_link: "https://github.com/abhay963/Employee-Copilot",
    live_demo_link: "https://employee-copilot.vercel.app/",
  },

  {
    name: "GD Arena × StudyMate",
    description:
      "AI-powered group discussion platform featuring two AI agents for interactive GD practice, alongside a LangChain-based StudyMate for contextual learning.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "langchain", color: "green-text-gradient" },
      { name: "rag", color: "pink-text-gradient" },
      { name: "ai", color: "orange-text-gradient" },
    ],
    image: gdarena,
    source_code_link: "https://github.com/abhay963/GDArena",
    live_demo_link: "https://gd-arena-cgh4.vercel.app/",
  },

  {
    name: "Nagar-Sahayata Portal",
    description:
      "Civic complaint management platform with role-based dashboards, complaint tracking, department-wise routing, and issue resolution.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
      { name: "mongodb", color: "orange-text-gradient" },
    ],
    image: sihstaff,
    source_code_link: "https://github.com/abhay963/Nagar-Sahayata-Portal",
    live_demo_link: "https://nagar-sahayata-portal.vercel.app/",
  },



  {
    name: "DriveHub Inventory System",
    description:
      "Full-stack inventory management system with admin controls, product management, customer browsing, and real-time stock tracking.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
      { name: "mongodb", color: "orange-text-gradient" },
    ],
    image: drivehub,
    source_code_link: "https://github.com/abhay963/drivehub-inventory-system",
    live_demo_link: "https://drivehub-inventory-system.vercel.app/",
  },

  {
    name: "VetCare AI",
    description:
      "AI-powered animal healthcare platform supporting disease detection through image and video uploads, personalized recommendations, and doctor booking.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "clerk", color: "green-text-gradient" },
      { name: "prisma", color: "pink-text-gradient" },
      { name: "ai", color: "orange-text-gradient" },
    ],
    image: vetcareai,
    source_code_link: "https://github.com/abhay963/VetCare-AI",
    live_demo_link: "https://vet-care-ai.vercel.app/",
  },
{
  name: "Movie Recommendation System",
  description:
    "Interactive movie recommendation platform that suggests similar movies based on user selections, featuring dynamic search, movie details, and a responsive user interface.",
  tags: [
    { name: "react", color: "blue-text-gradient" },
    { name: "javascript", color: "green-text-gradient" },
    { name: "tailwindcss", color: "pink-text-gradient" },
    { name: "movie-api", color: "orange-text-gradient" },
  ],
  image: movieml,
  source_code_link: "https://github.com/abhay963/Movie-Recommendation-System-",
  live_demo_link: "https://movie-recommendation-system-iota-five.vercel.app/",
},
  {
    name: "QuickNotes",
    description:
      "Responsive note-taking application with local storage, search, copy, and sharing functionality, built using React and Redux.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwind", color: "green-text-gradient" },
      { name: "redux", color: "pink-text-gradient" },
    ],
    image: notes,
    source_code_link: "https://github.com/abhay963/Notes-Saver",
    live_demo_link: "https://notes-saver-dusky.vercel.app/",
  },

  {
    name: "Netflix Clone",
    description:
      "Streaming platform clone featuring user authentication, movie API integration, and a responsive Netflix-inspired interface.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwindcss", color: "green-text-gradient" },
      { name: "firebase", color: "pink-text-gradient" },
    ],
    image: netflix,
    source_code_link: "https://github.com/abhay963/Netflix-Clone",
    live_demo_link: "https://github.com/abhay963/Netflix-Clone",
  },

  {
    name: "LangChat",
    description:
      "Real-time language exchange platform featuring text messaging, audio and video calls, and WebRTC-powered communication.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "stream", color: "pink-text-gradient" },
      { name: "webrtc", color: "orange-text-gradient" },
    ],
    image: langChat,
    source_code_link: "https://github.com/abhay963/LangChat",
  },

  {
    name: "Resume Analyzer",
    description:
      "AI-based resume analysis tool featuring ATS keyword matching, resume scoring, and job description alignment.",
    tags: [
      { name: "nodejs", color: "blue-text-gradient" },
      { name: "express", color: "green-text-gradient" },
      { name: "react", color: "pink-text-gradient" },
    ],
    image: resume,
    source_code_link: "https://github.com/Akshat-shukla18/ResumeAnalyzer",
  },

  {
    name: "Bihar Tourism",
    description:
      "Interactive tourism showcase website featuring maps, photo galleries, smooth animations, and responsive design.",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "css", color: "green-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
    ],
    image: bihar,
    source_code_link: "https://github.com/abhay963/BIHAR-TOURISM",
    live_demo_link: "https://abhay963.github.io/BIHAR-TOURISM/",
  },

  {
    name: "Fanta",
    description:
      "Animated landing page featuring bold visuals, smooth transitions, and interactive frontend elements.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: fanta,
    source_code_link: "https://github.com/abhay963/fanta",
    live_demo_link: "https://abhay963.github.io/fanta/",
  },

  {
    name: "Random Password Generator",
    description:
      "Password generator with customizable symbols, numbers, strong password generation, and instant copy functionality.",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "html", color: "green-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
    ],
    image: random,
    source_code_link: "https://github.com/abhay963/Random-Password-Generator",
    live_demo_link: "https://abhay963.github.io/Random-Password-Generator/",
  },

  {
    name: "QR Code Generator",
    description:
      "Lightweight QR code generator supporting text and URL conversion, instant downloads, and offline functionality.",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "javascript", color: "green-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
    ],
    image: qr,
    source_code_link: "https://github.com/abhay963/QR-code-generator",
    live_demo_link: "https://abhay963.github.io/QR-code-generator/",
  },

  {
    name: "Weather App",
    description:
      "Weather application displaying live weather conditions, forecasts, wind speed, and humidity using weather APIs.",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "api", color: "green-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
    ],
    image: weather,
    source_code_link: "https://github.com/abhay963/Weather-Forecast-Application",
    live_demo_link: "https://abhay963.github.io/-Weather-Forecast-Application/",
  },
];

export { experiences, projects };





