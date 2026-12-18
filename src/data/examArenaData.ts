export interface TodaySprintTask {
  id: string
  phase: string
  title: string
  durationMin: number
  pointsTarget: string
  actionTab: "blitz" | "flashcards" | "challenges" | "sschool" | "mock"
  detail: string
}

export const TODAY_STUDY_SPRINTS: TodaySprintTask[] = [
  {
    id: "sprint-1",
    phase: "Chặng 1",
    title: "Nạp nhanh công thức, CMM 18 KPA & FR-03",
    durationMin: 35,
    pointsTarget: "Câu 1 (3,5đ)",
    actionTab: "flashcards",
    detail: "Lật trọn bộ 22 thẻ Flashcard (12 câu hay hỏi 8 chương, SW-CMM 18 KPA, ISO 9000-3, FR-03 & 4 project S-School).",
  },
  {
    id: "sprint-2",
    phase: "Chặng 2",
    title: "Đấu trường Speed Blitz Lý thuyết 8 Chương",
    durationMin: 30,
    pointsTarget: "Câu 1 (3,5đ)",
    actionTab: "blitz",
    detail: "Chơi 2–3 lượt Speed Blitz 20 giây/câu để tạo phản xạ chọn nhanh và sửa ngay các câu hay nhầm.",
  },
  {
    id: "sprint-3",
    phase: "Chặng 3",
    title: "Thực chiến Ngân hàng Ví dụ S-School (4,5đ)",
    durationMin: 60,
    pointsTarget: "Câu 2 (4,5đ)",
    actionTab: "challenges",
    detail: "Giải đủ 9 bài vận dụng S-School (FR-03 BVA, Năm học EP/V(G), Sĩ số 35, Pairwise 16 cặp, Đơn nghỉ phép, Vòng lặp, Đổi yêu cầu).",
  },
  {
    id: "sprint-4",
    phase: "Chặng 4",
    title: "Học thuộc Phiếu FR-03 (0,8đ) & Thi thử 75p",
    durationMin: 75,
    pointsTarget: "0,8đ + 8,0đ",
    actionTab: "sschool",
    detail: "Thuộc 8 quy tắc BR-03.1..03.8, BB-01..03, WB-01..02, PL-01..05 rồi làm đề thi thử 75 phút căn giờ viết giấy.",
  },
]

export interface ExamFlashcard {
  id: string
  chapter: string
  category: "Phân biệt" | "Công thức" | "Quy trình" | "S-School"
  front: string
  back: string
  examTip: string
}

