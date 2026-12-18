import type { Chapter, ResolvedChapter, ResolvedSection } from "@/types/course"
import { chapter1 } from "./chapters/chapter1"
import { chapter2 } from "./chapters/chapter2"
import { chapter3 } from "./chapters/chapter3"
import { chapter4 } from "./chapters/chapter4"
import { chapter5 } from "./chapters/chapter5"
import { chapter6 } from "./chapters/chapter6"
import { chapter7 } from "./chapters/chapter7"
import { chapter8 } from "./chapters/chapter8"
import { EXPAND_PART_1 } from "./assessments/expandPart1"
import { EXPAND_PART_2 } from "./assessments/expandPart2"

const ALL_EXPANSIONS = {
  ...EXPAND_PART_1,
  ...EXPAND_PART_2,
}

export const COURSE_META = {
  title: "Đảm bảo chất lượng phần mềm",
  shortTitle: "SQA Crash Course",
  institution: "Viện Khoa học Kỹ thuật Bưu điện (RIPT) — Hà Nội, 2026",
  creditsHours: 45,
  breakdown: {
    theory: 36,
    exercises: 8,
    labs: 4,
    selfStudy: 1,
    totalSlides: 394,
  },
  references: [
    "Bài giảng môn học “Đảm bảo chất lượng phần mềm”, Học viện Công nghệ Bưu chính Viễn thông, 2020.",
    "Giáo trình “Kiểm thử và Đảm bảo chất lượng phần mềm”, Nhà xuất bản Bách khoa – Hà Nội, 2011.",
    "Mastering Software Quality Assurance: Best Practices, Tools and Techniques for Software Developers, Murali Chemuturi, J. Ross Publication Inc., 2011.",
  ],
}

const RAW_CHAPTERS: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
]

export const COURSE_CHAPTERS: ResolvedChapter[] = RAW_CHAPTERS.map((chapter) => ({
  ...chapter,
  sections: chapter.sections.map((sec): ResolvedSection => {
    const { essay, essays: inlineEssays, ...rest } = sec
    const expansion = ALL_EXPANSIONS[sec.id]
    const firstEssay = {
      ...essay,
      topic: expansion?.firstEssayTopic ?? essay.topic,
    }
    const mergedEssays = [
      firstEssay,
      ...(inlineEssays ?? []),
      ...(expansion?.extraEssays ?? []),
    ]
    return {
      ...rest,
      quizzes: [...sec.quizzes, ...(expansion?.extraQuizzes ?? [])],
      essays: mergedEssays,
    }
  }),
}))

export const ALL_SECTIONS: ResolvedSection[] = COURSE_CHAPTERS.flatMap((c) => c.sections)

export const TOTAL_QUIZZES = ALL_SECTIONS.reduce((acc, s) => acc + s.quizzes.length, 0)
export const TOTAL_ESSAYS = ALL_SECTIONS.reduce((acc, s) => acc + s.essays.length, 0)
export const TOTAL_DURATION_MIN = ALL_SECTIONS.reduce((acc, s) => acc + s.durationMin, 0)

