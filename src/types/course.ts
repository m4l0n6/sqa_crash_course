export type DiagramId =
  | "error-fault-failure"
  | "mccall-tree"
  | "v-model"
  | "scrum-sprint"
  | "cost-of-bugs"
  | "test-process-io"
  | "defect-lifecycle"
  | "driver-stub"
  | "integration-tree"
  | "bva-domain"
  | "state-flight"
  | "cyclomatic-cfg"
  | "bug-lifecycle-tool"
  | "test-pyramid"

export type LessonBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "bullets"; title?: string; items: string[] }
  | { type: "callout"; variant: "info" | "warning" | "key"; title: string; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "code"; language: string; title?: string; code: string }
  | { type: "diagram"; diagramId: DiagramId; title: string }
  | { type: "checklist"; title: string; description: string; items: string[] }

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface RubricPoint {
  label: string
  keywords: string[]
}

export interface EssayPrompt {
  id: string
  topic?: string
  question: string
  hint: string
  minChars: number
  modelAnswer: string
  rubricPoints: RubricPoint[]
}

export interface Section {
  id: string
  chapterId: number
  code: string
  title: string
  slideRange: string
  durationMin: number
  objectives: string[]
  blocks: LessonBlock[]
  quizzes: QuizQuestion[]
  essay: EssayPrompt
  essays?: EssayPrompt[]
}

export interface ResolvedSection extends Omit<Section, "essay" | "essays"> {
  essays: EssayPrompt[]
}

export interface Chapter {
  id: number
  code: string
  title: string
  summary: string
  slideRange: string
  sections: Section[]
}

export interface ResolvedChapter extends Omit<Chapter, "sections"> {
  sections: ResolvedSection[]
}

export interface EssayAttempt {
  text: string
  submitted: boolean
  selfChecks: Record<number, boolean>
}

export interface SectionProgress {
  quizAnswers: Record<string, number>
  quizSubmitted: boolean
  quizPassed: boolean
  quizScore: number
  essayAttempts: Record<string, EssayAttempt>
  allEssaysSubmitted: boolean
  completed: boolean
  completedAt?: string
}

export interface CourseProgressState {
  currentSectionId: string
  sequentialMode: boolean
  sections: Record<string, SectionProgress>
}
