import { useCallback, useEffect, useMemo, useState } from "react"
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Heart,
  Home,
  Layers,
  Moon,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react"
import { ALL_SECTIONS } from "@/data/course"
import {
  EXAM_FLASHCARDS,
  MOCK_EXAM_ESSAYS,
  MOCK_EXAM_MCQS,
  PRACTICE_CHALLENGES,
  SSCHOOL_EXAM_DRILLS,
  TODAY_STUDY_SPRINTS,
} from "@/data/examArenaData"
import type { AchievementBadge, GamificationState, QaRank } from "@/hooks/useGamification"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface ExamArenaProps {
  gState: GamificationState
  rank: QaRank
  rankProgressPercent: number
  badges: AchievementBadge[]
  isDark: boolean
  onToggleTheme: () => void
  onBackHome: () => void
  onOpenStudy: (sectionId?: string) => void
  onOpenTextbook: (slide?: number) => void
  onRecordBlitzResult: (score: number, maxCombo: number, earnedXp: number) => void
  onMarkFlashcard: (cardId: string) => void
  onUnmarkFlashcard: (cardId: string) => void
  onSolveChallenge: (challengeId: string, xpReward: number) => void
  onSolveSchoolQ: (qId: string, xpReward: number) => void
  onRecordMockExam: (percent: number) => void
  onToggleDailyTask: (taskId: string) => void
}

