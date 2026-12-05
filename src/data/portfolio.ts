export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectMedia {
  screenshots: ProjectScreenshot[];
  video?: {
    src: string;
    mimeType: string;
    poster: string;
  };
}

export interface ProjectFlow {
  title: string;
  badge: string;
  steps: string[];
  layout: "grid" | "list" | "flow";
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  status?: string;
  githubUrl?: string;
  liveUrl?: string;
  flow: ProjectFlow;
  media: ProjectMedia;
}

export type DomainDiagram =
  | {
      kind: "pipeline";
      title: string;
      badge: string;
      steps: string[];
      footerLeft: string;
      footerRight: string;
    }
  | {
      kind: "layers";
      title: string;
      badge: string;
      layers: { layer: string; detail: string }[];
    };

export interface CapabilityDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  technologies: string[];
  diagram: DomainDiagram;
}

export const PROFILE = {
  name: "Nahar Singh Rana",
  initials: "NSR",
  role: "AI/ML & Software Developer",
  headline: "Building practical AI systems and full-stack software.",
  summary:
    "Computer Science and Engineering B.Tech student with hands-on experience in software development, full-stack web development, and applied machine learning. Proficient in Python, Java, JavaScript, and React.js, with project experience spanning computer vision, intrusion detection, data analysis, and database-driven applications.",
  location: "Gwalior, Madhya Pradesh, India",
  email: "naharsinghranas@gmail.com",
  phone: "+91 82690 16285",
  whatsapp: "https://wa.me/918269016285",
  github: "https://github.com/SenseiNSR",
  linkedin: "https://www.linkedin.com/in/nahar-singh-rana-985026342",
  resumeUrl: "/resume.pdf",
  portraitUrl: "/images/profile-cutout.webp",
  portraitWidth: 791,
  portraitHeight: 823,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "sentinel-x",
    index: "01",
    title: "Sentinel-X",
    subtitle: "Real-Time MQTT Intrusion Detection & Adaptive Defense",
    summary:
      "End-to-end research prototype that replays the MQTTEEB-D IoT security dataset (222,813 samples) as a live packet stream, classifies six MQTT/TCP traffic classes, scores threat risk, and recommends simulated defensive responses on a real-time SOC dashboard.",
    highlights: [
      "Built a zero target-leakage ML pipeline and benchmarked Decision Tree, Random Forest, HistGradientBoosting and GRU models — best result 91.4% test accuracy and ~84% macro F1.",
      "Classifies brute-force, DoS, flood, SlowITe and malformed-payload attacks alongside legitimate traffic, with an explainable 0–100 risk score.",
      "Dataset replay engine with speed control and attack filtering, a Q-learning adaptive defense agent (simulated mitigation), and a live WebSocket SOC dashboard.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Scikit-Learn",
      "TensorFlow/Keras",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Recharts",
      "WebSockets",
      "SQLite",
      "Docker",
    ],
    status: "Research Prototype",
    flow: {
      title: "Detection & Response Pipeline",
      badge: "222,813 Samples · 91.4% Accuracy",
      layout: "grid",
      steps: [
        "Dataset Replay",
        "Traffic Classification",
        "Risk Scoring",
        "Q-Learning Defense",
        "WebSocket Stream",
        "SOC Dashboard",
      ],
    },
    media: {
      screenshots: [
        {
          src: "/images/projects/sentinel-x.svg",
          alt: "Sentinel-X SOC dashboard with live traffic classification and threat risk scoring",
          width: 1280,
          height: 720,
        },
      ],
    },
  },
  {
    id: "gesture-aid",
    index: "02",
    title: "Gesture-Aid",
    subtitle: "Real-Time Sign Language Recognition",
    summary:
      "Real-time AI sign-language translator that uses 3D hand tracking and temporal neural networks to translate dynamic gestures into text and speech.",
    highlights: [
      "Collected hand-gesture sequences and used them as training data to build a gesture recognition and classification model.",
      "Tracks hands in 3D and models the temporal flow of gestures, with jitter debouncing for stable predictions.",
      "Translates gestures in real time into text and offline speech synthesis.",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "MediaPipe", "Scikit-Learn", "CustomTkinter", "pyttsx3"],
    githubUrl: "https://github.com/SenseiNSR/gesture_aid",
    flow: {
      title: "Real-Time Recognition Flow",
      badge: "PyTorch · MediaPipe",
      layout: "list",
      steps: [
        "Camera Capture",
        "3D Hand Tracking",
        "Temporal Gesture Model",
        "Jitter Debouncing",
        "Text & Speech Output",
      ],
    },
    media: {
      screenshots: [
        {
          src: "/images/projects/gesture-aid.webp",
          alt: "Gesture-Aid real-time sign language recognition interface",
          width: 1024,
          height: 526,
        },
      ],
    },
  },
  {
    id: "athenaeum",
    index: "03",
    title: "Athenaeum",
    subtitle: "Library Management System",
    summary:
      "Web-based library management system built to streamline book cataloguing, member management, and library circulation through an interactive application.",
    highlights: [
      "Organized book catalogue with member management and circulation tracking.",
      "Issue and return workflows through a clean, responsive interface.",
      "Interactive analytics dashboard summarising library activity.",
    ],
    stack: ["Python", "Flask", "SQLite3", "JavaScript"],
    githubUrl: "https://github.com/SenseiNSR/Library_management-",
    flow: {
      title: "Library Workflow",
      badge: "Flask · SQLite3",
      layout: "flow",
      steps: [
        "Book Catalogue",
        "Member Records",
        "Issue / Return",
        "Analytics Dashboard",
      ],
    },
    media: {
      screenshots: [
        {
          src: "/images/projects/athenaeum.webp",
          alt: "Athenaeum library management analytics dashboard",
          width: 1024,
          height: 466,
        },
      ],
    },
  },
  {
    id: "smart-retail",
    index: "04",
    title: "Smart Retail AI",
    subtitle: "AI/ML Retail Intelligence Application",
    summary:
      "Modular AI/ML application simulating the intelligence layer of a modern automated retail store, combining computer vision, natural language processing, and predictive analytics in one interactive dashboard.",
    highlights: [
      "Product image classification and customer face recognition using computer vision.",
      "Sentiment analysis on customer feedback with NLP.",
      "Customer churn prediction to support retention decisions.",
    ],
    stack: ["Python", "Streamlit", "OpenCV", "Scikit-Learn", "Pandas", "Plotly", "SQLite"],
    githubUrl: "https://github.com/SenseiNSR/Smart_retail",
    flow: {
      title: "Intelligence Modules",
      badge: "Streamlit Dashboard",
      layout: "flow",
      steps: [
        "Image Classification",
        "Face Recognition",
        "Sentiment Analysis",
        "Churn Prediction",
      ],
    },
    media: {
      screenshots: [
        {
          src: "/images/projects/smart-retail.webp",
          alt: "Smart Retail AI dashboard",
          width: 1024,
          height: 465,
        },
      ],
    },
  },
];

