import { useMemo, useState } from "react"
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  FilePenLine,
  Sparkles,
  ChevronDown,
  Award,
  AlertCircle,
} from "lucide-react"
import type { EssayAttempt, EssayPrompt, ResolvedSection, SectionProgress } from "@/types/course"
import { EMPTY_ESSAY_ATTEMPT } from "@/hooks/useCourseProgress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

interface SectionAssessmentProps {
  section: ResolvedSection
  progress: SectionProgress
  onSelectQuizOption: (questionId: string, optionIndex: number) => void
  onSubmitQuiz: (correctCount: number, totalCount: number) => void
  onResetQuiz: () => void
  onChangeEssay: (essayId: string, text: string) => void
  onSubmitEssay: (essayId: string) => void
  onToggleSelfCheck: (essayId: string, rubricIdx: number, checked: boolean) => void
}

function normalizeText(value: string): string {
  return value.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim()
}

export function SectionAssessment({
  section,
  progress,
  onSelectQuizOption,
  onSubmitQuiz,
  onResetQuiz,
  onChangeEssay,
  onSubmitEssay,
  onToggleSelfCheck,
}: SectionAssessmentProps) {
  const [activeTab, setActiveTab] = useState<string>("quiz")

  const totalQuizzes = section.quizzes.length
  const totalEssays = section.essays.length
  const answeredCount = section.quizzes.filter(
    (q) => progress.quizAnswers[q.id] !== undefined
  ).length
  const allAnswered = answeredCount === totalQuizzes

  const submittedEssaysCount = section.essays.filter(
    (e) => progress.essayAttempts[e.id]?.submitted
  ).length
  const allEssaysDone = submittedEssaysCount === totalEssays

  const correctCount = useMemo(() => {
    return section.quizzes.reduce((acc, q) => {
      return acc + (progress.quizAnswers[q.id] === q.correctIndex ? 1 : 0)
    }, 0)
  }, [section.quizzes, progress.quizAnswers])

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge
                variant="outline"
                className="font-mono text-[11px] border-primary/40 text-primary"
              >
                KIỂM TRA KIẾN THỨC MỤC {section.code}
              </Badge>
              {progress.completed && (
                <Badge className="bg-primary text-primary-foreground gap-1">
                  <Award className="h-3 w-3" /> Đã hoàn thành
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl">Trắc nghiệm &amp; Tự luận ngắn</CardTitle>
            <CardDescription className="mt-1">
              Số lượng câu tương ứng {totalEssays} ý chính của mục này. Đạt ≥ 65% trắc nghiệm và nộp
              đủ {totalEssays} câu tự luận để mở khóa bài kế tiếp.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <Badge variant={progress.quizPassed ? "default" : "secondary"}>
              Quiz: {progress.quizPassed ? `${progress.quizScore}% ✓` : `${answeredCount}/${totalQuizzes}`}
            </Badge>
            <Badge variant={allEssaysDone ? "default" : "secondary"}>
              Tự luận: {submittedEssaysCount}/{totalEssays}
              {allEssaysDone ? " ✓" : ""}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="quiz" className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>Trắc nghiệm ({totalQuizzes} câu)</span>
            </TabsTrigger>
            <TabsTrigger value="essay" className="gap-2">
              <FilePenLine className="h-4 w-4" />
              <span>Tự luận ngắn ({totalEssays} câu)</span>
            </TabsTrigger>
          </TabsList>

          {/* QUIZ TAB */}
          <TabsContent value="quiz" className="space-y-6 mt-0">
            {progress.quizSubmitted && (
              <Alert
                variant={progress.quizPassed ? "default" : "destructive"}
                className={progress.quizPassed ? "border-primary/50 bg-primary/10" : ""}
              >
                {progress.quizPassed ? (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                ) : (
                  <AlertCircle className="h-4 w-4" />
                )}
                <AlertTitle>
                  {progress.quizPassed
                    ? `Đạt yêu cầu! (${correctCount}/${totalQuizzes} câu đúng — ${progress.quizScore}%)`
                    : `Chưa đạt yêu cầu (${correctCount}/${totalQuizzes} câu đúng — ${progress.quizScore}%)`}
                </AlertTitle>
                <AlertDescription className="flex flex-wrap items-center justify-between gap-2 mt-1">
                  <span>
                    {progress.quizPassed
                      ? allEssaysDone
                        ? "Bạn đã hoàn thành toàn bộ trắc nghiệm và tự luận cho mục này."
                        : `Tuyệt vời! Chuyển sang tab Tự luận ngắn để hoàn tất ${totalEssays} câu theo các ý chính.`
                      : "Cần đạt tối thiểu 65% để vượt qua. Xem giải thích bên dưới và làm lại nhé."}
                  </span>
                  <div className="flex items-center gap-2">
                    {progress.quizPassed && !allEssaysDone && (
                      <Button
                        size="sm"
                        onClick={() => setActiveTab("essay")}
                        className="sqa-btn-press"
                      >
                        Sang phần tự luận →
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={onResetQuiz}
                      className="gap-1.5 sqa-btn-press"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Làm lại
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-5">
              {section.quizzes.map((q, qIdx) => {
                const selected = progress.quizAnswers[q.id]
                const isCorrect = selected === q.correctIndex

                return (
                  <div
                    key={q.id}
                    className="rounded-md border border-border p-4 sm:p-5 bg-background/50 space-y-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium text-[15px] leading-relaxed text-foreground">
                        <span className="font-mono text-primary mr-2">Câu {qIdx + 1}.</span>
                        {q.question}
                      </p>
                      {progress.quizSubmitted &&
                        (isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                        ))}
                    </div>

                    <RadioGroup
                      value={selected !== undefined ? String(selected) : ""}
                      onValueChange={(val) => {
                        if (!progress.quizSubmitted) {
                          onSelectQuizOption(q.id, Number(val))
                        }
                      }}
                      className="space-y-2"
                    >
                      {q.options.map((opt, optIdx) => {
                        const optId = `${q.id}-opt-${optIdx}`
                        const isPicked = selected === optIdx
                        const isRightOpt = optIdx === q.correctIndex

                        let rowClass = "border-border hover:border-primary/40 hover:bg-muted/40"
                        if (progress.quizSubmitted) {
                          if (isRightOpt) {
                            rowClass = "border-primary bg-primary/12 text-foreground"
                          } else if (isPicked && !isRightOpt) {
                            rowClass = "border-destructive bg-destructive/10 text-foreground"
                          } else {
                            rowClass = "border-border/60 opacity-75"
                          }
                        } else if (isPicked) {
                          rowClass = "border-primary bg-primary/10"
                        }

                        return (
                          <Label
                            key={optId}
                            htmlFor={optId}
                            className={`flex items-start gap-3 rounded-md border p-3 cursor-pointer transition-colors ${rowClass}`}
                          >
                            <RadioGroupItem
                              id={optId}
                              value={String(optIdx)}
                              disabled={progress.quizSubmitted}
                              className="mt-0.5"
                            />
                            <span className="text-sm leading-relaxed font-normal">{opt}</span>
                          </Label>
                        )
                      })}
                    </RadioGroup>

                    {progress.quizSubmitted && (
                      <div className="rounded-md bg-muted/60 border border-border px-3.5 py-2.5 text-sm text-muted-foreground leading-relaxed">
                        <span className="font-semibold text-foreground mr-1.5">Giải thích:</span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {!progress.quizSubmitted && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-sm text-muted-foreground">
                  Đã chọn {answeredCount}/{totalQuizzes} câu hỏi
                </span>
                <Button
                  onClick={() => onSubmitQuiz(correctCount, totalQuizzes)}
                  disabled={!allAnswered}
                  className="sqa-btn-press"
                >
                  Chấm điểm trắc nghiệm
                </Button>
              </div>
            )}
          </TabsContent>

          {/* MULTI-ESSAY TAB */}
          <TabsContent value="essay" className="space-y-6 mt-0">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-secondary/40 px-4 py-3 text-sm">
              <span className="text-foreground font-medium">
                Gồm {totalEssays} câu tự luận ngắn bám sát từng ý chính của Mục {section.code}
              </span>
              <Badge variant={allEssaysDone ? "default" : "outline"} className="font-mono text-xs">
                Đã nộp {submittedEssaysCount}/{totalEssays} câu
              </Badge>
            </div>

            <div className="space-y-6">
              {section.essays.map((essay, idx) => (
                <SingleEssayCard
                  key={essay.id}
                  index={idx}
                  essay={essay}
                  attempt={progress.essayAttempts[essay.id] ?? EMPTY_ESSAY_ATTEMPT}
                  onChangeText={(text) => onChangeEssay(essay.id, text)}
                  onSubmit={() => onSubmitEssay(essay.id)}
                  onToggleSelfCheck={(rubricIdx, checked) =>
                    onToggleSelfCheck(essay.id, rubricIdx, checked)
                  }
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

interface SingleEssayCardProps {
  index: number
  essay: EssayPrompt
  attempt: EssayAttempt
  onChangeText: (text: string) => void
  onSubmit: () => void
  onToggleSelfCheck: (rubricIdx: number, checked: boolean) => void
}

function SingleEssayCard({
  index,
  essay,
  attempt,
  onChangeText,
  onSubmit,
  onToggleSelfCheck,
}: SingleEssayCardProps) {
  const [modelOpen, setModelOpen] = useState<boolean>(true)

  const rubricEvaluation = useMemo(() => {
    const normalized = normalizeText(attempt.text)
    return essay.rubricPoints.map((point) => {
      const matched = point.keywords.some((kw) => normalized.includes(normalizeText(kw)))
      return { ...point, matched }
    })
  }, [attempt.text, essay.rubricPoints])

  const matchedCount = rubricEvaluation.filter((r) => r.matched).length
  const charCount = attempt.text.trim().length
  const canSubmit = charCount >= essay.minChars

  return (
    <div className="rounded-md border border-border bg-background/50 p-4 sm:p-5 space-y-4">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-[11px] border-primary/40 text-primary">
              BÀI TỰ LUẬN {index + 1}
            </Badge>
            {essay.topic && (
              <Badge variant="secondary" className="text-[11px] font-medium">
                {essay.topic}
              </Badge>
            )}
          </div>
          {attempt.submitted ? (
            <Badge className="bg-primary text-primary-foreground text-[11px] gap-1">
              <CheckCircle2 className="h-3 w-3" /> Đã nộp
            </Badge>
          ) : (
            <span className="text-xs text-muted-foreground font-mono">
              Tối thiểu {essay.minChars} ký tự
            </span>
          )}
        </div>

        <p className="text-[15px] font-medium leading-relaxed whitespace-pre-line text-foreground">
          {essay.question}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">Gợi ý: </span>
          {essay.hint}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`essay-${essay.id}`} className="text-xs font-medium text-muted-foreground">
          Câu trả lời của bạn (Bài {index + 1})
        </Label>
        <Textarea
          id={`essay-${essay.id}`}
          rows={5}
          placeholder="Nhập phân tích ngắn gọn, rõ ý bằng tiếng Việt..."
          value={attempt.text}
          onChange={(e) => onChangeText(e.target.value)}
          className="text-sm leading-relaxed bg-card resize-y"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-mono">
            {charCount} / {essay.minChars} ký tự tối thiểu
          </span>
          <Button
            size="sm"
            onClick={() => {
              onSubmit()
              setModelOpen(true)
            }}
            disabled={!canSubmit}
            className="gap-1.5 sqa-btn-press"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {attempt.submitted ? `Cập nhật Bài ${index + 1}` : `Nộp Bài ${index + 1} & Chấm Rubric`}
          </Button>
        </div>
      </div>

      {attempt.submitted && (
        <div className="space-y-3.5 pt-2">
          <Separator />
          <Alert className="border-primary/40 bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
            <AlertTitle>
              Nhận diện ý chính: {matchedCount}/{essay.rubricPoints.length} tiêu chí
            </AlertTitle>
            <AlertDescription className="mt-0.5 text-xs sm:text-sm">
              Tự rà lại từng tiêu chí Rubric và đối chiếu với đáp án mẫu bên dưới.
            </AlertDescription>
          </Alert>

          <div className="rounded-md border border-border p-3.5 space-y-2.5 bg-card/70">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Rubric tự đánh giá
            </p>
            <div className="space-y-2">
              {rubricEvaluation.map((item, rIdx) => {
                const isChecked = attempt.selfChecks[rIdx] ?? item.matched
                return (
                  <div key={item.label} className="flex items-start gap-2.5">
                    <Checkbox
                      id={`rubric-${essay.id}-${rIdx}`}
                      checked={isChecked}
                      onCheckedChange={(val) => onToggleSelfCheck(rIdx, Boolean(val))}
                      className="mt-0.5"
                    />
                    <div className="space-y-0.5 flex-1">
                      <Label
                        htmlFor={`rubric-${essay.id}-${rIdx}`}
                        className="text-sm font-normal leading-snug cursor-pointer"
                      >
                        {item.label}
                      </Label>
                      <div>
                        <Badge
                          variant={item.matched ? "default" : "outline"}
                          className="text-[10px] font-mono px-1.5 py-0"
                        >
                          {item.matched ? "Phát hiện ý chính ✓" : "Kiểm tra lại ý này"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <Collapsible open={modelOpen} onOpenChange={setModelOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="sm" className="w-full justify-between sqa-btn-press">
                <span className="font-medium">Xem đáp án mẫu chuẩn (Bài {index + 1})</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${modelOpen ? "rotate-180" : ""}`}
                />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2.5">
              <div className="rounded-md border border-primary/30 bg-secondary/50 p-3.5 text-sm leading-relaxed text-foreground">
                {essay.modelAnswer}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      )}
    </div>
  )
}