interface BlitzItem {
  id: string
  chapterId: number
  sectionCode: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

function normalizeText(value: string): string {
  return value.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim()
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

export function ExamArena({
  gState,
  rank,
  rankProgressPercent,
  badges,
  isDark,
  onToggleTheme,
  onBackHome,
  onOpenStudy,
  onOpenTextbook,
  onRecordBlitzResult,
  onMarkFlashcard,
  onUnmarkFlashcard,
  onSolveChallenge,
  onSolveSchoolQ,
  onRecordMockExam,
  onToggleDailyTask,
}: ExamArenaProps) {
  const [activeTab, setActiveTab] = useState<string>("blitz")
  const [planOpen, setPlanOpen] = useState<boolean>(true)

  // ==================== 1. SPEED BLITZ STATE ====================
  const allBlitzPool = useMemo<BlitzItem[]>(() => {
    return ALL_SECTIONS.flatMap((sec) =>
      sec.quizzes.map((q) => ({
        id: q.id,
        chapterId: sec.chapterId,
        sectionCode: sec.code,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      }))
    )
  }, [])

  const [blitzScope, setBlitzScope] = useState<"all" | "ch1-4" | "ch5-6" | "ch7-8">("all")
  const [blitzPhase, setBlitzPhase] = useState<"idle" | "playing" | "finished">("idle")
  const [blitzDeck, setBlitzDeck] = useState<BlitzItem[]>([])
  const [blitzIdx, setBlitzIdx] = useState<number>(0)
  const [blitzHearts, setBlitzHearts] = useState<number>(3)
  const [blitzCombo, setBlitzCombo] = useState<number>(0)
  const [blitzMaxCombo, setBlitzMaxCombo] = useState<number>(0)
  const [blitzScore, setBlitzScore] = useState<number>(0)
  const [blitzXpEarned, setBlitzXpEarned] = useState<number>(0)
  const [blitzSecondsLeft, setBlitzSecondsLeft] = useState<number>(20)
  const [blitzPicked, setBlitzPicked] = useState<number | null>(null)
  const [blitzTimedOut, setBlitzTimedOut] = useState<boolean>(false)
  const [blitzEliminated, setBlitzEliminated] = useState<number[]>([])
  const [blitzFiftyLeft, setBlitzFiftyLeft] = useState<number>(2)
  const [blitzWrongItems, setBlitzWrongItems] = useState<BlitzItem[]>([])

  const startBlitz = useCallback(
    (customDeck?: BlitzItem[]) => {
      const filtered =
        customDeck ??
        allBlitzPool.filter((item) => {
          if (blitzScope === "ch1-4") return item.chapterId >= 1 && item.chapterId <= 4
          if (blitzScope === "ch5-6") return item.chapterId === 5 || item.chapterId === 6
          if (blitzScope === "ch7-8") return item.chapterId === 7 || item.chapterId === 8
          return true
        })
      const deck = shuffleArray(filtered).slice(0, Math.min(12, filtered.length))
      setBlitzDeck(deck)
      setBlitzIdx(0)
      setBlitzHearts(3)
      setBlitzCombo(0)
      setBlitzMaxCombo(0)
      setBlitzScore(0)
      setBlitzXpEarned(0)
      setBlitzSecondsLeft(20)
      setBlitzPicked(null)
      setBlitzTimedOut(false)
      setBlitzEliminated([])
      setBlitzFiftyLeft(2)
      setBlitzWrongItems([])
      setBlitzPhase("playing")
    },
    [allBlitzPool, blitzScope]
  )

  const currentBlitz = blitzDeck[blitzIdx]

  useEffect(() => {
    if (blitzPhase !== "playing" || blitzPicked !== null || blitzTimedOut || !currentBlitz) return
    const timer = window.setInterval(() => {
      setBlitzSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setBlitzTimedOut(true)
          setBlitzCombo(0)
          setBlitzHearts((h) => Math.max(0, h - 1))
          setBlitzWrongItems((w) => [...w, currentBlitz])
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [blitzPhase, blitzPicked, blitzTimedOut, currentBlitz])

  const handleBlitzAnswer = (optIdx: number) => {
    if (!currentBlitz || blitzPicked !== null || blitzTimedOut) return
    setBlitzPicked(optIdx)
    const isCorrect = optIdx === currentBlitz.correctIndex
    if (isCorrect) {
      const nextCombo = blitzCombo + 1
      const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : nextCombo >= 2 ? 1.5 : 1
      const gained = Math.round(15 * mult)
      setBlitzCombo(nextCombo)
      setBlitzMaxCombo((m) => Math.max(m, nextCombo))
      setBlitzScore((s) => s + 1)
      setBlitzXpEarned((x) => x + gained)
    } else {
      setBlitzCombo(0)
      setBlitzHearts((h) => Math.max(0, h - 1))
      setBlitzWrongItems((w) => [...w, currentBlitz])
    }
  }

  const handleUseFifty = () => {
    if (!currentBlitz || blitzFiftyLeft <= 0 || blitzPicked !== null || blitzTimedOut) return
    const wrongs = currentBlitz.options
      .map((_, i) => i)
      .filter((i) => i !== currentBlitz.correctIndex)
    const toEliminate = shuffleArray(wrongs).slice(0, 2)
    setBlitzEliminated(toEliminate)
    setBlitzFiftyLeft((n) => n - 1)
  }

  const handleNextBlitz = () => {
    const outOfHearts = blitzHearts <= 0
    const isLast = blitzIdx >= blitzDeck.length - 1
    if (outOfHearts || isLast) {
      setBlitzPhase("finished")
      onRecordBlitzResult(blitzScore, blitzMaxCombo, blitzXpEarned)
      return
    }
    setBlitzIdx((i) => i + 1)
    setBlitzPicked(null)
    setBlitzTimedOut(false)
    setBlitzEliminated([])
    setBlitzSecondsLeft(20)
  }

  // ==================== 2. FLASHCARDS STATE ====================
  const [fcFilter, setFcFilter] = useState<string>("all")
  const [fcQueue, setFcQueue] = useState<string[]>(() => EXAM_FLASHCARDS.map((c) => c.id))
  const [fcFlipped, setFcFlipped] = useState<boolean>(false)

  useEffect(() => {
    const filtered =
      fcFilter === "all"
        ? EXAM_FLASHCARDS
        : EXAM_FLASHCARDS.filter((c) => c.category === fcFilter)
    setFcQueue(filtered.map((c) => c.id))
    setFcFlipped(false)
  }, [fcFilter])

  const currentFlashcard = useMemo(
    () => EXAM_FLASHCARDS.find((c) => c.id === fcQueue[0]) ?? EXAM_FLASHCARDS[0],
    [fcQueue]
  )

  const handleFlashcardAction = (mastered: boolean) => {
    if (!currentFlashcard) return
    if (mastered) {
      onMarkFlashcard(currentFlashcard.id)
    } else {
      onUnmarkFlashcard(currentFlashcard.id)
    }
    setFcQueue((prev) => {
      if (prev.length <= 1) return prev
      const [first, ...rest] = prev
      return mastered ? [...rest, first] : [...rest.slice(0, 2), first, ...rest.slice(2)]
    })
    setFcFlipped(false)
  }

  // ==================== 3. APPLIED CHALLENGES (4,5Đ) STATE ====================
  const [challengeFilter, setChallengeFilter] = useState<string>("all")
  const [challengeSelections, setChallengeSelections] = useState<Record<string, number>>({})
  const [challengeChecked, setChallengeChecked] = useState<Record<string, boolean>>({})

  const visibleChallenges = useMemo(() => {
    if (challengeFilter === "all") return PRACTICE_CHALLENGES
    return PRACTICE_CHALLENGES.filter((c) => c.examSection === challengeFilter)
  }, [challengeFilter])

  // ==================== 4. S-SCHOOL DRILLS (0,8Đ) STATE ====================
  const [schoolInputs, setSchoolInputs] = useState<Record<string, string>>({})
  const [schoolChecked, setSchoolChecked] = useState<Record<string, boolean>>({})

  // ==================== 5. MOCK EXAM 75 MIN (8,0Đ) STATE ====================
  const [mockStarted, setMockStarted] = useState<boolean>(false)
  const [mockSubmitted, setMockSubmitted] = useState<boolean>(false)
  const [mockSecondsLeft, setMockSecondsLeft] = useState<number>(75 * 60)
  const [mockMcqAnswers, setMockMcqAnswers] = useState<Record<string, number>>({})
  const [mockEssayAnswers, setMockEssayAnswers] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!mockStarted || mockSubmitted) return
    const timer = window.setInterval(() => {
      setMockSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setMockSubmitted(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [mockStarted, mockSubmitted])

  const mockSummary = useMemo(() => {
    const mcqCorrect = MOCK_EXAM_MCQS.reduce(
      (acc, q) => acc + (mockMcqAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    )
    const mcqPoints = (mcqCorrect / MOCK_EXAM_MCQS.length) * 2.0

    let essayPoints = 0
    const essayDetails = MOCK_EXAM_ESSAYS.map((e) => {
      const norm = normalizeText(mockEssayAnswers[e.id] ?? "")
      const hits = e.keywords.filter((kw) => norm.includes(normalizeText(kw)))
      const ratio = e.keywords.length > 0 ? Math.min(1, hits.length / Math.max(1, Math.ceil(e.keywords.length * 0.65))) : 0
      const pts = Number((ratio * e.points).toFixed(2))
      essayPoints += pts
      return { id: e.id, hits: hits.length, totalKw: e.keywords.length, pts }
    })

    const totalPoints = Number((mcqPoints + essayPoints).toFixed(2))
    const percent = Math.round((totalPoints / 8.0) * 100)
    return { mcqCorrect, mcqPoints: Number(mcqPoints.toFixed(2)), essayPoints: Number(essayPoints.toFixed(2)), totalPoints, percent, essayDetails }
  }, [mockMcqAnswers, mockEssayAnswers])

  const handleSubmitMockExam = () => {
    setMockSubmitted(true)
    onRecordMockExam(mockSummary.percent)
  }

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length
  const completedDailyCount = TODAY_STUDY_SPRINTS.filter((s) => gState.dailyChecklist[s.id]).length

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Sticky Arena Header */}
      <header className="sticky top-0 z-20 h-14 sm:h-16 bg-background border-b border-border px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Button variant="outline" size="sm" onClick={onBackHome} className="h-9 gap-1.5 text-xs sqa-btn-press">
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tổng quan</span>
          </Button>
          <Separator orientation="vertical" className="h-5 hidden sm:block" />
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-7 w-7 rounded-sm bg-primary text-primary-foreground flex items-center justify-center shrink-0">
              <Zap className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold truncate">
                Đấu trường Ôn thi Cuối kỳ (8,0đ + 0,8đ S-School)
              </p>
              <p className="text-[11px] font-mono text-muted-foreground hidden md:block">
                Lv.{rank.level} {rank.title} · {gState.xp} XP · Best Combo 🔥 {gState.bestStreak}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenStudy("8.1")}
            className="h-9 gap-1.5 text-xs sqa-btn-press hidden md:inline-flex"
          >
            <BookOpen className="h-3.5 w-3.5 text-primary" />
            <span>Học Chương 8</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenTextbook(1)}
            className="h-9 gap-1.5 text-xs sqa-btn-press hidden sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-primary" />
            <span>Giáo trình PDF</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={onToggleTheme}
            aria-label={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
            className="h-9 w-9 sqa-btn-press"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      <main className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
        {/* Gamification HUD + XP Bar + Trophy Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Card className="lg:col-span-5 border-border bg-card">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-sm bg-primary/15 text-primary flex items-center justify-center font-mono font-bold text-sm">
                    L{rank.level}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{rank.title}</p>
                    <p className="text-xs font-mono text-muted-foreground">
                      {gState.xp} / {rank.nextXp} XP tới cấp tiếp theo
                    </p>
                  </div>
                </div>
                <Badge className="bg-primary text-primary-foreground font-mono text-xs gap-1">
                  <Flame className="h-3.5 w-3.5" /> Best ×{gState.bestStreak}
                </Badge>
              </div>
              <Progress value={rankProgressPercent} className="h-2" />
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-sm border border-border bg-background/60 p-2">
                  <p className="font-mono text-sm font-semibold text-primary">
                    {gState.masteredFlashcards.length}/{EXAM_FLASHCARDS.length}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Flashcard thuộc</p>
                </div>
                <div className="rounded-sm border border-border bg-background/60 p-2">
                  <p className="font-mono text-sm font-semibold text-primary">
                    {gState.solvedChallenges.length}/{PRACTICE_CHALLENGES.length}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Bài 4,5đ đã giải</p>
                </div>
                <div className="rounded-sm border border-border bg-background/60 p-2">
                  <p className="font-mono text-sm font-semibold text-primary">
                    {gState.solvedSchoolQs.length}/{SSCHOOL_EXAM_DRILLS.length}
                  </p>
                  <p className="text-[11px] text-muted-foreground">S-School 0,8đ</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7 border-border bg-card">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-primary font-semibold flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5" /> Huy hiệu Chinh phục Đề thi ({unlockedBadgesCount}/{badges.length})
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  Kỷ lục Blitz: {gState.blitzHighScore}/12 · Thi thử: {gState.mockExamBestPercent}%
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`rounded-sm border p-2.5 transition-colors ${
                      b.unlocked
                        ? "border-primary/50 bg-primary/10"
                        : "border-border bg-muted/25 opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Award
                        className={`h-3.5 w-3.5 shrink-0 ${
                          b.unlocked ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                      <span className="text-xs font-semibold truncate">{b.title}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug mt-1 line-clamp-2">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Collapsible Today Study Sprint Plan */}
        <Collapsible open={planOpen} onOpenChange={setPlanOpen}>
          <Card className="border-border bg-secondary/25">
            <CardHeader className="py-3.5 px-4 sm:px-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <CardTitle className="text-sm sm:text-base">
                    Lộ trình Ôn thi Cấp tốc trong Hôm nay ({completedDailyCount}/{TODAY_STUDY_SPRINTS.length} chặng)
                  </CardTitle>
                </div>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-7 text-xs">
                    {planOpen ? "Thu gọn" : "Mở lộ trình"}
                  </Button>
                </CollapsibleTrigger>
              </div>
            </CardHeader>
            <CollapsibleContent>
              <CardContent className="pt-0 pb-4 px-4 sm:px-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {TODAY_STUDY_SPRINTS.map((sprint) => {
                    const checked = Boolean(gState.dailyChecklist[sprint.id])
                    return (
                      <div
                        key={sprint.id}
                        className={`rounded-sm border p-3 flex flex-col justify-between gap-2.5 bg-card ${
                          checked ? "border-primary/50 bg-primary/8" : "border-border"
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <Checkbox
                                checked={checked}
                                onCheckedChange={() => onToggleDailyTask(sprint.id)}
                              />
                              <span className="font-mono text-[11px] font-semibold text-primary">
                                {sprint.phase} · ~{sprint.durationMin}p
                              </span>
                            </label>
                            <Badge variant="secondary" className="font-mono text-[10px]">
                              {sprint.pointsTarget}
                            </Badge>
                          </div>
                          <p className={`text-xs font-semibold leading-snug ${checked ? "line-through text-muted-foreground" : "text-foreground"}`}>
                            {sprint.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            {sprint.detail}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setActiveTab(sprint.actionTab)}
                          className="w-full h-7 text-[11px] sqa-btn-press"
                        >
                          Vào chặng này →
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Main 5-Mode Gamified Exam Arena Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 p-1 bg-muted/60">
            <TabsTrigger value="blitz" className="flex-1 min-w-[130px] text-xs gap-1.5 py-2">
              <Zap className="h-3.5 w-3.5" /> Speed Blitz (8 Ch.)
            </TabsTrigger>
            <TabsTrigger value="flashcards" className="flex-1 min-w-[130px] text-xs gap-1.5 py-2">
              <Layers className="h-3.5 w-3.5" /> Flashcard ({gState.masteredFlashcards.length}/{EXAM_FLASHCARDS.length})
            </TabsTrigger>
            <TabsTrigger value="challenges" className="flex-1 min-w-[140px] text-xs gap-1.5 py-2">
              <Target className="h-3.5 w-3.5" /> Thực chiến 4,5đ
            </TabsTrigger>
            <TabsTrigger value="sschool" className="flex-1 min-w-[140px] text-xs gap-1.5 py-2">
              <ShieldCheck className="h-3.5 w-3.5" /> Phiếu S-School (0,8đ)
            </TabsTrigger>
            <TabsTrigger value="mock" className="flex-1 min-w-[140px] text-xs gap-1.5 py-2">
              <Timer className="h-3.5 w-3.5" /> Đề thi thử 75p (8,0đ)
            </TabsTrigger>
          </TabsList>

          {/* ==================== TAB 1: SPEED BLITZ ==================== */}
          <TabsContent value="blitz" className="space-y-4">
            {blitzPhase === "idle" && (
              <Card className="border-border bg-card">
                <CardHeader>
                  <Badge variant="outline" className="w-fit font-mono text-[11px] border-primary/40 text-primary">
                    CÂU 1 LÝ THUYẾT TỔNG HỢP (3,5 ĐIỂM) · 8 CHƯƠNG
                  </Badge>
                  <CardTitle className="text-xl mt-1">⚡ Speed Blitz — Phản xạ Lý thuyết 20 giây/câu</CardTitle>
                  <CardDescription>
                    Mỗi lượt gồm 12 câu ngẫu nhiên rút từ toàn bộ ngân hàng 8 chương. Có 3 Trái tim (❤️❤️❤️),
                    hệ số nhân Combo lên tới ×3 XP và 2 lần trợ giúp 50/50!
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-mono uppercase text-muted-foreground">Chọn phạm vi luyện tập</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { id: "all", label: "Tất cả 8 chương", desc: "Đầy đủ đề cuối kỳ" },
                        { id: "ch1-4", label: "Chương 1–4", desc: "Tổng quan, SDLC, Review, Quy trình" },
                        { id: "ch5-6", label: "Chương 5–6", desc: "Hộp đen & Hộp trắng" },
                        { id: "ch7-8", label: "Chương 7–8", desc: "Công cụ SQA, ISO, CMMI, ISTQB" },
                      ].map((sc) => (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setBlitzScope(sc.id as typeof blitzScope)}
                          className={`text-left rounded-sm border p-3 transition-colors ${
                            blitzScope === sc.id
                              ? "border-primary bg-primary/12"
                              : "border-border hover:border-primary/40"
                          }`}
                        >
                          <p className="text-xs font-semibold text-foreground">{sc.label}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{sc.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <Button size="lg" onClick={() => startBlitz()} className="gap-2 sqa-btn-press">
                    <Play className="h-4 w-4" /> Bắt đầu lượt Speed Blitz
                  </Button>
                </CardContent>
              </Card>
            )}

            {blitzPhase === "playing" && currentBlitz && (
              <Card className="border-border bg-card">
                <CardHeader className="space-y-3 pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary text-primary-foreground font-mono text-xs">
                        Câu {blitzIdx + 1} / {blitzDeck.length}
                      </Badge>
                      <Badge variant="secondary" className="font-mono text-xs">
                        Mục {currentBlitz.sectionCode}
                      </Badge>
                      <Badge variant="outline" className="font-mono text-xs gap-1">
                        <Flame className="h-3.5 w-3.5 text-primary" /> Combo ×{blitzCombo}
                      </Badge>
                      <Badge variant="outline" className="font-mono text-xs">
                        +{blitzXpEarned} XP
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1" aria-label={`Còn ${blitzHearts} trái tim`}>
                        {[0, 1, 2].map((i) => (
                          <Heart
                            key={i}
                            className={`h-4 w-4 ${
                              i < blitzHearts ? "fill-destructive text-destructive" : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={blitzFiftyLeft <= 0 || blitzPicked !== null || blitzTimedOut || blitzEliminated.length > 0}
                        onClick={handleUseFifty}
                        className="h-7 text-xs font-mono"
                      >
                        50/50 ({blitzFiftyLeft})
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-muted-foreground">Thời gian trả lời</span>
                      <span className={blitzSecondsLeft <= 5 ? "text-destructive font-bold" : "text-primary"}>
                        {blitzSecondsLeft}s
                      </span>
                    </div>
                    <Progress value={(blitzSecondsLeft / 20) * 100} className="h-1.5" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-base sm:text-lg font-semibold leading-relaxed text-foreground">
                    {currentBlitz.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {currentBlitz.options.map((opt, idx) => {
                      const isEliminated = blitzEliminated.includes(idx)
                      const isAnswered = blitzPicked !== null || blitzTimedOut
                      const isCorrectOpt = idx === currentBlitz.correctIndex
                      const isPicked = blitzPicked === idx

                      let style = "border-border bg-background/60 hover:border-primary/60"
                      if (isAnswered) {
                        if (isCorrectOpt) style = "border-primary bg-primary/15 text-foreground font-medium"
                        else if (isPicked) style = "border-destructive bg-destructive/12 text-foreground"
                        else style = "border-border opacity-55"
                      } else if (isEliminated) {
                        style = "border-border/40 opacity-30 line-through cursor-not-allowed"
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isEliminated || isAnswered}
                          onClick={() => handleBlitzAnswer(idx)}
                          className={`text-left rounded-md border px-4 py-3 text-sm transition-all flex items-start gap-3 ${style}`}
                        >
                          <span className="font-mono text-xs font-semibold text-primary mt-0.5">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="leading-snug flex-1">{opt}</span>
                          {isAnswered && isCorrectOpt && (
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isPicked && !isCorrectOpt && (
                            <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  {(blitzPicked !== null || blitzTimedOut) && (
                    <div className="space-y-3 pt-1">
                      <Alert className={blitzPicked === currentBlitz.correctIndex ? "border-primary/50 bg-primary/10" : "border-destructive/50 bg-destructive/10"}>
                        <AlertTitle className="text-sm font-semibold">
                          {blitzTimedOut
                            ? "Hết giờ! (-1 Trái tim)"
                            : blitzPicked === currentBlitz.correctIndex
                            ? `Chính xác! Chuỗi Combo ×${blitzCombo}`
                            : "Chưa đúng! (-1 Trái tim — đã lưu vào danh sách ôn lại)"}
                        </AlertTitle>
                        <AlertDescription className="text-xs sm:text-sm mt-1">
                          {currentBlitz.explanation}
                        </AlertDescription>
                      </Alert>
                      <Button onClick={handleNextBlitz} className="w-full sm:w-auto sqa-btn-press">
                        {blitzHearts <= 0 || blitzIdx >= blitzDeck.length - 1
                          ? "Xem kết quả lượt đấu"
                          : "Câu tiếp theo →"}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {blitzPhase === "finished" && (
              <Card className="border-primary/40 bg-card">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" /> Tổng kết lượt Speed Blitz
                  </CardTitle>
                  <CardDescription>
                    Toàn bộ điểm XP đã được cộng vào cấp bậc QA của bạn.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-sm border border-border p-3 bg-secondary/30">
                      <p className="font-mono text-2xl font-bold text-primary">
                        {blitzScore}/{blitzDeck.length}
                      </p>
                      <p className="text-xs text-muted-foreground">Số câu đúng</p>
                    </div>
                    <div className="rounded-sm border border-border p-3 bg-secondary/30">
                      <p className="font-mono text-2xl font-bold text-primary">🔥 {blitzMaxCombo}</p>
                      <p className="text-xs text-muted-foreground">Combo cao nhất</p>
                    </div>
                    <div className="rounded-sm border border-border p-3 bg-secondary/30">
                      <p className="font-mono text-2xl font-bold text-primary">+{blitzXpEarned}</p>
                      <p className="text-xs text-muted-foreground">XP nhận được</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button onClick={() => startBlitz()} className="gap-1.5 sqa-btn-press">
                      <RotateCcw className="h-4 w-4" /> Chơi lượt mới
                    </Button>
                    {blitzWrongItems.length > 0 && (
                      <Button
                        variant="outline"
                        onClick={() => startBlitz(blitzWrongItems)}
                        className="gap-1.5 sqa-btn-press"
                      >
                        <Sparkles className="h-4 w-4 text-primary" /> Ôn lại {blitzWrongItems.length} câu vừa sai
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* ==================== TAB 2: FLASHCARDS ==================== */}
          <TabsContent value="flashcards" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {["all", "Phân biệt", "Công thức", "Quy trình", "S-School"].map((cat) => (
                  <Button
                    key={cat}
                    variant={fcFilter === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFcFilter(cat)}
                    className="h-8 text-xs"
                  >
                    {cat === "all" ? `Tất cả (${EXAM_FLASHCARDS.length})` : cat}
                  </Button>
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Đã thuộc: <strong className="text-primary">{gState.masteredFlashcards.length}/{EXAM_FLASHCARDS.length}</strong> thẻ
              </span>
            </div>

            {currentFlashcard && (
              <Card className="border-border bg-card">
                <CardContent className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary text-primary-foreground font-mono text-xs">
                        {currentFlashcard.chapter}
                      </Badge>
                      <Badge variant="outline" className="font-mono text-xs">
                        {currentFlashcard.category}
                      </Badge>
                    </div>
                    {gState.masteredFlashcards.includes(currentFlashcard.id) && (
                      <Badge variant="secondary" className="text-xs gap-1 text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Đã thuộc
                      </Badge>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setFcFlipped((f) => !f)}
                    className="w-full text-left rounded-md border-2 border-dashed border-primary/40 bg-secondary/35 p-6 sm:p-8 min-h-[200px] flex flex-col justify-center space-y-3 hover:border-primary transition-colors cursor-pointer"
                  >
                    <p className="font-mono text-[11px] uppercase text-primary font-semibold">
                      {fcFlipped ? "Đáp án trọng tâm (nhấn để lật lại câu hỏi)" : "Câu hỏi phản xạ (nhấn vào thẻ để xem đáp án)"}
                    </p>
                    {!fcFlipped ? (
                      <p className="text-lg sm:text-2xl font-semibold text-foreground leading-snug">
                        {currentFlashcard.front}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-sm sm:text-base text-foreground leading-relaxed font-medium">
                          {currentFlashcard.back}
                        </p>
                        <div className="rounded-sm border border-primary/30 bg-primary/10 px-3.5 py-2.5 text-xs text-foreground">
                          <strong className="text-primary">Mẹo ăn điểm thi: </strong>
                          {currentFlashcard.examTip}
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <Button variant="outline" onClick={() => setFcFlipped((f) => !f)} className="sqa-btn-press">
                      {fcFlipped ? "Ẩn đáp án" : "Lật xem đáp án"}
                    </Button>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        onClick={() => handleFlashcardAction(false)}
                        className="sqa-btn-press"
                      >
                        Chưa nhớ (lặp lại sớm)
                      </Button>
                      <Button
                        onClick={() => handleFlashcardAction(true)}
                        className="gap-1.5 sqa-btn-press"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Đã thuộc (+15 XP)
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* ==================== TAB 3: APPLIED CHALLENGES (4,5Đ) ==================== */}
          <TabsContent value="challenges" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {["all", "2.1 Yêu cầu & TC", "2.2 Hộp đen", "2.3 Hộp trắng", "2.4 Đổi yêu cầu"].map((sec) => (
                  <Button
                    key={sec}
                    variant={challengeFilter === sec ? "default" : "outline"}
                    size="sm"
                    onClick={() => setChallengeFilter(sec)}
                    className="h-8 text-xs"
                  >
                    {sec === "all" ? `Tất cả (${PRACTICE_CHALLENGES.length} bài)` : sec}
                  </Button>
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Đã chinh phục: <strong className="text-primary">{gState.solvedChallenges.length}/{PRACTICE_CHALLENGES.length}</strong>
              </span>
            </div>

            <div className="space-y-4">
              {visibleChallenges.map((ch) => {
                const picked = challengeSelections[ch.id]
                const checked = Boolean(challengeChecked[ch.id])
                const solved = gState.solvedChallenges.includes(ch.id)
                const isCorrect = picked === ch.correctIndex

                return (
                  <Card key={ch.id} className={`border-border bg-card ${solved ? "border-primary/45" : ""}`}>
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-primary text-primary-foreground font-mono text-[11px]">
                            {ch.examSection}
                          </Badge>
                          <Badge variant="outline" className="font-mono text-[11px]">
                            +{ch.xpReward} XP
                          </Badge>
                        </div>
                        {solved && (
                          <Badge variant="secondary" className="text-xs gap-1 text-primary">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Đã giải đúng
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-base sm:text-lg mt-1">{ch.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-sm border border-border bg-secondary/35 p-3.5 text-sm leading-relaxed text-foreground">
                        {ch.scenario}
                      </div>
                      {ch.codeSnippet && (
                        <pre className="rounded-sm border border-border bg-background p-3.5 font-mono text-xs overflow-x-auto leading-relaxed">
                          <code>{ch.codeSnippet}</code>
                        </pre>
                      )}
                      <p className="text-sm font-semibold text-foreground">{ch.question}</p>

                      <RadioGroup
                        value={picked !== undefined ? String(picked) : ""}
                        onValueChange={(v) => {
                          setChallengeSelections((prev) => ({ ...prev, [ch.id]: Number(v) }))
                          setChallengeChecked((prev) => ({ ...prev, [ch.id]: false }))
                        }}
                        className="space-y-2"
                      >
                        {ch.options.map((opt, idx) => (
                          <Label
                            key={idx}
                            htmlFor={`${ch.id}-opt-${idx}`}
                            className={`flex items-start gap-3 rounded-sm border p-3 text-sm cursor-pointer transition-colors ${
                              checked && idx === ch.correctIndex
                                ? "border-primary bg-primary/12"
                                : checked && picked === idx && idx !== ch.correctIndex
                                ? "border-destructive bg-destructive/10"
                                : "border-border hover:border-primary/40"
                            }`}
                          >
                            <RadioGroupItem value={String(idx)} id={`${ch.id}-opt-${idx}`} className="mt-0.5" />
                            <span className="leading-snug font-normal">{opt}</span>
                          </Label>
                        ))}
                      </RadioGroup>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          disabled={picked === undefined}
                          onClick={() => {
                            setChallengeChecked((prev) => ({ ...prev, [ch.id]: true }))
                            if (picked === ch.correctIndex) {
                              onSolveChallenge(ch.id, ch.xpReward)
                            }
                          }}
                          className="sqa-btn-press"
                        >
                          Kiểm tra đáp án
                        </Button>
                      </div>

                      {checked && (
                        <Alert className={isCorrect ? "border-primary/50 bg-primary/10" : "border-destructive/50 bg-destructive/10"}>
                          <AlertTitle className="text-sm font-semibold">
                            {isCorrect ? `Chính xác! (+${ch.xpReward} XP)` : "Chưa chính xác — xem phân tích chuẩn chấm thi"}
                          </AlertTitle>
                          <AlertDescription className="text-xs sm:text-sm mt-1">
                            {ch.explanation}
                          </AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* ==================== TAB 4: S-SCHOOL EXAM ROOM DRILLS (0,8Đ) ==================== */}
          <TabsContent value="sschool" className="space-y-4">
            <Alert className="border-primary/40 bg-primary/8">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <AlertTitle className="text-sm font-semibold">
                Luyện Phiếu kiểm tra cá nhân tại phòng thi — Project S-School (0,8 điểm)
              </AlertTitle>
              <AlertDescription className="text-xs sm:text-sm mt-1">
                Mô phỏng sát 5 nội dung đề kiểm tra tại phòng thi (Mục II.3) dựa trực tiếp trên Báo cáo chung S-School mới của nhóm
                (<code className="font-mono">FR-03 / UC-03 (FR-5.3 / UC16), BR-03.1..03.8, BB-01..03, WB-01..02, PL-01..05</code>). Nhập câu trả lời ngắn để hệ thống đối chiếu từ khóa ăn điểm!
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              {SSCHOOL_EXAM_DRILLS.map((drill, idx) => {
                const text = schoolInputs[drill.id] ?? ""
                const checked = Boolean(schoolChecked[drill.id])
                const norm = normalizeText(text)
                const matchedKw = drill.keywords.filter((k) => norm.includes(normalizeText(k)))
                const solved = gState.solvedSchoolQs.includes(drill.id)

                return (
                  <Card key={drill.id} className={`border-border bg-card ${solved ? "border-primary/45" : ""}`}>
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
                          CÂU {idx + 1}/6 · {drill.focusArea}
                        </Badge>
                        {solved && (
                          <Badge className="bg-primary text-primary-foreground text-[11px] gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Đã nắm vững (+25 XP)
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-base mt-1 leading-snug">{drill.question}</CardTitle>
                      <CardDescription className="text-xs">Gợi ý nhanh: {drill.hint}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Textarea
                        value={text}
                        onChange={(e) => setSchoolInputs((prev) => ({ ...prev, [drill.id]: e.target.value }))}
                        placeholder="Tập viết câu trả lời ngắn gọn như trên phiếu kiểm tra giấy..."
                        className="min-h-[96px] text-sm"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                          {text.trim().length} ký tự · Khớp {matchedKw.length}/{drill.keywords.length} ý khóa
                        </span>
                        <Button
                          size="sm"
                          disabled={text.trim().length < 25}
                          onClick={() => {
                            setSchoolChecked((prev) => ({ ...prev, [drill.id]: true }))
                            onSolveSchoolQ(drill.id, 25)
                          }}
                          className="sqa-btn-press"
                        >
                          Đối chiếu đáp án chuẩn
                        </Button>
                      </div>

                      {checked && (
                        <div className="rounded-sm border border-primary/40 bg-primary/8 p-3.5 space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-primary">Từ khóa phát hiện:</span>
                            {drill.keywords.map((kw) => {
                              const hit = norm.includes(normalizeText(kw))
                              return (
                                <Badge
                                  key={kw}
                                  variant={hit ? "default" : "outline"}
                                  className="font-mono text-[10px]"
                                >
                                  {hit ? "✓ " : ""}{kw}
                                </Badge>
                              )
                            })}
                          </div>
                          <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                            <strong className="text-primary">Đáp án chuẩn ghi phiếu: </strong>
                            {drill.modelAnswer}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* ==================== TAB 5: MOCK EXAM 75 MIN (8,0Đ) ==================== */}
          <TabsContent value="mock" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader className="pb-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <Badge className="bg-primary text-primary-foreground font-mono text-[11px]">
                      MÔ PHỎNG BÀI THI CÁ NHÂN TRÊN GIẤY · 8,0 ĐIỂM · 75 PHÚT
                    </Badge>
                    <CardTitle className="text-xl mt-1.5">Đề thi thử tổng hợp ĐBCLPM</CardTitle>
                    <CardDescription>
                      Cấu trúc sát đề: Phần 1 Lý thuyết 8 chương (12 câu nhanh 2,0đ + 1 tự luận 1,5đ = 3,5đ) •
                      Phần 2 Vận dụng (Hộp đen 1,5đ + Hộp trắng 1,5đ + Thay đổi yêu cầu 1,5đ = 4,5đ).
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-sm border border-border bg-secondary/40 px-3 py-2 font-mono text-base font-bold flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{formatClock(mockSecondsLeft)}</span>
                    </div>
                    {!mockStarted ? (
                      <Button onClick={() => setMockStarted(true)} className="sqa-btn-press gap-1.5">
                        <Play className="h-4 w-4" /> Bắt đầu tính giờ
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setMockStarted(false)
                          setMockSubmitted(false)
                          setMockSecondsLeft(75 * 60)
                          setMockMcqAnswers({})
                          setMockEssayAnswers({})
                        }}
                      >
                        Làm lại
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              {mockStarted && (
                <CardContent className="space-y-6">
                  {mockSubmitted && (
                    <Alert className="border-primary bg-primary/12">
                      <Trophy className="h-4 w-4 text-primary" />
                      <AlertTitle className="text-base font-semibold">
                        Điểm ước tính: {mockSummary.totalPoints} / 8,0 điểm ({mockSummary.percent}%)
                      </AlertTitle>
                      <AlertDescription className="text-xs sm:text-sm mt-1">
                        Trắc nghiệm nhanh: {mockSummary.mcqCorrect}/{MOCK_EXAM_MCQS.length} câu ({mockSummary.mcqPoints}/2,0đ) ·
                        4 bài tự luận vận dụng (ước tính theo từ khóa): {mockSummary.essayPoints}/6,0đ. Hãy tự đối chiếu thêm với đáp án mẫu bên dưới!
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Part 1A: 12 Quick MCQs */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-mono uppercase text-primary font-semibold">
                      Phần 1A · Lý thuyết nhanh 8 Chương (12 câu — 2,0 điểm)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {MOCK_EXAM_MCQS.map((q, i) => {
                        const chosen = mockMcqAnswers[q.id]
                        return (
                          <div key={q.id} className="rounded-sm border border-border p-3.5 space-y-2.5 bg-background/50">
                            <p className="text-xs sm:text-sm font-medium leading-snug">
                              <span className="font-mono text-primary mr-1.5">
                                {i + 1}. [{q.chapter}]
                              </span>
                              {q.question}
                            </p>
                            <RadioGroup
                              value={chosen !== undefined ? String(chosen) : ""}
                              onValueChange={(v) =>
                                !mockSubmitted &&
                                setMockMcqAnswers((prev) => ({ ...prev, [q.id]: Number(v) }))
                              }
                              className="space-y-1.5"
                            >
                              {q.options.map((opt, oIdx) => (
                                <Label
                                  key={oIdx}
                                  htmlFor={`${q.id}-${oIdx}`}
                                  className={`flex items-start gap-2 rounded-sm border p-2 text-xs cursor-pointer ${
                                    mockSubmitted && oIdx === q.correctIndex
                                      ? "border-primary bg-primary/12 font-medium"
                                      : mockSubmitted && chosen === oIdx && oIdx !== q.correctIndex
                                      ? "border-destructive bg-destructive/10"
                                      : "border-border/70"
                                  }`}
                                >
                                  <RadioGroupItem value={String(oIdx)} id={`${q.id}-${oIdx}`} className="mt-0.5" />
                                  <span className="leading-snug font-normal">{opt}</span>
                                </Label>
                              ))}
                            </RadioGroup>
                            {mockSubmitted && (
                              <p className="text-[11px] text-muted-foreground pt-1 border-t border-border">
                                <strong className="text-primary">Giải thích: </strong>
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <Separator />

                  {/* Part 1B + Part 2: 4 Essay & Applied Questions (6,0 points) */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-mono uppercase text-primary font-semibold">
                      Phần 1B &amp; Phần 2 · Tự luận lý thuyết &amp; Vận dụng kiểm thử (6,0 điểm)
                    </h3>
                    {MOCK_EXAM_ESSAYS.map((e) => {
                      const val = mockEssayAnswers[e.id] ?? ""
                      const detail = mockSummary.essayDetails.find((d) => d.id === e.id)
                      return (
                        <div key={e.id} className="rounded-sm border border-border p-4 space-y-2.5 bg-background/50">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
                              {e.partLabel}
                            </Badge>
                            {mockSubmitted && detail && (
                              <Badge variant="secondary" className="font-mono text-xs">
                                Ước tính: {detail.pts}/{e.points}đ ({detail.hits}/{detail.totalKw} ý khóa)
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium whitespace-pre-line leading-relaxed">{e.question}</p>
                          <Textarea
                            disabled={mockSubmitted}
                            value={val}
                            onChange={(ev) =>
                              setMockEssayAnswers((prev) => ({ ...prev, [e.id]: ev.target.value }))
                            }
                            placeholder="Trình bày câu trả lời của bạn..."
                            className="min-h-[110px] text-sm"
                          />
                          {mockSubmitted && (
                            <div className="rounded-sm border border-primary/35 bg-primary/8 p-3 text-xs sm:text-sm leading-relaxed">
                              <strong className="text-primary">Đáp án chuẩn chấm thi: </strong>
                              {e.modelAnswer}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {!mockSubmitted && (
                    <Button size="lg" onClick={handleSubmitMockExam} className="w-full sm:w-auto sqa-btn-press">
                      Nộp bài &amp; Chấm điểm ước tính
                    </Button>
                  )}
                </CardContent>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