export const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    id: "machine-learning",
    index: "01",
    title: "Machine Learning",
    description:
      "Preparing data, training and benchmarking models, and turning the best of them into working applications.",
    technologies: [
      "PyTorch",
      "TensorFlow / Keras",
      "Scikit-Learn",
      "Neural networks",
      "Model benchmarking",
    ],
    diagram: {
      kind: "pipeline",
      title: "Model Lifecycle",
      badge: "Train · Evaluate · Ship",
      steps: [
        "Data Preparation",
        "Feature Engineering",
        "Model Training",
        "Evaluation",
        "Integration",
      ],
      footerLeft: "Leakage-Free Pipelines",
      footerRight: "Accuracy · Macro F1",
    },
  },
  {
    id: "computer-vision",
    index: "02",
    title: "Computer Vision",
    description:
      "Real-time vision systems that track, recognise and classify what a camera sees — from hand gestures to products and faces.",
    technologies: [
      "OpenCV",
      "MediaPipe",
      "Hand tracking",
      "Image classification",
      "Face recognition",
    ],
    diagram: {
      kind: "pipeline",
      title: "Vision Pipeline",
      badge: "Real-Time",
      steps: [
        "Camera Input",
        "Detection & Tracking",
        "Feature Extraction",
        "Classification",
        "Live Output",
      ],
      footerLeft: "Frame-by-Frame Processing",
      footerRight: "Low-Latency Inference",
    },
  },
  {
    id: "full-stack",
    index: "03",
    title: "Full-Stack Development",
    description:
      "Building the interfaces, APIs and real-time plumbing that put models and data in front of users.",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
      "Flask",
      "FastAPI",
      "Streamlit",
    ],
    diagram: {
      kind: "layers",
      title: "Application Layers",
      badge: "End to End",
      layers: [
        { layer: "Interface", detail: "React · Next.js · Tailwind" },
        { layer: "API Layer", detail: "Flask · FastAPI" },
        { layer: "Real-Time", detail: "WebSockets · Live Dashboards" },
        { layer: "Delivery", detail: "Docker · Streamlit" },
      ],
    },
  },
  {
    id: "data",
    index: "04",
    title: "Data & Databases",
    description:
      "Designing database-driven applications and turning stored records into dashboards and insight.",
    technologies: ["MongoDB", "SQL", "SQLite3", "Data analysis"],
    diagram: {
      kind: "layers",
      title: "Data Stack",
      badge: "Store · Query · Analyse",
      layers: [
        { layer: "Storage", detail: "MongoDB · SQLite3" },
        { layer: "Querying", detail: "SQL" },
        { layer: "Analysis", detail: "Python · Data Analysis" },
        { layer: "Presentation", detail: "Analytics Dashboards" },
      ],
    },
  },
];

export const EDUCATION = [
  {
    institution: "VIT Bhopal University",
    degree: "B.Tech in Computer Science and Engineering",
    timeline: "Expected 2027",
    note: "Building a strong foundation in data structures, algorithms, and problem-solving across multiple programming languages and web technologies.",
  },
  {
    institution: "Delhi Public School, Gwalior",
    degree: "Higher Secondary (Class 12) — Science & Mathematics",
    timeline: "2023",
  },
  {
    institution: "Delhi Public School, Gwalior",
    degree: "Lower Secondary (Class 10)",
    timeline: "2021",
  },
];

export const CERTIFICATIONS: { title: string; issuer: string; url?: string }[] = [
  {
    title: "Google IT Support Professional Certificate",
    issuer: "Google",
    url: "https://www.credly.com/badges/9366a8f5-646c-48aa-bb1f-978a7176886a/public_url",
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera / Google",
    url: "https://www.coursera.org/account/accomplishments/records/3U4SD3WAN1LU",
  },
  {
    title: "Programming in Java",
    issuer: "Core Java · OOP · Collections · Streams",
  },
  {
    title: "Python Essentials",
    issuer: "Python fundamentals · Data structures · OOP",
  },
];

export const ACHIEVEMENTS = [
  "Black Belt (1st Dan) in Karate.",
  "Represented Madhya Pradesh in Karate at Nationals and earned multiple medals.",
  "State Level Gold Medal in Mixed Martial Arts (MMA).",
  "State Level Gold Medal in Muay Thai.",
];

export const INTERESTS = ["Biking", "Music", "Travelling", "Horse riding", "Gaming"];
