import { useEffect, useMemo, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Home,
  Lock,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Target,
  Unlock,
  Zap,
} from "lucide-react"
import {
  ALL_SECTIONS,
  COURSE_CHAPTERS,
  COURSE_META,
  GLOSSARY_ITEMS,
  getChapterById,
  getSectionById,
  getSectionIndex,
} from "@/data/course"
import { getStartSlideForSection } from "@/data/slideIndex"
import type { CourseProgressState, SectionProgress } from "@/types/course"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { LessonBlockRenderer } from "@/components/lesson/LessonBlockRenderer"
import { SectionAssessment } from "@/components/lesson/SectionAssessment"

interface StudyWorkspaceProps {
  progressState: CourseProgressState
  stats: {
    totalSections: number
    completedSections: number
    passedQuizzes: number
    submittedEssays: number
    percent: number
    chapterStats: { chapterId: number; done: number; total: number; percent: number }[]
  }
  getSectionProgress: (sectionId: string) => SectionProgress
  isSectionUnlocked: (sectionId: string) => boolean
  xp: number
  rankLevel: number
  isDark: boolean
  onToggleTheme: () => void
  onSelectSection: (sectionId: string) => void
  onToggleSequentialMode: (val: boolean) => void
  onSelectQuizOption: (sectionId: string, questionId: string, optionIndex: number) => void
  onSubmitQuiz: (sectionId: string, correctCount: number, totalCount: number) => void
  onResetQuiz: (sectionId: string) => void
  onChangeEssay: (sectionId: string, essayId: string, text: string) => void
  onSubmitEssay: (sectionId: string, essayId: string) => void
  onToggleSelfCheck: (sectionId: string, essayId: string, rubricIdx: number, checked: boolean) => void
  onResetAllProgress: () => void
  onOpenTextbook: (slide?: number) => void
  onOpenArena: () => void
  onBackHome: () => void
}

