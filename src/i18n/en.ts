export const en = {
  nav: {
    about: "About",
    profile: "Profile",
    experience: "Experience",
    education: "Education",
    projects: "Projects",
    competencies: "Skills",
    contact: "Contact",
  },
  hero: {
    downloadCv: "Download CV",
    contact: "Contact",
    title: "AI Manager",
    subtitle: "I lead AI implementation at an industrial company, from identifying the need through to a production-ready solution. I combine Microsoft 365, Power Platform and custom development with generative AI to automate real-world processes.",
  },
  about: {
    heading: "Who am I?",
    paragraph:
      "Industrial Organization Engineering graduate with a degree in Business Administration and a postgraduate qualification in AI Management and Data Science. I currently lead AI implementation at a packaging machinery manufacturer. My background is in quality and continuous improvement on the factory floor, and I am specialising in Artificial Intelligence and the technical foundations that underpin it, from networking to security.",
  },
  profile: {
    heading: "Professional Profile",
    paragraphs: [
      "Hybrid business–technology profile. I guide every AI initiative from start to finish: prioritising it, analysing the process, designing the solution, implementing it and training the people who will use it.",
      "Microsoft 365 and Power Platform when they are sufficient; custom development (Python, Next.js, cloud APIs) when more is needed. Always with integrated generative AI and AI-assisted development (Claude Code).",
      "I am also responsible for AI governance: prioritisation, return tracking, a usage policy aligned with the AI Act and training in Microsoft Copilot and other AI tools.",
      "I continuously study AI foundations and new developments, and broaden my technical grounding in networking, cloud and security through official courses and self-directed learning.",
    ],
  },
  experience: {
    heading: "Professional Experience",
    entries: [
      {
        company: "Posimat",
        location: "Barcelona · Packaging machinery manufacturer",
        period: "October 2026 – Present",
        duration: "Current",
        subRoles: [
          {
            role: "AI Manager",
            period: "October 2026 – Present",
            highlights: [
              "AI portfolio: I lead more than 30 projects per year across all departments through a digital process for requests, prioritisation and ROI tracking",
              "Implemented solutions: automated generation of commercial and technical documents, business applications built with Power Apps and custom web development, and Microsoft Copilot agents",
              "Integration of generative AI models with Microsoft 365, Microsoft Dynamics (ERP) and cloud services",
              "Governance and adoption: an AI usage policy aligned with the AI Act and more than 50 people trained in Microsoft Copilot and other AI tools",
            ],
          },
        ],
      },
      {
        company: "Independent Consulting",
        location: "Barcelona",
        period: "2025 – 2026",
        duration: "1 year",
        subRoles: [
          {
            role: "AI & Automation Consultant",
            period: "2025 – 2026",
            highlights: [
              "Process automation with Power Automate, Power Apps and Power Pages",
              "Applied AI prototypes (LLMs, agents, RAG) within business workflows",
            ],
          },
        ],
      },
      {
        company: "DOGA SA",
        location: "Abrera, Catalonia, Spain",
        period: "2023 – 2024",
        duration: "1 year",
        subRoles: [
          {
            role: "Customer Quality Engineer",
            period: "2023 – 2024",
            highlights: [
              "International customer complaint management: root cause analysis (8D), action plans and KPI tracking",
              "Cross-functional coordination (R&D, Production, Sales) and stakeholder management to standardise processes and prevent recurrence",
              "SAP and reporting for traceability, KPIs and decision-making; preventive controls to reduce scrap and quality failures",
            ],
          },
        ],
      },
      {
        company: "BCNonwovens",
        location: "Sant Quintí de Mediona, Catalonia, Spain",
        period: "2019 – 2023",
        duration: "5 years",
        subRoles: [
          {
            role: "Quality Management Systems Engineer",
            period: "2021 – 2023",
            highlights: [
              "Design and standardisation of operational processes and quality management systems, including KPI implementation and tracking",
              "Lean projects (A3, continuous improvement) and change management on the shop floor",
              "Internal, customer and third-party audits (P&G 20 Critical Components)",
            ],
          },
          {
            role: "R&D Intern – Multi-department Support",
            period: "2019 – 2021",
            highlights: [
              "Data analysis, R&D technical support, laboratory organisation and support for process standardisation projects",
            ],
          },
        ],
      },
    ],
  },
  education: {
    heading: "Education",
    complementaryHeading: "Complementary Training",
    academic: [
      {
        degree: "Postgraduate in AI Management and Data Science for Business",
        institution: "La Salle – Barcelona",
        year: "2025 – 2026",
        highlight: true,
      },
      {
        degree: "Master's in Digital Marketing Management",
        institution: "UPF Barcelona School of Management",
        year: "2024 – 2025",
        highlight: false,
      },
      {
        degree: "Postgraduate in Project Management",
        institution: "UPC School / Tech Talent Center",
        year: "2022",
        highlight: false,
      },
      {
        degree: "Bachelor's in Business Administration",
        institution: "Universitat Oberta de Catalunya (UOC)",
        year: "2017 – 2021",
        highlight: false,
      },
      {
        degree: "Bachelor's in Industrial Engineering",
        institution: "UPC Manresa – EPSEM",
        year: "2015 – 2019",
        highlight: false,
      },
    ],
    complementary: [
      { name: "Cybersecurity Management and Implementation", year: "2026" },
      { name: "Python Programming Fundamentals", year: "2026" },
      { name: "Microsoft Azure Administrator Associate Certification", year: "2026" },
      { name: "AWS Cloud Practitioner Essentials", year: "2026" },
      { name: "SEO, SEM & Web Analytics", year: "2025" },
      { name: "AI Applied to Digital Marketing", year: "2024" },
      { name: "PEFC Certification", year: "2022" },
      { name: "P&G Quality Training Program – 20 Critical Components", year: "2021" },
    ],
    languagesHeading: "Languages",
    languages: [
      { name: "Catalan", level: "Native" },
      { name: "Spanish", level: "Native" },
      { name: "English", level: "C1 level" },
    ],
  },
  projects: {
    heading: "Featured Projects",
    viewDetails: "View details",
    problem: "Problem",
    solution: "Solution",
    quality: "Quality",
    architecture: "Architecture",
    estimatedSaving: "Estimated saving",
    measuredResult: "Measured result",
    entries: [
      {
        title: "Multilingual commercial proposal automation",
        subtitle: "Industrial company project",
        year: "2026",
        description: "The sales representative completes a form and receives a fully assembled Word proposal translated into the customer's language, without manually copying templates.",
        skills: ["Python", "FastAPI", "Power Automate", "Generative AI", "Cloud", "Git"],
        image: "project-quotes",
        problem: "Each proposal was assembled manually from numerous templates and translated separately.",
        solution: [
          "A Microsoft Forms form and a Power Automate flow call a custom Python (FastAPI) API deployed in the cloud.",
          "The API assembles the document from a Git-versioned module catalogue and translates it with generative AI.",
        ],
        quality: "Automated tests, security review, and technical and user documentation.",
        estimatedSaving: "Approximately 30 hours per month for the sales team (pre-implementation estimate).",
        measuredResult: "More than 40 proposals generated per month and more than 30 minutes saved per proposal.",
      },
      {
        title: "Technical service intervention logging app",
        subtitle: "Industrial company project",
        year: "2026",
        description: "Mobile app for service technicians to log hours, expenses and issues at the customer's site, capture their signature and prepare invoicing.",
        skills: ["Power Apps", "SharePoint", "Copilot Agents", "Low-Code", "ERP Integration", "Claude Code"],
        image: "project-field-service",
        problem: "Work reports were manually transcribed before they could be invoiced.",
        solution: [
          "Power Apps canvas app built on SharePoint, with customer signature capture.",
          "A Microsoft Copilot agent transforms the data into a file ready for ERP import.",
        ],
        estimatedSaving: "Approximately 10 hours per month of administrative work (pre-implementation estimate).",
        measuredResult: "In testing; no production measurement is available yet.",
      },
      {
        title: "Gantt planner for the Engineering Office",
        subtitle: "Industrial company project",
        year: "2026",
        description: "Web application that reads orders, generates engineering tasks, and automatically assigns and schedules them in a Gantt chart.",
        skills: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Cloud"],
        image: "project-gantt",
        problem: "Workload replanning was performed manually every day.",
        solution: [
          "Web application that extracts order data from PDF files and applies a rules engine.",
          "It assigns tasks according to team skills and displays them in an interactive Gantt chart.",
        ],
        architecture: "Next.js and React with TypeScript, PostgreSQL with Prisma, automated tests and cloud deployment.",
        estimatedSaving: "Around one hour of replanning per day (team estimate before the project).",
        measuredResult: "In testing; no production measurement is available yet.",
      },
    ],
  },
  competencies: {
    heading: "Skills",
    categories: [
      {
        title: "Generative AI and agents",
        skills: ["Microsoft 365 Copilot", "Copilot Studio", "Copilot Agents", "Claude", "Gemini", "Azure OpenAI", "Prompt Engineering", "RAG", "MCP", "LLM APIs (OpenAI, Anthropic)", "n8n"],
      },
      {
        title: "Microsoft 365 and Power Platform",
        skills: ["Power Automate", "Power Apps", "Power Pages", "Dataverse", "SharePoint", "Teams", "Power BI", "Microsoft Dynamics"],
      },
      {
        title: "Development and cloud",
        skills: ["Python", "FastAPI", "TypeScript", "Next.js", "React", "PostgreSQL", "GitHub", "REST APIs", "Claude Code", "Git", "CLI", "Cloud Computing (Azure, AWS, Railway)"],
      },
      {
        title: "AI project management",
        skills: ["Portfolio prioritisation", "ROI calculation", "Vendors and licensing", "Technical documentation", "Security", "Use case identification", "Business cases"],
      },
      {
        title: "Adoption and governance",
        skills: ["Copilot training", "Change management", "AI policy aligned with the AI Act", "Process analysis", "Lean", "AI policy (GDPR)", "Copilot data security"],
      },
      {
        title: "Quality and Project Management",
        skills: ["Quality management systems", "Process standardisation", "Root cause analysis (8D)", "Lean and continuous improvement (A3)", "Internal and customer audits", "Cross-functional coordination", "Project management"],
      },
    ],
  },
  contact: {
    heading: "Let's Connect",
    subtitle: "Would you like to discuss AI implementation, automation or Power Platform in industry? Let's connect.",
    downloadCv: "Download CV",
    rights: "All rights reserved.",
  },
};
