require("dotenv").config();
const { db } = require("../config/firebase");

const standardRoadmap = [
  {
    title: "Learn Fundamentals",
    description: "Build strong fundamentals relevant to this role.",
    resource: "https://www.coursera.org/"
  },
  {
    title: "Master Core Tools",
    description: "Practice the most-used tools and frameworks.",
    resource: "https://www.youtube.com/c/Freecodecamp"
  },
  {
    title: "Build Mini Projects",
    description: "Create small projects to apply concepts quickly.",
    resource: "https://www.theodinproject.com/"
  },
  {
    title: "Build Portfolio Project",
    description: "Develop one production-style project for your portfolio.",
    resource: "https://github.com/"
  },
  {
    title: "Version Control and Team Workflow",
    description: "Use Git, pull requests, and issue tracking.",
    resource: "https://docs.github.com/en/get-started"
  },
  {
    title: "Prepare for Interviews",
    description: "Study role-based interview topics and common questions.",
    resource: "https://www.geeksforgeeks.org/"
  },
  {
    title: "Apply and Network",
    description: "Apply to roles and connect with professionals consistently.",
    resource: "https://www.linkedin.com/"
  }
];

const careers = [
  { title: "Frontend Developer", description: "Build responsive and interactive user interfaces for websites and web apps.", requiredSkills: ["html", "css", "javascript", "react", "git"], salary: "₹5,00,000 - ₹12,00,000/year", roadmap: standardRoadmap },
  { title: "Backend Developer", description: "Develop APIs, business logic, and server-side architecture for scalable applications.", requiredSkills: ["node.js", "express", "sql", "mongodb", "api"], salary: "₹6,00,000 - ₹14,00,000/year", roadmap: standardRoadmap },
  { title: "Full Stack Developer", description: "Work across frontend and backend to deliver end-to-end web applications.", requiredSkills: ["html", "css", "javascript", "node.js", "mongodb"], salary: "₹7,00,000 - ₹18,00,000/year", roadmap: standardRoadmap },
  { title: "Data Analyst", description: "Analyze business data and generate insights using visualization and reporting tools.", requiredSkills: ["sql", "excel", "python", "power bi", "statistics"], salary: "₹5,50,000 - ₹11,00,000/year", roadmap: standardRoadmap },
  { title: "Data Scientist", description: "Use statistical methods and machine learning to solve data-driven problems.", requiredSkills: ["python", "machine learning", "statistics", "pandas", "sql"], salary: "₹8,00,000 - ₹20,00,000/year", roadmap: standardRoadmap },
  { title: "AI Engineer", description: "Design, deploy, and optimize AI-based systems and intelligent applications.", requiredSkills: ["python", "deep learning", "tensorflow", "pytorch", "mlops"], salary: "₹10,00,000 - ₹25,00,000/year", roadmap: standardRoadmap },
  { title: "DevOps Engineer", description: "Automate deployment pipelines and maintain cloud infrastructure reliability.", requiredSkills: ["docker", "kubernetes", "aws", "ci/cd", "linux"], salary: "₹9,00,000 - ₹22,00,000/year", roadmap: standardRoadmap },
  { title: "Cloud Engineer", description: "Build and manage cloud-native systems on modern cloud platforms.", requiredSkills: ["aws", "azure", "gcp", "terraform", "networking"], salary: "₹8,00,000 - ₹20,00,000/year", roadmap: standardRoadmap },
  { title: "UI/UX Designer", description: "Design intuitive user experiences and visually appealing interfaces.", requiredSkills: ["figma", "wireframing", "prototyping", "user research", "accessibility"], salary: "₹5,00,000 - ₹13,00,000/year", roadmap: standardRoadmap },
  { title: "Cybersecurity Analyst", description: "Protect systems and data by monitoring threats and hardening security posture.", requiredSkills: ["network security", "siem", "ethical hacking", "linux", "incident response"], salary: "₹7,00,000 - ₹17,00,000/year", roadmap: standardRoadmap },
  { title: "Mobile App Developer", description: "Develop native and cross-platform mobile applications for Android and iOS.", requiredSkills: ["flutter", "kotlin", "swift", "firebase", "rest api"], salary: "₹6,00,000 - ₹15,00,000/year", roadmap: standardRoadmap },
  { title: "Game Developer", description: "Build engaging games with graphics, physics, and gameplay systems.", requiredSkills: ["c#", "unity", "game design", "3d math", "debugging"], salary: "₹5,50,000 - ₹14,00,000/year", roadmap: standardRoadmap },
  { title: "Software Tester", description: "Ensure software quality through manual and automated testing strategies.", requiredSkills: ["test cases", "selenium", "jira", "api testing", "automation"], salary: "₹4,50,000 - ₹10,00,000/year", roadmap: standardRoadmap },
  { title: "Blockchain Developer", description: "Create decentralized applications and smart contract systems.", requiredSkills: ["solidity", "ethereum", "web3", "smart contracts", "javascript"], salary: "₹9,00,000 - ₹24,00,000/year", roadmap: standardRoadmap },
  { title: "System Administrator", description: "Maintain servers, user access, and enterprise IT systems operations.", requiredSkills: ["linux", "networking", "shell scripting", "windows server", "monitoring"], salary: "₹5,00,000 - ₹12,00,000/year", roadmap: standardRoadmap },
  { title: "Product Manager", description: "Define product strategy, gather requirements, and drive delivery outcomes.", requiredSkills: ["roadmapping", "analytics", "stakeholder management", "agile", "communication"], salary: "₹10,00,000 - ₹28,00,000/year", roadmap: standardRoadmap },
  { title: "Business Analyst", description: "Bridge business needs and technical delivery through requirement analysis.", requiredSkills: ["requirements gathering", "sql", "documentation", "process modeling", "communication"], salary: "₹6,00,000 - ₹14,00,000/year", roadmap: standardRoadmap },
  { title: "Site Reliability Engineer", description: "Improve service reliability, observability, and production performance.", requiredSkills: ["linux", "sre", "monitoring", "incident management", "automation"], salary: "₹12,00,000 - ₹26,00,000/year", roadmap: standardRoadmap },
  { title: "QA Automation Engineer", description: "Build and maintain automated test frameworks for faster releases.", requiredSkills: ["selenium", "cypress", "javascript", "api testing", "ci/cd"], salary: "₹6,50,000 - ₹15,00,000/year", roadmap: standardRoadmap },
  { title: "Database Administrator", description: "Manage database performance, backup, security, and availability.", requiredSkills: ["sql", "postgresql", "mysql", "backup", "performance tuning"], salary: "₹7,00,000 - ₹16,00,000/year", roadmap: standardRoadmap },
  { title: "Technical Writer", description: "Create clear documentation for users, developers, and internal teams.", requiredSkills: ["documentation", "api docs", "markdown", "research", "communication"], salary: "₹5,00,000 - ₹11,00,000/year", roadmap: standardRoadmap },
  { title: "Machine Learning Engineer", description: "Build, train, and productionize machine learning models for business use cases.", requiredSkills: ["python", "scikit-learn", "tensorflow", "mlops", "statistics"], salary: "₹9,00,000 - ₹24,00,000/year", roadmap: standardRoadmap },
  { title: "Prompt Engineer", description: "Design and optimize prompts and workflows for reliable AI application behavior.", requiredSkills: ["nlp", "python", "research", "system design", "communication"], salary: "₹8,00,000 - ₹22,00,000/year", roadmap: standardRoadmap },
  { title: "Data Engineer", description: "Design and maintain data pipelines, warehouses, and reliable data infrastructure.", requiredSkills: ["sql", "python", "etl", "airflow", "spark"], salary: "₹8,00,000 - ₹21,00,000/year", roadmap: standardRoadmap },
  { title: "Solutions Architect", description: "Design scalable technical solutions that align with business and engineering goals.", requiredSkills: ["system design", "aws", "api design", "networking", "communication"], salary: "₹14,00,000 - ₹32,00,000/year", roadmap: standardRoadmap },
  { title: "AR/VR Developer", description: "Build immersive augmented and virtual reality experiences for interactive platforms.", requiredSkills: ["unity", "c#", "3d math", "debugging", "game design"], salary: "₹7,00,000 - ₹18,00,000/year", roadmap: standardRoadmap },
  { title: "Embedded Systems Engineer", description: "Develop firmware and low-level software for hardware and IoT devices.", requiredSkills: ["java", "go", "debugging", "linux", "problem solving"], salary: "₹7,50,000 - ₹19,00,000/year", roadmap: standardRoadmap },
  { title: "IoT Engineer", description: "Build connected device solutions and real-time sensor-based systems.", requiredSkills: ["python", "networking", "linux", "aws", "automation"], salary: "₹7,00,000 - ₹18,00,000/year", roadmap: standardRoadmap },
  { title: "Salesforce Developer", description: "Customize CRM platforms and automate workflows for enterprise sales teams.", requiredSkills: ["javascript", "api design", "sql", "automation", "communication"], salary: "₹8,00,000 - ₹20,00,000/year", roadmap: standardRoadmap },
  { title: "SAP Consultant", description: "Implement and optimize SAP modules to improve enterprise operations.", requiredSkills: ["process modeling", "documentation", "analytics", "communication", "research"], salary: "₹9,00,000 - ₹24,00,000/year", roadmap: standardRoadmap },
  { title: "ERP Functional Analyst", description: "Analyze and configure ERP workflows to align systems with business needs.", requiredSkills: ["requirements gathering", "process modeling", "documentation", "analytics", "communication"], salary: "₹7,00,000 - ₹17,00,000/year", roadmap: standardRoadmap },
  { title: "SEO Specialist", description: "Improve website visibility and organic traffic through technical and content SEO.", requiredSkills: ["analytics", "research", "data visualization", "communication", "documentation"], salary: "₹4,50,000 - ₹12,00,000/year", roadmap: standardRoadmap },
  { title: "Digital Marketing Analyst", description: "Use campaign data to optimize digital channels and marketing ROI.", requiredSkills: ["analytics", "excel", "data visualization", "communication", "research"], salary: "₹5,00,000 - ₹13,00,000/year", roadmap: standardRoadmap },
  { title: "Robotics Engineer", description: "Design and program robotic systems for automation and industrial applications.", requiredSkills: ["python", "computer vision", "automation", "linux", "problem solving"], salary: "₹9,00,000 - ₹23,00,000/year", roadmap: standardRoadmap },
  { title: "Computer Vision Engineer", description: "Develop image and video AI solutions for detection, recognition, and automation.", requiredSkills: ["python", "computer vision", "deep learning", "pytorch", "opencv"], salary: "₹10,00,000 - ₹25,00,000/year", roadmap: standardRoadmap },
  { title: "NLP Engineer", description: "Build language understanding systems for chatbots, search, and document intelligence.", requiredSkills: ["python", "nlp", "deep learning", "pytorch", "mlops"], salary: "₹10,00,000 - ₹25,00,000/year", roadmap: standardRoadmap },
  { title: "Fraud Analyst", description: "Detect suspicious activity and reduce risk through rules and data-driven monitoring.", requiredSkills: ["sql", "analytics", "statistics", "research", "communication"], salary: "₹6,00,000 - ₹14,00,000/year", roadmap: standardRoadmap },
  { title: "Compliance Analyst", description: "Ensure organizational systems and processes align with regulatory requirements.", requiredSkills: ["documentation", "process modeling", "analytics", "communication", "research"], salary: "₹6,00,000 - ₹15,00,000/year", roadmap: standardRoadmap },
  { title: "Information Security Engineer", description: "Design and implement defensive controls to protect enterprise infrastructure.", requiredSkills: ["network security", "identity management", "siem", "incident response", "encryption"], salary: "₹10,00,000 - ₹24,00,000/year", roadmap: standardRoadmap },
  { title: "Release Manager", description: "Coordinate software release planning, governance, and production deployment quality.", requiredSkills: ["ci/cd", "agile", "jira", "stakeholder management", "communication"], salary: "₹9,00,000 - ₹21,00,000/year", roadmap: standardRoadmap },
  { title: "Program Manager", description: "Lead cross-functional initiatives and align multiple projects to strategic outcomes.", requiredSkills: ["roadmapping", "stakeholder management", "analytics", "communication", "agile"], salary: "₹12,00,000 - ₹30,00,000/year", roadmap: standardRoadmap },
  { title: "Scrum Master", description: "Facilitate agile practices, remove blockers, and improve team delivery velocity.", requiredSkills: ["scrum", "agile", "stakeholder management", "communication", "analytics"], salary: "₹8,00,000 - ₹18,00,000/year", roadmap: standardRoadmap }
];