export const EXAM_FLASHCARDS: ExamFlashcard[] = [
  {
    id: "fc-01",
    chapter: "Chương 1",
    category: "Phân biệt",
    front: "Phân biệt Error – Fault – Failure?",
    back: "Error: sai lầm do CON NGƯỜI gây ra. Fault: sai sót nằm trong MÃ NGUỒN / THIẾT KẾ. Failure: hỏng hóc quan sát được ở ĐẦU RA khi Fault được kích hoạt và lan truyền.",
    examTip: "Nhớ ví dụ numZero([2,7,0]): Fault chạy nhưng không lan truyền → KHÔNG gây Failure.",
  },
  {
    id: "fc-02",
    chapter: "Chương 1",
    category: "Phân biệt",
    front: "Verification (Xác minh) vs Validation (Thẩm định) vs Qualification?",
    back: "Verification: 'Xây dựng sản phẩm đúng chưa?' (đúng đặc tả công đoạn trước, in-house). Validation: 'Xây đúng sản phẩm khách cần chưa?' (nghiệm thu cuối). Qualification: đánh giá khả năng vận hành & BẢO TRÌ lâu dài.",
    examTip: "Có thể ĐẠT Verification nhưng TRƯỢT Validation nếu đặc tả ban đầu hiểu sai ý khách hàng.",
  },
  {
    id: "fc-03",
    chapter: "Chương 1",
    category: "Phân biệt",
    front: "Tester (KS Kiểm định) vs QA (KS Chất lượng)?",
    back: "Tester hướng SẢN PHẨM (Product): chạy thử tìm lỗi, báo lỗi để sửa. QA hướng QUY TRÌNH (Process): giám sát tuân thủ chuẩn mực, quy trình, tài liệu để PHÒNG NGỪA lỗi từ đầu.",
    examTip: "Trong biểu đồ Venn (Ch.2): Testing là tập con nằm bên trong QA (Testing ⊂ SQA).",
  },
  {
    id: "fc-04",
    chapter: "Chương 1",
    category: "Công thức",
    front: "3 nhóm và 11 yếu tố trong mô hình chất lượng McCall?",
    back: "1) Vận hành (5): Correctness, Reliability, Efficiency, Integrity, Usability. 2) Rà soát (3): Maintainability, Flexibility, Testability. 3) Chuyển giao (3): Portability, Reusability, Interoperability.",
    examTip: "Integrity = bảo mật/phân quyền; Efficiency = CPU/RAM/pin; Portability = chuyển HĐH/phần cứng.",
  },
  {
    id: "fc-05",
    chapter: "Chương 2",
    category: "Quy trình",
    front: "Ánh xạ 4 tầng trong Mô hình Chữ V (V-Model)?",
    back: "Requirement Analysis ↔ Acceptance Test • System Design ↔ System Test • Architecture Design ↔ Integration Test • Module Design ↔ Unit Test.",
    examTip: "Giúp lập kế hoạch kiểm thử sớm song song từng pha phân tích/thiết kế.",
  },
  {
    id: "fc-06",
    chapter: "Chương 2",
    category: "Công thức",
    front: "Nguyên lý Pareto (80/20) & Quy luật chi phí sửa lỗi (Capers Jones)?",
    back: "Pareto: ~80% lỗi tập trung ở ~20% module phức tạp → ưu tiên kiểm thử theo rủi ro. Chi phí sửa lỗi tăng theo hàm mũ: Coding ($25) → Unit ($130) → Funct ($250) → Field ($1,000) → Post-Release ($14,000, gấp ~20x+).",
    examTip: "Dùng để giải thích vì sao phải rà soát & lập kế hoạch test ngay từ pha yêu cầu.",
  },
  {
    id: "fc-07",
    chapter: "Chương 2",
    category: "Phân biệt",
    front: "Kiểm thử Tĩnh (Static) vs Động (Dynamic) & Nối tầng vs Độc lập?",
    back: "Static: KHÔNG chạy code (Review, Inspection, Walkthrough, Static Analysis — Verification). Dynamic: CÓ chạy code (Unit, System, UAT — Validation). Nối tầng: nhỏ gọn nhưng 1 ca sai kéo ca sau sai; Độc lập: chạy riêng mọi lúc nhưng cồng kềnh.",
    examTip: "Bộ 3 của Test Case chuẩn: { Input, Steps, Expected Output }.",
  },
  {
    id: "fc-08",
    chapter: "Chương 3",
    category: "Phân biệt",
    front: "So sánh Formal DR vs Inspection vs Walkthrough?",
    back: "Formal DR: DUY NHẤT có quyền phê duyệt thiết kế (3 quyết định: Đầy đủ / Từng phần / Từ chối; Review Leader ngoài dự án). Inspection: chặt chẽ, có đào tạo + Checklist, Presenter KHÔNG là tác giả. Walkthrough: ít hình thức hơn, Tác giả LÀ Presenter.",
    examTip: "Quy tắc thời gian Peer Review: tối đa 2 giờ/phiên (hoặc ≤ 2 ngày).",
  },
  {
    id: "fc-09",
    chapter: "Chương 4",
    category: "Quy trình",
    front: "5 giai đoạn quy trình kiểm thử & Input/Output chính?",
    back: "1) Planning → Test Plan; 2) Analysis & Design → Test Cases, Procedures, Test Data; 3) Implementation & Execution → Test Results, Defects; 4) Report & Evaluation → Test Reports, Exit Criteria; 5) Test Closure → Test Report Summary.",
    examTip: "3 câu hỏi nền tảng: Tính chất (Tại sao?), Bước (Khi nào?), Kỹ thuật (Bằng cách nào?).",
  },
  {
    id: "fc-10",
    chapter: "Chương 4",
    category: "Phân biệt",
    front: "Driver vs Stub & 4 chiến lược Tích hợp + Alpha vs Beta?",
    back: "Driver thay module CHA (gọi xuống); Stub thay module CON (trả giá trị cố định). Bottom-up tiết kiệm Stub; Top-down cần nhiều Stub nhưng thấy lỗi kiến trúc sớm; Sandwich kết hợp 2 chiều; Big-bang khó khoanh vùng. Alpha: môi trường phát triển, dữ liệu giả lập; Beta: môi trường thực khách hàng, dữ liệu thực.",
    examTip: "Debug: Loại trừ nguyên nhân (nhị phân, tốt cho dự án lớn) vs Theo vết (Backtracking, tốt cho chương trình nhỏ).",
  },
  {
    id: "fc-11",
    chapter: "Chương 5",
    category: "Công thức",
    front: "4 Công thức Phân tích giá trị biên (BVA) với n biến đầu vào?",
    back: "1) Standard BVA: 4n + 1 (Min, Min+, Nom, Max-, Max) • 2) Robustness: 6n + 1 (thêm Min-, Max+ test ngoại lệ) • 3) Worst-case: 5ⁿ • 4) Robust Worst-case: 7ⁿ.",
    examTip: "Ví dụ Tam giác (n=3, 1..200): Standard = 13, Robustness = 19, Worst-case = 125, Robust Worst-case = 343.",
  },
  {
    id: "fc-12",
    chapter: "Chương 5",
    category: "Công thức",
    front: "4 nguyên tắc Phân lớp tương đương (EP) & Bảng quyết định?",
    back: "EP: (1) Vùng giá trị [a,b] → 1 hợp lệ + 2 không hợp lệ; (2) Số lượng; (3) Tập rời rạc k phần tử → k lớp hợp lệ + 1 không hợp lệ; (4) Điều kiện đặc biệt → 1 hợp lệ + 1 không hợp lệ. Bảng quyết định: n điều kiện nhị phân → 2ⁿ cột trước rút gọn, dùng '–' để gộp điều kiện không ảnh hưởng.",
    examTip: "Đừng quên tách lớp hợp lệ riêng nếu có các mức xử lý khác nhau (như 4 mức Password hay giảm 5% vs 10%).",
  },
  {
    id: "fc-13",
    chapter: "Chương 5",
    category: "Công thức",
    front: "4 cấp phủ Chuyển dịch trạng thái & Cận dưới Pairwise Testing?",
    back: "Trạng thái: Cấp 1 (mỗi trạng thái ≥ 1 lần), Cấp 2 (mỗi sự kiện/chuyển tiếp ≥ 1 lần), Cấp 3 (mọi path từ đầu đến cuối — bất khả thi nếu có vòng lặp), Cấp 4 (mỗi path tuyến tính). Pairwise: giả thuyết hầu hết lỗi do tương tác cặp 2 tham số; cận dưới tối thiểu = tích 2 miền lớn nhất (VD PowerPoint: 384 → 13 TC).",
    examTip: "Với 3 tham số kích thước (A, B, C) có A ≥ B ≥ C thì Pairwise cần tối thiểu A × B test cases.",
  },
  {
    id: "fc-14",
    chapter: "Chương 6",
    category: "Phân biệt",
    front: "5 cấp độ phủ kiểm thử hộp trắng (Cấp 0 → Cấp 4)?",
    back: "Cấp 0: test đại. Cấp 1 (Lệnh): mỗi câu lệnh chạy ≥ 1 lần. Cấp 2 (Nhánh): mỗi quyết định chạy cả T & F (ĐẢM BẢO Cấp 1). Cấp 3 (Điều kiện con): mỗi điều kiện con nhận cả T & F (CHƯA CHẮC đảm bảo Cấp 2!). Cấp 4: kết hợp cả Nhánh & Điều kiện con.",
    examTip: "Ví dụ kinh điển hàm foo: foo(0,0,0,0) & foo(1,1,1,1) đạt 100% Phủ lệnh nhưng bỏ sót lỗi chia 0!",
  },
  {
    id: "fc-15",
    chapter: "Chương 6",
    category: "Công thức",
    front: "3 công thức tính Độ phức tạp Cyclomatic V(G) & Ngưỡng cảnh báo?",
    back: "1) V(G) = E − N + 2 • 2) V(G) = P + 1 (nhớ TÁCH điều kiện ghép &&, || thành từng nút nhị phân riêng!) • 3) V(G) = Số miền phẳng (tính cả miền bao ngoài). Ngưỡng cảnh báo: V(G) > 10 → nên tách nhỏ module.",
    examTip: "Mỗi đường tuyến tính độc lập mới phải chứa ít nhất 1 cạnh/lệnh mới chưa xuất hiện trước đó.",
  },
  {
    id: "fc-16",
    chapter: "Chương 6",
    category: "Công thức",
    front: "7 mốc Vòng lặp đơn & Bảng 9 cặp đôi Luồng dữ liệu (d, r, u)?",
    back: "Vòng lặp đơn (max n): 0, 1, 2, k điển hình, n−1, n, n+1 (ngoài biên). Luồng dữ liệu: Mở đầu ~d (bình thường), ~r (LỖI chưa khởi tạo), ~u (bất thường). 9 cặp: Bình thường (dr, rd, rr, ru, ud) • Nghi ngờ (dd, du) • LỖI (ur, uu).",
    examTip: "Vòng lặp lồng: bắt đầu từ vòng TRONG CÙNG (đặt vòng ngoài ở min) rồi dịch dần ra ngoài.",
  },
  {
    id: "fc-17",
    chapter: "Chương 7",
    category: "Phân biệt",
    front: "Tháp kiểm thử (Test Pyramid) & Các công cụ SQA tiêu biểu?",
    back: "Đáy rộng → Đỉnh hẹp: Unit (JUnit/NUnit) → API (Postman/Apigee/Tosca) → GUI (Selenium WebDriver+Grid / Appium) → Manual. Quản lý lỗi: Bugzilla, Redmine (Gantt/Wiki), JIRA (Agile). Hiệu năng: JMeter (Java CLI), LoadRunner. Bảo mật: OWASP ZAP (Intercepting Proxy), Wapiti, W3af (Python).",
    examTip: "Load = mức tải xác định; Volume = khối lượng dữ liệu lớn; Stress = đẩy vượt ngưỡng tải.",
  },
  {
    id: "fc-18",
    chapter: "Chương 8",
    category: "Phân biệt",
    front: "ISO 9001 & ISO 9000-3 vs ISO/IEC 25010 (8 đặc tính) & Chuẩn IEEE?",
    back: "ISO 9001 (và ISO 9000-3 hướng dẫn áp dụng cho phần mềm): hệ thống quản lý chất lượng (hướng QUY TRÌNH). ISO/IEC 25010 (từ 9126): chất lượng SẢN PHẨM gồm 8 đặc tính (Phù hợp chức năng, Hiệu năng, Tương thích, Sử dụng, Tin cậy, Bảo mật, Bảo trì, Khả chuyển). IEEE 730 = SQAP, IEEE 829 = Tài liệu kiểm thử, IEEE 1028 = Rà soát.",
    examTip: "Câu 1 hay hỏi ISO 9001 + ISO 9000-3 (quy trình) so với ISO 25010/McCall (sản phẩm).",
  },
  {
    id: "fc-19",
    chapter: "Chương 8",
    category: "Quy trình",
    front: "5 mức trưởng thành CMM (18 KPA) / CMMI & Chứng chỉ ISTQB?",
    back: "SW-CMM 5 mức & 18 KPA: 1. Khởi đầu/Initial (0) → 2. Lặp/Managed (6, cấp dự án) → 3. Xác lập/Defined (7, cấp tổ chức) → 4. Kiểm soát/Quantitatively Managed (2, thống kê) → 5. Tối ưu/Optimizing (3, cải tiến liên tục). Tổng 0+6+7+2+3 = 18 KPA. ISTQB: Foundation (CTFL) → Advanced (CTAL) → Expert (CTEL).",
    examTip: "Ghi song song cả tên CMMI hiện đại và số KPA (0–6–7–2–3) để khớp tuyệt đối đáp án chấm thi!",
  },
  {
    id: "fc-20",
    chapter: "Project S-School",
    category: "S-School",
    front: "Tóm tắt 'ruột' FR-03 Nhập điểm cho Phiếu kiểm tra phòng thi (0,8đ)?",
    back: "Chức năng: FR-03 / UC-03 Nhập điểm kiểm tra định kỳ (tương ứng FR-5.3 / UC16, core-school). 8 quy tắc: BR-03.1 (đúng phân công → 403), BR-03.2 (HS ACTIVE/học kỳ/môn đúng khối), BR-03.3 (HK OPEN chưa khóa), BR-03.4 (có ít nhất 1 trong 3: điểm/mức/nhận xét), BR-03.5 (điểm nguyên 0–10), BR-03.6 (đúng bảng môn–khối–kỳ), BR-03.7 (bắt buộc mức đánh giá), BR-03.8 (ngày trong HK, đầu điểm chưa khóa).",
    examTip: "Báo cáo chung: BVA (BB-01=0, BB-02=10, BB-03=11) + Branch Coverage trên mã thật validateAssessment (WB-01=11 → 1→2→6; WB-02=8 → 1→2→8).",
  },
  {
    id: "fc-21",
    chapter: "Project S-School",
    category: "S-School",
    front: "Con số thật trong code của 4 project S-School để lấy ví dụ cho câu 4,5đ?",
    back: "1) core-school: điểm nguyên 0–10; khối 1–5; sĩ số tối đa mặc định 35 (≥ 1); năm học YYYY-YYYY (năm sau = năm trước + 1); đơn nghỉ: từ ngày ≤ đến ngày, có lý do. 2) sso-qlso: mật khẩu ≥ 8 ký tự & khác cũ; sai 5 lần email+IP → khóa 15 phút; tối đa 60 lần/phút/IP. 3) finance: đợt thu 1–500 HS; 0 ≤ miễn giảm ≤ tiền gốc; không hủy PAID/PARTIAL. 4) work-core: limit xem 1–100; tối đa 1.000 người nhận.",
    examTip: "Chỉ cần thuộc các phần dễ này, tránh chọn ký số 4 cấp hay bán trú RPC để viết nhanh trên giấy!",
  },
  {
    id: "fc-22",
    chapter: "Project S-School",
    category: "S-School",
    front: "Ngân hàng 8 kỹ thuật → 1 ví dụ S-School chuẩn (câu vận dụng 4,5đ)?",
    back: "• EP: Tạo năm học YYYY-YYYY. • BVA: Điểm −1/0/1/9/10/11 (hoặc MK 7/8/9, đợt thu 0/1/2/499/500/501, limit 0/1/2/99/100/101). • Bảng quyết định: Phân lớp sĩ số 35 (3 ĐK → 5 luật R1–R5). • Trạng thái: Đơn nghỉ phép cán bộ (4 trạng thái, S1–S8). • Pairwise: Môn × Kỳ × Khối (12→6 TC, 16 cặp). • Nhánh: validateAssessment (2/2). • Đường cơ sở + Data flow: year.service.ts (N=10, E=12, P=3 → V(G)=4). • Vòng lặp: attendance.ts (0, 1, 2, 5).",
    examTip: "Nhớ quy tắc trình bày: luôn ghi rõ mã BR, giả định, bảng TC 6 cột và câu kết luận độ phủ!",
  },
]

