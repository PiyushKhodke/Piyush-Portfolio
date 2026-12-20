export const profile = {
  name: "Piyush Deepak Khodke",
  role: "Aspiring Software Developer",
  location: "Pune, India",
  email: "piyushkhodke2005@gmail.com",
  phone: "+91-7666914996",
  github: "https://github.com/PiyushKhodke",
  linkedin: "https://www.linkedin.com/in/piyush-khodke-/",
  leetcode: "https://leetcode.com/u/Piyush_Khodke26/",
  summary:
    "Computer Engineering student at Pimpri Chinchwad College of Engineering, graduating in 2027. Interested in building reliable full-stack applications, AI-powered products, and data-driven solutions."
};

export const skillGroups = [
  { title: "Programming", items: ["Python", "Java", "C++", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Django", "Flask", "REST APIs", "JWT"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "SQLite", "Mongoose"] },
  { title: "AI & Data", items: ["Generative AI", "Prompt Engineering", "Pandas", "NumPy", "Scikit-learn"] },
  { title: "Tools & Cloud", items: ["Git", "GitHub", "Postman", "VS Code", "AWS"] }
];

export const projects = [
  {
    number: "01",
    title: "Gen-AI Resume Analyzer & Interviewer",
    category: "Generative AI · Full Stack",
    description:
      "A full-stack AI platform that analyzes uploaded PDF resumes and supports AI-powered interview practice using Google Generative AI.",
    details: [
      "Implemented JWT and bcrypt authentication.",
      "Added PDF text extraction using Multer and pdf-parse.",
      "Designed MongoDB/Mongoose models and REST APIs with Zod validation."
    ],
    stack: ["React 19", "Node.js", "Express", "MongoDB", "Google Generative AI"],
    accent: "violet"
  },
  {
    number: "02",
    title: "SmartTripBot",
    category: "AI · Travel Technology",
    description:
      "An AI-powered travel planning application that creates personalized recommendations and itineraries for solo, family, and group trips.",
    details: [
      "Built Python backend services and React frontend components.",
      "Integrated an LLM chatbot for travel-related queries.",
      "Combined machine-learning recommendations with REST APIs."
    ],
    stack: ["Python", "React.js", "REST APIs", "LLM API", "Machine Learning"],
    accent: "cyan"
  },
  {
    number: "03",
    title: "Invoice Intelligence Hub",
    category: "Machine Learning · Data Analytics",
    description:
      "A freight-cost forecasting and invoice anomaly detection solution with a data pipeline and interactive dashboard.",
    details: [
      "Processed and transformed vendor invoice data using Pandas and SQLite.",
      "Used Random Forest Regression for freight-cost forecasting.",
      "Applied Isolation Forest to identify anomalous invoices."
    ],
    stack: ["Python", "Pandas", "SQLite", "Scikit-learn", "Streamlit", "Plotly"],
    accent: "orange"
  }
];

export const education = [
  {
    institution: "Pimpri Chinchwad College of Engineering",
    qualification: "B.Tech — Computer Engineering",
    period: "2023 — 2027",
    result: "CGPA: 8.03",
    location: "Pune, India"
  },
  {
    institution: "Dr. D. Y. Patil Junior College",
    qualification: "Higher Secondary Certificate (HSC)",
    period: "2021 — 2023",
    result: "83.00%",
    location: "Pune, India"
  },
  {
    institution: "Kantilal Shah Vidyalaya",
    qualification: "Secondary School Certificate (SSC)",
    period: "2020 — 2021",
    result: "90.60%",
    location: "Pune, India"
  }
];

export const achievements = [
  {
    title: "Smart India Hackathon 2025",
    text: "Participated and proposed an optimal ship-routing solution for the Indian Ocean."
  },
  {
    title: "Cognizant NPN Salesforce Hackathon 2027",
    text: "Participated in Round 2, contributing to the EcoConnect platform."
  },
  {
    title: "MHT-CET",
    text: "Secured 99.68 percentile."
  },
  {
    title: "AWS APAC Solutions Architecture Virtual Experience",
    text: "Completed a Forage virtual experience involving AWS Elastic Beanstalk architecture and cloud cost estimation."
  }
];