const skillsByCategory = {
  frontend: [
    "html", "css", "javascript", "typescript", "react", "next.js", "vue.js", "angular", "redux", "tailwind css",
    "bootstrap", "sass", "web accessibility", "responsive design"
  ],
  uiUx: ["figma", "wireframing", "prototyping", "user research"],
  backend: [
    "node.js", "express", "nestjs", "rest api", "graphql", "api design", "microservices", "websockets"
  ],
  programmingLanguages: ["python", "java", "c#", "go", "rust", "php", "ruby", "kotlin", "swift", "dart"],
  databases: [
    "sql", "postgresql", "mysql", "sqlite", "mongodb", "redis", "firebase", "supabase", "database design",
    "performance tuning", "query optimization", "backup", "data modeling"
  ],
  cloudDevOps: [
    "aws", "azure", "gcp", "docker", "kubernetes", "terraform", "ansible", "linux", "bash", "powershell",
    "ci/cd", "github actions", "jenkins", "monitoring", "grafana", "prometheus", "incident response", "sre"
  ],
  security: [
    "networking", "network security", "siem", "ethical hacking", "penetration testing", "owasp",
    "identity management", "oauth", "jwt", "encryption"
  ],
  dataAi: [
    "machine learning", "deep learning", "tensorflow", "pytorch", "nlp", "computer vision", "feature engineering",
    "statistics", "pandas", "numpy", "scikit-learn", "data visualization", "power bi", "tableau", "excel",
    "data cleaning", "data storytelling", "etl", "airflow", "spark", "hadoop", "mlops"
  ],
  testingQa: [
    "testing", "unit testing", "integration testing", "api testing", "test cases", "selenium", "cypress", "playwright"
  ],
  blockchain: ["solidity", "ethereum", "web3", "smart contracts", "blockchain fundamentals"],
  gameDevelopment: ["game design", "unity", "unreal engine", "3d math"],
  productBusiness: [
    "agile", "scrum", "jira", "roadmapping", "requirements gathering", "process modeling", "stakeholder management",
    "analytics"
  ],
  professionalSkills: [
    "automation", "debugging", "git", "github", "version control", "communication", "documentation", "api docs",
    "markdown", "technical writing", "research", "system design", "object-oriented programming", "design patterns",
    "problem solving", "time management"
  ]
};

async function seed() {
  const batch = db.batch();
  const careersRef = db.collection("careers");
  const skillsRef = db.collection("skills");

  careers.forEach((career) => {
    const safeDocId = career.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const docRef = careersRef.doc(safeDocId);
    batch.set(docRef, career);
  });

  Object.entries(skillsByCategory).forEach(([category, skillList]) => {
    skillList.forEach((skill) => {
      const safeDocId = skill
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
      const docRef = skillsRef.doc(safeDocId);
      batch.set(docRef, {
        name: skill,
        normalizedName: skill.toLowerCase(),
        category
      });
    });
  });

  const totalSkills = Object.values(skillsByCategory).reduce((sum, skillList) => sum + skillList.length, 0);
  await batch.commit();
  console.log(`Seeded ${careers.length} careers and ${totalSkills} categorized skills successfully.`);
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to seed careers:", error.message);
    process.exit(1);
  });
