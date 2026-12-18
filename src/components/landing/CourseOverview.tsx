import { useEffect, useState } from "react"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FilePenLine,
  FileText,
  GraduationCap,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  Moon,
  Zap,
} from "lucide-react"
import {
  ALL_SECTIONS,
  COURSE_CHAPTERS,
  COURSE_META,
  TOTAL_DURATION_MIN,
  TOTAL_ESSAYS,
  TOTAL_QUIZZES,
} from "@/data/course"
import { parseSlideRange } from "@/data/slideIndex"
import type { CourseProgressState } from "@/types/course"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"

interface CourseOverviewProps {
  progressState: CourseProgressState
  stats: {
    totalSections: number
    completedSections: number
    passedQuizzes: number
    submittedEssays: number
    percent: number
    chapterStats: { chapterId: number; done: number; total: number; percent: number }[]
    nextIncompleteId: string
  }
  isSectionUnlocked: (sectionId: string) => boolean
  xp: number
  rankTitle: string
  isDark: boolean
  onToggleTheme: () => void
  onStartLearning: (sectionId?: string) => void
  onOpenTextbook: (slide?: number) => void
  onOpenArena: () => void
}

const LOOP_STEPS = [
  { step: "01", label: "Đọc bài giảng RIPT", detail: "Sơ đồ, bảng đối chiếu & mã nguồn chuẩn" },
  { step: "02", label: "Vượt qua Trắc nghiệm", detail: "Đạt tối thiểu 65% kèm giải thích chi tiết" },
  { step: "03", label: "Nộp Tự luận & Mở bài kế", detail: "Chấm từ khóa tự động & đối chiếu Rubric" },
]

