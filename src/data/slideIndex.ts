import { COURSE_CHAPTERS } from "./course"

export const TEXTBOOK_PDF_URL = "/docs/bai-giang-dbclpm-ript.pdf"
export const TEXTBOOK_TOTAL_SLIDES = 394

export interface SlideSectionNode {
  sectionId: string | null // null for non-lesson front matter (Slides 1-4)
  code: string
  title: string
  startSlide: number
  endSlide: number
}

export interface SlideChapterNode {
  chapterId: number // 0 = Mở đầu, 1..7 = Chương 1..7
  code: string
  shortLabel: string
  title: string
  startSlide: number
  endSlide: number
  sections: SlideSectionNode[]
}

export function parseSlideRange(rangeText: string): { start: number; end: number } {
  const nums = rangeText.match(/\d+/g)
  if (!nums || nums.length === 0) return { start: 1, end: 1 }
  const start = Number(nums[0])
  const end = nums.length > 1 ? Number(nums[1]) : start
  return { start, end }
}

const INTRO_CHAPTER: SlideChapterNode = {
  chapterId: 0,
  code: "Mở đầu",
  shortLabel: "Mở đầu",
  title: "Bìa, Đề cương học phần & Tài liệu tham khảo",
  startSlide: 1,
  endSlide: 4,
  sections: [
    {
      sectionId: null,
      code: "0.0",
      title: "Giới thiệu môn học (45 tiết) & Tài liệu tham khảo",
      startSlide: 1,
      endSlide: 4,
    },
  ],
}

const PDF_CHAPTERS = COURSE_CHAPTERS.filter((c) => c.id <= 7)

export const SLIDE_CHAPTER_INDEX: SlideChapterNode[] = [
  INTRO_CHAPTER,
  ...PDF_CHAPTERS.map((chapter, chIdx) => {
    const isLastChapter = chIdx === PDF_CHAPTERS.length - 1
    const chRange = parseSlideRange(chapter.slideRange)
    const chapterEnd = isLastChapter ? Math.max(chRange.end, TEXTBOOK_TOTAL_SLIDES) : chRange.end

    const sections: SlideSectionNode[] = chapter.sections.map((sec, sIdx) => {
      const sRange = parseSlideRange(sec.slideRange)
      const isLastSectionOfCourse = isLastChapter && sIdx === chapter.sections.length - 1
      return {
        sectionId: sec.id,
        code: sec.code,
        title: sec.title,
        startSlide: sRange.start,
        endSlide: isLastSectionOfCourse ? Math.max(sRange.end, TEXTBOOK_TOTAL_SLIDES) : sRange.end,
      }
    })

    return {
      chapterId: chapter.id,
      code: chapter.code,
      shortLabel: `Ch.${chapter.id}`,
      title: chapter.title,
      startSlide: chRange.start,
      endSlide: chapterEnd,
      sections,
    }
  }),
]

export interface ResolvedSlideLocation {
  slide: number
  chapter: SlideChapterNode
  section: SlideSectionNode | null
  isChapterCover: boolean
}

export function locateSlide(slideNumber: number): ResolvedSlideLocation {
  const clamped = Math.max(1, Math.min(TEXTBOOK_TOTAL_SLIDES, Math.round(slideNumber)))

  const chapter =
    SLIDE_CHAPTER_INDEX.find((c) => clamped >= c.startSlide && clamped <= c.endSlide) ??
    SLIDE_CHAPTER_INDEX[SLIDE_CHAPTER_INDEX.length - 1]

  const section =
    chapter.sections.find((s) => clamped >= s.startSlide && clamped <= s.endSlide) ?? null

  const isChapterCover = chapter.chapterId > 0 && clamped === chapter.startSlide && section === null

  return {
    slide: clamped,
    chapter,
    section,
    isChapterCover,
  }
}

export function getStartSlideForSection(sectionId: string): number {
  for (const ch of SLIDE_CHAPTER_INDEX) {
    for (const sec of ch.sections) {
      if (sec.sectionId === sectionId) return sec.startSlide
    }
  }
  return 1
}