export interface GlossaryItem {
  term: string
  chapter: string
  definition: string
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: "Error / Fault / Failure",
    chapter: "Chương 1",
    definition:
      "Error: sai lầm do con người gây ra; Fault: sai sót tồn tại trong mã nguồn/thiết kế; Failure: hỏng hóc quan sát được ở đầu ra khi Fault bị kích hoạt và lan truyền.",
  },
  {
    term: "Verification vs Validation",
    chapter: "Chương 1",
    definition:
      "Verification (Xác minh): kiểm tra xây dựng đúng theo đặc tả/công đoạn trước (in-house). Validation (Thẩm định): kiểm chứng sản phẩm cuối đáp ứng đúng yêu cầu thực tế khách hàng.",
  },
  {
    term: "Mô hình McCall (3 nhóm, 11 yếu tố)",
    chapter: "Chương 1",
    definition:
      "Vận hành (Correctness, Reliability, Efficiency, Integrity, Usability) • Rà soát (Maintainability, Flexibility, Testability) • Chuyển giao (Portability, Reusability, Interoperability).",
  },
  {
    term: "Nguyên lý Pareto (80/20)",
    chapter: "Chương 2",
    definition:
      "Khoảng 80% lỗi của hệ thống phần mềm thường tập trung tại khoảng 20% các module phức tạp nhất → cần ưu tiên kiểm thử dựa trên rủi ro.",
  },
  {
    term: "Formal DR vs Inspection vs Walkthrough",
    chapter: "Chương 3",
    definition:
      "Formal DR là hình thức duy nhất phê duyệt thiết kế. Inspection chặt chẽ, có đào tạo & checklist, Presenter KHÔNG là tác giả. Walkthrough ít hình thức hơn, tác giả tự trình bày.",
  },
  {
    term: "Driver & Stub",
    chapter: "Chương 4",
    definition:
      "Driver (Bộ lái): hàm main giả lập cấp trên gọi và truyền dữ liệu xuống module đang test. Stub (Cuống): đoạn mã giả lập module cấp dưới trả về giá trị cố định.",
  },
  {
    term: "4 Công thức BVA (n biến)",
    chapter: "Chương 5",
    definition:
      "Standard BVA: 4n + 1 • Robustness: 6n + 1 (thêm Min-, Max+) • Worst-case: 5ⁿ • Robust Worst-case: 7ⁿ.",
  },
  {
    term: "Độ phức tạp Cyclomatic V(G)",
    chapter: "Chương 6",
    definition:
      "V(G) = E − N + 2 = P + 1 = số miền phẳng. Là số đường thi hành tuyến tính độc lập cơ bản. Nếu V(G) > 10 nên tách nhỏ module.",
  },
  {
    term: "9 cặp đôi Luồng dữ liệu (d, r, u)",
    chapter: "Chương 6",
    definition:
      "Bình thường: dr, rd, rr, ru, ud • Bất thường nghi ngờ: dd, du • Lỗi: ur, uu (và ~r, ~u ở đầu chu kỳ sống biến).",
  },
  {
    term: "Tháp kiểm thử (Test Pyramid)",
    chapter: "Chương 7",
    definition:
      "Từ đáy lên đỉnh: Unit/Component Tests (JUnit) → Acceptance/API Tests (Postman) → GUI Tests (Selenium) → Manual Tests.",
  },
  {
    term: "ISO 9001 vs ISO/IEC 25010 & IEEE 730/829/1028",
    chapter: "Chương 8",
    definition:
      "ISO 9001 đánh giá hệ thống quản lý chất lượng (hướng quy trình). ISO/IEC 25010 đánh giá chất lượng sản phẩm (8 đặc tính: Chức năng, Hiệu năng, Tương thích, Sử dụng, Tin cậy, Bảo mật, Bảo trì, Khả chuyển). IEEE 730 = SQAP, IEEE 829 = Tài liệu kiểm thử, IEEE 1028 = Rà soát.",
  },
  {
    term: "CMMI (5 mức) & Chứng chỉ ISTQB",
    chapter: "Chương 8",
    definition:
      "CMMI: 1. Initial (tự phát) → 2. Managed (cấp dự án) → 3. Defined (cấp tổ chức) → 4. Quantitatively Managed (định lượng thống kê) → 5. Optimizing (tối ưu liên tục). ISTQB: Foundation (CTFL) → Advanced (CTAL) → Expert (CTEL).",
  },
]

export function getSectionById(id: string): ResolvedSection | undefined {
  return ALL_SECTIONS.find((s) => s.id === id)
}

export function getSectionIndex(id: string): number {
  return ALL_SECTIONS.findIndex((s) => s.id === id)
}

export function getChapterById(id: number): ResolvedChapter | undefined {
  return COURSE_CHAPTERS.find((c) => c.id === id)
}