export function CourseOverview({
  progressState,
  stats,
  isSectionUnlocked,
  xp,
  rankTitle,
  isDark,
  onToggleTheme,
  onStartLearning,
  onOpenTextbook,
  onOpenArena,
}: CourseOverviewProps) {
  const [loopActiveIdx, setLoopActiveIdx] = useState<number>(2)
  const [loopPaused, setLoopPaused] = useState<boolean>(false)

  useEffect(() => {
    if (loopPaused) return
    const timer = window.setInterval(() => {
      setLoopActiveIdx((prev) => (prev + 1) % LOOP_STEPS.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [loopPaused])

  const hasStarted = stats.completedSections > 0
  const primaryCtaLabel = hasStarted
    ? `Tiếp tục mục ${stats.nextIncompleteId}`
    : "Bắt đầu học tuần tự"

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Fixed top nav (tasteskill system: opaque, 1px hairline, equal wrap edges) */}
      <header className="fixed top-0 inset-x-0 z-30 h-16 sm:h-[72px] bg-background border-b border-border">
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-10 lg:px-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <span className="h-7 w-7 rounded-sm bg-primary text-primary-foreground flex items-center justify-center font-mono font-bold text-xs">
              QA
            </span>
            <span className="font-semibold tracking-tight text-base text-foreground">
              {COURSE_META.shortTitle}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
            <a href="#roadmap" className="hover:text-foreground transition-colors">
              Lộ trình
            </a>
            <button
              type="button"
              onClick={onOpenArena}
              className="hover:text-foreground transition-colors cursor-pointer text-primary font-semibold flex items-center gap-1"
            >
              <Zap className="h-3.5 w-3.5" /> Ôn thi cấp tốc
            </button>
            <button
              type="button"
              onClick={() => onOpenTextbook(1)}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Giáo trình PDF
            </button>
            <a href="#method" className="hover:text-foreground transition-colors">
              Phương pháp
            </a>
            <a href="#syllabus" className="hover:text-foreground transition-colors">
              Học phần
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenArena}
              className="hidden sm:inline-flex h-10 px-3.5 text-xs font-medium gap-1.5 border-primary/45 text-primary hover:bg-primary/10 sqa-btn-press"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Đấu trường Ôn thi</span>
              {xp > 0 && (
                <Badge variant="secondary" className="font-mono text-[10px] px-1.5 h-4">
                  {xp} XP
                </Badge>
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleTheme}
              aria-label={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              className="h-10 w-10 sqa-btn-press"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              onClick={() => onStartLearning(stats.nextIncompleteId)}
              className="h-10 px-5 font-medium gap-2 sqa-btn-press"
            >
              <span>{hasStarted ? "Học tiếp" : "Bắt đầu học"}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* SCREEN 1: HERO (Dealt tasteskill hero: collage — left 5 cols text, right 6 cols clipped UI collage + 1 looping card) */}
        <section className="min-h-[100svh] pt-24 sm:pt-[116px] pb-12 sm:pb-16 flex items-center">
          <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start sqa-enter">
              {/* Left 5 columns */}
              <div className="lg:col-span-5 space-y-6 pt-1">
                <p className="font-mono text-xs sm:text-[13px] text-primary tracking-tight">
                  RIPT Hà Nội · 2026 · 45 tiết tín chỉ · 394 slide
                </p>

                <h1 className="text-[38px] sm:text-[52px] lg:text-[58px] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground">
                  Đảm bảo chất lượng phần mềm
                </h1>

                <p className="text-base sm:text-lg leading-[1.6] text-muted-foreground max-w-[46ch]">
                  Học tuần tự trọn bộ 8 chương ôn thi cuối kỳ (394 slide RIPT + Chương 8 Chuẩn/CMMI/ISTQB),
                  kèm Đấu trường Game hóa luyện đề 8,0đ và Phiếu S-School 0,8đ ngay trong hôm nay.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                  <Button
                    size="lg"
                    onClick={onOpenArena}
                    className="h-11 px-6 text-[15px] font-medium gap-2 sqa-btn-press"
                  >
                    <Zap className="h-4 w-4" />
                    <span>Ôn thi cấp tốc hôm nay</span>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => onStartLearning(stats.nextIncompleteId)}
                    className="h-11 px-5 text-[15px] font-medium gap-2 sqa-btn-press"
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={() => onOpenTextbook(1)}
                    className="h-11 px-4 text-sm font-medium gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <FileText className="h-4 w-4 text-primary" />
                    <span>Giáo trình 394 slide</span>
                  </Button>
                </div>

                {/* Single hard-fact / progress strip */}
                <div className="pt-4 border-t border-border/80 space-y-2.5 max-w-md">
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span>
                      {COURSE_CHAPTERS.length} chương · {ALL_SECTIONS.length} bài nhỏ · {TOTAL_QUIZZES} quiz · {TOTAL_ESSAYS} tự luận
                    </span>
                    <span className="text-primary font-semibold">
                      {rankTitle} · {xp} XP
                    </span>
                  </div>
                  <Progress value={stats.percent} className="h-1.5" />
                </div>
              </div>

              {/* Right 7 columns (start-6 / span-7): Live Product UI Collage cut cleanly at right & bottom edge */}
              <div className="lg:col-span-7">
                <div className="relative rounded-md border border-border bg-secondary/40 sqa-ruled-ground overflow-hidden min-h-[380px] sm:min-h-[500px] lg:min-h-[560px]">
                  {/* Clipped Workspace Window */}
                  <div className="ml-5 sm:ml-10 mt-5 sm:mt-10 mr-[-24px] mb-[-24px] rounded-tl-md border-t border-l border-border bg-card shadow-sm overflow-hidden">
                    {/* Fake Window Chrome */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40 pr-12">
                      <div className="flex items-center gap-2 font-mono text-xs text-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                        <span>SQA Workspace · Mục 6.2 — Độ phức tạp Cyclomatic</span>
                      </div>
                      <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
                        Tuần tự: Bật
                      </Badge>
                    </div>

                    {/* Split Workspace Preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[430px]">
                      {/* Mini curriculum rail */}
                      <div className="hidden sm:block sm:col-span-5 border-r border-border p-4 space-y-2.5 bg-sidebar/60">
                        <p className="font-mono text-[11px] text-muted-foreground uppercase">
                          Tiến trình bài học
                        </p>
                        {[
                          { code: "5.1", name: "Phân lớp tương đương", status: "done" },
                          { code: "5.2", name: "Giá trị biên (4n+1)", status: "done" },
                          { code: "6.1", name: "5 Cấp độ phủ (0–4)", status: "done" },
                          { code: "6.2", name: "Cyclomatic V(G)", status: "active" },
                          { code: "6.3", name: "Kiểm thử vòng lặp", status: "locked" },
                          { code: "6.4", name: "Luồng dữ liệu d/r/u", status: "locked" },
                        ].map((row) => (
                          <div
                            key={row.code}
                            className={`flex items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-xs border ${
                              row.status === "active"
                                ? "border-primary bg-primary/12 text-foreground font-medium"
                                : "border-transparent text-muted-foreground"
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-mono mr-1.5">{row.code}</span>
                              {row.name}
                            </span>
                            {row.status === "done" && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                            )}
                            {row.status === "locked" && (
                              <Lock className="h-3 w-3 opacity-60 shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Mini lesson + formula preview */}
                      <div className="sm:col-span-7 p-5 pr-12 space-y-4">
                        <div className="space-y-1.5">
                          <Badge variant="secondary" className="font-mono text-[11px]">
                            Chương 6 · Slide 335–353
                          </Badge>
                          <p className="text-base font-semibold text-foreground">
                            Tính V(G) &amp; Đường thi hành cơ sở
                          </p>
                        </div>

                        <div className="rounded-sm border border-border bg-background/70 p-3 font-mono text-xs space-y-1 text-foreground/90">
                          <div className="text-primary">V(G) = E − N + 2 = 11 − 9 + 2 = 4</div>
                          <div>V(G) = P + 1 = 3 + 1 = 4</div>
                          <div className="text-muted-foreground">
                            // Ngưỡng cảnh báo: V(G) &gt; 10 → tách module
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-foreground">Kiểm tra cuối mục 6.2</span>
                            <span className="font-mono text-primary">7 Quiz + 3 Tự luận</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="rounded-sm border border-border p-2.5 bg-background/50">
                              <div className="font-mono text-[11px] text-muted-foreground">Quiz</div>
                              <div className="font-medium mt-0.5">Đạt ≥ 65% mở khóa</div>
                            </div>
                            <div className="rounded-sm border border-border p-2.5 bg-background/50">
                              <div className="font-mono text-[11px] text-muted-foreground">Tự luận</div>
                              <div className="font-medium mt-0.5">Chấm Rubric tự động</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Single lower-left floating status card with looping 3-step check + pause control */}
                  <div
                    className="hidden sm:block absolute left-6 bottom-6 w-[308px] rounded-md border border-primary/50 bg-card/95 p-4 shadow-md"
                    onMouseEnter={() => setLoopActiveIdx(0)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[11px] uppercase text-primary font-semibold">
                        Chu trình mở khóa tuần tự
                      </span>
                      <button
                        type="button"
                        onClick={() => setLoopPaused((p) => !p)}
                        aria-label={loopPaused ? "Chạy chu trình minh họa" : "Tạm dừng chu trình minh họa"}
                        className="h-6 w-6 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                      >
                        {loopPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {LOOP_STEPS.map((s, idx) => {
                        const isActive = idx === loopActiveIdx
                        return (
                          <div
                            key={s.step}
                            className={`flex items-start gap-2.5 rounded-sm px-2.5 py-1.5 transition-colors ${
                              isActive ? "bg-primary/14 border border-primary/40" : "opacity-65"
                            }`}
                          >
                            <span className="font-mono text-[11px] text-primary font-semibold mt-0.5">
                              {s.step}
                            </span>
                            <div>
                              <p className="text-xs font-medium text-foreground leading-tight">
                                {s.label}
                              </p>
                              <p className="text-[11px] text-muted-foreground leading-snug">
                                {s.detail}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 2: LỘ TRÌNH 7 CHƯƠNG HỌC TUẦN TỰ */}
        <section id="roadmap" className="py-20 sm:py-28 border-t border-border bg-secondary/20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs uppercase text-primary">Lộ trình học phần</p>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground">
                  Tám chương bám sát đề thi cuối kỳ.{" "}
                  <span className="text-muted-foreground font-normal">
                    Mỗi phần nhỏ đều có kiểm tra kiến thức.
                  </span>
                </h2>
              </div>
              <div className="text-sm font-mono text-muted-foreground">
                Hoàn thành: <strong className="text-foreground">{stats.completedSections}/{stats.totalSections}</strong> bài · ~{Math.round(TOTAL_DURATION_MIN / 60)} giờ tự học
              </div>
            </div>

            <Accordion type="multiple" defaultValue={["ch-1", "ch-2"]} className="space-y-4">
              {COURSE_CHAPTERS.map((chapter) => {
                const chStat = stats.chapterStats.find((c) => c.chapterId === chapter.id)
                const chQuizzes = chapter.sections.reduce((acc, s) => acc + s.quizzes.length, 0)
                const chEssays = chapter.sections.reduce((acc, s) => acc + s.essays.length, 0)

                return (
                  <AccordionItem
                    key={chapter.id}
                    value={`ch-${chapter.id}`}
                    className="rounded-md border border-border bg-card px-5 sm:px-6"
                  >
                    <AccordionTrigger className="hover:no-underline py-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full pr-4 text-left">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
                              {chapter.code}
                            </Badge>
                            <span className="font-mono text-xs text-muted-foreground">
                              {chapter.slideRange}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              · {chapter.sections.length} phần nhỏ · {chQuizzes} quiz · {chEssays} tự luận
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-foreground">
                            {chapter.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 min-w-[136px]">
                          <Progress value={chStat?.percent ?? 0} className="h-1.5 w-20" />
                          <span className="font-mono text-xs text-muted-foreground">
                            {chStat?.done ?? 0}/{chStat?.total ?? chapter.sections.length}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="pb-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {chapter.summary}
                        </p>
                        {chapter.id <= 7 ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onOpenTextbook(parseSlideRange(chapter.slideRange).start)}
                            className="shrink-0 h-8 text-xs gap-1.5 sqa-btn-press"
                          >
                            <FileText className="h-3.5 w-3.5 text-primary" />
                            <span>Mở {chapter.slideRange}</span>
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={onOpenArena}
                            className="shrink-0 h-8 text-xs gap-1.5 border-primary/45 text-primary sqa-btn-press"
                          >
                            <Zap className="h-3.5 w-3.5" />
                            <span>Luyện thi Chương 8</span>
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {chapter.sections.map((sec) => {
                          const unlocked = isSectionUnlocked(sec.id)
                          const done = Boolean(progressState.sections[sec.id]?.completed)
                          const isCurrent = progressState.currentSectionId === sec.id

                          return (
                            <button
                              key={sec.id}
                              type="button"
                              disabled={!unlocked}
                              onClick={() => onStartLearning(sec.id)}
                              className={`text-left rounded-md border p-4 transition-all sqa-card-lift flex items-start justify-between gap-3 ${
                                done
                                  ? "border-primary/45 bg-primary/8"
                                  : isCurrent
                                  ? "border-primary bg-secondary/70"
                                  : unlocked
                                  ? "border-border bg-background/50 hover:border-primary/50"
                                  : "border-border/60 bg-muted/30 opacity-65 cursor-not-allowed"
                              }`}
                            >
                              <div className="space-y-1.5 min-w-0">
                                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                                  <span className="text-primary font-semibold">Mục {sec.code}</span>
                                  <span>·</span>
                                  <span>{sec.slideRange}</span>
                                  <span>·</span>
                                  <span>{sec.durationMin} phút</span>
                                </div>
                                <p className="text-sm font-medium text-foreground leading-snug">
                                  {sec.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {sec.quizzes.length} câu trắc nghiệm + {sec.essays.length} tự luận ngắn
                                </p>
                              </div>
                              <div className="shrink-0 mt-1">
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-primary" />
                                ) : unlocked ? (
                                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <Lock className="h-4 w-4 text-muted-foreground" />
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )
              })}
            </Accordion>
          </div>
        </section>

        {/* SCREEN 3: PHƯƠNG PHÁP HỌC & CẤU TRÚC ĐÁNH GIÁ */}
        <section id="method" className="py-20 sm:py-28 border-t border-border">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase text-primary">Cơ chế học tuần tự</p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground">
                Ba lớp kiểm chứng cho mỗi phần kiến thức.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-card border-border sqa-card-lift">
                <CardHeader>
                  <div className="h-9 w-9 rounded-sm bg-primary/15 text-primary flex items-center justify-center mb-2">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-lg">Lý thuyết cô đọng theo slide</CardTitle>
                  <CardDescription>
                    Bám sát 394 trang bài giảng RIPT 2026: đầy đủ bảng so sánh, đoạn mã C/Java và 14 sơ đồ minh họa trực quan.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-card border-border sqa-card-lift">
                <CardHeader>
                  <div className="h-9 w-9 rounded-sm bg-primary/15 text-primary flex items-center justify-center mb-2">
                    <ClipboardCheck className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-lg">{TOTAL_QUIZZES} câu trắc nghiệm phản hồi ngay</CardTitle>
                  <CardDescription>
                    Mỗi mục có 5–8 câu hỏi bám sát định nghĩa IEEE/ISO, công thức BVA, Cyclomatic V(G) và tình huống thực tế kèm giải thích chi tiết.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-card border-border sqa-card-lift">
                <CardHeader>
                  <div className="h-9 w-9 rounded-sm bg-primary/15 text-primary flex items-center justify-center mb-2">
                    <FilePenLine className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-lg">{TOTAL_ESSAYS} bài tự luận ngắn có Rubric</CardTitle>
                  <CardDescription>
                    Mỗi ý chính của bài học có 1 bài tự luận riêng (2–4 câu/mục) để luyện thiết kế Test Case, vẽ đường thi hành và đối chiếu Rubric tự động.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* SCREEN 4: THÔNG TIN HỌC PHẦN & TÀI LIỆU THAM KHẢO + FOOTER */}
        <footer id="syllabus" className="py-16 sm:py-24 border-t border-border bg-secondary/25">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase">
                  <GraduationCap className="h-4 w-4" />
                  <span>Thông tin học phần (Slide 2–3)</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  {COURSE_META.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {COURSE_META.institution}. Phân bổ {COURSE_META.creditsHours} tiết tín chỉ gồm:{" "}
                  {COURSE_META.breakdown.theory} tiết lý thuyết, {COURSE_META.breakdown.exercises} tiết
                  bài tập &amp; kiểm tra, {COURSE_META.breakdown.labs} tiết thực hành thí nghiệm và{" "}
                  {COURSE_META.breakdown.selfStudy} tiết tự học. Hình thức thi cuối kỳ: Bài tập lớn và Lý thuyết.
                </p>
                <Button
                  size="lg"
                  onClick={() => onStartLearning(stats.nextIncompleteId)}
                  className="gap-2 sqa-btn-press"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="lg:col-span-7">
                <Card className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Tài liệu tham khảo chính thức</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {COURSE_META.references.map((ref, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="font-mono text-xs text-primary mt-0.5">0{i + 1}</span>
                        <span>{ref}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-foreground">{COURSE_META.shortTitle}</span>
                <span>·</span>
                <span>Biên soạn từ Bài giảng ĐBCLPM — RIPT 2026</span>
              </div>
              <div className="font-mono">
                Tiến độ được lưu tự động trên trình duyệt (localStorage)
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
