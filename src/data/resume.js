// Single source of truth — every field here is drawn directly from
// Shivanshu's resume. Nothing invented; empty fields are left blank
// intentionally so they can be filled in later instead of fabricated.

export const profile = {
  name: "Shivanshu Harish Baadkar",
  firstName: "Shivanshu",
  role: "Software Engineer",
  roleSecondary: "AI/ML Developer",
  location: "Tumkur, Karnataka, India",
  email: "shivbaadkar3@gmail.com",
  phone: "+91-8660990433",
  github: "https://github.com/shivbaadkar",
  linkedin: "https://www.linkedin.com/in/shivansh-baadkar-34b946379/",
  resumeFile: "/Shivanshu_Baadkar_Resume.pdf",
  objective:
    "BCA graduate with hands-on experience building an end-to-end deep learning application — from data collection through deployment — seeking an entry-level opportunity to apply machine learning and software development skills while continuing to grow technically.",
};

export const metrics = [
  { value: "8.19", label: "BCA CGPA" },
  { value: "83%", label: "Validation Accuracy" },
  { value: "4.9 MB", label: "Optimized TFLite Model" },
];

export const skillGroups = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages for building and shipping software.",
    items: ["Python", "HTML", "CSS"],
  },
  {
    id: "ml",
    title: "AI / Machine Learning",
    description: "Model design, transfer learning, and on-device deployment.",
    items: [
      "TensorFlow",
      "TensorFlow Lite",
      "scikit-learn",
      "CNN",
      "Transfer Learning",
      "EfficientNetB0",
    ],
  },
  {
    id: "cv",
    title: "Computer Vision",
    description: "Real-time visual perception and image processing.",
    items: ["OpenCV"],
  },
  {
    id: "data",
    title: "Data & Visualization",
    description: "Analysis, plotting, and validating model behaviour.",
    items: ["NumPy", "Matplotlib", "Seaborn"],
  },
  {
    id: "dev",
    title: "Development",
    description: "Version control and collaborative workflows.",
    items: ["Git", "GitHub"],
  },
  {
    id: "other",
    title: "Other",
    description: "Accessibility tooling and office productivity.",
    items: ["pyttsx3", "MS Office"],
  },
];