export function StudyWorkspace({
  progressState,
  stats,
  getSectionProgress,
  isSectionUnlocked,
  xp,
  rankLevel,
  isDark,
  onToggleTheme,
  onSelectSection,
  onToggleSequentialMode,
  onSelectQuizOption,
  onSubmitQuiz,
  onResetQuiz,
  onChangeEssay,
  onSubmitEssay,
  onToggleSelfCheck,
  onResetAllProgress,
  onOpenTextbook,
  onOpenArena,
  onBackHome,
}: StudyWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [glossaryQuery, setGlossaryQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openChapters, setOpenChapters] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {}
    COURSE_CHAPTERS.forEach((c) => {
      init[c.id] = true
    })
    return init
  })

  const currentSection = getSectionById(progressState.currentSectionId) ?? ALL_SECTIONS[0]
  const currentChapter = getChapterById(currentSection.chapterId) ?? COURSE_CHAPTERS[0]
  const currentIdx = getSectionIndex(currentSection.id)
  const prevSection = currentIdx > 0 ? ALL_SECTIONS[currentIdx - 1] : undefined
  const nextSection = currentIdx < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[currentIdx + 1] : undefined

  const currentProgress = getSectionProgress(currentSection.id)
  const canGoNext = nextSection ? isSectionUnlocked(nextSection.id) : false

  // Ensure active chapter stays expanded and scroll to top on lesson change
  useEffect(() => {
    setOpenChapters((prev) => ({ ...prev, [currentSection.chapterId]: true }))
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [currentSection.id, currentSection.chapterId])

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return COURSE_CHAPTERS
    return COURSE_CHAPTERS.map((ch) => ({
      ...ch,
      sections: ch.sections.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q)
      ),
    })).filter((ch) => ch.sections.length > 0)
  }, [searchQuery])

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase()
    if (!q) return GLOSSARY_ITEMS
    return GLOSSARY_ITEMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q)
    )
  }, [glossaryQuery])

  const handleChooseSection = (sectionId: string) => {
    if (!isSectionUnlocked(sectionId)) return
    onSelectSection(sectionId)
    setMobileMenuOpen(false)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      {/* Sidebar Header */}
      <div className="p-4 space-y-3 border-b border-sidebar-border">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <span className="h-6 w-6 rounded-sm bg-primary text-primary-foreground flex items-center justify-center font-mono font-bold text-[11px]">
              QA
            </span>
            <span className="font-semibold text-sm tracking-tight">{COURSE_META.shortTitle}</span>
          </button>
          <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
            {stats.percent}%
          </Badge>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Tiến độ khóa học</span>
            <span className="font-mono">
              {stats.completedSections}/{stats.totalSections} bài
            </span>
          </div>
          <Progress value={stats.percent} className="h-1.5" />
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm chương, bài học..."
            className="h-8 pl-8 text-xs bg-background"
          />
        </div>
      </div>

      {/* Curriculum Tree */}
      <ScrollArea className="flex-1 min-h-0 [&_[data-slot=scroll-area-viewport]>div]:!block">
        <div className="p-3 space-y-2 w-full">
          {filteredChapters.map((chapter) => {
            const chStat = stats.chapterStats.find((c) => c.chapterId === chapter.id)
            const isOpen = openChapters[chapter.id] ?? true

            return (
              <Collapsible
                key={chapter.id}
                open={isOpen}
                onOpenChange={(open) =>
                  setOpenChapters((prev) => ({ ...prev, [chapter.id]: open }))
                }
              >
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left hover:bg-sidebar-accent transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-primary">
                          {chapter.code}
                        </span>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          ({chStat?.done ?? 0}/{chStat?.total ?? chapter.sections.length})
                        </span>
                      </div>
                      <p className="text-xs font-medium text-foreground truncate">
                        {chapter.title}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-muted-foreground shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </CollapsibleTrigger>

                <CollapsibleContent className="pl-2 pr-1 pt-1 pb-2 space-y-1">
                  {chapter.sections.map((sec) => {
                    const unlocked = isSectionUnlocked(sec.id)
                    const done = Boolean(progressState.sections[sec.id]?.completed)
                    const active = sec.id === currentSection.id

                    return (
                      <button
                        key={sec.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => handleChooseSection(sec.id)}
                        className={`w-full flex items-start justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-xs transition-colors border ${
                          active
                            ? "border-primary bg-primary/14 text-foreground font-medium"
                            : done
                            ? "border-transparent hover:bg-sidebar-accent text-foreground/90"
                            : unlocked
                            ? "border-transparent hover:bg-sidebar-accent text-muted-foreground hover:text-foreground"
                            : "border-transparent text-muted-foreground/55 cursor-not-allowed"
                        }`}
                      >
                        <span className="leading-snug">
                          <span className="font-mono text-[11px] mr-1.5 text-primary/90">
                            {sec.code}
                          </span>
                          {sec.title}
                        </span>
                        <span className="shrink-0 mt-0.5">
                          {done ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                          ) : !unlocked ? (
                            <Lock className="h-3 w-3 opacity-60" />
                          ) : null}
                        </span>
                      </button>
                    )
                  })}
                </CollapsibleContent>
              </Collapsible>
            )
          })}

          {filteredChapters.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">
              Không tìm thấy bài học phù hợp.
            </p>
          )}
        </div>
      </ScrollArea>

      {/* Sidebar Footer: Sequential Mode Switch + Reset */}
      <div className="p-3.5 border-t border-sidebar-border space-y-3 bg-sidebar">
        <div className="flex items-center justify-between gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Label
                htmlFor="sequential-switch"
                className="flex items-center gap-1.5 text-xs font-medium cursor-pointer"
              >
                {progressState.sequentialMode ? (
                  <Lock className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <Unlock className="h-3.5 w-3.5 text-muted-foreground" />
                )}
                <span>Học tuần tự</span>
              </Label>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-[220px] text-xs">
              Bật để bắt buộc hoàn thành Quiz &amp; Tự luận từng mục trước khi mở mục kế tiếp. Tắt để tự do nhảy bài ôn thi.
            </TooltipContent>
          </Tooltip>
          <Switch
            id="sequential-switch"
            checked={progressState.sequentialMode}
            onCheckedChange={onToggleSequentialMode}
          />
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" /> Đặt lại tiến độ học
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Đặt lại toàn bộ tiến độ khóa học?</AlertDialogTitle>
              <AlertDialogDescription>
                Thao tác này sẽ xóa toàn bộ điểm trắc nghiệm, bài làm tự luận đã lưu và đưa bạn trở về Mục 1.1. Không thể hoàn tác.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Hủy</AlertDialogCancel>
              <AlertDialogAction onClick={onResetAllProgress}>
                Xác nhận đặt lại
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[300px] xl:w-[320px] shrink-0 border-r border-border sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Right Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-20 h-14 sm:h-16 bg-background border-b border-border px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Mobile Sheet Drawer */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden h-9 w-9 shrink-0"
                  aria-label="Mở mục lục khóa học"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[300px] sm:w-[330px]">
                <SheetHeader className="sr-only">
                  <SheetTitle>Mục lục khóa học SQA</SheetTitle>
                  <SheetDescription>Điều hướng 7 chương và 30 mục học tuần tự</SheetDescription>
                </SheetHeader>
                {sidebarContent}
              </SheetContent>
            </Sheet>

            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap overflow-hidden">
                <BreadcrumbItem className="hidden sm:inline-flex">
                  <BreadcrumbLink
                    asChild
                    className="cursor-pointer flex items-center gap-1 text-xs"
                  >
                    <button type="button" onClick={onBackHome} className="whitespace-nowrap">
                      <Home className="h-3.5 w-3.5 shrink-0" />
                      <span>Tổng quan</span>
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:list-item" />
                <BreadcrumbItem className="hidden md:inline-flex">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {currentChapter.code}
                  </span>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:list-item" />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="text-xs sm:text-sm font-medium truncate">
                    Mục {currentSection.code}: {currentSection.title}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenArena}
              className="h-9 gap-1.5 text-xs border-primary/45 text-primary hover:bg-primary/10 sqa-btn-press"
            >
              <Zap className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Ôn thi (L{rankLevel} · {xp} XP)</span>
              <span className="md:hidden">Ôn thi</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onOpenTextbook(
                  currentSection.chapterId <= 7 ? getStartSlideForSection(currentSection.id) : 1
                )
              }
              className="h-9 gap-1.5 text-xs sqa-btn-press"
            >
              <FileText className="h-3.5 w-3.5 text-primary" />
              <span className="hidden sm:inline">Giáo trình PDF</span>
            </Button>

            {/* Glossary & Formula Quick Lookup Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs sqa-btn-press">
                  <BookMarked className="h-3.5 w-3.5 text-primary" />
                  <span className="hidden sm:inline">Sổ tay công thức</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[82vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle>Sổ tay Thuật ngữ &amp; Công thức trọng tâm (RIPT)</DialogTitle>
                  <DialogDescription>
                    Tra cứu nhanh các định nghĩa IEEE/ISO, công thức BVA, Cyclomatic V(G) và 9 cặp đôi luồng dữ liệu.
                  </DialogDescription>
                </DialogHeader>
                <Input
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Lọc thuật ngữ hoặc công thức (VD: Cyclomatic, BVA, Driver)..."
                  className="h-9 text-sm"
                />
                <ScrollArea className="flex-1 max-h-[52vh] pr-3">
                  <div className="space-y-3 py-1">
                    {filteredGlossary.map((g) => (
                      <div
                        key={g.term}
                        className="rounded-md border border-border p-3.5 bg-card space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-foreground">{g.term}</span>
                          <Badge variant="secondary" className="font-mono text-[10px]">
                            {g.chapter}
                          </Badge>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {g.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>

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

        {/* Main Lesson Canvas */}
        <main className="flex-1 px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
          <article className="max-w-[820px] mx-auto space-y-8">
            {/* Lesson Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary text-primary-foreground font-mono text-xs">
                  {currentChapter.code} · Mục {currentSection.code}
                </Badge>
                {currentSection.chapterId <= 7 ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => onOpenTextbook(getStartSlideForSection(currentSection.id))}
                        className="cursor-pointer"
                      >
                        <Badge
                          variant="outline"
                          className="font-mono text-xs gap-1 hover:border-primary hover:text-primary transition-colors"
                        >
                          <FileText className="h-3 w-3" /> {currentSection.slideRange}
                        </Badge>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="text-xs">
                      Nhấn để mở giáo trình gốc tại Slide {getStartSlideForSection(currentSection.id)}
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <Badge variant="outline" className="font-mono text-xs gap-1">
                    <FileText className="h-3 w-3" /> {currentSection.slideRange}
                  </Badge>
                )}
                <Badge variant="secondary" className="font-mono text-xs gap-1">
                  <Clock className="h-3 w-3" /> ~{currentSection.durationMin} phút
                </Badge>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  Bài {currentIdx + 1} / {ALL_SECTIONS.length}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {currentChapter.title}
                </p>
                <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                  {currentSection.title}
                </h1>
              </div>

              {/* Learning Objectives Card */}
              <Card className="border-border bg-secondary/35">
                <CardHeader className="py-3.5 px-4 sm:px-5">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
                    <Target className="h-4 w-4 text-primary" />
                    Mục tiêu sau khi học xong mục này
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-4 px-4 sm:px-5">
                  <ul className="space-y-1.5">
                    {currentSection.objectives.map((obj, idx) => (
                      <li key={idx} className="text-sm text-foreground/85 flex items-start gap-2 leading-relaxed">
                        <span className="font-mono text-xs text-primary mt-0.5">0{idx + 1}.</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Separator />

            {/* Lesson Theory Content */}
            <LessonBlockRenderer blocks={currentSection.blocks} sectionId={currentSection.id} />

            <Separator className="my-8" />

            {/* End-of-section Assessment Gate (Quiz + Short Essay) */}
            <SectionAssessment
              key={currentSection.id}
              section={currentSection}
              progress={currentProgress}
              onSelectQuizOption={(qId, optIdx) =>
                onSelectQuizOption(currentSection.id, qId, optIdx)
              }
              onSubmitQuiz={(correct, total) => onSubmitQuiz(currentSection.id, correct, total)}
              onResetQuiz={() => onResetQuiz(currentSection.id)}
              onChangeEssay={(essayId, text) => onChangeEssay(currentSection.id, essayId, text)}
              onSubmitEssay={(essayId) => onSubmitEssay(currentSection.id, essayId)}
              onToggleSelfCheck={(essayId, rubricIdx, checked) =>
                onToggleSelfCheck(currentSection.id, essayId, rubricIdx, checked)
              }
            />

            {/* Course Completion Banner if 100% done */}
            {stats.completedSections === stats.totalSections && (
              <Card className="border-primary bg-primary/12">
                <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Award className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        Chúc mừng! Bạn đã hoàn thành 100% lộ trình 7 chương SQA Crash Course.
                      </p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        Toàn bộ {stats.totalSections} bài học, trắc nghiệm và bài tự luận đã được hoàn tất. Bạn có thể mở lại bất kỳ mục nào để ôn thi cuối kỳ.
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={onBackHome} className="shrink-0 sqa-btn-press">
                    Về trang tổng quan
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Sequential Prev / Next Footer */}
            <div className="pt-4 pb-10 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prevSection ? (
                <Button
                  variant="outline"
                  onClick={() => handleChooseSection(prevSection.id)}
                  className="h-11 justify-start gap-2 sqa-btn-press"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    Bài trước: {prevSection.code} {prevSection.title}
                  </span>
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={onBackHome}
                  className="h-11 justify-start gap-2 sqa-btn-press"
                >
                  <Home className="h-4 w-4 shrink-0" />
                  <span>Về trang tổng quan</span>
                </Button>
              )}

              {nextSection ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex">
                      <Button
                        disabled={!canGoNext}
                        onClick={() => handleChooseSection(nextSection.id)}
                        className="h-11 w-full sm:w-auto justify-end gap-2 sqa-btn-press"
                      >
                        {!canGoNext && <Lock className="h-3.5 w-3.5 shrink-0" />}
                        <span className="truncate">
                          {canGoNext
                            ? `Bài tiếp: ${nextSection.code} ${nextSection.title}`
                            : `Hoàn thành Quiz & Tự luận để mở ${nextSection.code}`}
                        </span>
                        {canGoNext && <ArrowRight className="h-4 w-4 shrink-0" />}
                      </Button>
                    </span>
                  </TooltipTrigger>
                  {!canGoNext && (
                    <TooltipContent>
                      Đạt ≥ 65% trắc nghiệm và nộp đủ {currentSection.essays.length} câu tự luận ngắn ở mục này (hoặc tắt chế độ Học tuần tự ở thanh bên).
                    </TooltipContent>
                  )}
                </Tooltip>
              ) : (
                <Button onClick={onBackHome} className="h-11 gap-2 sqa-btn-press">
                  <Award className="h-4 w-4" />
                  <span>Hoàn tất khóa học</span>
                </Button>
              )}
            </div>
          </article>
        </main>
      </div>
    </div>
  )
}
