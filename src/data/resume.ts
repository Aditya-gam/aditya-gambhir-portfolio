export interface ResumeData {
  readonly id: string;
  readonly title: string;
  readonly filename: string;
  readonly downloadName: string;
  readonly description: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly targetAudience: string;
  readonly lastUpdated: string;
  readonly fileSize: string;
  readonly type: 'sde' | 'ds';
  /** Short role/specialisation label shown inside the modal */
  readonly roleTitle: string;
  /** Candidate's name – duplicated here so the modal pulls all content from this file only */
  readonly name?: string;
  /** Current location string */
  readonly location?: string;
}

// Single Software-Engineer résumé (dual-résumé UI collapsed per 2026 decision).
export const resumeData: readonly ResumeData[] = [
  {
    id: 'sde',
    title: 'Software Engineer Résumé',
    filename: 'Aditya_Gambhir_SDE.pdf',
    downloadName: 'Aditya_Gambhir_Software_Engineer_Resume.pdf',
    description:
      'Backend-focused CV: Java/Spring Boot and Python/FastAPI microservices, Kafka event streaming, PostgreSQL, Docker and Kubernetes on AWS and Azure, and CI/CD — plus generative-AI work with LangChain, LangGraph, and RAG.',
    summary:
      'Software Engineer with 3+ years building production-grade microservices and event-driven backend systems processing enterprise-scale transaction volumes. Reduced release cycles from weeks to days through disciplined CI/CD, rigorous test-driven engineering, and 85% code coverage standards. Committed to bridging generative AI capabilities with distributed architecture to deliver secure, reliable, and high-performance systems.',
    highlights: [
      'Backend · Java, Spring Boot, FastAPI, microservices',
      'Event streaming · Kafka, 100k+ events/day',
      'Generative AI · LangChain, LangGraph, RAG, Azure OpenAI',
      'Cloud & DevOps · AWS, Azure, Docker, Kubernetes, Terraform',
      'Testing · JUnit, Mockito, ~85% coverage',
    ],
    targetAudience:
      'Backend / Full-Stack / Platform Engineering and Generative-AI roles',
    lastUpdated: 'Oct 2026',
    fileSize: '310 KB',
    type: 'sde',
    roleTitle: 'Software Engineer',
    name: 'Aditya Gambhir',
    location: 'Los Angeles, CA',
  },
] as const;

export const getResumeById = (id: string): ResumeData | undefined =>
  resumeData.find((resume) => resume.id === id);

export const getAllResumes = (): readonly ResumeData[] => resumeData;

export const getPrimaryResume = (): ResumeData => resumeData[0];
