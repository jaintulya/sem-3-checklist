export type SubjectId =
  | 'dld'
  | 'dbms'
  | 'nextjs'
  | 'dsa'
  | 'aptitude'
  | 'react-native';

export type ThemeId = 'paper' | 'dark' | 'sepia' | 'midnight';

export interface StudyGuide {
  /** Intuitive plain-English explanation of the underlying concept (strictly separate from the exam answer) */
  concept: string;
  /** Short mnemonic, formula anchor, or recall cue for rapid pre-exam memorization */
  memoryTrick: string;
  /** Related exam variations / follow-up questions a professor can ask, each with a concise angle */
  relatedQuestions: string[];
}

export interface McqItem {
  id: string;
  number: number;
  topic?: string;
  question: string;
  options: { label: string; text: string }[];
  correctIndex?: number; // 0-based index into options; undefined if unverified
  explanation?: string;
  memoryTip?: string;
  image?: string;
  imageCaption?: string;
}

export interface TheoryQuestion {
  id: string;
  number: number;
  marks: 3 | 6;
  topic: string;
  question: string;
  /** Pure mark-calibrated exam answer (no conversational explanation mixed inside) */
  answer: string;
  /** Separate conceptual explanation, memory trick, and related exam variations */
  studyGuide?: StudyGuide;
}

export interface SamplePaperSubQuestion {
  id: string;
  label: string; // e.g., "Q.2 (a)" or "Q.3 (c) [OR]"
  marks: number;
  question: string;
  /** Pure mark-calibrated exam answer */
  answer: string;
  /** Separate conceptual explanation, memory trick, and related exam variations */
  studyGuide?: StudyGuide;
  isOrOption?: boolean;
}

export interface SamplePaperSection {
  title: string;
  subtitle?: string;
  mcqs?: McqItem[];
  questions?: SamplePaperSubQuestion[];
}

export interface SamplePaper {
  id: string;
  title: string;
  totalMarks: number;
  subtitle?: string;
  instructions: string[];
  sections: SamplePaperSection[];
}

export interface AptitudeSection {
  id: string;
  title: string;
  image?: string;
  imageCaption?: string;
  tableMarkdown?: string;
  questions: McqItem[];
}

export interface AptitudeSet {
  id: string;
  title: string;
  subtitle: string;
  isOfficialEndSem?: boolean;
  sections: AptitudeSection[];
}

export interface SubjectMeta {
  id: SubjectId;
  shortName: string;
  name: string;
  paperCode: string;
  examDate: string; // YYYY-MM-DD
  examDateDisplay: string;
  examTime: string;
  accentColor: string;
  description: string;
}

export interface SubjectData {
  id: SubjectId;
  mcqs: McqItem[];
  threeMarks: TheoryQuestion[];
  sixMarks: TheoryQuestion[];
  samplePapers: SamplePaper[];
  aptitudeSets?: AptitudeSet[];
  syllabusMarkdown?: string;
}
