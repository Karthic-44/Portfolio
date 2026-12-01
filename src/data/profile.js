
export const profile = {
  name: 'Karthic Chockalingam S',
  education: 'Pursuing MCA (Final Year)',
  certs: 'CEH, CHFI',
  role: 'AI engineer',
  languages: 'Python, Java, Javascript, SQL',
  stack: 'FastAPI, Spring Boot, React, MySQL, PostgreSQL',
  links: {
    github: 'https://github.com/Karthic-44',
    email: 'mailto:karthics004@gmail.com', 
    linkedin: 'https://www.linkedin.com/in/karthic-chockalingam-s/', 
  },
};

export const skills = [
  ['languages', 'Python, Java, Javascript, SQL'],
  ['backend', 'FastAPI, Spring Boot, MySQL, PostgreSQL'],
  ['frontend', 'React, Tailwind CSS'],
];

const github = profile.links.github;

export const projects = [
  {
    title: 'RouterLLM',
    description:
      'Routes each query to a cheap or a strong model, with or without RAG, to cut cost while holding answer quality. FastAPI backend with a React front end.',
    stack: 'Python · scikit-learn · LLM · RAG · FastAPI · React ',
    url: `${github}/RouterLLM`,
  },
  {
    title: 'Research Agent',
    description:
      'Research agent for cited reports. Enter a topic and it searches the web and local files, then returns a report with citations and the quote behind each finding. Claims are checked against their sources, and weak evidence triggers a new search. ',
    stack: 'Python · LangGraph · RAG · Qdrant · Sentence Transformers · DeBERTa · Ollama · FastAPI · React',
    url: `${github}/Research-Agent`,
  },
  {
    title: 'Specter - Malware Detector',
    description:
      ' Static malware detector for Windows executables. Upload a PE file and Spectre returns a verdict, a risk level and the feature values, the MITRE ATT&CK techniques it most resembles, and an optional written threat report. The file is parsed, never executed.',
    stack: 'Python · scikit-learn · XGBoost · Deep Neural-Network · LLM · RAG · LLM · FastAPI · React',
    url: `${github}/Spectre`,
  },
  {
    title: 'Fabricated Image Analyzer',
    description:
      `A web app that checks whether a JPEG image file has been Fabricated. The user uploads an image and it gives back a verdict, a confidence score, the photo's error level map, and metadata information.`,
    stack: 'Python · pytorch · CNN · ELA · FastAPI · React',
    url: `${github}/Fabricated-Image-Analyzer`,
  },
  {
    title: 'Accent or Dialect Detector Using AI',
    description:
      'Record a few seconds of speech and it names your English accent. A wav2vec2 model fine-tuned on Mozilla Common Voice reaches 97% validation accuracy at about 100-200 ms per 5-second clip.',
    stack: 'Python · scikit-learn · wav2vec2 · PyTorch',
    url: `${github}/Accent-or-Dialect-detector-using-AI`,
  },
  {
    title: 'JobSeek',
    description:
      'A job board where job seekers search and apply for jobs, recruiters post jobs and see who applied, and admins manage the whole site.',
    stack: 'Java · Spring Boot . MySQL · Hibernate ·  React · Tailwind CSS  ',
    url: `${github}/JobSeek`,
  },
  {
    title: 'E-commerce',
    description: 'Developed a production-grade marketplace. Implemented microservices with separate customer, admin, and seller portals with real-time inventory management. Integrated enterprise-level authentication using Spring Security with JWT tokens and role-based access control (RBAC). Designed complex entity relationships using JPA/Hibernate across PostgreSQL databases. ',
    stack: 'Java · Spring Boot · PostgreSQL · Hibernate · React · Tailwind CSS ',
    url: `${github}/E-commerce`,
  },
  
];
