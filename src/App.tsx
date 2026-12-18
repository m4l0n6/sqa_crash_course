import { useEffect, useState } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { useGamification } from "@/hooks/useGamification"
import { CourseOverview } from "@/components/landing/CourseOverview"
import { StudyWorkspace } from "@/components/workspace/StudyWorkspace"
import { TextbookViewer } from "@/components/textbook/TextbookViewer"
import { ExamArena } from "@/components/arena/ExamArena"

const THEME_STORAGE_KEY = "sqa_crash_course_theme_v1"

export function App() {
  const [view, setView] = useState<"overview" | "study" | "textbook" | "arena">("overview")
  const [textbookSlide, setTextbookSlide] = useState<number>(1)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === "light") return false
      if (saved === "dark") return true
    } catch {
      // ignore
    }
    return true // Default: dealt tasteskill forest-pale-lime dark palette
  })

  const {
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
  } = useCourseProgress()

  const {
    gState,
    rank,
    rankProgressPercent,
    badges,
    awardXp,
    recordBlitzResult,
    markFlashcardMastered,
    unmarkFlashcardMastered,
    markChallengeSolved,
    markSchoolQuestionSolved,
    recordMockExamScore,
    toggleDailyTask,
  } = useGamification()

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#071121" : "#14366b")
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light")
    } catch {
      // ignore
    }
  }, [isDark])

  const handleStartLearning = (sectionId?: string) => {
    if (sectionId && isSectionUnlocked(sectionId)) {
      setCurrentSection(sectionId)
    }
    setView("study")
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const handleOpenTextbook = (slide = 1) => {
    setTextbookSlide(slide)
    setView("textbook")
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const handleOpenArena = () => {
    setView("arena")
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const handleSubmitQuizWithXp = (sectionId: string, correctCount: number, totalCount: number) => {
    submitQuiz(sectionId, correctCount, totalCount)
    const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0
    if (percent >= 65) {
      awardXp(30, true)
    }
  }

  const handleSubmitEssayWithXp = (sectionId: string, essayId: string) => {
    submitEssay(sectionId, essayId)
    awardXp(20, false)
  }

  return (
    <TooltipProvider delayDuration={200}>
      {view === "overview" ? (
        <CourseOverview
          progressState={state}
          stats={stats}
          isSectionUnlocked={isSectionUnlocked}
          xp={gState.xp}
          rankTitle={rank.title}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onStartLearning={handleStartLearning}
          onOpenTextbook={handleOpenTextbook}
          onOpenArena={handleOpenArena}
        />
      ) : view === "arena" ? (
        <ExamArena
          gState={gState}
          rank={rank}
          rankProgressPercent={rankProgressPercent}
          badges={badges}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onBackHome={() => {
            setView("overview")
            window.scrollTo({ top: 0, behavior: "auto" })
          }}
          onOpenStudy={(sectionId) => {
            if (sectionId) {
              setSequentialMode(false)
              setCurrentSection(sectionId)
            }
            setView("study")
            window.scrollTo({ top: 0, behavior: "auto" })
          }}
          onOpenTextbook={handleOpenTextbook}
          onRecordBlitzResult={recordBlitzResult}
          onMarkFlashcard={markFlashcardMastered}
          onUnmarkFlashcard={unmarkFlashcardMastered}
          onSolveChallenge={markChallengeSolved}
          onSolveSchoolQ={markSchoolQuestionSolved}
          onRecordMockExam={recordMockExamScore}
          onToggleDailyTask={toggleDailyTask}
        />
      ) : view === "textbook" ? (
        <TextbookViewer
          initialSlide={textbookSlide}
          progressState={state}
          isSectionUnlocked={isSectionUnlocked}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onBackHome={() => {
            setView("overview")
            window.scrollTo({ top: 0, behavior: "auto" })
          }}
          onOpenLesson={handleStartLearning}
        />
      ) : (
        <StudyWorkspace
          progressState={state}
          stats={stats}
          getSectionProgress={getSectionProgress}
          isSectionUnlocked={isSectionUnlocked}
          xp={gState.xp}
          rankLevel={rank.level}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onSelectSection={setCurrentSection}
          onToggleSequentialMode={setSequentialMode}
          onSelectQuizOption={updateQuizAnswer}
          onSubmitQuiz={handleSubmitQuizWithXp}
          onResetQuiz={resetQuiz}
          onChangeEssay={updateEssayText}
          onSubmitEssay={handleSubmitEssayWithXp}
          onToggleSelfCheck={toggleEssaySelfCheck}
          onResetAllProgress={resetAllProgress}
          onOpenTextbook={handleOpenTextbook}
          onOpenArena={handleOpenArena}
          onBackHome={() => {
            setView("overview")
            window.scrollTo({ top: 0, behavior: "auto" })
          }}
        />
      )}
    </TooltipProvider>
  )
}

export default App
