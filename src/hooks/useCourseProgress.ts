import { useCallback, useEffect, useMemo, useState } from "react"
import { ALL_SECTIONS, COURSE_CHAPTERS, getSectionById } from "@/data/course"
import type { CourseProgressState, EssayAttempt, SectionProgress } from "@/types/course"

const STORAGE_KEY = "sqa_crash_course_progress_v2"
const LEGACY_STORAGE_KEY = "sqa_crash_course_progress_v1"

export const EMPTY_ESSAY_ATTEMPT: EssayAttempt = {
  text: "",
  submitted: false,
  selfChecks: {},
}

export const EMPTY_SECTION_PROGRESS: SectionProgress = {
  quizAnswers: {},
  quizSubmitted: false,
  quizPassed: false,
  quizScore: 0,
  essayAttempts: {},
  allEssaysSubmitted: false,
  completed: false,
}

const DEFAULT_STATE: CourseProgressState = {
  currentSectionId: ALL_SECTIONS[0]?.id ?? "1.1",
  sequentialMode: true,
  sections: {},
}

function areAllEssaysSubmitted(sectionId: string, attempts: Record<string, EssayAttempt>): boolean {
  const sec = getSectionById(sectionId)
  if (!sec || sec.essays.length === 0) return true
  return sec.essays.every((e) => Boolean(attempts[e.id]?.submitted))
}

function loadState(): CourseProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CourseProgressState>
      return {
        currentSectionId: parsed.currentSectionId ?? DEFAULT_STATE.currentSectionId,
        sequentialMode: typeof parsed.sequentialMode === "boolean" ? parsed.sequentialMode : true,
        sections: parsed.sections ?? {},
      }
    }

    // Migrate v1 progress smoothly if present
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        currentSectionId?: string
        sequentialMode?: boolean
        sections?: Record<
          string,
          {
            quizAnswers?: Record<string, number>
            quizSubmitted?: boolean
            quizPassed?: boolean
            quizScore?: number
            essayText?: string
            essaySubmitted?: boolean
            essaySelfChecks?: Record<number, boolean>
            completed?: boolean
            completedAt?: string
          }
        >
      }
      const migrated: Record<string, SectionProgress> = {}
      Object.entries(legacy.sections ?? {}).forEach(([secId, old]) => {
        const sec = getSectionById(secId)
        const firstEssayId = sec?.essays[0]?.id
        const essayAttempts: Record<string, EssayAttempt> = {}
        if (firstEssayId && (old.essayText || old.essaySubmitted)) {
          essayAttempts[firstEssayId] = {
            text: old.essayText ?? "",
            submitted: Boolean(old.essaySubmitted),
            selfChecks: old.essaySelfChecks ?? {},
          }
        }
        const allSubmitted = areAllEssaysSubmitted(secId, essayAttempts)
        migrated[secId] = {
          quizAnswers: old.quizAnswers ?? {},
          quizSubmitted: Boolean(old.quizSubmitted),
          quizPassed: Boolean(old.quizPassed),
          quizScore: old.quizScore ?? 0,
          essayAttempts,
          allEssaysSubmitted: allSubmitted,
          completed: Boolean(old.completed),
          completedAt: old.completedAt,
        }
      })
      return {
        currentSectionId: legacy.currentSectionId ?? DEFAULT_STATE.currentSectionId,
        sequentialMode: typeof legacy.sequentialMode === "boolean" ? legacy.sequentialMode : true,
        sections: migrated,
      }
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_STATE
}

