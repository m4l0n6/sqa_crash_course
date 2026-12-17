import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import * as pdfjsLib from "pdfjs-dist"
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Home,
  Lock,
  Maximize2,
  Menu,
  Moon,
  Search,
  Sun,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import { COURSE_META } from "@/data/course"
import {
  SLIDE_CHAPTER_INDEX,
  TEXTBOOK_PDF_URL,
  TEXTBOOK_TOTAL_SLIDES,
  locateSlide,
} from "@/data/slideIndex"
import type { CourseProgressState } from "@/types/course"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs"

interface TextbookViewerProps {
  initialSlide?: number
  progressState: CourseProgressState
  isSectionUnlocked: (sectionId: string) => boolean
  isDark: boolean
  onToggleTheme: () => void
  onBackHome: () => void
  onOpenLesson: (sectionId?: string) => void
}

export function TextbookViewer({
  initialSlide = 1,
  progressState,
  isSectionUnlocked,
  isDark,
  onToggleTheme,
  onBackHome,
  onOpenLesson,
}: TextbookViewerProps) {
  const [currentSlide, setCurrentSlide] = useState<number>(() =>
    Math.max(1, Math.min(TEXTBOOK_TOTAL_SLIDES, initialSlide))
  )
  const [slideInput, setSlideInput] = useState<string>(() => String(initialSlide))
  const [totalPages, setTotalPages] = useState<number>(TEXTBOOK_TOTAL_SLIDES)
  const [viewMode, setViewMode] = useState<"canvas" | "native">("canvas")
  const [zoom, setZoom] = useState<number>(1)
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null)
  const [loadProgress, setLoadProgress] = useState<number>(0)
  const [isLoadingPdf, setIsLoadingPdf] = useState<boolean>(true)
  const [isRenderingSlide, setIsRenderingSlide] = useState<boolean>(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [stageWidth, setStageWidth] = useState<number>(860)

  const [openChapters, setOpenChapters] = useState<Record<number, boolean>>(() => {
    const loc = locateSlide(initialSlide)
    const init: Record<number, boolean> = {}
    SLIDE_CHAPTER_INDEX.forEach((ch) => {
      init[ch.chapterId] = ch.chapterId === loc.chapter.chapterId || ch.chapterId <= 2
    })
    return init
  })

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageContainerRef = useRef<HTMLDivElement | null>(null)
  const renderTaskRef = useRef<RenderTask | null>(null)

  const location = useMemo(() => locateSlide(currentSlide), [currentSlide])

  // Sync if parent updates initialSlide when opening viewer from a specific lesson
  useEffect(() => {
    const clamped = Math.max(1, Math.min(totalPages, initialSlide))
    setCurrentSlide(clamped)
    setSlideInput(String(clamped))
  }, [initialSlide, totalPages])

  // Keep active chapter expanded in sidebar
  useEffect(() => {
    setOpenChapters((prev) => ({ ...prev, [location.chapter.chapterId]: true }))
  }, [location.chapter.chapterId])

  // Sync input display when slide changes
  useEffect(() => {
    setSlideInput(String(currentSlide))
  }, [currentSlide])

  // Track stage container width for crisp responsive fit-to-width rendering
  useEffect(() => {
    const el = stageContainerRef.current
    if (!el) return
    const updateWidth = () => {
      const next = Math.max(300, Math.floor(el.clientWidth - 24))
      setStageWidth(next)
    }
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [viewMode])

  // Load PDF once via pdfjs-dist
  useEffect(() => {
    let cancelled = false
    setIsLoadingPdf(true)
    setLoadError(null)
    setLoadProgress(5)

    const loadingTask = pdfjsLib.getDocument({
      url: TEXTBOOK_PDF_URL,
      rangeChunkSize: 65536 * 4,
    })

    loadingTask.onProgress = (progressData: { loaded: number; total?: number }) => {
      if (cancelled) return
      if (progressData.total && progressData.total > 0) {
        setLoadProgress(Math.min(99, Math.round((progressData.loaded / progressData.total) * 100)))
      }
    }

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          return
        }
        setPdfDoc(doc)
        setTotalPages(doc.numPages)
        setLoadProgress(100)
        setIsLoadingPdf(false)
      })
      .catch((err: unknown) => {
        if (cancelled) return
        const msg = err instanceof Error ? err.message : "Không thể tải tệp PDF giáo trình."
        setLoadError(msg)
        setIsLoadingPdf(false)
      })

    return () => {
      cancelled = true
      void loadingTask.destroy()
    }
  }, [])

  // Render active slide to HiDPI canvas
  useEffect(() => {
    if (viewMode !== "canvas" || !pdfDoc || !canvasRef.current) return

    let cancelled = false
    setIsRenderingSlide(true)

    const renderPage = async () => {
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel()
          renderTaskRef.current = null
        }

        const page = await pdfDoc.getPage(currentSlide)
        if (cancelled || !canvasRef.current) return

        const baseViewport = page.getViewport({ scale: 1 })
        const fitScale = Math.min(stageWidth / baseViewport.width, 1.45)
        const effectiveScale = Math.max(0.45, fitScale * zoom)
        const viewport = page.getViewport({ scale: effectiveScale })

        const canvas = canvasRef.current
        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        const task = page.render({
          canvas,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        })
        renderTaskRef.current = task
        await task.promise
        if (!cancelled) {
          setIsRenderingSlide(false)
        }
      } catch (err: unknown) {
        const isCancel =
          err instanceof Error &&
          (err.name === "RenderingCancelledException" || err.message.includes("cancelled"))
        if (!cancelled && !isCancel) {
          setIsRenderingSlide(false)
        }
      }
    }

    void renderPage()

    return () => {
      cancelled = true
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel()
        renderTaskRef.current = null
      }
    }
  }, [pdfDoc, currentSlide, stageWidth, zoom, viewMode])

  const goToSlide = useCallback(
    (target: number) => {
      const clamped = Math.max(1, Math.min(totalPages, Math.round(target)))
      setCurrentSlide(clamped)
    },
    [totalPages]
  )

  // Keyboard shortcuts for flipping slides
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault()
        goToSlide(currentSlide + 1)
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault()
        goToSlide(currentSlide - 1)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [currentSlide, goToSlide])

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return SLIDE_CHAPTER_INDEX
    const numeric = Number(q)
    if (Number.isInteger(numeric) && numeric >= 1 && numeric <= totalPages) {
      const loc = locateSlide(numeric)
      return [loc.chapter]
    }
    return SLIDE_CHAPTER_INDEX.map((ch) => {
      const chMatch =
        ch.code.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        `${ch.startSlide}-${ch.endSlide}`.includes(q)
      if (chMatch) return ch
      const matchedSections = ch.sections.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          `${s.startSlide}-${s.endSlide}`.includes(q)
      )
      return { ...ch, sections: matchedSections }
    }).filter((ch) => ch.sections.length > 0)
  }, [searchQuery, totalPages])

  const handleSlideJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = Number(slideInput.trim())
    if (!Number.isNaN(parsed)) {
      goToSlide(parsed)
    } else {
      setSlideInput(String(currentSlide))
    }
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const parsed = Number(searchQuery.trim())
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= totalPages) {
        goToSlide(parsed)
        setMobileMenuOpen(false)
      }
    }
  }

  const matchedSectionId = location.section?.sectionId ?? null
  const matchedSectionUnlocked = matchedSectionId ? isSectionUnlocked(matchedSectionId) : false
  const matchedSectionDone = matchedSectionId
    ? Boolean(progressState.sections[matchedSectionId]?.completed)
    : false

  const chapterProgressCount = location.chapter.endSlide - location.chapter.startSlide + 1
  const chapterSlideOffset = currentSlide - location.chapter.startSlide + 1
  const overallPercent = Math.round((currentSlide / totalPages) * 100)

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
            {currentSlide}/{totalPages}
          </Badge>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Chỉ mục dẫn đường Slide</span>
            <span className="font-mono">{overallPercent}%</span>
          </div>
          <Progress value={overallPercent} className="h-1.5" />
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Nhập số slide (1–394) hoặc tên chương..."
            className="h-8 pl-8 text-xs bg-background"
          />
        </div>
      </div>

      {/* Chapter + Section Slide Range Directory */}
      <ScrollArea className="flex-1 min-h-0 [&_[data-slot=scroll-area-viewport]>div]:!block">
        <div className="p-3 space-y-2 w-full">
          {filteredChapters.map((chapter) => {
            const isActiveChapter = location.chapter.chapterId === chapter.chapterId
            const isOpen = openChapters[chapter.chapterId] ?? false

            return (
              <Collapsible
                key={chapter.chapterId}
                open={isOpen}
                onOpenChange={(open) =>
                  setOpenChapters((prev) => ({ ...prev, [chapter.chapterId]: open }))
                }
              >
                <div
                  className={`rounded-sm border transition-colors ${
                    isActiveChapter
                      ? "border-primary/60 bg-primary/10"
                      : "border-transparent hover:bg-sidebar-accent/70"
                  }`}
                >
                  <div className="flex items-center gap-1 pr-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        goToSlide(chapter.startSlide)
                        setOpenChapters((prev) => ({ ...prev, [chapter.chapterId]: true }))
                        setMobileMenuOpen(false)
                      }}
                      className="flex-1 min-w-0 px-2.5 py-2 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-primary">
                          {chapter.code}
                        </span>
                        <Badge
                          variant={isActiveChapter ? "default" : "secondary"}
                          className="font-mono text-[10px] px-1.5 py-0 h-4"
                        >
                          Slide {chapter.startSlide}–{chapter.endSlide}
                        </Badge>
                      </div>
                      <p className="text-xs font-medium text-foreground truncate mt-0.5">
                        {chapter.title}
                      </p>
                    </button>

                    <CollapsibleTrigger asChild>
                      <button
                        type="button"
                        aria-label={`Mở rộng ${chapter.code}`}
                        className="h-7 w-7 rounded-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-sidebar-accent shrink-0"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </CollapsibleTrigger>
                  </div>
                </div>

                <CollapsibleContent className="pl-2 pr-0.5 pt-1 pb-2 space-y-1">
                  {chapter.sections.map((sec) => {
                    const isActiveSec =
                      currentSlide >= sec.startSlide && currentSlide <= sec.endSlide
                    const done = sec.sectionId
                      ? Boolean(progressState.sections[sec.sectionId]?.completed)
                      : false

                    return (
                      <button
                        key={`${chapter.chapterId}-${sec.code}`}
                        type="button"
                        onClick={() => {
                          goToSlide(sec.startSlide)
                          setMobileMenuOpen(false)
                        }}
                        className={`w-full flex items-start justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-xs transition-colors border ${
                          isActiveSec
                            ? "border-primary bg-primary/14 text-foreground font-medium"
                            : "border-transparent hover:bg-sidebar-accent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] text-primary font-semibold">
                              {sec.sectionId ? `Mục ${sec.code}` : "Tổng quan"}
                            </span>
                            <span className="font-mono text-[10px] text-muted-foreground">
                              · Sl. {sec.startSlide}–{sec.endSlide}
                            </span>
                          </div>
                          <p className="leading-snug line-clamp-2">{sec.title}</p>
                        </div>
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />}
                      </button>
                    )
                  })}
                </CollapsibleContent>
              </Collapsible>
            )
          })}

          {filteredChapters.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">
              Không tìm thấy chương hoặc slide phù hợp.
            </p>
          )}
        </div>
      </ScrollArea>

      {/* Sidebar Footer */}
      <div className="p-3.5 border-t border-sidebar-border space-y-2 bg-sidebar">
        <Button variant="outline" size="sm" asChild className="w-full h-8 text-xs gap-1.5">
          <a href={TEXTBOOK_PDF_URL} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-3.5 w-3.5" /> Mở PDF gốc ở tab mới
          </a>
        </Button>
        <Button variant="ghost" size="sm" asChild className="w-full h-8 text-xs gap-1.5 text-muted-foreground">
          <a href={TEXTBOOK_PDF_URL} download="Bai-giang-DBCLPM-RIPT-2026.pdf">
            <Download className="h-3.5 w-3.5" /> Tải về giáo trình (10,7 MB)
          </a>
        </Button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[320px] xl:w-[340px] shrink-0 border-r border-border sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Right Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-14 sm:h-16 bg-background border-b border-border px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden h-9 w-9 shrink-0"
                  aria-label="Mở chỉ mục slide theo chương"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[310px] sm:w-[340px]">
                <SheetHeader className="sr-only">
                  <SheetTitle>Chỉ mục dẫn đường giáo trình PDF</SheetTitle>
                  <SheetDescription>Điều hướng 394 slide theo 7 chương bài giảng RIPT</SheetDescription>
                </SheetHeader>
                {sidebarContent}
              </SheetContent>
            </Sheet>

            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap overflow-hidden">
                <BreadcrumbItem className="hidden sm:inline-flex">
                  <BreadcrumbLink asChild className="cursor-pointer flex items-center gap-1 text-xs">
                    <button type="button" onClick={onBackHome} className="whitespace-nowrap">
                      <Home className="h-3.5 w-3.5 shrink-0" />
                      <span>Tổng quan</span>
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:list-item" />
                <BreadcrumbItem className="hidden md:inline-flex">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    Giáo trình gốc
                  </span>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:list-item" />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="text-xs sm:text-sm font-medium truncate">
                    {location.chapter.code} (Slide {location.chapter.startSlide}–{location.chapter.endSlide})
                    {location.section?.sectionId ? ` · Mục ${location.section.code}` : ""}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Tabs
              value={viewMode}
              onValueChange={(v) => setViewMode(v as "canvas" | "native")}
              className="hidden sm:block"
            >
              <TabsList className="h-9">
                <TabsTrigger value="canvas" className="text-xs px-2.5">
                  Từng Slide
                </TabsTrigger>
                <TabsTrigger value="native" className="text-xs px-2.5">
                  PDF Trình duyệt
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                onOpenLesson(matchedSectionId && matchedSectionUnlocked ? matchedSectionId : undefined)
              }
              className="h-9 gap-1.5 text-xs sqa-btn-press"
            >
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              <span className="hidden md:inline">
                {matchedSectionId ? `Học Mục ${location.section?.code}` : "Vào khu vực học"}
              </span>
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

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="max-w-[1060px] mx-auto space-y-4">
            {/* Horizontal Chapter Slide-Range Guide Bar */}
            <div className="rounded-md border border-border bg-card p-3 sm:p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono uppercase text-primary font-semibold flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" />
                  Chỉ mục dẫn đường theo chương (Slide 1–{totalPages})
                </span>
                <span className="font-mono text-muted-foreground">
                  Đang xem: <strong className="text-foreground">Slide {currentSlide}</strong> ·{" "}
                  {location.chapter.code} ({chapterSlideOffset}/{chapterProgressCount} slide)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-1.5">
                {SLIDE_CHAPTER_INDEX.map((ch) => {
                  const active = ch.chapterId === location.chapter.chapterId
                  return (
                    <Tooltip key={ch.chapterId}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => goToSlide(ch.startSlide)}
                          className={`rounded-sm border px-2 py-1.5 text-left transition-all sqa-btn-press ${
                            active
                              ? "border-primary bg-primary text-primary-foreground shadow-xs"
                              : "border-border bg-background/60 hover:border-primary/50 text-foreground"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight truncate">
                            {ch.shortLabel}
                          </div>
                          <div
                            className={`font-mono text-[10px] leading-tight mt-0.5 ${
                              active ? "text-primary-foreground/85" : "text-muted-foreground"
                            }`}
                          >
                            Sl. {ch.startSlide}–{ch.endSlide}
                          </div>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="bottom" className="max-w-[260px] text-xs">
                        <p className="font-semibold">
                          {ch.code} (Slide {ch.startSlide}–{ch.endSlide})
                        </p>
                        <p className="text-muted-foreground mt-0.5">{ch.title}</p>
                      </TooltipContent>
                    </Tooltip>
                  )
                })}
              </div>
            </div>

            {/* Slide Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card px-3.5 py-2.5">
              {/* Prev / Slide input / Next */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentSlide <= 1}
                  onClick={() => goToSlide(currentSlide - 1)}
                  className="h-8 px-2.5 text-xs gap-1 sqa-btn-press"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Slide trước</span>
                </Button>

                <form onSubmit={handleSlideJumpSubmit} className="flex items-center gap-1.5">
                  <span className="text-xs text-muted-foreground hidden sm:inline">Slide</span>
                  <Input
                    value={slideInput}
                    onChange={(e) => setSlideInput(e.target.value)}
                    onBlur={handleSlideJumpSubmit}
                    inputMode="numeric"
                    aria-label="Nhập số slide cần chuyển đến"
                    className="h-8 w-16 text-center font-mono text-xs px-1.5"
                  />
                  <span className="font-mono text-xs text-muted-foreground">/ {totalPages}</span>
                </form>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentSlide >= totalPages}
                  onClick={() => goToSlide(currentSlide + 1)}
                  className="h-8 px-2.5 text-xs gap-1 sqa-btn-press"
                >
                  <span className="hidden sm:inline">Slide sau</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>

              {/* Active section indicator & Zoom controls */}
              <div className="flex items-center gap-2">
                {location.section && (
                  <Badge variant="secondary" className="hidden md:inline-flex font-mono text-[11px]">
                    {location.section.sectionId ? `Mục ${location.section.code}` : "Đề cương"} · Slide{" "}
                    {location.section.startSlide}–{location.section.endSlide}
                  </Badge>
                )}

                {viewMode === "canvas" && (
                  <div className="flex items-center gap-1 border border-border rounded-sm p-0.5 bg-background">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={zoom <= 0.65}
                      onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
                      className="h-7 w-7"
                      aria-label="Thu nhỏ slide"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </Button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      className="font-mono text-[11px] px-1.5 text-muted-foreground hover:text-foreground"
                      title="Đặt lại vừa khung"
                    >
                      {Math.round(zoom * 100)}%
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={zoom >= 1.8}
                      onClick={() => setZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
                      className="h-7 w-7"
                      aria-label="Phóng to slide"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setZoom(1)}
                      className="h-7 w-7 hidden sm:inline-flex"
                      aria-label="Vừa chiều rộng khung"
                    >
                      <Maximize2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Slide Display Surface */}
            {viewMode === "canvas" ? (
              <div
                ref={stageContainerRef}
                className="rounded-md border border-border bg-secondary/45 sqa-ruled-ground p-3 sm:p-5 min-h-[420px] sm:min-h-[540px] flex flex-col items-center justify-center overflow-x-auto relative"
              >
                {isLoadingPdf && (
                  <div className="w-full max-w-sm space-y-3 text-center py-12">
                    <p className="text-sm font-medium text-foreground">
                      Đang tải giáo trình gốc RIPT (394 slide)...
                    </p>
                    <Progress value={loadProgress} className="h-2" />
                    <p className="font-mono text-xs text-muted-foreground">{loadProgress}%</p>
                  </div>
                )}

                {loadError && !isLoadingPdf && (
                  <div className="max-w-md text-center space-y-3 py-10">
                    <p className="text-sm font-medium text-destructive">{loadError}</p>
                    <p className="text-xs text-muted-foreground">
                      Bạn có thể chuyển sang chế độ PDF Trình duyệt hoặc mở trực tiếp tệp PDF gốc.
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <Button size="sm" onClick={() => setViewMode("native")}>
                        Chuyển sang PDF Trình duyệt
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={TEXTBOOK_PDF_URL} target="_blank" rel="noopener noreferrer">
                          Mở tab mới
                        </a>
                      </Button>
                    </div>
                  </div>
                )}

                {!isLoadingPdf && !loadError && (
                  <div className="relative flex flex-col items-center">
                    <canvas
                      ref={canvasRef}
                      className="rounded-sm border border-border shadow-md bg-white max-w-none"
                    />
                    {isRenderingSlide && (
                      <div className="absolute top-2.5 right-2.5 rounded-sm bg-background/90 border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        Đang dựng Slide {currentSlide}...
                      </div>
                    )}
                    <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                      Mẹo: Dùng phím mũi tên <kbd className="px-1 py-0.5 rounded bg-muted border border-border">←</kbd> /{" "}
                      <kbd className="px-1 py-0.5 rounded bg-muted border border-border">→</kbd> để chuyển nhanh giữa các slide
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-md border border-border bg-card overflow-hidden">
                <iframe
                  key={currentSlide}
                  title={`Giáo trình ĐBCLPM RIPT — Slide ${currentSlide}`}
                  src={`${TEXTBOOK_PDF_URL}?slide=${currentSlide}#page=${currentSlide}&view=FitH`}
                  className="w-full h-[72vh] min-h-[540px] bg-white"
                />
              </div>
            )}

            {/* Context Bridge Card: Map current slide back to interactive lesson + quizzes/essays */}
            <Card className="border-border bg-card">
              <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-primary text-primary-foreground font-mono text-[11px]">
                      {location.chapter.code} · Slide {location.chapter.startSlide}–{location.chapter.endSlide}
                    </Badge>
                    {location.section && (
                      <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
                        {location.section.sectionId
                          ? `Mục ${location.section.code} · Slide ${location.section.startSlide}–${location.section.endSlide}`
                          : "Mở đầu · Slide 1–4"}
                      </Badge>
                    )}
                    {location.isChapterCover && (
                      <Badge variant="secondary" className="font-mono text-[11px]">
                        Trang bìa mở đầu chương
                      </Badge>
                    )}
                    {matchedSectionDone && (
                      <Badge variant="secondary" className="text-[11px] gap-1 text-primary">
                        <CheckCircle2 className="h-3 w-3" /> Đã hoàn thành bài học
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                    {location.section
                      ? location.section.title
                      : `${location.chapter.code}: ${location.chapter.title}`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {location.chapter.title}
                  </p>
                </div>

                <Separator className="md:hidden" />

                <div className="flex items-center gap-2 shrink-0">
                  {matchedSectionId ? (
                    matchedSectionUnlocked ? (
                      <Button
                        onClick={() => onOpenLesson(matchedSectionId)}
                        className="gap-2 sqa-btn-press"
                      >
                        <span>Học &amp; làm bài tập Mục {location.section?.code}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="outline"
                            onClick={() => onOpenLesson()}
                            className="gap-2"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            <span>Mục {location.section?.code} đang khóa (Vào bài hiện tại)</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[260px] text-xs">
                          Chế độ Học tuần tự đang bật. Bạn vẫn tự do đọc toàn bộ 394 slide giáo trình gốc, hoặc tắt chế độ Học tuần tự trong khu vực học để nhảy thẳng tới Mục {location.section?.code}.
                        </TooltipContent>
                      </Tooltip>
                    )
                  ) : (
                    <Button onClick={() => onOpenLesson()} className="gap-2 sqa-btn-press">
                      <span>Vào khu vực học tuần tự</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