export const featuredProject = {
  title: "AI-Based Currency Recognition for Visually Impaired",
  subtitle: "Real-Time Offline Computer Vision System",
  stack: ["Python", "TensorFlow", "OpenCV", "TensorFlow Lite", "scikit-learn"],
  summary:
    "A real-time, fully offline system that identifies Indian currency notes (₹10–₹500) across 7 classes, built to help visually impaired users recognize currency independently.",
  pipeline: [
    { id: "camera", label: "Camera", note: "Mobile camera streaming via IP Webcam" },
    { id: "opencv", label: "OpenCV", note: "Frame capture & preprocessing" },
    { id: "model", label: "EfficientNetB0", note: "Transfer-learned classifier" },
    { id: "tflite", label: "TensorFlow Lite", note: "Quantized, 4.9 MB on-device model" },
    { id: "confidence", label: "Confidence Filtering", note: "Thresholding to reject uncertain frames" },
    { id: "smoothing", label: "Frame Smoothing", note: "Removes flicker across live predictions" },
    { id: "voice", label: "Voice Output", note: "Offline text-to-speech via pyttsx3" },
  ],
  highlights: [
    "7 currency classes, ₹10–₹500 denominations",
    "~83% validation accuracy",
    "Transfer learning on EfficientNetB0",
    "Quantized to a 4.9 MB TensorFlow Lite model",
    "Fully offline inference — no network dependency",
    "Background inference threading for lag-free detection",
    "Mobile camera streaming via IP Webcam",
  ],
  cards: [
    {
      title: "Model Training",
      body: "Two-phase training strategy: a frozen classification head trained first, followed by fine-tuning the EfficientNetB0 backbone.",
    },
    {
      title: "Model Optimization",
      body: "Quantized down to a 4.9 MB TensorFlow Lite model, sized for on-device and mobile inference.",
    },
    {
      title: "Real-Time Inference",
      body: "Confidence thresholding and frame-based smoothing eliminate flicker across live predictions.",
    },
    {
      title: "Accessibility",
      body: "Offline text-to-speech output using pyttsx3 delivers voice feedback with no internet connection required.",
    },
    {
      title: "Dataset Quality",
      body: "A custom validation pipeline plus class-weighted training to correct for imbalance across denominations.",
    },
  ],
  caseStudy: [
    {
      index: "01",
      title: "Problem",
      body: "Visually impaired individuals cannot visually distinguish Indian currency notes, and existing solutions often depend on an internet connection they may not reliably have.",
    },
    {
      index: "02",
      title: "Approach",
      body: "A computer vision pipeline built on transfer learning, chosen so a small, imbalanced dataset of currency images could still produce a reliable classifier.",
    },
    {
      index: "03",
      title: "Architecture",
      body: "Camera → OpenCV → EfficientNetB0 → TensorFlow Lite → Confidence Filtering → Frame Smoothing → Voice Output — a single pipeline running end-to-end on-device.",
    },
    {
      index: "04",
      title: "Model",
      body: "EfficientNetB0 with transfer learning, trained in two phases: a frozen classification head, then a fine-tuned backbone.",
    },
    {
      index: "05",
      title: "Optimization",
      body: "The trained model was quantized to a 4.9 MB TensorFlow Lite file, enabling fast, on-device inference without a server round-trip.",
    },
    {
      index: "06",
      title: "Real-Time Processing",
      body: "Confidence thresholding rejects uncertain frames, frame smoothing removes flicker, and background inference threading keeps detection lag-free.",
    },
    {
      index: "07",
      title: "Accessibility",
      body: "Offline text-to-speech via pyttsx3 reads the detected denomination aloud — no internet connection required at any point.",
    },
    {
      index: "08",
      title: "Result",
      body: "The system reached ~83% validation accuracy across 7 denominations, packaged into a 4.9 MB model light enough for on-device deployment.",
    },
  ],
};

export const experience = [
  {
    role: "Python Development Intern",
    org: "TechnoHacks Solutions Pvt. Ltd.",
    period: "Mar 2026 – Mar 2026",
    points: [
      "Built a Mathematical Calculator supporting standard arithmetic and expression evaluation.",
      "Built a Quiz Application with score tracking and multiple question categories.",
      "Practiced core Python programming, debugging, and problem-solving in a professional development workflow.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Sree Siddaganga College of Arts, Science and Commerce, Tumkur",
    period: "2023–2026",
    result: "CGPA: 8.19",
  },
  {
    degree: "Class 12 — PUC",
    school: "Shridevi Comp PU College, Hulekal",
    period: "2022–2023",
    result: "93.67%",
  },
  {
    degree: "Class 10 — SSLC",
    school: "Don Bosco High School, Sirsi",
    period: "2020–2021",
    result: "82%",
  },
];

export const workshops = [
  {
    title: "National Conference on Exploring AI and ML for Better Tomorrow (NCEAMBT 2025)",
    detail: "Two-day conference, sponsored by AICTE.",
  },
  {
    title: "Magic Bus Workshop Programme",
    detail:
      "Communication, adaptability & collaboration, workplace ethics, socio-emotional skills, digital skills, and interview preparation.",
    tags: [
      "Communication",
      "Adaptability",
      "Collaboration",
      "Workplace Ethics",
      "Socio-Emotional Skills",
      "Digital Skills",
      "Interview Preparation",
    ],
  },
];

export const softSkills = [
  "Problem Solving",
  "Quick Learner",
  "Teamwork & Collaboration",
  "Communication",
  "Adaptability",
  "Time Management",
];

export const languages = ["English", "Hindi", "Kannada"];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