export function useCourseProgress() {
  const [state, setState] = useState<CourseProgressState>(loadState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore quota errors
    }
  }, [state])

  const getSectionProgress = useCallback(
    (sectionId: string): SectionProgress => {
      return state.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
    },
    [state.sections]
  )

  const isSectionUnlocked = useCallback(
    (sectionId: string): boolean => {
      if (!state.sequentialMode) return true
      const idx = ALL_SECTIONS.findIndex((s) => s.id === sectionId)
      if (idx <= 0) return true
      const prevId = ALL_SECTIONS[idx - 1].id
      return Boolean(state.sections[prevId]?.completed)
    },
    [state.sequentialMode, state.sections]
  )

  const setCurrentSection = useCallback((sectionId: string) => {
    setState((prev) => ({ ...prev, currentSectionId: sectionId }))
  }, [])

  const setSequentialMode = useCallback((sequentialMode: boolean) => {
    setState((prev) => ({ ...prev, sequentialMode }))
  }, [])

  const updateQuizAnswer = useCallback(
    (sectionId: string, questionId: string, optionIndex: number) => {
      setState((prev) => {
        const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
        return {
          ...prev,
          sections: {
            ...prev.sections,
            [sectionId]: {
              ...current,
              quizAnswers: {
                ...current.quizAnswers,
                [questionId]: optionIndex,
              },
            },
          },
        }
      })
    },
    []
  )

  const submitQuiz = useCallback((sectionId: string, correctCount: number, totalCount: number) => {
    const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100
    const passed = score >= 65
    setState((prev) => {
      const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
      const allSubmitted = areAllEssaysSubmitted(sectionId, current.essayAttempts)
      const completed = passed && allSubmitted
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...current,
            quizSubmitted: true,
            quizPassed: passed,
            quizScore: score,
            allEssaysSubmitted: allSubmitted,
            completed: current.completed || completed,
            completedAt:
              completed && !current.completedAt ? new Date().toISOString() : current.completedAt,
          },
        },
      }
    })
  }, [])

  const resetQuiz = useCallback((sectionId: string) => {
    setState((prev) => {
      const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...current,
            quizAnswers: {},
            quizSubmitted: false,
            quizPassed: false,
            quizScore: 0,
          },
        },
      }
    })
  }, [])

  const updateEssayText = useCallback((sectionId: string, essayId: string, text: string) => {
    setState((prev) => {
      const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
      const existing = current.essayAttempts[essayId] ?? EMPTY_ESSAY_ATTEMPT
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...current,
            essayAttempts: {
              ...current.essayAttempts,
              [essayId]: {
                ...existing,
                text,
              },
            },
          },
        },
      }
    })
  }, [])

  const submitEssay = useCallback((sectionId: string, essayId: string) => {
    setState((prev) => {
      const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
      const existing = current.essayAttempts[essayId] ?? EMPTY_ESSAY_ATTEMPT
      const nextAttempts: Record<string, EssayAttempt> = {
        ...current.essayAttempts,
        [essayId]: {
          ...existing,
          submitted: true,
        },
      }
      const allSubmitted = areAllEssaysSubmitted(sectionId, nextAttempts)
      const completed = current.quizPassed && allSubmitted
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...current,
            essayAttempts: nextAttempts,
            allEssaysSubmitted: allSubmitted,
            completed: current.completed || completed,
            completedAt:
              completed && !current.completedAt ? new Date().toISOString() : current.completedAt,
          },
        },
      }
    })
  }, [])

  const toggleEssaySelfCheck = useCallback(
    (sectionId: string, essayId: string, rubricIdx: number, checked: boolean) => {
      setState((prev) => {
        const current = prev.sections[sectionId] ?? EMPTY_SECTION_PROGRESS
        const existing = current.essayAttempts[essayId] ?? EMPTY_ESSAY_ATTEMPT
        return {
          ...prev,
          sections: {
            ...prev.sections,
            [sectionId]: {
              ...current,
              essayAttempts: {
                ...current.essayAttempts,
                [essayId]: {
                  ...existing,
                  selfChecks: {
                    ...existing.selfChecks,
                    [rubricIdx]: checked,
                  },
                },
              },
            },
          },
        }
      })
    },
    []
  )

  const resetAllProgress = useCallback(() => {
    setState({ ...DEFAULT_STATE })
  }, [])

  const stats = useMemo(() => {
    const totalSections = ALL_SECTIONS.length
    const completedSections = ALL_SECTIONS.filter((s) => state.sections[s.id]?.completed).length
    const passedQuizzes = ALL_SECTIONS.filter((s) => state.sections[s.id]?.quizPassed).length
    const submittedEssays = ALL_SECTIONS.reduce((acc, s) => {
      const attempts = state.sections[s.id]?.essayAttempts ?? {}
      return acc + s.essays.filter((e) => attempts[e.id]?.submitted).length
    }, 0)
    const percent = totalSections > 0 ? Math.round((completedSections / totalSections) * 100) : 0

    const chapterStats = COURSE_CHAPTERS.map((ch) => {
      const done = ch.sections.filter((s) => state.sections[s.id]?.completed).length
      return {
        chapterId: ch.id,
        done,
        total: ch.sections.length,
        percent: Math.round((done / ch.sections.length) * 100),
      }
    })

    const nextIncomplete =
      ALL_SECTIONS.find((s) => !state.sections[s.id]?.completed) ?? ALL_SECTIONS[0]

    return {
      totalSections,
      completedSections,
      passedQuizzes,
      submittedEssays,
      percent,
      chapterStats,
      nextIncompleteId: nextIncomplete.id,
    }
  }, [state.sections])

  return {
    state,
    stats,
    getSectionProgress,
    isSectionUnlocked,
    setCurrentSection,
    setSequentialMode,
    updateQuizAnswer,
    submitQuiz,
    resetQuiz,
    updateEssayText,
    submitEssay,
    toggleEssaySelfCheck,
    resetAllProgress,
  }
}