export interface AppliedChallenge {
  id: string
  examSection: "2.1 Yêu cầu & TC" | "2.2 Hộp đen" | "2.3 Hộp trắng" | "2.4 Đổi yêu cầu"
  title: string
  xpReward: number
  scenario: string
  codeSnippet?: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const PRACTICE_CHALLENGES: AppliedChallenge[] = [
  {
    id: "ch-21-1",
    examSection: "2.1 Yêu cầu & TC",
    title: "FR-03 Nhập điểm S-School: Phân tích BR-03.5, BR-03.6 & Bẫy BR-03.7",
    xpReward: 40,
    scenario:
      "Trong chức năng FR-03 (core-school), khi thiết kế Test Case BB-03 kiểm tra biên không hợp lệ `score = 11` cho môn Toán lớp 4A1 Cuối kỳ I, một bạn chỉ điền `Toán, Cuối kỳ, điểm = 11` và bỏ trống trường `mức đánh giá (rating)`. Ngoài ra, một bạn khác nhập `điểm = 9, mức Tốt` cho môn Toán lớp 2A1 Giữa kỳ I.",
    question: "Nhận định nào ĐÚNG theo bộ 8 quy tắc nghiệp vụ FR-03?",
    options: [
      "Cả 2 trường hợp đều hợp lệ và được hệ thống lưu thành công",
      "BB-03 bị thiếu `mức đánh giá` (vi phạm BR-03.7) nên có thể bị từ chối sai nguyên nhân — bắt buộc phải điền kèm mức đánh giá hợp lệ; còn Toán lớp 2A1 Giữa kỳ I bị từ chối theo BR-03.6 vì Toán khối 1–3 chỉ có điểm Cuối kỳ",
      "Toán lớp 2A1 Giữa kỳ I vẫn được lưu bình thường vì điểm 9 nằm trong đoạn [0, 10]",
      "Chỉ cần bỏ trống mức đánh giá để tiết kiệm thời gian nhập liệu cho giáo viên",
    ],
    correctIndex: 1,
    explanation:
      "Mọi TC kiểm tra điểm (BB-01..03, PL-01, PL-03) bắt buộc điền kèm mức đánh giá hợp lệ (BR-03.7) để cô lập nguyên nhân lỗi đúng là trường điểm. Với Toán/Tiếng Việt khối 1–3 chỉ có bài kiểm tra định kỳ cuối kỳ (BR-03.6) → nhập điểm giữa kỳ lớp 2A1 bị từ chối (PL-04).",
  },
  {
    id: "ch-22-1",
    examSection: "2.2 Hộp đen",
    title: "Phân lớp tương đương & Giá trị biên trên S-School (Tạo năm học & Nhập điểm)",
    xpReward: 45,
    scenario:
      "Trong S-School: (1) Chức năng Tạo năm học (`year.service.ts`) yêu cầu mã năm học định dạng `YYYY-YYYY` với `năm sau = năm trước + 1` và `startDate < endDate`. (2) Chức năng Nhập điểm (`FR-03`) yêu cầu điểm số nguyên `x ∈ [0, 10]` (và Đổi mật khẩu `sso-qlso` yêu cầu độ dài ≥ 8 ký tự).",
    question:
      "Bộ dữ liệu kiểm thử nào áp dụng ĐÚNG Phân lớp tương đương (Tạo năm học) và Phân tích giá trị biên (Nhập điểm & Đổi mật khẩu)?",
    options: [
      "Tạo năm học chỉ cần 1 ca '2026-2027'; Nhập điểm chỉ cần thử 5; Đổi mật khẩu thử 10 ký tự",
      "Tạo năm học: hợp lệ '2026-2027', lỗi định dạng '2026/2027' hoặc '26-27', lỗi không liền '2026-2028', lỗi ngày kết thúc ≤ ngày bắt đầu; Nhập điểm biên: −1, 0, 1, 9, 10, 11; Đổi mật khẩu biên: 7, 8, 9 ký tự",
      "Nhập điểm chỉ cần 0 và 10 (không cần −1, 11); Tạo năm học chấp nhận '2026-2028'",
      "Nhập điểm biên: 0, 5, 10; Đổi mật khẩu biên: 1, 5, 20 ký tự",
    ],
    correctIndex: 1,
    explanation:
      "Phân lớp tương đương cho Tạo năm học tách đủ 1 lớp hợp lệ và các lớp lỗi (sai format, năm không liên tiếp, ngược ngày). BVA cho miền nguyên [0, 10] gồm 6 mốc biên −1, 0, 1, 9, 10, 11; mật khẩu ≥ 8 ký tự có 3 mốc quanh biên dưới là 7, 8, 9 ký tự.",
  },
  {
    id: "ch-22-2",
    examSection: "2.2 Hộp đen",
    title: "Bảng quyết định S-School: Quy tắc sĩ số tối đa 35 khi phân lớp (assignClass)",
    xpReward: 45,
    scenario:
      "Hàm `assignClass` (`class-membership.service.ts`) có sĩ số tối đa mặc định 35 và 3 điều kiện: C1 (Lớp còn chỗ: sĩ số < tối đa?), C2 (Có yêu cầu vượt sĩ số?), C3 (Người thao tác là BGH và có lý do?). Quy tắc: (1) Nếu C2=Không: còn chỗ → Xếp lớp; hết chỗ → Từ chối `error-class-full`. (2) Nếu C2=Có và C3=Không → Từ chối 403 `error-class-capacity-override` bất kể còn chỗ hay không. (3) Nếu C2=Có và C3=Có: còn chỗ → Xếp lớp; hết chỗ → Xếp lớp + Ghi nhận người cho phép vượt sĩ số.",
    question: "Từ 2³ = 8 tổ hợp điều kiện ban đầu, khi dùng '–' rút gọn ta thu được bao nhiêu luật và luật R4 (hết chỗ, vượt sĩ số hợp lệ) cho hành động gì?",
    options: [
      "Còn 2 luật; R4 bị từ chối 403",
      "Còn 5 luật (R1–R5); R4 (C1=Không, C2=Có, C3=Có — VD: Hiệu trưởng nhập lý do cho lớp 4A1 đang 35 HS) → Xếp lớp thành công (lên 36 HS) VÀ ghi người cho phép vượt sĩ số",
      "Còn 3 luật; mọi yêu cầu vượt sĩ số đều bị chặn",
      "Bắt buộc giữ nguyên 8 luật, không thể dùng '–'",
    ],
    correctIndex: 1,
    explanation:
      "C1=Có/Không với C2=Không không phụ thuộc C3 (gộp thành R1 và R2); khi C2=Có, C3=Không không phụ thuộc C1 (gộp thành R5 → 403); cộng thêm R3 (Có, Có, Có) và R4 (Không, Có, Có → xếp lớp + ghi người cho phép vượt sĩ số) = đúng 5 luật!",
  },
  {
    id: "ch-22-3",
    examSection: "2.2 Hộp đen",
    title: "Pairwise (Môn × Kỳ × Khối) & Chuyển trạng thái Đơn nghỉ phép cán bộ",
    xpReward: 45,
    scenario:
      "1) Áp dụng Pairwise cho quy tắc BR-03.6 với 3 tham số: Môn {Toán, Tin học, Khoa học} (3), Kỳ {Giữa kỳ, Cuối kỳ} (2), Khối {3, 4} (2). 2) Trong `staff-leave-request.service.ts`, đơn nghỉ phép cán bộ có 4 trạng thái: Chưa có → PENDING (Chờ duyệt) → 3 trạng thái cuối {APPROVED, REJECTED, CANCELLED} không thể quay lại.",
    question: "3 con số kinh điển của bài Pairwise trên (Vét cạn – Tổng số cặp cần phủ – Số TC Pairwise) và số TC tối thiểu phủ chuyển trạng thái hợp lệ (S1–S4) của đơn nghỉ phép là gì?",
    options: [
      "Vét cạn 12 TC, tổng 16 cặp (3×2 + 3×2 + 2×2), rút còn 6 TC Pairwise phủ đủ 16 cặp; Đơn nghỉ phép cần ít nhất 4 chuyển hợp lệ (S1 tạo PENDING, S2→APPROVED, S3→REJECTED, S4→CANCELLED) cộng S5–S8 test chuyển lỗi",
      "Vét cạn 7 TC, tổng 6 cặp, rút còn 3 TC Pairwise; Đơn nghỉ phép chỉ cần 2 TC",
      "Vét cạn 12 TC, tổng 12 cặp, rút còn 12 TC; Đơn nghỉ phép có thể quay từ APPROVED về PENDING",
      "Vét cạn 24 TC, tổng 20 cặp, rút còn 4 TC",
    ],
    correctIndex: 0,
    explanation:
      "Đề thi rất hay hỏi 3 con số Pairwise: Vét cạn = 3×2×2 = 12 TC; mỗi TC chứa C(3,2) = 3 cặp; Tổng cặp = 3×2 + 3×2 + 2×2 = 16 cặp → 6 TC (P1–P6) phủ đủ 16 cặp (cận dưới = 3×2 = 6). Với Đơn nghỉ phép, S1–S4 phủ hết trạng thái & chuyển hợp lệ, S5–S8 kiểm tra chặn hủy/duyệt lại hoặc tự duyệt (403).",
  },
  {
    id: "ch-23-1",
    examSection: "2.3 Hộp trắng",
    title: "Đường cơ sở (McCabe) & Luồng dữ liệu trên mã thật year.service.ts",
    xpReward: 50,
    scenario: "Xét hàm `create` (tạo năm học) trích từ mã nguồn thật `core-school/src/modules/org/services/year.service.ts`:",
    codeSnippet: `1  startDate = dateOnly(data.startDate); endDate = dateOnly(data.endDate)
2  if (startDate >= endDate)
3    throw 'Ngày kết thúc năm học phải sau ngày bắt đầu'
4  if (!/^\\d{4}-\\d{4}$/.test(data.code))
5    throw 'Mã năm học phải có định dạng YYYY-YYYY'
6  [startYear, endYear] = data.code.split('-').map(Number)
7  if (endYear !== startYear + 1)
8    throw 'Năm kết thúc phải liền sau năm bắt đầu'
9  tạo năm học + tự tạo HK1, HK2
10 kết thúc`,
    question: "Giá trị N, E, P, V(G) và cặp def-use của biến `startYear, endYear` nào sau đây CHÍNH XÁC?",
    options: [
      "N = 10, E = 10, P = 2 → V(G) = 3; startYear chỉ dùng ở dòng 9",
      "N = 10 nút, E = 12 cung, P = 3 nút quyết định → V(G) = E − N + 2 = 12 − 10 + 2 = 4 = P + 1 (4 đường P1–P4); `startYear, endYear` định nghĩa (def) ở dòng 6 và dùng (p-use) ở dòng 7 (được phủ bởi P3 và P4)",
      "N = 8, E = 11, P = 4 → V(G) = 5; không có cặp def-use nào",
      "V(G) = 2 chỉ cần 2 Test Case",
    ],
    correctIndex: 1,
    explanation:
      "Đồ thị luồng điều khiển có N = 10 nút, E = 12 cung (1→2, 2→3, 2→4, 3→10, 4→5, 4→6, 5→10, 6→7, 7→8, 7→9, 8→10, 9→10), P = 3 điểm quyết định (dòng 2, 4, 7) → V(G) = 12 − 10 + 2 = 4 = P + 1. Biến `code` dùng ở dòng 4 (p-use) & 6 (c-use); `startYear, endYear` def ở dòng 6, p-use ở dòng 7.",
  },
  {
    id: "ch-23-2",
    examSection: "2.3 Hộp trắng",
    title: "Kiểm thử Vòng lặp (attendance.ts) & Bẫy Phủ nhánh trên validateAssessment",
    xpReward: 50,
    scenario:
      "1) Hàm `attendance` (`core-school/src/modules/academic/utils/attendance.ts`) duyệt danh sách buổi học (không có giới hạn trên) để đếm `totalAbsent` và `excusedAbsent`. 2) Hàm `validateAssessment` có 1 lệnh `if` điều kiện ghép `D1` gồm 5 vế (`score != null && (!isInteger || < 0 || > 10 || !requiresScore)`).",
    question: "Bộ mốc kiểm thử vòng lặp cho `attendance` và nhận định về độ phủ của 2 TC `WB-01 (score=11)`, `WB-02 (score=8)` trên `validateAssessment` nào ĐÚNG?",
    options: [
      "Vòng lặp chỉ cần thử n = 100; WB-01 và WB-02 đã phủ 100% mọi điều kiện con (Cấp 4)",
      "Vòng lặp không giới hạn trên thử 0, 1, 2 và 1 giá trị điển hình (VD: n = 5 → L1..L4); WB-01 và WB-02 đạt 2/2 = 100% Phủ nhánh (Cấp 2) & Phủ câu lệnh, nhưng CHƯA phủ hết từng điều kiện con (Cấp 3/4 — muốn phủ cần thêm score = null, 8.5, −1 và môn không điểm số)",
      "Vòng lặp chỉ cần 1 lần lặp; WB-01 và WB-02 mới đạt 50% Phủ nhánh",
      "Không thể áp dụng kiểm thử nhánh cho điều kiện ghép",
    ],
    correctIndex: 1,
    explanation:
      "Vòng lặp đơn không có cận trên cứng dùng 0, 1, 2 và n điển hình (VD n = 5 → totalAbsent=3, excusedAbsent=2). Ở `validateAssessment`, Phủ nhánh (Cấp 2) chỉ xét Đúng/Sai của toàn biểu thức `if` nên 2 TC đạt 100% nhánh; cần ghi rõ điểm phân biệt này với Phủ điều kiện con!",
  },
  {
    id: "ch-23-3",
    examSection: "2.3 Hộp trắng",
    title: "Phân tích Luồng dữ liệu Giáo trình (Chuỗi d/r/u & 9 cặp bất thường)",
    xpReward: 45,
    scenario: "Xét đoạn mã tính tổng điểm thưởng cho biến `tong` (kết thúc hàm biến `tong` bị hủy `u`):",
    codeSnippet: `int tinhThuong(int diem) {
  int tong = 0;
  tong = diem * 10;
  return 0; // Quên return tong!
}`,
    question: "Chuỗi đời sống (d, r, u) của biến `tong` là gì và chứa những cặp bất thường nào theo bảng 9 cặp đôi Chương 6?",
    options: [
      "`~dru` — hoàn toàn bình thường",
      "`~ddu` — chứa 2 cặp bất thường nghi ngờ lỗi là `dd` (gán đè giá trị 0 chưa từng đọc) và `du` (tính xong rồi hủy mà không hề dùng/return)",
      "`~rdu` — chứa lỗi `~r` dùng biến chưa khởi tạo",
      "`~duu` — chứa lỗi `uu` hủy biến 2 lần",
    ],
    correctIndex: 1,
    explanation:
      "Khởi tạo `tong = 0` (d) → gán đè `tong = diem * 10` (d) → kết thúc hàm hủy biến (u) mà không có thao tác đọc `r` nào ⇒ chuỗi `~ddu`, lộ ngay 2 cặp bất thường `dd` và `du` (còn `ur` là chắc chắn lỗi, `uu` có lẽ lỗi).",
  },
  {
    id: "ch-24-1",
    examSection: "2.4 Đổi yêu cầu",
    title: "Thay đổi yêu cầu FR-03: Cho phép điểm thập phân 1 chữ số & Tin học từ khối 4",
    xpReward: 55,
    scenario:
      "Bộ GD&ĐT cập nhật quy định mới tác động trực tiếp đến FR-03 (`core-school`): (A) Cho phép nhập điểm kiểm tra định kỳ thập phân 1 chữ số sau dấu phẩy (VD: `8,5`); (B) Môn Tin học chỉ bắt buộc có điểm định kỳ từ khối 4 (thay vì khối 3 như hiện tại).",
    question:
      "Theo khung 4 bước (Quy tắc cũ → mới; Phần bị ảnh hưởng; TC sửa/thêm; Phạm vi hồi quy), phân tích nào ĐẦY ĐỦ nhất?",
    options: [
      "Chỉ cần sửa giao diện cho gõ dấu phẩy, giữ nguyên toàn bộ Test Case cũ",
      "(A) Đổi BR-03.5 (nguyên → thập phân 1 chữ số), ảnh hưởng DTO, `validateAssessment`, `calculateScore`: chuyển `8,5` (PL-03) từ lỗi sang hợp lệ, thêm biên `9,9 / 10,0 / 10,1` và lỗi 2 chữ số `8,55`; hồi quy tính kết quả môn, xuất sổ điểm, học bạ. (B) Đổi BR-03.6 & `needsPeriodicScore`: đổi `P4` (Tin học, cuối kỳ, khối 3) thành không nhận điểm; hồi quy nhập điểm Tin học khối 3–5 & tổng hợp kết quả.",
      "Xóa bỏ toàn bộ quy tắc chặn biên trên 10 và kiểm thử lại cả hệ thống bán trú/xe buýt",
      "Chỉ cần chạy lại duy nhất TC `BB-01` (điểm 0)",
    ],
    correctIndex: 1,
    explanation:
      "Trả lời câu 2.4 ăn trọn điểm khi đi đủ 4 bước: (1) Quy tắc cũ → mới (`BR-03.5`, `BR-03.6`); (2) Code/module bị ảnh hưởng (`DTO`, `validateAssessment`, `calculateScore`, `needsPeriodicScore`); (3) TC phải SỬA (`8,5` thành hợp lệ, `P4` đổi kết quả) & THÊM (`9,9/10,0/10,1`, `8,55`); (4) Khoanh vùng hồi quy sát tính năng (sổ điểm, học bạ, tổng hợp kết quả).",
  },
  {
    id: "ch-24-2",
    examSection: "2.4 Đổi yêu cầu",
    title: "Thay đổi yêu cầu Phân lớp S-School: Sĩ số tối đa mặc định 35 → 40",
    xpReward: 50,
    scenario:
      "Nhà trường nâng quy chuẩn sĩ số tối đa mặc định của một lớp tiểu học từ `35` lên `40` học sinh trong module `core-school` (`class-membership.service.ts`).",
    question:
      "Phân tích 4 bước tác động, điều chỉnh Test Case và phạm vi kiểm thử hồi quy nào CHÍNH XÁC nhất?",
    options: [
      "Không cần sửa Test Case nào vì 35 vẫn nhỏ hơn 40",
      "1) Cũ → mới: sĩ số tối đa mặc định 35 → 40. 2) Ảnh hưởng: chức năng Tạo lớp và Phân lớp (`assignClass`). 3) TC sửa/thêm: đổi bộ biên sĩ số `34 / 35 / 36` thành `39 / 40 / 41`; cập nhật dữ liệu mẫu luật R1 (39 HS), R2 (40 HS → báo `error-class-full`), R4 (40→41 HS khi BGH duyệt vượt sĩ số). 4) Hồi quy: phân lớp hàng loạt (import Excel) và chuyển lớp giữa năm.",
      "Chỉ cần kiểm thử lại chức năng đăng nhập SSO",
      "Đổi toàn bộ 5 luật bảng quyết định thành 1 luật duy nhất",
    ],
    correctIndex: 1,
    explanation:
      "Thay đổi hằng số ngưỡng `35 → 40` làm dịch chuyển trực tiếp các mốc biên (`34/35/36` → `39/40/41`) và dữ liệu đầu vào của các luật R1, R2, R4 trong bảng quyết định phân lớp, đồng thời cần chạy hồi quy các luồng chạm tới sĩ số lớp như phân lớp hàng loạt và chuyển lớp.",
  },
]

export interface SSchoolDrill {
  id: string
  focusArea: string
  question: string
  hint: string
  modelAnswer: string
  keywords: string[]
}

export const SSCHOOL_EXAM_DRILLS: SSchoolDrill[] = [
  {
    id: "ss-01",
    focusArea: "1. Nhận diện chức năng FR-03 & 8 quy tắc nghiệp vụ",
    question:
      "Nhóm bạn chọn chức năng nào trong S-School? Nêu tên mã tài liệu ánh xạ, nguồn mã nguồn và tóm tắt 8 quy tắc nghiệp vụ (BR-03.1 → BR-03.8) của chức năng này.",
    hint: "FR-03 / UC-03 Nhập điểm kiểm tra định kỳ (tương ứng FR-5.3 / UC16 trong BA), nguồn core-school/src/modules/academic. 8 BR: phân công (403), ghi danh/HK/môn, HK OPEN, ít nhất 1 trong 3, điểm nguyên 0–10, đúng bảng môn–khối–kỳ, bắt buộc mức đánh giá, ngày trong HK & đầu điểm chưa khóa.",
    modelAnswer:
      "Chức năng lựa chọn: FR-03 – Nhập điểm kiểm tra định kỳ (theo Báo cáo giới thiệu dự án, tương ứng FR-5.3 / UC16 trong Báo cáo BA), mã nguồn tại `core-school/src/modules/academic` (`student-record.service.ts`, `utils/assessment-input.ts`, `utils/primary-result.ts`). 8 quy tắc: BR-03.1 đúng phân công lớp–môn–HK (403); BR-03.2 HS ghi danh ACTIVE, HK thuộc năm học, môn đúng khối; BR-03.3 HK OPEN chưa quá hạn khóa điểm (trừ ngoại lệ BGH); BR-03.4 có ít nhất 1 trong 3 (điểm, mức đánh giá, nhận xét); BR-03.5 điểm nguyên từ 0 đến 10; BR-03.6 đúng bảng môn–khối–kỳ bắt buộc theo Thông tư 27; BR-03.7 giữa/cuối kỳ bắt buộc có mức đánh giá (Tốt/Hoàn thành/Chưa hoàn thành); BR-03.8 ngày đánh giá trong HK và đầu điểm chưa khóa.",
    keywords: ["fr-03", "core-school", "0", "10", "số nguyên", "phân công", "mức đánh giá", "open"],
  },
  {
    id: "ss-02",
    focusArea: "2. Đầu vào – Giả định & Phần Kế thừa vs Tự phân tích (Mục III)",
    question:
      "Nêu Đầu vào – Xử lý – Đầu ra, các giả định nghiệp vụ nhóm đặt ra cho FR-03 và chỉ rõ phần nào kế thừa từ tài liệu trước, phần nào nhóm tự phân tích bổ sung từ mã nguồn.",
    hint: "Giả định: HK I 2026–2027 (05/09/2026–16/01/2027), OPEN, chưa quá hạn khóa điểm, ngày 25/12/2026. Kế thừa: FR-03/BR-03/UC-03 (và UC16). Tự phân tích: điểm nguyên 0–10 (tài liệu cũ ghi điểm lẻ chưa đặc tả), bảng môn–khối–kỳ, mức đánh giá bắt buộc, hạn khóa & ngoại lệ mở khóa.",
    modelAnswer:
      "Đầu vào: mã ghi danh HS, học kỳ, môn, loại kỳ, điểm, mức đánh giá, nhận xét, ngày đánh giá. Xử lý: kiểm tra quyền & ngữ cảnh (BR-03.1→03.3) rồi kiểm tra dữ liệu điểm (BR-03.4→03.8), lưu kèm người nhập. Đầu ra: lưu thành công hoặc từ chối & giữ nguyên dữ liệu cũ. Giả định: HK I năm học 2026–2027 từ 05/09/2026 đến 16/01/2027, trạng thái OPEN, chưa tới hạn khóa điểm, ngày nhập 25/12/2026. Kế thừa: mô tả FR-03/UC-03 từ Báo cáo giới thiệu dự án (tương ứng UC16/FR-5.3). Tự phân tích từ mã nguồn: ràng buộc điểm bắt buộc là số nguyên, bảng môn–khối–kỳ bắt buộc điểm, mức đánh giá bắt buộc (BR-03.7), hạn khóa điểm và ngoại lệ mở khóa.",
    keywords: ["2026", "open", "giả định", "kế thừa", "số nguyên", "tự phân tích", "mã nguồn"],
  },
  {
    id: "ss-03",
    focusArea: "3. Hộp đen: Phân tích giá trị biên (BB-01, BB-02, BB-03) & Bẫy BR-03.7",
    question:
      "Trình bày các lớp tương đương, tập giá trị biên cho điểm môn Toán lớp 4A1 Cuối kỳ I, nội dung 3 Test Case BB-01..BB-03 và giải thích vì sao MỌI TC đều phải nhập kèm mức đánh giá?",
    hint: "Lớp hợp lệ: x nguyên 0≤x≤10; lỗi: x<0, x>10, 8.5, bỏ trống. Biên: -1, 0, 1, 9, 10, 11. BB-01 (0 → lưu), BB-02 (10 → lưu), BB-03 (11 → từ chối, ô điểm trống). Kèm mức đánh giá (BR-03.7) để nếu từ chối thì lý do duy nhất là điểm.",
    modelAnswer:
      "Lớp hợp lệ: x nguyên, 0 ≤ x ≤ 10. Lớp không hợp lệ: x < 0, x > 10, x không nguyên (8,5), bỏ trống. Tập giá trị biên: −1, 0, 1, 9, 10, 11. Ba TC trong báo cáo (lớp 4A1, Toán, Cuối kỳ I, ngày 25/12/2026): • BB-01 (x = 0, mức 'Chưa hoàn thành') → Lưu thành công, hiển thị 0 kèm tên người nhập. • BB-02 (x = 10, mức 'Tốt') → Lưu thành công, hiển thị 10. • BB-03 (x = 11, mức 'Tốt') → Từ chối lưu, báo 'Môn học hoặc kỳ đánh giá không cho phép điểm số này', ô điểm vẫn trống. Lý do phải nhập kèm mức đánh giá (BR-03.7): để cô lập nguyên nhân — nếu hệ thống từ chối thì chắc chắn do giá trị điểm chứ không phải do thiếu mức đánh giá.",
    keywords: ["-1", "0", "10", "11", "bb-01", "bb-02", "bb-03", "mức đánh giá", "br-03.7"],
  },
  {
    id: "ss-04",
    focusArea: "4. Hộp trắng: Phủ nhánh 100% trên mã thật validateAssessment (WB-01, WB-02)",
    question:
      "Mô tả điểm quyết định D1 trong hàm thật `validateAssessment`, trình bày WB-01, WB-02 (input, nhánh, dòng chạy, expected) và cách bảo vệ nếu thầy hỏi vì sao chỉ có 2 TC dù D1 có 5 điều kiện con?",
    hint: "D1 (dòng 2–5): dto.score != null && (!isInteger || <0 || >10 || !requiresScore). WB-01 (score=11 → D1 Đúng → 1→2→6 ném BadRequestException). WB-02 (score=8 → D1 Sai → 1→2→8 chạy tiếp). Bảo vệ: Phủ nhánh (cấp 2) chỉ xét Đúng/Sai toàn lệnh if → 2/2 = 100%; phủ điều kiện con là cấp 3/4.",
    modelAnswer:
      "Hàm `validateAssessment` (`utils/assessment-input.ts`) có 1 điểm quyết định D1 (dòng 2–5): `if (dto.score != null && (!Number.isInteger(dto.score) || dto.score < 0 || dto.score > 10 || !requiresScore))`. • WB-01 (Toán, khối 4, FINAL, score = 11, rating = TOT): D1 = Đúng, chạy dòng 1→2→6, ném BadRequestException 'Môn học hoặc kỳ đánh giá không cho phép điểm số này'. • WB-02 (score = 8, rating = HOAN_THANH): D1 = Sai, chạy dòng 1→2→8, không ném lỗi và chạy tiếp kiểm tra sau. Hai TC đạt 2/2 = 100% Phủ nhánh (kéo theo 100% Phủ câu lệnh). Bảo vệ câu hỏi bẫy: Phủ nhánh (cấp 2) xét kết quả Đúng/Sai của toàn biểu thức `if` nên 2 TC đã đạt 100%; muốn phủ từng điều kiện con (cấp 3/4) mới cần bổ sung TC score = null, 8.5, −1 và môn không có điểm số.",
    keywords: ["validateassessment", "d1", "wb-01", "wb-02", "1→2→6", "1→2→8", "2/2", "100%", "điều kiện con"],
  },
  {
    id: "ss-05",
    focusArea: "5. Nhận xét – Kết luận & 5 Phụ lục cá nhân (PL-01 → PL-05)",
    question:
      "Trong báo cáo chung, TC nào dễ phát hiện lỗi nhất? Liệt kê 5 trường hợp 'chưa kiểm thử' đã được phân bổ thành 5 Phụ lục cá nhân PL-01 đến PL-05 không trùng lặp.",
    hint: "Dễ bắt lỗi nhất: BB-03 & WB-01 (sai toán tử > thành >= hoặc quên chặn trên 10) và BB-01 (lỗi falsy coi 0 là rỗng). 5 phụ lục: PL-01 (-1), PL-02 (GRADE_LOCKED), PL-03 (8.5), PL-04 (Toán lớp 2 giữa kỳ), PL-05 (GV 4A2 nhập 4A1 → 403).",
    modelAnswer:
      "Dễ phát hiện lỗi nhất là BB-03 và WB-01 (score = 11, bắt lỗi viết nhầm toán tử biên > thành >= hoặc quên chặn trên 10) và BB-01 (score = 0, bắt lỗi coi 0 là falsy/rỗng). 5 trường hợp chưa kiểm thử trong báo cáo chung được chia đều cho 5 phụ lục cá nhân không trùng ai: PL-01 (Long): điểm −1 ngay dưới biên dưới (BR-03.5); PL-02 (Ánh): học kỳ I đã GRADE_LOCKED không có ngoại lệ (BR-03.3); PL-03 (Duy Anh): điểm 8,5 không nguyên (BR-03.5); PL-04 (Thành): Toán khối 2 nhập điểm giữa kỳ (BR-03.6); PL-05 (Phong): GV Toán lớp 4A2 nhập điểm cho HS lớp 4A1 → 403 (BR-03.1).",
    keywords: ["pl-01", "pl-02", "pl-03", "pl-04", "pl-05", "grade_locked", "8,5", "403"],
  },
  {
    id: "ss-06",
    focusArea: "6. Xử lý câu hỏi Thay đổi yêu cầu FR-03 tại phòng thi",
    question:
      "Nếu tại phòng thi thầy hỏi: 'Nay S-School cho phép nhập điểm thập phân 1 chữ số (VD 8,5) thì quy tắc, đoạn mã `validateAssessment`, Test Case nào phải sửa/thêm và cần hồi quy phần nào?' — Bạn trả lời thế nào?",
    hint: "4 bước: (1) Đổi BR-03.5 nguyên → thập phân 1 chữ số; (2) Sửa DTO, validateAssessment (bỏ !Number.isInteger, đổi thành kiểm tra tối đa 1 chữ số thập phân) và calculateScore; (3) Sửa PL-03 (8,5 thành hợp lệ), thêm biên 9,9/10,0/10,1 và lỗi 8,55; (4) Hồi quy tính kết quả môn, xuất sổ điểm, học bạ.",
    modelAnswer:
      "Trả lời theo 4 bước: (1) Quy tắc cũ → mới: BR-03.5 đổi từ điểm số nguyên 0–10 sang số thực 0,0–10,0 tối đa 1 chữ số thập phân. (2) Phần bị ảnh hưởng: lớp kiểm tra DTO, hàm `validateAssessment` (thay `!Number.isInteger(dto.score)` bằng kiểm tra bước 0,1) và hàm `calculateScore`. (3) Test Case sửa/thêm: chuyển PL-03 (điểm 8,5) từ lớp không hợp lệ sang hợp lệ; bổ sung các giá trị biên mới `−0,1 / 0,0 / 0,1 / 9,9 / 10,0 / 10,1` và ca lỗi 2 chữ số thập phân như `8,55`. (4) Phạm vi kiểm thử hồi quy: chạy lại các ca hợp lệ cũ (0, 8, 10) và hồi quy luồng tính kết quả tổng kết môn, xuất sổ điểm, học bạ số.",
    keywords: ["br-03.5", "validateassessment", "8,5", "9,9", "8,55", "hồi quy", "học bạ"],
  },
]

export interface MockExamMcq {
  id: string
  chapter: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface MockExamEssay {
  id: string
  partLabel: string
  points: number
  question: string
  modelAnswer: string
  keywords: string[]
}

export const MOCK_EXAM_MCQS: MockExamMcq[] = [
  {
    id: "me-1",
    chapter: "Ch.1",
    question: "Sự khác biệt cốt lõi giữa Verification và Validation là gì?",
    options: [
      "Verification kiểm tra xây dựng sản phẩm đúng đặc tả (in-house); Validation kiểm chứng sản phẩm cuối đáp ứng nhu cầu thực tế khách hàng",
      "Verification do khách hàng làm; Validation do lập trình viên làm",
      "Verification là kiểm thử động; Validation là kiểm thử tĩnh",
      "Hai khái niệm hoàn toàn đồng nghĩa",
    ],
    correctIndex: 0,
    explanation: "Verification = Building the product right (đúng đặc tả); Validation = Building the right product (đúng nhu cầu khách hàng).",
  },
  {
    id: "me-2",
    chapter: "Ch.1",
    question: "Trong mô hình McCall, 3 yếu tố thuộc nhóm Rà soát sản phẩm (Product Revision) là gì?",
    options: [
      "Correctness, Reliability, Integrity",
      "Maintainability, Flexibility, Testability",
      "Portability, Reusability, Interoperability",
      "Efficiency, Usability, Security",
    ],
    correctIndex: 1,
    explanation: "Product Revision gồm Maintainability, Flexibility và Testability.",
  },
  {
    id: "me-3",
    chapter: "Ch.2",
    question: "Theo nguyên lý Pareto trong kiểm thử phần mềm, phần lớn lỗi (~80%) thường tập trung ở đâu?",
    options: [
      "Phân bố đều trên 100% các module",
      "Tập trung tại khoảng 20% các module phức tạp nhất",
      "Chỉ xuất hiện ở giao diện đăng nhập",
      "Chỉ xuất hiện sau khi hết bảo hành",
    ],
    correctIndex: 1,
    explanation: "Nguyên lý Pareto (80/20): ~80% lỗi tập trung ở ~20% module phức tạp nhất → ưu tiên kiểm thử theo rủi ro.",
  },
  {
    id: "me-4",
    chapter: "Ch.3",
    question: "Trong Inspection (Xét duyệt), quy tắc quan trọng về Người trình bày (Presenter) là gì?",
    options: [
      "Bắt buộc chính là tác giả tài liệu",
      "KHÔNG NÊN là tác giả tài liệu (khác với Walkthrough nơi tác giả là người trình bày)",
      "Bắt buộc là khách hàng bên ngoài",
      "Không có người trình bày trong phiên Inspection",
    ],
    correctIndex: 1,
    explanation: "Inspection quy định Author is NOT the presenter để tránh thiên kiến ngầm hiểu của tác giả.",
  },
  {
    id: "me-5",
    chapter: "Ch.4",
    question: "Khi kiểm thử đơn vị module B (được A gọi từ trên và B gọi xuống D, E), ta cần dùng Driver và Stub thay cho những module nào?",
    options: [
      "Driver thay D, E; Stub thay A",
      "Driver thay A; Stub thay D, E",
      "Driver thay cả A, D, E",
      "Stub thay cả A, D, E",
    ],
    correctIndex: 1,
    explanation: "Driver giả lập cấp trên (A) truyền dữ liệu vào B; Stub giả lập cấp dưới (D, E) trả giá trị cố định.",
  },
  {
    id: "me-6",
    chapter: "Ch.5",
    question: "Một hàm có n = 3 biến đầu vào độc lập với miền giá trị hữu hạn. Số Test Case theo Standard BVA và Robustness Testing lần lượt là bao nhiêu?",
    options: ["12 và 18", "13 và 19", "125 và 343", "9 và 13"],
    correctIndex: 1,
    explanation: "Standard BVA = 4n+1 = 13; Robustness = 6n+1 = 19.",
  },
  {
    id: "me-7",
    chapter: "Ch.5",
    question: "Trong kiểm thử chuyển dịch trạng thái, Phủ cấp 1 và Phủ cấp 2 lần lượt yêu cầu điều gì?",
    options: [
      "Cấp 1: mỗi trạng thái ≥ 1 lần; Cấp 2: mỗi sự kiện/chuyển tiếp ≥ 1 lần",
      "Cấp 1: mỗi path ≥ 1 lần; Cấp 2: mỗi trạng thái ≥ 1 lần",
      "Cấp 1: mỗi vòng lặp ≥ 1 lần; Cấp 2: mỗi điều kiện con ≥ 1 lần",
      "Hai cấp phủ giống hệt nhau",
    ],
    correctIndex: 0,
    explanation: "Phủ cấp 1 = phủ trạng thái; Phủ cấp 2 = phủ sự kiện/chuyển tiếp; Phủ cấp 3 = phủ tất cả path.",
  },
  {
    id: "me-8",
    chapter: "Ch.6",
    question: "Phát biểu nào ĐÚNG về quan hệ giữa Phủ lệnh (Cấp 1), Phủ nhánh (Cấp 2) và Phủ điều kiện con (Cấp 3)?",
    options: [
      "Phủ lệnh đảm bảo Phủ nhánh",
      "Phủ nhánh đảm bảo Phủ lệnh; Phủ điều kiện con chưa chắc đảm bảo Phủ nhánh",
      "Phủ điều kiện con luôn mạnh hơn Phủ cấp 4",
      "Cả 3 cấp phủ hoàn toàn tương đương nhau",
    ],
    correctIndex: 1,
    explanation: "Phủ nhánh (Cấp 2) bao hàm Phủ lệnh (Cấp 1), nhưng Phủ điều kiện con (Cấp 3) chưa chắc đảm bảo Phủ nhánh.",
  },
  {
    id: "me-9",
    chapter: "Ch.6",
    question: "Trong kiểm thử luồng dữ liệu (d, r, u), cặp đôi nào CHẮC CHẮN là lỗi và cặp nào là bất thường nghi ngờ?",
    options: [
      "dr là lỗi; rr là nghi ngờ",
      "ur (xóa rồi đọc) là lỗi; dd và du là bất thường nghi ngờ có lỗi lập trình",
      "rd là lỗi; ru là nghi ngờ",
      "ud là lỗi; dr là nghi ngờ",
    ],
    correctIndex: 1,
    explanation: "ur chắc chắn là LỖI (uu có lẽ là lỗi); dd và du hơi lạ, nghi ngờ có lỗi lập trình.",
  },
  {
    id: "me-10",
    chapter: "Ch.7",
    question: "Trong bộ Selenium, thành phần nào cho phép chạy SONG SONG nhiều bài kiểm thử trên nhiều máy và trình duyệt cùng lúc?",
    options: ["Selenium IDE", "Selenium RC", "Selenium WebDriver", "Selenium Grid"],
    correctIndex: 3,
    explanation: "Selenium Grid chạy song song đa máy & đa trình duyệt để rút ngắn thời gian thực thi.",
  },
  {
    id: "me-11",
    chapter: "Ch.8",
    question: "Điểm khác biệt cốt lõi giữa ISO 9001 (kèm ISO 9000-3) và ISO/IEC 25010 là gì?",
    options: [
      "ISO 9001 / ISO 9000-3 đánh giá hệ thống quản lý chất lượng (hướng quy trình); ISO/IEC 25010 đánh giá chất lượng sản phẩm phần mềm (8 đặc tính)",
      "ISO 9001 chỉ áp dụng cho kiểm thử bảo mật",
      "ISO/IEC 25010 chỉ có 3 đặc tính",
      "Hai tiêu chuẩn hoàn toàn giống nhau",
    ],
    correctIndex: 0,
    explanation: "ISO 9001 & ISO 9000-3 = quy trình tổ chức phần mềm; ISO/IEC 25010 = 8 đặc tính chất lượng sản phẩm phần mềm.",
  },
  {
    id: "me-12",
    chapter: "Ch.8",
    question: "Thứ tự 5 mức trưởng thành và số KPA của SW-CMM / CMMI từ 1 đến 5 là gì?",
    options: [
      "Initial (0) → Defined (7) → Managed (6) → Optimizing (3) → Quantitatively Managed (2)",
      "Khởi đầu/Initial (0) → Lặp/Managed (6) → Xác lập/Defined (7) → Kiểm soát/Quantitatively Managed (2) → Tối ưu/Optimizing (3)",
      "Managed → Defined → Initial → Optimizing → Quantitatively Managed",
      "Unit → Integration → System → Acceptance → Optimizing",
    ],
    correctIndex: 1,
    explanation: "5 mức & 18 KPA: 1. Khởi đầu/Initial (0) → 2. Lặp/Managed (6, cấp dự án) → 3. Xác lập/Defined (7, cấp tổ chức) → 4. Kiểm soát/Quantitatively Managed (2, thống kê) → 5. Tối ưu/Optimizing (3).",
  },
]

export const MOCK_EXAM_ESSAYS: MockExamEssay[] = [
  {
    id: "me-e1",
    partLabel: "Câu 1 (Tự luận lý thuyết — 1,5đ)",
    points: 1.5,
    question:
      "Phân biệt Formal Design Review, Inspection và Walkthrough về mục đích, người trình bày (Presenter) và mức độ hình thức (đào tạo, checklist). Liên hệ một tình huống thực tế nên chọn Inspection.",
    modelAnswer:
      "Formal DR là hình thức duy nhất phê duyệt thiết kế (3 quyết định: Đầy đủ/Từng phần/Từ chối), do Review Leader ngoài dự án điều hành. Inspection chặt chẽ nhất trong Peer Review, có đào tạo Moderator, dùng Checklist và thu thập dữ liệu lỗi, đặc biệt Presenter KHÔNG là tác giả. Walkthrough ít hình thức hơn, không bắt buộc checklist/đào tạo, Tác giả LÀ người trình bày. Tình huống thực tế chọn Inspection: rà soát mã nguồn hoặc đặc tả module tính tiền học phí/ký số học bạ S-School có rủi ro lỗi cao trước khi lập trình/phát hành.",
    keywords: ["phê duyệt", "presenter", "không", "tác giả", "checklist", "walkthrough"],
  },
  {
    id: "me-e2",
    partLabel: "Câu 2.1 & 2.2 (Hộp đen — 1,5đ)",
    points: 1.5,
    question:
      "Một hệ thống thương mại điện tử tính phí giao hàng theo trọng lượng `w` (kg, số nguyên từ 1 đến 50kg): từ 1–10kg giá 20.000đ, từ 11–50kg giá 40.000đ; nếu `w <= 0` hoặc `w > 50` thì báo lỗi. Áp dụng Phân lớp tương đương & Giá trị biên (Robustness) xác định các lớp tương đương và liệt kê các giá trị biên cần kiểm thử.",
    modelAnswer:
      "Phân lớp tương đương gồm 4 lớp: (1) Không hợp lệ `w <= 0` (VD: 0 hoặc -2 → báo lỗi); (2) Hợp lệ mức 1: `1 <= w <= 10` (VD: 5 → 20.000đ); (3) Hợp lệ mức 2: `11 <= w <= 50` (VD: 30 → 40.000đ); (4) Không hợp lệ `w > 50` (VD: 60 → báo lỗi). Giá trị biên Robustness cho 1 biến trên miền [1, 50] và ranh giới chuyển mức 10/11 gồm: 0 (Min-), 1 (Min), 2 (Min+), 10, 11 (biên chuyển mức giá), 25 (Nom), 49 (Max-), 50 (Max), 51 (Max+).",
    keywords: ["10", "11", "0", "1", "50", "51", "báo lỗi", "20.000", "40.000"],
  },
  {
    id: "me-e3",
    partLabel: "Câu 2.3 (Hộp trắng — 1,5đ)",
    points: 1.5,
    question:
      "Cho đoạn mã:\n1: Read a, b\n2: IF (a > 0 && b > 0) THEN res = a + b\n3: ELSE res = 0\n4: End\nTính độ phức tạp Cyclomatic V(G) (có tách điều kiện ghép), liệt kê tập V(G) đường thi hành độc lập và chọn bộ (a, b) kích hoạt từng đường.",
    modelAnswer:
      "Điều kiện ghép `a > 0 && b > 0` tách thành 2 nút quyết định nhị phân: D1 (`a > 0`) và D2 (`b > 0`) → P = 2 → V(G) = P + 1 = 3 đường độc lập: (1) D1=False (ngắn mạch → ELSE): chọn `a = -1, b = 5` → `res = 0`; (2) D1=True, D2=False (→ ELSE): chọn `a = 3, b = -2` → `res = 0`; (3) D1=True, D2=True (→ THEN): chọn `a = 3, b = 4` → `res = 7`.",
    keywords: ["p = 2", "v(g) = 3", "tách", "3", "res = 0", "res = 7"],
  },
  {
    id: "me-e4",
    partLabel: "Câu 2.4 (Thay đổi yêu cầu — 1,5đ)",
    points: 1.5,
    question:
      "Trong bài toán tính phí giao hàng ở Câu 2.2, nay công ty bổ sung quy định mới: 'Khách hàng thành viên VIP được MIỄN PHÍ giao hàng cho đơn từ 1–10kg và GIẢM 50% phí cho đơn 11–50kg'. Hãy phân tích tác động, chỉ ra Test Case cần điều chỉnh/bổ sung và phạm vi kiểm thử hồi quy cần thực hiện.",
    modelAnswer:
      "1) Tác động: thay đổi hàm tính phí giao hàng (thêm tham số đầu vào `laVIP` và nhánh kiểm tra VIP), ảnh hưởng màn hình giỏ hàng, thanh toán và hóa đơn. 2) Điều chỉnh & bổ sung Test Case: cập nhật tiền điều kiện các TC cũ (ghi rõ `laVIP = False`); bổ sung bảng quyết định / TC mới cho `laVIP = True` tại 2 phân vùng `1–10kg` (0đ), `11–50kg` (20.000đ) và biên chuyển mức `10kg` vs `11kg` cũng như ngoại lệ `w <= 0` / `w > 50` khi là VIP (vẫn phải báo lỗi). 3) Phạm vi kiểm thử hồi quy: chạy lại toàn bộ TC khách hàng thường (đảm bảo không hỏng logic cũ), kiểm thử tích hợp tính tổng đơn hàng và xuất hóa đơn.",
    keywords: ["vip", "0đ", "20.000", "bổ sung", "cập nhật", "hồi quy", "ngoại lệ"],
  },
]
