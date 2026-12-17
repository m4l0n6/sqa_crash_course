import type { EssayPrompt, QuizQuestion } from "@/types/course"

export interface SectionAssessmentExpansion {
  firstEssayTopic: string
  extraQuizzes: QuizQuestion[]
  extraEssays: EssayPrompt[]
}

export const EXPAND_PART_1: Record<string, SectionAssessmentExpansion> = {
  // ==================== CHƯƠNG 1 ====================
  "1.1": {
    firstEssayTopic: "Ý chính 1: Định nghĩa & 4 thành phần của phần mềm",
    extraQuizzes: [
      {
        id: "q-1-1-4",
        question:
          "Trong 4 thành phần của phần mềm theo bài giảng, thành phần 'Thủ tục (Procedures)' đảm nhiệm vai trò nào?",
        options: [
          "Định nghĩa thứ tự và lịch biểu thực thi chương trình, phương thức triển khai và người chịu trách nhiệm tác động vào phần mềm",
          "Lưu trữ toàn bộ mã nguồn của các hàm thư viện hệ thống",
          "Tự động biên dịch mã nguồn sang mã máy trước khi cài đặt",
          "Thay thế hoàn toàn tài liệu hướng dẫn sử dụng cho người dùng cuối",
        ],
        correctIndex: 0,
        explanation:
          "Slide 7–8 nêu rõ: Thủ tục (Procedures) định nghĩa thứ tự và lịch biểu thực thi chương trình, phương thức triển khai và xác định người chịu trách nhiệm tác động vào phần mềm.",
      },
      {
        id: "q-1-1-5",
        question:
          "Theo Roger Pressman (Software Engineering, 8/e), ngoài các lệnh và tài liệu mô tả cách sử dụng, thành phần thứ ba cấu tạo nên phần mềm là gì?",
        options: [
          "Hệ thống máy chủ đám mây",
          "Các cấu trúc dữ liệu giúp chương trình thao tác thông tin thích hợp",
          "Hợp đồng bảo trì giữa khách hàng và nhà phát triển",
          "Danh sách nhân sự quản trị dự án",
        ],
        correctIndex: 1,
        explanation:
          "Theo Pressman (Slide 6): Phần mềm gồm (1) Các lệnh cung cấp chức năng/kết quả mong muốn, (2) Các cấu trúc dữ liệu giúp thao tác thông tin thích hợp, và (3) Các tài liệu mô tả thao tác và cách sử dụng.",
      },
    ],
    extraEssays: [
      {
        id: "e-1-1-2",
        topic: "Ý chính 2: Đặc trưng cố hữu & tính khó tìm lỗi của phần mềm",
        question:
          "Trình bày 3 đặc trưng quan trọng của phần mềm (tính vô hình, tính phức tạp logic và tính luôn thay đổi) và giải thích vì sao các đặc trưng này khiến việc tìm ra lỗi phần mềm một cách nhanh chóng là không thể.",
        hint: "Liên hệ Slide 9–10: phần mềm không nhìn thấy trực tiếp mà chỉ qua mô hình mô tả, có vô số trạng thái/vòng lặp logic và liên tục thay đổi theo môi trường/nhu cầu.",
        minChars: 70,
        modelAnswer:
          "Phần mềm có ba đặc trưng nổi bật: (1) Tính vô hình — không nhìn thấy vật lý mà chỉ nhận biết gián tiếp qua các mô tả như sơ đồ điều khiển, luồng dữ liệu, tương tác; (2) Tính phức tạp logic cao — gồm rất nhiều nhánh điều khiển và vòng lặp, mỗi giá trị dữ liệu khác nhau là một cơ hội làm lộ lỗi khác nhau; (3) Luôn thay đổi theo nhu cầu người dùng và môi trường vận hành. Chính vì vô hình, phức tạp và biến đổi liên tục nên đội ngũ không thể quan sát bằng mắt thường hay kiểm tra tức thì mọi trạng thái để tìm ra toàn bộ lỗi một cách nhanh chóng.",
        rubricPoints: [
          {
            label: "Nêu đúng đặc trưng vô hình (chỉ nhận biết qua các mô hình mô tả)",
            keywords: ["vô hình", "không nhìn thấy", "mô tả", "sơ đồ", "luồng dữ liệu"],
          },
          {
            label: "Nêu được tính phức tạp logic / vòng lặp và tính luôn thay đổi",
            keywords: ["phức tạp", "logic", "vòng lặp", "thay đổi"],
          },
          {
            label: "Liên kết được các đặc trưng này với việc không thể tìm lỗi nhanh chóng",
            keywords: ["nhanh chóng", "không thể", "tìm lỗi", "phát hiện"],
          },
        ],
      },
    ],
  },

  "1.2": {
    firstEssayTopic: "Ý chính 2: Phân biệt Error – Fault – Failure & trạng thái lỗi",
    extraQuizzes: [
      {
        id: "q-1-2-5",
        question:
          "Sự cố mất điện Bắc Mỹ năm 2003 làm 256 nhà máy điện ngừng hoạt động và ảnh hưởng 50 triệu người xuất phát từ loại lỗi kỹ thuật nào?",
        options: [
          "Lỗi làm tròn số dấu phẩy động",
          "Race Condition — hai luồng (thread) dùng chung tài nguyên không đồng bộ",
          "Lỗi lưu năm bằng 2 chữ số (Y2K)",
          "Lỗi nhầm lẫn đơn vị đo hệ mét và hệ Anh",
        ],
        correctIndex: 1,
        explanation:
          "Slide 17: Sự cố mất điện Bắc Mỹ (2003) do Race Condition khi hai thread sử dụng chung tài nguyên mà không đồng bộ hóa đúng cách.",
      },
      {
        id: "q-1-2-6",
        question:
          "Sự cố Year 2038 đe dọa các hệ thống Unix lưu thời gian bằng số nguyên 32-bit có dấu sẽ xảy ra khi bộ đếm số giây từ năm 1970 vượt quá giá trị nào?",
        options: [
          "2^15 − 1 giây (vào năm 2000)",
          "2^31 − 1 giây (sau 03:14:07 UTC ngày 19/01/2038)",
          "2^63 − 1 giây (vào năm 292 tỷ)",
          "1.000.000 giây kể từ lúc khởi động máy",
        ],
        correctIndex: 1,
        explanation:
          "Slide 16: Thời gian Unix 32-bit có dấu lưu số giây từ 01/01/1970 với giá trị cực đại 2^31 − 1 = 2.147.483.647 giây, tràn số sau 03:14:07 UTC ngày 19/01/2038.",
      },
      {
        id: "q-1-2-7",
        question:
          "Trong 9 nguyên nhân gây ra lỗi phần mềm (Slide 24–31), hành động 'tái sử dụng một module cũ nhưng không chỉnh sửa cho phù hợp với yêu cầu mới' hoặc 'cố tình bỏ qua yêu cầu vì gấp tiến độ' thuộc nhóm nguyên nhân nào?",
        options: [
          "Lỗi cú pháp khi lập trình",
          "Sai lệch có chủ ý từ yêu cầu",
          "Lỗi thủ tục vận hành",
          "Lỗi tài liệu hướng dẫn sử dụng",
        ],
        correctIndex: 1,
        explanation:
          "Slide 27: Tái sử dụng module cũ không sửa đổi cho phù hợp hoặc bỏ qua yêu cầu vì gấp tiến độ/thiếu ngân sách thuộc nhóm 'Sai lệch có chủ ý từ yêu cầu'.",
      },
    ],
    extraEssays: [
      {
        id: "e-1-2-2",
        topic: "Ý chính 1: Bài học kỹ thuật từ 10 sự cố phần mềm kinh điển",
        question:
          "Chọn 2 sự cố phần mềm kinh điển trong bài giảng (ví dụ: Ariane 5, Patriot, Mars Climate Orbiter, Mất điện Bắc Mỹ 2003 hoặc Year 2038), phân tích nguyên nhân kỹ thuật của từng sự cố và rút ra bài học cho kỹ sư đảm bảo chất lượng.",
        hint: "Chỉ rõ nguyên nhân gốc (tràn số 64→16 bit, sai số làm tròn, lệch đơn vị đo, race condition, tràn 32-bit) và biện pháp phòng ngừa SQA tương ứng.",
        minChars: 80,
        modelAnswer:
          "Ví dụ 1 — Ariane 5 (1996): Lỗi tràn số nguyên (Integer Overflow) khi chuyển số dấu phẩy động 64-bit sang số nguyên 16-bit khi tái sử dụng mô-đun từ Ariane 4 mà không kiểm thử lại miền giá trị mới, gây nổ tên lửa (500 triệu USD). Ví dụ 2 — Mất điện Bắc Mỹ (2003): Lỗi Race Condition do hai luồng truy cập chung tài nguyên không đồng bộ, làm tê liệt 256 nhà máy điện. Bài học SQA: phải kiểm thử kỹ các giá trị biên/kiểu dữ liệu khi tái sử dụng mã cũ, kiểm tra đồng bộ đa luồng và không bao giờ xem nhẹ các lỗi kỹ thuật nhỏ trong hệ thống trọng yếu.",
        rubricPoints: [
          {
            label: "Nêu đúng tên và nguyên nhân kỹ thuật của sự cố thứ nhất",
            keywords: ["ariane", "patriot", "y2k", "2038", "tràn số", "làm tròn", "race condition", "đơn vị"],
          },
          {
            label: "Nêu đúng tên và nguyên nhân kỹ thuật của sự cố thứ hai",
            keywords: ["mất điện", "mars", "youtube", "paypal", "at&t", "calculator", "thread", "bit"],
          },
          {
            label: "Rút ra bài học SQA/kiểm thử thực tế (biên, kiểu dữ liệu, đồng bộ, tái sử dụng)",
            keywords: ["bài học", "kiểm thử", "biên", "tái sử dụng", "đồng bộ", "phòng ngừa"],
          },
        ],
      },
      {
        id: "e-1-2-3",
        topic: "Ý chính 3: Phân tích 9 nguyên nhân gây lỗi & nguyên nhân gốc rễ",
        question:
          "Trong 9 nguyên nhân gây ra lỗi phần mềm (Slide 24–31), vì sao 'Định nghĩa sai yêu cầu' và 'Lỗi giao tiếp' thường gây hậu quả nặng nề hơn nhiều so với lỗi cú pháp (coding)? Nêu 2 biện pháp hạn chế các nguyên nhân này.",
        hint: "Nhắc rằng định nghĩa sai yêu cầu là nguyên nhân gốc rễ, khiến toàn bộ thiết kế/code đi sai hướng; biện pháp gồm ghi nhận thay đổi bằng văn bản, rà soát yêu cầu, phản hồi sớm.",
        minChars: 75,
        modelAnswer:
          "Lỗi cú pháp coding thường bị trình biên dịch phát hiện ngay lập tức với chi phí sửa rất nhỏ. Ngược lại, 'Định nghĩa sai yêu cầu' là nguyên nhân gốc rễ và 'Lỗi giao tiếp' (thay đổi yêu cầu không lưu văn bản, thiếu phản hồi) khiến toàn bộ giai đoạn phân tích, thiết kế, lập trình xây dựng sai sản phẩm ngay từ đầu, chỉ phát hiện muộn khi nghiệm thu với chi phí sửa cực lớn. Hai biện pháp hạn chế: (1) Mọi yêu cầu và thay đổi yêu cầu phải được văn bản hóa rõ ràng, có xác nhận hai bên; (2) Tổ chức rà soát đặc tả (SRSR) sớm với sự tham gia của khách hàng và người dùng cuối.",
        rubricPoints: [
          {
            label: "Chỉ ra định nghĩa sai yêu cầu là nguyên nhân gốc rễ gây sai lệch toàn bộ dự án",
            keywords: ["gốc rễ", "yêu cầu", "sai hướng", "giao tiếp", "văn bản"],
          },
          {
            label: "So sánh được với lỗi cú pháp coding (dễ phát hiện sớm, chi phí nhỏ)",
            keywords: ["cú pháp", "biên dịch", "chi phí", "sớm", "muộn"],
          },
          {
            label: "Đề xuất ít nhất 2 biện pháp phòng ngừa hợp lý",
            keywords: ["rà soát", "văn bản", "xác nhận", "phản hồi", "khách hàng"],
          },
        ],
      },
    ],
  },

  "1.3": {
    firstEssayTopic: "Ý chính 3: Xác minh (Verification) vs Thẩm định (Validation)",
    extraQuizzes: [
      {
        id: "q-1-3-5",
        question:
          "Trong 3 quan điểm về chất lượng phần mềm (Slide 32), góc nhìn 'Sản phẩm đáp ứng đầy đủ các tiêu chí đề ra trong bản đặc tả' là quan điểm của ai?",
        options: [
          "Quan điểm của người dùng cuối",
          "Quan điểm của nhà cung cấp sản phẩm",
          "Quan điểm của nhà sản xuất phần mềm",
          "Quan điểm của cơ quan quản lý nhà nước",
        ],
        correctIndex: 2,
        explanation:
          "Slide 32: Người dùng → phù hợp mục đích sử dụng; Nhà cung cấp → đạt tiêu chí đánh giá do nhà cung cấp đề ra; Nhà sản xuất phần mềm → đáp ứng đầy đủ các tiêu chí trong bản đặc tả.",
      },
      {
        id: "q-1-3-6",
        question:
          "Theo cách tiếp cận chất lượng toàn diện của ISO (Slide 33), trình tự 4 lớp chất lượng từ gốc đến trải nghiệm cuối là gì?",
        options: [
          "Chất lượng trong sử dụng → Chất lượng quy trình → Chất lượng ngoài → Chất lượng trong",
          "Chất lượng quy trình → Chất lượng trong (nội bộ) → Chất lượng ngoài (đối chiếu yêu cầu) → Chất lượng trong sử dụng",
          "Chất lượng mã nguồn → Chất lượng phần cứng → Chất lượng mạng → Chất lượng hợp đồng",
          "Chất lượng giao diện → Chất lượng CSDL → Chất lượng báo cáo → Chất lượng bảo hành",
        ],
        correctIndex: 1,
        explanation:
          "Slide 33: ISO tiếp cận theo chuỗi nhân quả: Chất lượng quy trình → Chất lượng phần mềm nội bộ (trong) → Chất lượng đối chiếu yêu cầu người dùng (ngoài) → Chất lượng trong sử dụng.",
      },
      {
        id: "q-1-3-7",
        question:
          "Theo Slide 34, đặc tính nổi bật của Đảm bảo chất lượng phần mềm (SQA) là gì?",
        options: [
          "Chỉ thực hiện sửa lỗi sau khi khách hàng phàn nàn",
          "Mang tính 'phòng ngừa' cái kém chất lượng bằng cách điều khiển và cải tiến tiến trình ngay từ khi dự án bắt đầu",
          "Chỉ áp dụng cho các phần mềm mã nguồn mở",
          "Thay thế hoàn toàn vai trò của kiểm thử phần mềm",
        ],
        correctIndex: 1,
        explanation:
          "Slide 34 nhấn mạnh: SQA là tập hợp hoạt động có chủ đích, có hệ thống, điều khiển và cải tiến tiến trình ngay từ đầu nhằm 'phòng ngừa' cái kém chất lượng.",
      },
    ],
    extraEssays: [
      {
        id: "e-1-3-2",
        topic: "Ý chính 1: Quan điểm chất lượng & Chuẩn IEEE / ISO",
        question:
          "So sánh định nghĩa chất lượng phần mềm theo IEEE và mô hình 4 lớp chất lượng của ISO (Slide 32–33). Vì sao một sản phẩm đạt chuẩn theo quan điểm nhà sản xuất (đúng đặc tả) vẫn có thể bị người dùng đánh giá là kém chất lượng?",
        hint: "Nhắc 2 vế của IEEE (yêu cầu quy định + nhu cầu/mong đợi khách hàng), 4 lớp ISO (quy trình → trong → ngoài → trong sử dụng) và sự chênh lệch giữa bản đặc tả với mục đích sử dụng thực tế.",
        minChars: 75,
        modelAnswer:
          "IEEE định nghĩa chất lượng phần mềm theo 2 vế: mức độ đáp ứng yêu cầu quy định VÀ đáp ứng nhu cầu, mong đợi thực tế của khách hàng/người dùng. Trong khi đó, ISO nhìn theo chuỗi nhân quả 4 lớp: Chất lượng quy trình quyết định Chất lượng nội bộ (trong), từ đó ảnh hưởng Chất lượng đối chiếu yêu cầu (ngoài) và cuối cùng là Chất lượng trong sử dụng. Một sản phẩm có thể làm đúng 100% theo bản đặc tả (đạt quan điểm nhà sản xuất), nhưng nếu bản đặc tả đó thiếu sót, khó thao tác hoặc không sát nghiệp vụ thực tế thì khi đưa vào vận hành vẫn không phù hợp mục đích sử dụng của người dùng.",
        rubricPoints: [
          {
            label: "Nêu đúng 2 vế định nghĩa IEEE (yêu cầu quy định & nhu cầu/mong đợi người dùng)",
            keywords: ["ieee", "yêu cầu", "mong đợi", "nhu cầu"],
          },
          {
            label: "Nêu được 4 lớp chất lượng ISO (quy trình, trong, ngoài, trong sử dụng)",
            keywords: ["iso", "quy trình", "nội bộ", "trong", "ngoài", "sử dụng"],
          },
          {
            label: "Giải thích mâu thuẫn giữa đúng đặc tả (nhà sản xuất) và phù hợp mục đích (người dùng)",
            keywords: ["đặc tả", "mục đích", "người dùng", "nhà sản xuất"],
          },
        ],
      },
      {
        id: "e-1-3-3",
        topic: "Ý chính 2: Vai trò SQA, Tester vs QA & Qualification",
        question:
          "Phân biệt vai trò giữa Kỹ sư kiểm định (Tester) và Kỹ sư chất lượng (QA) kèm 1 ví dụ công việc cụ thể cho mỗi vị trí. Giải thích thêm vai trò của Qualification (Đánh giá chất lượng) đối với công tác bảo trì.",
        hint: "Tester hướng sản phẩm (chạy thử tìm bug); QA hướng quy trình (giám sát tuân thủ chuẩn, tài liệu); Qualification tập trung khả năng bảo trì lâu dài qua chuẩn hóa cấu trúc & tài liệu.",
        minChars: 75,
        modelAnswer:
          "Tester (Kỹ sư kiểm định) có trọng tâm hướng sản phẩm (product): trực tiếp chạy thử, khảo sát phần mềm để tìm lỗi chức năng/vận hành (ví dụ: thực thi test case kiểm tra chức năng thanh toán và báo lỗi). QA (Kỹ sư chất lượng) có trọng tâm hướng quy trình (process): giám sát việc định nghĩa và tuân thủ chuẩn mực cho cả sản phẩm trung gian lẫn sản phẩm cuối (ví dụ: kiểm tra xem code có tuân thủ coding convention, comment đầy đủ và quy trình review có được thực hiện không). Bên cạnh đó, Qualification tập trung đánh giá khía cạnh vận hành và đặc biệt là khả năng bảo trì — đảm bảo hệ thống được cấu trúc chuyên nghiệp, tài liệu hóa theo chuẩn để dễ nâng cấp lâu dài.",
        rubricPoints: [
          {
            label: "Phân biệt đúng Tester (hướng sản phẩm) và QA (hướng quy trình)",
            keywords: ["sản phẩm", "product", "quy trình", "process"],
          },
          {
            label: "Có ví dụ cụ thể cho cả Tester và QA",
            keywords: ["ví dụ", "test case", "lỗi", "chuẩn", "tài liệu"],
          },
          {
            label: "Nêu đúng trọng tâm của Qualification (vận hành & khả năng bảo trì)",
            keywords: ["qualification", "bảo trì", "chuẩn", "vận hành"],
          },
        ],
      },
    ],
  },

  "1.4": {
    firstEssayTopic: "Ý chính 2: Ứng dụng McCall & yếu tố dự án/nhóm vào kế hoạch SQA",
    extraQuizzes: [
      {
        id: "q-1-4-5",
        question:
          "Nhóm 'Các yếu tố chuyển giao sản phẩm (Product Transition)' trong mô hình McCall bao gồm 3 yếu tố nào?",
        options: [
          "Correctness, Reliability, Efficiency",
          "Maintainability, Flexibility, Testability",
          "Portability (Tính khả chuyển), Reusability (Khả năng tái sử dụng), Interoperability (Khả năng tương tác)",
          "Integrity, Usability, Security",
        ],
        correctIndex: 2,
        explanation:
          "Slide 40 & 46–47: Nhóm Product Transition (Chuyển giao sản phẩm) gồm 3 yếu tố: Portability, Reusability và Interoperability.",
      },
      {
        id: "q-1-4-6",
        question:
          "Trong mô hình McCall, yêu cầu hệ thống xuất các kết quả trung gian, có chế độ tự chẩn đoán trước khi khởi động để hỗ trợ đội kiểm thử thuộc yếu tố chất lượng nào?",
        options: [
          "Khả năng kiểm thử (Testability)",
          "Tính linh động (Flexibility)",
          "Khả năng sử dụng (Usability)",
          "Độ tin cậy (Reliability)",
        ],
        correctIndex: 0,
        explanation:
          "Slide 45: Khả năng kiểm thử (Testability) thể hiện qua các tính năng hỗ trợ tester như xuất kết quả trung gian, chẩn đoán tự động trước khi khởi động và báo cáo lỗi.",
      },
    ],
    extraEssays: [
      {
        id: "e-1-4-2",
        topic: "Ý chính 1: Cấu trúc 3 nhóm / 11 yếu tố của mô hình McCall",
        question:
          "Trình bày 3 nhóm yếu tố chất lượng trong mô hình McCall và phân biệt rõ hai cặp tiêu chí dễ nhầm lẫn: (1) Tính linh động (Flexibility) với Tính khả chuyển (Portability), và (2) Khả năng bảo trì (Maintainability) với Khả năng kiểm thử (Testability).",
        hint: "3 nhóm: Vận hành (5), Rà soát (3), Chuyển giao (3). Flexibility = thích nghi nghiệp vụ/khách hàng khác nhau; Portability = chạy trên phần cứng/HĐH khác nhau.",
        minChars: 80,
        modelAnswer:
          "Mô hình McCall chia 11 yếu tố thành 3 nhóm: (1) Vận hành sản phẩm — 5 yếu tố (Correctness, Reliability, Efficiency, Integrity, Usability); (2) Rà soát sản phẩm — 3 yếu tố (Maintainability, Flexibility, Testability); (3) Chuyển giao sản phẩm — 3 yếu tố (Portability, Reusability, Interoperability). Phân biệt: Flexibility là nỗ lực để tùy biến phần mềm thích nghi với các khách hàng hoặc thay đổi nghiệp vụ khác nhau, còn Portability là khả năng chuyển phần mềm sang chạy trên môi trường phần cứng/hệ điều hành khác. Maintainability đo nỗ lực xác định nguyên nhân và sửa lỗi, trong khi Testability là các tính năng thiết kế sẵn (log trung gian, tự chẩn đoán) giúp quá trình kiểm thử diễn ra dễ dàng.",
        rubricPoints: [
          {
            label: "Nêu đúng tên 3 nhóm của mô hình McCall (Vận hành, Rà soát, Chuyển giao)",
            keywords: ["vận hành", "rà soát", "chuyển giao", "operation", "revision", "transition"],
          },
          {
            label: "Phân biệt đúng Flexibility (nghiệp vụ/khách hàng) vs Portability (phần cứng/HĐH)",
            keywords: ["linh động", "flexibility", "khả chuyển", "portability", "hệ điều hành", "phần cứng"],
          },
          {
            label: "Phân biệt đúng Maintainability (tìm/sửa lỗi) vs Testability (hỗ trợ kiểm thử)",
            keywords: ["bảo trì", "maintainability", "kiểm thử", "testability", "sửa lỗi", "chẩn đoán"],
          },
        ],
      },
    ],
  },

  // ==================== CHƯƠNG 2 ====================
  "2.1": {
    firstEssayTopic: "Ý chính 3: Lựa chọn Mô hình Bản mẫu & Xoắn ốc theo bối cảnh",
    extraQuizzes: [
      {
        id: "q-2-1-5",
        question:
          "Trong Mô hình Thác nước (Slide 58–62), giai đoạn Bảo trì (Maintenance) được chia thành 3 loại bảo trì nào?",
        options: [
          "Bảo trì phần cứng, bảo trì mạng và bảo trì cơ sở dữ liệu",
          "Bảo trì khắc phục (sửa lỗi), bảo trì thích ứng và bảo trì hoàn thiện (cải tiến)",
          "Bảo trì đơn vị, bảo trì tích hợp và bảo trì hệ thống",
          "Bảo trì ngắn hạn, bảo trì trung hạn và bảo trì dài hạn",
        ],
        correctIndex: 1,
        explanation:
          "Slide 62 nêu 3 loại bảo trì: Bảo trì khắc phục (sửa lỗi), Bảo trì thích ứng (thay đổi môi trường) và Bảo trì hoàn thiện (cải tiến, nâng cấp).",
      },
      {
        id: "q-2-1-6",
        question:
          "Trong Mô hình Xoắn ốc (Spiral Model), nếu ở góc phần tư phân tích rủi ro mà đội dự án nhận thấy rủi ro KHÔNG thể giảm bớt xuống mức chấp nhận được thì hành động đúng là gì?",
        options: [
          "Bỏ qua rủi ro và chuyển thẳng sang pha lập trình để kịp tiến độ",
          "Kết thúc dự án ngay lập tức để tránh lãng phí chi phí lớn hơn",
          "Chuyển sang sử dụng Mô hình Thác nước",
          "Giao nguyên mẫu hiện có cho khách hàng vận hành chính thức",
        ],
        correctIndex: 1,
        explanation:
          "Slide 70–72 nhấn mạnh: Mô hình xoắn ốc kết hợp phân tích rủi ro ở mỗi pha; nếu rủi ro không giảm bớt được → kết thúc dự án ngay lập tức.",
      },
      {
        id: "q-2-1-7",
        question:
          "Trong Mô hình Chữ V (V-Model — Slide 65), giai đoạn 'Module Design' ở nhánh trái tương ứng với cấp độ kiểm thử nào ở nhánh phải?",
        options: [
          "Acceptance Testing",
          "System Testing",
          "Integration Testing",
          "Unit Testing",
        ],
        correctIndex: 3,
        explanation:
          "Ánh xạ Mô hình Chữ V (Slide 65): Module Design (thiết kế chi tiết từng module) đối xứng trực tiếp với Unit Testing (kiểm thử đơn vị).",
      },
    ],
    extraEssays: [
      {
        id: "e-2-1-2",
        topic: "Ý chính 1: Vòng đời SDLC & So sánh Waterfall vs V-Model",
        question:
          "Giải thích vì sao bài giảng nói bản chất thực tế của vòng đời phát triển phần mềm (SDLC) là 'lặp (iteration)' chứ không tuyến tính lý tưởng. Mô hình Chữ V cải tiến điểm nào so với Mô hình Thác nước (Waterfall)?",
        hint: "Liên hệ Slide 52–54 (lỗi xảy ra mọi nơi, yêu cầu thay đổi → workflow kéo dài) và Slide 65 (V-Model gắn mỗi pha phát triển với một cấp kiểm thử & lập kế hoạch test sớm).",
        minChars: 75,
        modelAnswer:
          "Trong thực tế, yêu cầu khách hàng luôn biến động và lỗi có thể xuất hiện ở bất kỳ công đoạn nào nên các pha không thể chỉ chạy một chiều dứt điểm từ con số 0 như 'Big Bang'; thay vào đó chúng diễn ra dưới dạng workflow kéo dài và lặp lại liên tục. Mô hình Chữ V (V-Model) cải tiến Mô hình Thác nước bằng cách thiết lập ánh xạ đối xứng trực tiếp giữa từng giai đoạn phát triển ở nhánh trái với một cấp độ kiểm thử tương ứng ở nhánh phải (Requirement ↔ Acceptance, System Design ↔ System Test, Architecture ↔ Integration, Module ↔ Unit), giúp lập kế hoạch kiểm thử và phát hiện lỗi sớm hơn.",
        rubricPoints: [
          {
            label: "Giải thích bản chất lặp của SDLC (yêu cầu thay đổi, lỗi xảy ra mọi nơi)",
            keywords: ["lặp", "iteration", "thay đổi", "lỗi", "workflow"],
          },
          {
            label: "Nêu đúng cơ chế ánh xạ 4 cặp phát triển – kiểm thử của V-Model",
            keywords: ["chữ v", "v-model", "ánh xạ", "đối xứng", "unit", "integration", "system", "acceptance"],
          },
          {
            label: "Chỉ ra lợi ích so với Waterfall (chuẩn bị kiểm thử sớm, kiểm chứng từng tầng)",
            keywords: ["sớm", "kế hoạch", "thác nước", "waterfall", "kiểm thử"],
          },
        ],
      },
      {
        id: "e-2-1-3",
        topic: "Ý chính 2: 4 góc phần tư Spiral & Rủi ro của Prototyping",
        question:
          "Nêu tên 4 góc phần tư trong mỗi vòng của Mô hình Xoắn ốc (Spiral Model) và phân tích 2 nhược điểm/rủi ro lớn nhất cần kiểm soát nếu áp dụng Mô hình Bản mẫu (Prototyping).",
        hint: "4 góc phần tư: Lập kế hoạch → Phân tích/giải quyết rủi ro → Hoạt động kỹ thuật → Đánh giá khách hàng. Nhược điểm Prototyping: bàn giao nguyên mẫu cơ bản thay vì sản phẩm hoàn thiện, khách hàng hiểu lầm làm phần mềm dễ/yêu cầu không nhất quán.",
        minChars: 75,
        modelAnswer:
          "Mỗi vòng của Mô hình Xoắn ốc gồm 4 góc phần tư: (1) Xác định mục tiêu & Lập kế hoạch, (2) Phân tích & Giải quyết rủi ro, (3) Thực hiện hoạt động kỹ thuật (phát triển & kiểm thử), và (4) Đánh giá của khách hàng để quyết định vòng tiếp theo. Với Mô hình Bản mẫu (Prototyping), hai rủi ro lớn nhất cần kiểm soát là: (1) Lập trình viên dễ có xu hướng bàn giao nguyên mẫu làm nhanh thiếu bền vững thay vì xây dựng sản phẩm hoàn thiện thực sự; (2) Khách hàng nhìn bản mẫu tưởng làm phần mềm rất dễ nên liên tục đưa ra yêu cầu không nhất quán, khiến dự án khó kiểm soát thời hạn và ngân sách.",
        rubricPoints: [
          {
            label: "Liệt kê đúng 4 góc phần tư của Spiral Model",
            keywords: ["lập kế hoạch", "rủi ro", "kỹ thuật", "đánh giá", "khách hàng"],
          },
          {
            label: "Nêu đúng rủi ro dev bàn giao nguyên mẫu cơ bản thay vì sản phẩm hoàn thiện",
            keywords: ["nguyên mẫu", "bàn giao", "hoàn thiện", "bản mẫu"],
          },
          {
            label: "Nêu thêm rủi ro khách hàng hiểu lầm / khó kiểm soát thời hạn & ngân sách",
            keywords: ["không nhất quán", "thời hạn", "ngân sách", "khó lập kế hoạch"],
          },
        ],
      },
    ],
  },

  "2.2": {
    firstEssayTopic: "Ý chính 2: So sánh Agile/Scrum với quản lý dự án truyền thống",
    extraQuizzes: [
      {
        id: "q-2-2-5",
        question:
          "Trong Mô hình Tiến trình thống nhất (UP/RUP — Slide 81), hoạt động phát hành bản Alpha, Beta, đào tạo người dùng và chuyển kiểm soát sang đội bảo trì thuộc pha nào?",
        options: [
          "Pha Khởi đầu (Inception)",
          "Pha Chi tiết hóa (Elaboration)",
          "Pha Xây dựng (Construction)",
          "Pha Chuyển giao (Transition)",
        ],
        correctIndex: 3,
        explanation:
          "Slide 81: Pha Chuyển giao (Transition) thực hiện chế tạo, lắp đặt, đào tạo, hỗ trợ kỹ thuật, phát hành Alpha/Beta/chính thức và chuyển kiểm soát sang đội bảo trì.",
      },
      {
        id: "q-2-2-6",
        question:
          "Giá trị nào dưới đây thuộc 4 giá trị cốt lõi của Tuyên ngôn Agile (2001 — Slide 84)?",
        options: [
          "Tài liệu toàn diện hơn phần mềm làm việc",
          "Đàm phán hợp đồng hơn sự hợp tác với khách hàng",
          "Đáp ứng sự thay đổi hơn tuân theo kế hoạch",
          "Quy trình và công cụ hơn cá nhân và tương tác",
        ],
        correctIndex: 2,
        explanation:
          "4 giá trị Agile (Slide 84): Cá nhân & tương tác > quy trình & công cụ; Phần mềm làm việc > tài liệu toàn diện; Hợp tác khách hàng > đàm phán hợp đồng; Đáp ứng thay đổi > tuân theo kế hoạch.",
      },
      {
        id: "q-2-2-7",
        question:
          "Trong mô hình Scrum (Slide 92), quy mô tiêu chuẩn của nhóm phát triển (Development Team) và thời lượng chuẩn của một Sprint là bao nhiêu?",
        options: [
          "1–2 người; mỗi Sprint kéo dài 6 tháng",
          "3–9 người tự tổ chức; mỗi Sprint kéo dài 1–4 tuần",
          "20–50 người phân cấp chặt; mỗi Sprint kéo dài 1 năm",
          "Không giới hạn số người; mỗi Sprint kéo dài đúng 1 ngày",
        ],
        correctIndex: 1,
        explanation:
          "Slide 91–92: Scrum chia phát triển thành các Sprint ngắn 1–4 tuần với Development Team gồm 3–9 thành viên tự tổ chức.",
      },
    ],
    extraEssays: [
      {
        id: "e-2-2-2",
        topic: "Ý chính 1: 4 pha của Tiến trình thống nhất (UP/RUP)",
        question:
          "Trình bày mục tiêu và sản phẩm trọng tâm của 4 pha trong Mô hình Tiến trình thống nhất (Inception, Elaboration, Construction, Transition). Vì sao pha Elaboration được xem là cột mốc kỹ thuật rất quan trọng?",
        hint: "Inception (10–20% Use Case, đồng thuận), Elaboration (80% Use Case, chốt kiến trúc & giảm rủi ro), Construction (code hóa gia tăng), Transition (triển khai Alpha/Beta, bảo trì).",
        minChars: 80,
        modelAnswer:
          "UP/RUP gồm 4 pha tăng trưởng: (1) Khởi đầu (Inception): tạo đồng thuận các bên liên quan, xác định phạm vi, phân tích chi phí–lợi ích/rủi ro và khoảng 10–20% Use Case trọng yếu; (2) Chi tiết hóa (Elaboration): phân tích sâu, hoàn thành khoảng 80% Use Case, xây dựng các sơ đồ kịch bản và chốt Tài liệu Kiến trúc; (3) Xây dựng (Construction): hiện thực hóa thiết kế thành mã nguồn ổn định theo từng phần tăng trưởng; (4) Chuyển giao (Transition): cài đặt, đào tạo, phát hành Alpha/Beta/chính thức và bàn giao đội bảo trì. Pha Elaboration đặc biệt quan trọng vì đây là nơi xử lý các rủi ro kiến trúc lớn nhất trước khi đổ nguồn lực lập trình ồ ạt ở pha Construction.",
        rubricPoints: [
          {
            label: "Nêu đúng 4 pha UP/RUP (Inception, Elaboration, Construction, Transition)",
            keywords: ["inception", "elaboration", "construction", "transition", "khởi đầu", "chi tiết hóa", "xây dựng", "chuyển giao"],
          },
          {
            label: "Nêu đúng sản phẩm trọng tâm (10–20% UC → 80% UC & kiến trúc → mã nguồn → Alpha/Beta)",
            keywords: ["use case", "80%", "kiến trúc", "mã nguồn", "alpha", "beta"],
          },
          {
            label: "Giải thích vai trò then chốt của pha Elaboration (chốt kiến trúc, giảm rủi ro)",
            keywords: ["elaboration", "kiến trúc", "rủi ro", "nền tảng"],
          },
        ],
      },
      {
        id: "e-2-2-3",
        topic: "Ý chính 3: Vận hành Kanban & 3 vai trò trong Scrum",
        question:
          "Phân biệt cách thức vận hành cơ bản giữa Kanban và Scrum. Nêu rõ trách nhiệm của 3 vai trò trong Scrum (Product Owner, Scrum Master, Development Team) trong một vòng Sprint.",
        hint: "Kanban trực quan hóa luồng việc liên tục (Cần làm – Đang làm – Hoàn thành); Scrum chạy theo nhịp Sprint 1–4 tuần với Product Backlog, Sprint Backlog, Daily Scrum và Increment.",
        minChars: 80,
        modelAnswer:
          "Kanban tập trung trực quan hóa luồng công việc liên tục trên bảng (Cần làm – Đang làm – Đã hoàn thành) giúp minh bạch tiến độ mà không ép khung thời gian cố định. Scrum tổ chức công việc theo các Sprint cố định (1–4 tuần), lấy hạng mục ưu tiên từ Product Backlog vào Sprint Backlog, họp Daily Scrum hàng ngày và bàn giao sản phẩm tăng trưởng 'Done & shippable'. Ba vai trò trong Scrum: (1) Product Owner (1 người) đại diện khách hàng, quyết định và sắp xếp ưu tiên tính năng trong Product Backlog; (2) Scrum Master (1 người) hướng dẫn quy trình Scrum và tháo gỡ trở ngại cho nhóm; (3) Development Team (3–9 người) là nhóm tự tổ chức trực tiếp thiết kế, lập trình và kiểm thử tạo ra Increment.",
        rubricPoints: [
          {
            label: "Phân biệt đúng cơ chế Kanban (bảng trực quan luồng việc) vs Scrum (Sprint 1–4 tuần)",
            keywords: ["kanban", "bảng", "scrum", "sprint", "backlog"],
          },
          {
            label: "Nêu đúng trách nhiệm Product Owner và Scrum Master",
            keywords: ["product owner", "khách hàng", "tính năng", "scrum master", "hướng dẫn"],
          },
          {
            label: "Nêu đúng vai trò Development Team (3–9 người, tự tổ chức tạo Increment)",
            keywords: ["development team", "tự tổ chức", "3–9", "increment", "daily"],
          },
        ],
      },
    ],
  },

  "2.3": {
    firstEssayTopic: "Ý chính 2: Đảm bảo chất lượng đặc tả & 3 công cụ SQA",
    extraQuizzes: [
      {
        id: "q-2-3-4",
        question:
          "Trong giai đoạn 1 của Đảm bảo chất lượng hợp đồng (Rà soát bản dự thảo đề xuất — Slide 97), đội SQA KHÔNG kiểm tra nội dung nào sau đây?",
        options: [
          "Diễn giải yêu cầu khách hàng và ước lượng chi phí/tài nguyên",
          "Dự thảo hợp đồng với các đối tác và nhà thầu phụ",
          "Báo cáo kiểm thử chấp nhận UAT của sản phẩm đã hoàn thành",
          "Tài liệu yêu cầu của khách hàng",
        ],
        correctIndex: 2,
        explanation:
          "Rà soát bản dự thảo đề xuất diễn ra trước cả khi ký hợp đồng (nên chưa có sản phẩm hay báo cáo UAT). Nó kiểm tra yêu cầu khách hàng, ước lượng chi phí/tài nguyên và dự thảo với đối tác/thầu phụ.",
      },
      {
        id: "q-2-3-5",
        question:
          "Sự khác biệt giữa 'Phân tích – Thiết kế mức cao' và 'Thiết kế chi tiết' ở Slide 101–103 là gì?",
        options: [
          "Thiết kế mức cao xác định kiến trúc tổng thể (số tầng, module, CSDL, chịu tải, bảo mật...); Thiết kế chi tiết đặc tả cụ thể từng đơn vị chương trình, màn hình, báo cáo để lập trình viên code trực tiếp",
          "Thiết kế mức cao chỉ dành cho phần cứng, còn Thiết kế chi tiết chỉ dành cho tài liệu hướng dẫn",
          "Thiết kế mức cao được làm sau pha kiểm thử hệ thống",
          "Hai giai đoạn này hoàn toàn giống nhau và không cần rà soát sự nhất quán",
        ],
        correctIndex: 0,
        explanation:
          "Slide 101–103: Thiết kế mức cao gồm 17 thành phần kiến trúc tổng thể; Thiết kế chi tiết cụ thể hóa từng module, màn hình, báo cáo, bảng dữ liệu để dev lập trình trực tiếp.",
      },
      {
        id: "q-2-3-6",
        question:
          "Thuộc tính phi chức năng 'Tính an toàn (Safety)' trong bản đặc tả (Slide 98) dùng để chỉ điều gì?",
        options: [
          "Ngăn chặn tin tặc đánh cắp mật khẩu người dùng",
          "Ngưỡng an toàn cho con người khi phần mềm vận hành",
          "Số lượng người dùng đồng thời truy cập hệ thống",
          "Thời gian chạy phần mềm trung bình trước khi cần bảo trì",
        ],
        correctIndex: 1,
        explanation:
          "Slide 98 phân biệt rõ: Tính an toàn (Safety) là ngưỡng an toàn cho con người; còn ngăn chặn mối đe dọa tấn công là Tính bảo mật (Security).",
      },
    ],
    extraEssays: [
      {
        id: "e-2-3-2",
        topic: "Ý chính 1: 2 giai đoạn Đảm bảo chất lượng hợp đồng",
        question:
          "Phân biệt mục đích và nội dung kiểm tra của 2 giai đoạn trong hoạt động Đảm bảo chất lượng hợp đồng (Slide 97). Tại sao việc rà soát bản dự thảo đề xuất trước khi gửi khách hàng lại giúp giảm rủi ro thua lỗ dự án?",
        hint: "GĐ1: Rà soát dự thảo đề xuất (yêu cầu, ước lượng chi phí/tài nguyên, thầu phụ); GĐ2: Rà soát dự thảo hợp đồng trước khi ký (đối chiếu cam kết thương thảo).",
        minChars: 70,
        modelAnswer:
          "Đảm bảo chất lượng hợp đồng gồm 2 giai đoạn tuần tự: (1) Rà soát bản dự thảo đề xuất trước khi gửi khách hàng tiềm năng — tập trung kiểm tra diễn giải yêu cầu, ước lượng chi phí/tài nguyên và dự thảo hợp tác với đối tác/nhà thầu phụ; (2) Rà soát bản dự thảo hợp đồng trước khi đặt bút ký — đối chiếu mọi cam kết với đề xuất ban đầu và toàn bộ thay đổi phát sinh trong quá trình thương thảo. Rà soát ngay từ bước đề xuất giúp phát hiện sớm ước lượng thiếu hụt tài nguyên, cam kết phi thực tế hoặc yêu cầu mơ hồ, từ đó ngăn chặn nguy cơ đội vốn và thua lỗ khi triển khai.",
        rubricPoints: [
          {
            label: "Nêu đúng nội dung Giai đoạn 1 (rà soát dự thảo đề xuất)",
            keywords: ["đề xuất", "ước lượng", "chi phí", "tài nguyên", "thầu phụ"],
          },
          {
            label: "Nêu đúng nội dung Giai đoạn 2 (rà soát dự thảo hợp đồng trước khi ký)",
            keywords: ["hợp đồng", "trước khi ký", "thương thảo", "đối chiếu"],
          },
          {
            label: "Giải thích được vai trò phòng ngừa rủi ro thua lỗ/cam kết mơ hồ",
            keywords: ["rủi ro", "thua lỗ", "mơ hồ", "đội vốn", "phát hiện sớm"],
          },
        ],
      },
      {
        id: "e-2-3-3",
        topic: "Ý chính 3: SQA pha Phân tích – Thiết kế & pha Lập trình",
        question:
          "Trong pha Lập trình (Slide 104–105), ngoài việc áp dụng chuẩn coding nội bộ, vì sao 'Quản lý thay đổi (Change Management)' và 'Quản lý cấu hình (Configuration Management)' lại đặc biệt quan trọng đối với chất lượng mã nguồn?",
        hint: "Liên hệ rủi ro thay đổi code tự phát không kiểm soát, xung đột phiên bản giữa nhiều lập trình viên, mất khả năng truy vết lỗi giữa các bản build.",
        minChars: 70,
        modelAnswer:
          "Chuẩn coding giúp mã nguồn sạch và đồng nhất, nhưng trong dự án nhiều lập trình viên cùng sửa đổi CSDL, thư viện và giao diện, những thay đổi tự phát không kiểm soát rất dễ tạo ra xung đột mã, ghi đè tính năng hoặc làm phát sinh lỗi hồi quy khó tìm. Quản lý thay đổi đảm bảo mọi chỉnh sửa đều được đánh giá tác động và phê duyệt trước khi thực hiện, còn Quản lý cấu hình kiểm soát chặt chẽ các phiên bản mã nguồn/tài liệu để luôn truy vết và khôi phục được bản ổn định khi gặp sự cố.",
        rubricPoints: [
          {
            label: "Chỉ ra rủi ro của thay đổi không kiểm soát trong pha lập trình",
            keywords: ["không kiểm soát", "xung đột", "lỗi", "ghi đè"],
          },
          {
            label: "Giải thích đúng vai trò Quản lý thay đổi (Change Management)",
            keywords: ["quản lý thay đổi", "change", "phê duyệt", "đánh giá"],
          },
          {
            label: "Giải thích đúng vai trò Quản lý cấu hình (Configuration Management)",
            keywords: ["quản lý cấu hình", "configuration", "phiên bản", "truy vết", "khôi phục"],
          },
        ],
      },
    ],
  },

  "2.4": {
    firstEssayTopic: "Ý chính 2: Chi phí sửa lỗi (Capers Jones) & Nguyên lý Pareto",
    extraQuizzes: [
      {
        id: "q-2-4-5",
        question:
          "Theo định nghĩa kinh điển của Glenford Myers (Slide 106), kiểm thử phần mềm là gì?",
        options: [
          "Quá trình chứng minh phần mềm hoàn toàn không còn lỗi",
          "Quá trình vận hành chương trình để tìm ra lỗi",
          "Quá trình viết tài liệu hướng dẫn cho người dùng cuối",
          "Quá trình tối ưu hóa tốc độ biên dịch của mã nguồn",
        ],
        correctIndex: 1,
        explanation:
          "Slide 106 trích dẫn trực tiếp Glenford Myers: 'Kiểm thử là quá trình vận hành chương trình để tìm ra lỗi.'",
      },
      {
        id: "q-2-4-6",
        question:
          "Trong 7 loại lỗi phổ biến (Slide 109), tình huống chương trình bị dừng đột ngột khi gặp phép chia cho 0 hoặc mất kết nối mạng do thiếu mã đón nhận thuộc nhóm lỗi nào?",
        options: [
          "Lỗi giao diện người dùng",
          "Lỗi kiểm soát phiên bản",
          "Lỗi xử lý ngoại lệ (Exception handling)",
          "Lỗi liên quan đến biên mảng",
        ],
        correctIndex: 2,
        explanation:
          "Slide 109: Chia cho 0, mất mạng, thiếu tệp tin mà không có mã đón nhận gây dừng đột ngột thuộc nhóm 'Lỗi xử lý ngoại lệ'.",
      },
      {
        id: "q-2-4-7",
        question:
          "Theo nguyên tắc kiểm thử số 1 ở Slide 120 ('Truy xuất nguồn gốc'), mọi bài kiểm thử (test) phải đảm bảo yêu cầu nào?",
        options: [
          "Phải truy xuất được về các yêu cầu của khách hàng",
          "Phải được viết sau khi hoàn thành toàn bộ mã nguồn",
          "Phải do chính lập trình viên viết code thực hiện",
          "Phải đạt tốc độ chạy dưới 1 giây mỗi bài",
        ],
        correctIndex: 0,
        explanation:
          "Slide 120: Tất cả các bài kiểm thử đều phải truy xuất được về yêu cầu khách hàng, vì lỗi nghiêm trọng nhất là không đáp ứng được yêu cầu khách hàng.",
      },
    ],
    extraEssays: [
      {
        id: "e-2-4-2",
        topic: "Ý chính 1: Khái niệm, Mục tiêu kiểm thử & Testing ⊂ SQA",
        question:
          "Giải thích mối quan hệ giữa Kiểm thử (Testing) và Đảm bảo chất lượng (SQA) theo biểu đồ Venn (Slide 107), đồng thời phân tích tư duy kiểm thử đúng qua ví dụ máy ATM hạn mức 250$/giao dịch.",
        hint: "Testing chỉ là một tập con nằm trong SQA; SQA còn bao gồm tiêu chuẩn, quản lý phiên bản/cấu hình, đo lường, đào tạo. Ví dụ ATM: phải thử dữ liệu vượt biên (300$) để tìm lỗi, không chỉ thử 50$, 150$, 250$.",
        minChars: 75,
        modelAnswer:
          "Testing chỉ là một hoạt động nằm bên trong phạm vi rộng lớn hơn của SQA (Testing ⊂ SQA). Ngoài kiểm thử, SQA còn bao gồm thiết lập tiêu chuẩn phát triển, kiểm soát phiên bản, quản lý thay đổi/cấu hình, đo lường chất lượng, phân tích lỗi và đào tạo. Về tư duy kiểm thử, ví dụ máy ATM giới hạn 250$/lần cho thấy: nếu chỉ thử các giá trị hợp lệ 50$, 150$, 250$ để chứng minh máy chạy đúng (Tester 1) sẽ bỏ lọt lỗi nghiêm trọng; người kiểm thử phải chủ động thiết kế dữ liệu vượt biên/bất hợp lệ như 300$ (Tester 2) nhằm tìm ra lỗi tiềm ẩn theo đúng định nghĩa của Myers.",
        rubricPoints: [
          {
            label: "Nêu đúng quan hệ Testing nằm trong SQA và liệt kê thêm hoạt động khác của SQA",
            keywords: ["nằm trong", "một phần", "sqa", "tiêu chuẩn", "cấu hình", "phiên bản"],
          },
          {
            label: "Phân tích đúng ví dụ máy ATM (thử 50/150/250 vs thử vượt hạn mức 300$)",
            keywords: ["atm", "250", "300", "vượt", "hạn mức"],
          },
          {
            label: "Khẳng định mục tiêu kiểm thử là tìm ra lỗi chứ không chỉ chứng minh chạy đúng",
            keywords: ["tìm ra lỗi", "tìm lỗi", "bất hợp lệ", "chứng minh"],
          },
        ],
      },
      {
        id: "e-2-4-3",
        topic: "Ý chính 3: 7 nhóm lỗi phổ biến & 3 nguyên tắc kiểm thử",
        question:
          "Liệt kê ít nhất 5 trong 7 nhóm lỗi phần mềm phổ biến (Slide 109) và giải thích 3 nguyên tắc kiểm thử cốt lõi (Truy xuất yêu cầu, Lập kế hoạch sớm, Ưu tiên rủi ro/Pareto).",
        hint: "7 nhóm lỗi: Biên, Tính toán/thuật toán, Luồng điều khiển, Xử lý dữ liệu, Giao diện, Xử lý ngoại lệ, Kiểm soát phiên bản.",
        minChars: 80,
        modelAnswer:
          "7 nhóm lỗi phổ biến gồm: (1) Lỗi liên quan đến biên (tràn mảng, ranh giới miền), (2) Lỗi tính toán/thuật toán, (3) Lỗi luồng điều khiển, (4) Lỗi xử lý/diễn giải dữ liệu, (5) Lỗi giao diện người dùng, (6) Lỗi xử lý ngoại lệ (chia 0, mất mạng), và (7) Lỗi kiểm soát phiên bản. Ba nguyên tắc kiểm thử cốt lõi: (1) Mọi bài test phải truy xuất được về yêu cầu khách hàng; (2) Lập kế hoạch kiểm thử sớm ngay từ đầu và định nghĩa test case ngay sau pha thiết kế; (3) Ưu tiên theo rủi ro dựa trên nguyên lý Pareto (80% lỗi tập trung ở 20% module phức tạp) vì không thể kiểm thử vét cạn mọi thứ.",
        rubricPoints: [
          {
            label: "Liệt kê đúng ít nhất 5 nhóm lỗi phổ biến",
            keywords: ["biên", "tính toán", "luồng điều khiển", "dữ liệu", "giao diện", "ngoại lệ", "phiên bản"],
          },
          {
            label: "Nêu đúng 3 nguyên tắc: Truy xuất yêu cầu, Lập kế hoạch sớm, Ưu tiên rủi ro/Pareto",
            keywords: ["truy xuất", "kế hoạch sớm", "rủi ro", "pareto", "80"],
          },
        ],
      },
    ],
  },

  "2.5": {
    firstEssayTopic: "Ý chính 3: Tính độc lập của Tester & Manual vs Automation",
    extraQuizzes: [
      {
        id: "q-2-5-5",
        question:
          "Trong phân loại kiểm thử theo phương pháp (Slide 132–137), điểm khác biệt bản chất nhất giữa Kiểm thử Tĩnh (Static) và Kiểm thử Động (Dynamic) là gì?",
        options: [
          "Kiểm thử tĩnh KHÔNG thực thi mã nguồn (thuộc Verification); Kiểm thử động CÓ chạy chương trình thực tế với các ca kiểm thử (thuộc Validation)",
          "Kiểm thử tĩnh luôn phải dùng công cụ tự động; Kiểm thử động luôn làm bằng tay",
          "Kiểm thử tĩnh chỉ tìm lỗi giao diện; Kiểm thử động chỉ tìm lỗi tài liệu",
          "Kiểm thử tĩnh thực hiện sau khi phát hành; Kiểm thử động thực hiện trước khi lấy yêu cầu",
        ],
        correctIndex: 0,
        explanation:
          "Slide 132–135: Kiểm thử tĩnh không chạy chương trình (kiểm tra tài liệu, thiết kế, mã nguồn ở giai đoạn đầu — Verification), còn Kiểm thử động chạy mã thực tế với dữ liệu test (Validation).",
      },
      {
        id: "q-2-5-6",
        question:
          "Loại kiểm thử nào sau đây nhằm kiểm tra nhanh các chức năng cốt lõi xem bản dựng mới có đủ ổn định để tiếp tục kiểm thử sâu hơn không (Slide 124)?",
        options: [
          "Kiểm thử tải trọng (Stress Testing)",
          "Kiểm thử sơ lược (Smoke Testing)",
          "Kiểm thử bảo mật (Security Testing)",
          "Kiểm thử cấu hình (Configuration Testing)",
        ],
        correctIndex: 1,
        explanation:
          "Trong 12 loại theo mục đích (Slide 124), Kiểm thử sơ lược (Smoke Testing) là vòng kiểm tra nhanh các luồng cốt lõi của bản build mới.",
      },
      {
        id: "q-2-5-7",
        question:
          "Theo Slide 149 (5 điểm cần lưu ý khi kiểm thử), sau khi bổ sung một ca kiểm thử mới hoặc sửa một lỗi cũ, đội kiểm thử cần làm gì?",
        options: [
          "Xóa bỏ toàn bộ các ca kiểm thử cũ cho nhẹ hệ thống",
          "Chạy lại các ca kiểm thử cũ (kiểm thử hồi quy) để tránh ảnh hưởng lan truyền sang tính năng khác",
          "Chuyển giao ngay cho khách hàng mà không cần chạy lại",
          "Ngừng kiểm thử tĩnh ở các giai đoạn tiếp theo",
        ],
        correctIndex: 1,
        explanation:
          "Slide 149 điểm 5: Thêm ca thử mới hoặc sửa lỗi cần thử lại các ca cũ (kiểm thử hồi quy) để tránh tác động phụ lan truyền.",
      },
      {
        id: "q-2-5-8",
        question:
          "Phát biểu nào sau đây nằm trong 6 hạn chế cố hữu của kiểm thử phần mềm (Slide 150)?",
        options: [
          "Kiểm thử tự động có thể thay thế hoàn toàn kiểm thử thủ công ở mọi dự án",
          "Nếu dùng đủ nhiều công cụ thì có thể tìm ra 100% tất cả các lỗi trong phần mềm",
          "Không thể tìm ra tất cả các lỗi và không có công cụ nào phù hợp cho mọi loại phần mềm",
          "Đặc tả yêu cầu của khách hàng luôn luôn đúng tuyệt đối 100%",
        ],
        correctIndex: 2,
        explanation:
          "Slide 150 khẳng định 6 hạn chế: đặc tả chưa chắc đúng, công cụ test chưa chắc đúng, không có tool phù hợp mọi phần mềm, tester có thể hiểu chưa hết, tài nguyên hữu hạn, và KHÔNG THỂ tìm ra tất cả các lỗi.",
      },
    ],
    extraEssays: [
      {
        id: "e-2-5-2",
        topic: "Ý chính 1: Kiểm thử Tĩnh vs Động & Hộp trắng vs Hộp đen",
        question:
          "So sánh hai cặp phân loại kiểm thử quan trọng: (1) Kiểm thử Tĩnh (Static) vs Kiểm thử Động (Dynamic), và (2) Kiểm thử Hộp trắng (White-box) vs Kiểm thử Hộp đen (Black-box).",
        hint: "Static (không chạy code, review/static analysis, sớm) vs Dynamic (chạy code, unit/system/UAT). White-box (biết cấu trúc code, độ phủ lệnh/nhánh) vs Black-box (dựa đặc tả, góc nhìn người dùng).",
        minChars: 80,
        modelAnswer:
          "1) Kiểm thử Tĩnh không chạy mã nguồn mà kiểm tra tài liệu, thiết kế, mã nguồn qua Review, Walkthrough, Inspection, Static Analysis ở đầu chu kỳ (Verification); trong khi Kiểm thử Động chạy thực tế chương trình với các ca kiểm thử ở các mức Unit, Integration, System, UAT (Validation). 2) Kiểm thử Hộp trắng đứng từ góc nhìn người phát triển, dựa vào cấu trúc mã nguồn bên trong để đo độ phủ lệnh/nhánh/điều kiện và tối ưu logic; còn Kiểm thử Hộp đen đứng từ góc nhìn người dùng, chỉ dựa vào đặc tả đầu vào – đầu ra mà không cần biết mã nguồn bên trong.",
        rubricPoints: [
          {
            label: "Phân biệt đúng Kiểm thử Tĩnh vs Động (chạy code hay không, kỹ thuật/thời điểm)",
            keywords: ["tĩnh", "động", "không chạy", "thực thi", "review", "verification", "validation"],
          },
          {
            label: "Phân biệt đúng Hộp trắng vs Hộp đen (mã nguồn/độ phủ vs đặc tả/người dùng)",
            keywords: ["hộp trắng", "hộp đen", "mã nguồn", "cấu trúc", "đặc tả", "phủ"],
          },
        ],
      },
      {
        id: "e-2-5-3",
        topic: "Ý chính 2: Cấu trúc Test Case & Kiểm thử Độc lập vs Nối tầng",
        question:
          "Một Ca kiểm thử (Test Case) chuẩn gồm 3 thành phần nào? So sánh ưu và nhược điểm giữa hai cách thiết kế: 'Kiểm thử nối tầng' và 'Kiểm thử độc lập'.",
        hint: "Bộ 3: Input, Steps, Expected Output (Slide 142). Nối tầng: gọn nhẹ nhưng lỗi dây chuyền; Độc lập: chạy riêng bất kỳ lúc nào nhưng cồng kềnh, tốn công thiết lập/bảo trì.",
        minChars: 75,
        modelAnswer:
          "Một Test Case tiêu chuẩn gồm 3 thông tin: (1) Tập dữ liệu đầu vào (Input), (2) Thứ tự các bước thực hiện (Steps), và (3) Tập kết quả kỳ vọng (Expected Output). Khi tổ chức bộ test: Kiểm thử nối tầng (ca sau dùng kết quả trạng thái của ca trước) có ưu điểm là từng ca ngắn gọn, đơn giản nhưng nhược điểm nghiêm trọng là một ca thất bại sẽ làm toàn bộ các ca phía sau sai dây chuyền. Ngược lại, Kiểm thử độc lập cho phép chạy bất kỳ ca nào vào bất cứ lúc nào mà không bị ảnh hưởng chéo, nhưng mỗi ca sẽ cồng kềnh hơn (phải tự chuẩn bị dữ liệu nền) và khó bảo trì hơn.",
        rubricPoints: [
          {
            label: "Nêu đúng 3 thành phần của Test Case (Input, Steps, Expected Output)",
            keywords: ["đầu vào", "thứ tự", "bước", "kỳ vọng", "output"],
          },
          {
            label: "Phân tích đúng ưu/nhược của Kiểm thử nối tầng",
            keywords: ["nối tầng", "gọn", "nhỏ", "sai theo", "phụ thuộc"],
          },
          {
            label: "Phân tích đúng ưu/nhược của Kiểm thử độc lập",
            keywords: ["độc lập", "bất cứ lúc nào", "cồng kềnh", "bảo trì"],
          },
        ],
      },
      {
        id: "e-2-5-4",
        topic: "Ý chính 4: 5 điểm cần lưu ý & 6 hạn chế cố hữu của kiểm thử",
        question:
          "Giải thích nhận định ở Slide 149: 'Chất lượng phần mềm không phải do khâu kiểm thử mà do khâu thiết kế quyết định' và nêu ít nhất 3 trong 6 hạn chế cố hữu của hoạt động kiểm thử (Slide 150).",
        hint: "Kiểm thử chỉ giúp phát hiện lỗi hiện có chứ không thể 'tiêm' chất lượng vào sản phẩm thiết kế kém; 6 hạn chế: đặc tả sai, tool test sai, không tool vạn năng, hiểu chưa hết sản phẩm, thiếu tài nguyên, không tìm được hết lỗi.",
        minChars: 75,
        modelAnswer:
          "Kiểm thử chỉ có thể phát hiện ra sự hiện diện của lỗi đã tồn tại chứ bản thân nó không tự tạo ra cấu trúc tốt hay hiệu năng cao cho phần mềm; nếu khâu thiết kế kiến trúc yếu kém, khó kiểm thử (testability thấp) thì dù chạy rất nhiều test vẫn không thể biến sản phẩm tồi thành sản phẩm chất lượng cao. Ba hạn chế cố hữu của kiểm thử gồm: (1) Không thể tìm ra tất cả các lỗi trong phần mềm; (2) Không đủ thời gian và tài nguyên để kiểm thử vét cạn mọi tình huống; (3) Bản thân tài liệu đặc tả hoặc công cụ kiểm thử cũng có thể chứa sai sót và không có công cụ nào phù hợp cho mọi loại phần mềm.",
        rubricPoints: [
          {
            label: "Giải thích đúng vai trò khâu thiết kế so với khâu kiểm thử",
            keywords: ["thiết kế", "phát hiện lỗi", "cấu trúc", "kiểm thử"],
          },
          {
            label: "Nêu được ít nhất 3 trong 6 hạn chế cố hữu của kiểm thử",
            keywords: ["không thể tìm", "tất cả", "tài nguyên", "đặc tả", "công cụ", "hiểu"],
          },
        ],
      },
    ],
  },

  // ==================== CHƯƠNG 3 ====================
  "3.1": {
    firstEssayTopic: "Ý chính 2: Mục đích trực tiếp và gián tiếp của rà soát",
    extraQuizzes: [
      {
        id: "q-3-1-4",
        question:
          "Theo bảng mục đích rà soát ở Slide 154, nội dung nào dưới đây thuộc nhóm MỤC ĐÍCH TRỰC TIẾP?",
        options: [
          "Tổ chức họp mặt không chính thức trao đổi kinh nghiệm nội bộ",
          "Xác định sự sai lệch của tài liệu so với mẫu, thủ tục và quy ước đã định",
          "Xây dựng cơ sở dữ liệu lỗi phục vụ các dự án trong tương lai",
          "Đào tạo kỹ năng thuyết trình cho nhân viên mới",
        ],
        correctIndex: 1,
        explanation:
          "4 mục đích trực tiếp (Slide 154): Phát hiện lỗi phân tích/thiết kế, Xác định rủi ro mới, Xác định sai lệch so với mẫu/thủ tục/quy ước, và Phê chuẩn sản phẩm phân tích/thiết kế.",
      },
      {
        id: "q-3-1-5",
        question:
          "Vì sao tài liệu thiết kế cần trải qua nhiều lần rà soát với sự tham gia của nhiều bên liên quan trước khi triển khai lập trình?",
        options: [
          "Vì con người rất khó tự phát hiện lỗi của chính mình và cần các góc nhìn khác nhau để kiểm chứng sớm",
          "Vì quy định bắt buộc phải trì hoãn tiến độ lập trình",
          "Vì rà soát tài liệu sẽ giúp bỏ qua hoàn toàn bước kiểm thử đơn vị",
          "Vì khách hàng muốn tự mình viết mã nguồn thay cho lập trình viên",
        ],
        correctIndex: 0,
        explanation:
          "Slide 152–153 nhấn mạnh tài liệu thiết kế đóng vai trò then chốt, và con người rất khó tự phát hiện lỗi của chính mình nên cần các bên liên quan cùng rà soát phê bình và phê chuẩn.",
      },
    ],
    extraEssays: [
      {
        id: "e-3-1-2",
        topic: "Ý chính 1: Định nghĩa IEEE (1990) & 3 phương pháp xem xét lại",
        question:
          "Phát biểu ngắn gọn định nghĩa quá trình rà soát theo chuẩn IEEE (1990) và nêu 3 phương pháp xem xét lại tài liệu chính trong Chương 3, chỉ rõ bối cảnh áp dụng sơ bộ của từng phương pháp.",
        hint: "IEEE 1990: đưa sản phẩm công việc ra các bên quan tâm để lấy ý kiến phê bình và phê chuẩn. 3 phương pháp: Formal Design Reviews (DRs), Peer Reviews (Inspection/Walkthrough), và Ý kiến chuyên gia.",
        minChars: 70,
        modelAnswer:
          "Theo IEEE (1990), rà soát là một quá trình hoặc cuộc họp đưa sản phẩm công việc ra trước các cá nhân tham gia dự án, lãnh đạo, người dùng, khách hàng và các bên liên quan nhằm lấy ý kiến phê bình và phê chuẩn. Ba phương pháp chính gồm: (1) Rà soát thiết kế chính thức (Formal DRs) dùng tại các mốc lớn để phê duyệt thiết kế cho phép đi tiếp; (2) Rà soát ngang hàng (Peer Reviews — Inspection & Walkthrough) do đồng nghiệp thực hiện để tìm lỗi và sai lệch chuẩn trong tài liệu/code; (3) Ý kiến chuyên gia (Expert Opinions) dùng khi tổ chức thiếu chuyên môn sâu hoặc đội ngũ nội bộ không thống nhất được giải pháp.",
        rubricPoints: [
          {
            label: "Nêu đúng tinh thần định nghĩa IEEE (1990) (sản phẩm, các bên liên quan, phê bình & phê chuẩn)",
            keywords: ["ieee", "sản phẩm", "phê bình", "phê chuẩn", "liên quan"],
          },
          {
            label: "Liệt kê đủ 3 phương pháp: Formal DRs, Peer Reviews, Ý kiến chuyên gia",
            keywords: ["formal", "dr", "peer", "ngang hàng", "chuyên gia"],
          },
          {
            label: "Nêu đúng bối cảnh dùng từng phương pháp",
            keywords: ["phê duyệt", "đồng nghiệp", "thiếu", "chuyên sâu"],
          },
        ],
      },
    ],
  },

  "3.2": {
    firstEssayTopic: "Ý chính 2: Tính độc lập của Review Leader/Team & Hậu review",
    extraQuizzes: [
      {
        id: "q-3-2-5",
        question:
          "Quy mô tối ưu của đội rà soát (Review Team) trong phiên Formal Design Review (Slide 157) là bao nhiêu người?",
        options: [
          "Chỉ 1 người duy nhất là Project Leader",
          "3–5 người, phần lớn không thuộc đội dự án và đa dạng kinh nghiệm",
          "15–20 người đều là lập trình viên trong đội dự án",
          "Toàn bộ nhân viên của công ty",
        ],
        correctIndex: 1,
        explanation:
          "Slide 157: Review Team có kích cỡ tối ưu 3–5 người, phần lớn không thuộc đội dự án, đa dạng về kinh nghiệm và phương pháp.",
      },
      {
        id: "q-3-2-6",
        question:
          "Trong bước chuẩn bị trước phiên DR (Slide 158), ai chịu trách nhiệm chuẩn bị phần trình diễn ngắn gọn tài liệu thiết kế và checklist các công việc review?",
        options: [
          "Khách hàng",
          "Development Team (Đội phát triển)",
          "Chuyên gia tư vấn bên ngoài",
          "Đội bảo trì phần mềm",
        ],
        correctIndex: 1,
        explanation:
          "Slide 158 phân công rõ: Review Leader bổ nhiệm/lập lịch/chia tài liệu; Review Team đọc và lập bình luận; Development Team chuẩn bị phần trình diễn ngắn tài liệu thiết kế và checklist.",
      },
    ],
    extraEssays: [
      {
        id: "e-3-2-2",
        topic: "Ý chính 1: Vai trò duy nhất của DRs & 12 mốc rà soát trong dự án",
        question:
          "Nêu đặc thù duy nhất của Formal Design Reviews (DRs) và giải thích ý nghĩa của 5 mốc rà soát tiêu biểu trong vòng đời dự án: DPR, SRSR, PDR, DBDR và TRR (Slide 155).",
        hint: "DRs là hình thức duy nhất phê duyệt thiết kế. DPR (kế hoạch phát triển), SRSR (đặc tả yêu cầu), PDR (thiết kế sơ bộ), DBDR (thiết kế chi tiết), TRR (sự sẵn sàng kiểm thử).",
        minChars: 75,
        modelAnswer:
          "Formal Design Reviews (DRs) có vai trò đặc thù là hình thức rà soát DUY NHẤT có thẩm quyền phê duyệt sản phẩm thiết kế để dự án được bước sang pha tiếp theo. Năm mốc tiêu biểu gồm: (1) DPR (Development Plan Review) rà soát kế hoạch phát triển tổng thể; (2) SRSR (Software Requirement Specification Review) rà soát bản đặc tả yêu cầu phần mềm; (3) PDR (Preliminary Design Review) rà soát thiết kế kiến trúc sơ bộ; (4) DBDR (Detailed Design Review) rà soát thiết kế chi tiết từng module; và (5) TRR (Test Readiness Review) rà soát mức độ sẵn sàng về môi trường, kế hoạch và ca kiểm thử trước khi chạy test chính thức.",
        rubricPoints: [
          {
            label: "Nêu đúng đặc thù duy nhất của DRs (phê duyệt sản phẩm thiết kế)",
            keywords: ["duy nhất", "phê duyệt", "thiết kế"],
          },
          {
            label: "Giải thích đúng ít nhất 4/5 mốc DPR, SRSR, PDR, DBDR, TRR",
            keywords: ["dpr", "srsr", "pdr", "dbdr", "trr", "yêu cầu", "sơ bộ", "chi tiết", "sẵn sàng"],
          },
        ],
      },
      {
        id: "e-3-2-3",
        topic: "Ý chính 3: Quy trình phiên DR, 3 loại quyết định & Báo cáo DR",
        question:
          "Mô tả trình tự diễn ra trong một phiên DR, nêu rõ 3 loại quyết định có thể đưa ra cuối phiên và liệt kê các nội dung bắt buộc phải có trong Báo cáo Review hậu phiên (Slide 159–160).",
        hint: "Trong phiên: trình diễn ngắn → nghe bình luận → thảo luận xác nhận → ra 1 trong 3 quyết định (Phê duyệt đầy đủ / Từng phần / Từ chối). Báo cáo: tổng kết thảo luận, quyết định tiếp tục, danh sách hành động, người chịu trách nhiệm.",
        minChars: 75,
        modelAnswer:
          "Trong phiên DR, đội phát triển trình diễn ngắn gọn tài liệu thiết kế, tiếp đó Review Team trình bày các bình luận đã chuẩn bị để hai bên kiểm tra, thảo luận và xác nhận từng vấn đề. Cuối phiên, hội đồng đưa ra 1 trong 3 quyết định: (1) Phê duyệt đầy đủ, (2) Phê duyệt từng phần (cho đi tiếp phần đạt, sửa phần chưa đạt), hoặc (3) Từ chối phê duyệt (phải làm lại và review lại). Sau phiên họp, Review Leader lập Báo cáo Review gồm: tổng kết các điểm thảo luận, quyết định về việc tiếp tục dự án, danh sách các hành động hiệu chỉnh cần thực hiện và tên người chịu trách nhiệm theo sát quá trình khắc phục.",
        rubricPoints: [
          {
            label: "Nêu đúng trình tự trong phiên DR (trình diễn → bình luận → thảo luận → quyết định)",
            keywords: ["trình diễn", "bình luận", "thảo luận", "xác nhận"],
          },
          {
            label: "Nêu đủ 3 loại quyết định cuối phiên (đầy đủ, từng phần, từ chối)",
            keywords: ["đầy đủ", "từng phần", "từ chối", "phê duyệt"],
          },
          {
            label: "Nêu đúng nội dung Báo cáo Review (tổng kết, quyết định, danh sách hành động, người chịu trách nhiệm)",
            keywords: ["báo cáo", "tổng kết", "hành động", "trách nhiệm", "hiệu chỉnh"],
          },
        ],
      },
    ],
  },

  "3.3": {
    firstEssayTopic: "Ý chính 1: Vai trò Presenter trong Inspection vs Walkthrough",
    extraQuizzes: [
      {
        id: "q-3-3-5",
        question:
          "Độ đo nào sau đây KHÔNG nằm trong 4 độ đo ước lượng hiệu quả Peer Review ở Slide 169?",
        options: [
          "Số giờ trung bình trên một lỗi phát hiện được",
          "Mật độ phát hiện thiếu sót (số thiếu sót trung bình trên một trang tài liệu)",
          "Peer review coverage (tỷ lệ tài liệu và code đã trải qua peer review)",
          "Tốc độ xử lý CPU của máy chủ triển khai sản phẩm",
        ],
        correctIndex: 3,
        explanation:
          "Slide 169 liệt kê 4 độ đo hiệu suất Peer Review: Số giờ/lỗi, Mật độ thiếu sót/trang, Hiệu năng peer review bên trong, và Peer review coverage.",
      },
      {
        id: "q-3-3-6",
        question:
          "Trường hợp nào sau đây là lý do phù hợp để mời 'Ý kiến chuyên gia (Expert Opinions)' theo Slide 171?",
        options: [
          "Các chuyên gia cao cấp nội bộ không thống nhất được với nhau hoặc tổ chức quá nhỏ không đủ ứng viên rà soát",
          "Đội dự án muốn bỏ qua toàn bộ hoạt động kiểm thử hệ thống",
          "Dự án đã bàn giao và hết thời hạn bảo hành",
          "Lập trình viên cần người viết hộ mã nguồn cơ bản",
        ],
        correctIndex: 0,
        explanation:
          "Slide 171 nêu 4 trường hợp dùng Ý kiến chuyên gia: thiếu kiến thức chuyên sâu, tạm thiếu nhân sự chuyên nghiệp, chuyên gia nội bộ bất đồng ý kiến, hoặc tổ chức quá nhỏ.",
      },
      {
        id: "q-3-3-7",
        question:
          "Trong bảng so sánh 3 phương pháp rà soát (Slide 170–173), 3 vai trò chuyên gia chuyên trách trong đội Inspection gồm những ai?",
        options: [
          "Nhà thiết kế, Lập trình viên và Người kiểm thử",
          "Người giám sát tiêu chuẩn, Chuyên gia bảo trì và Đại diện người dùng",
          "Giám đốc kinh doanh, Kế toán trưởng và Khách hàng",
          "Quản trị mạng, Quản trị CSDL và Nhân viên hỗ trợ kỹ thuật",
        ],
        correctIndex: 0,
        explanation:
          "Slide 162 & 172: Đội Inspection có 3 vai trò chuyên trách là Nhà thiết kế, Lập trình viên và Người kiểm thử (khác với Walkthrough gồm Giám sát tiêu chuẩn, Chuyên gia bảo trì và Đại diện người dùng).",
      },
    ],
    extraEssays: [
      {
        id: "e-3-3-2",
        topic: "Ý chính 2: Quy tắc thời gian ≤ 2 giờ & 4 độ đo hiệu quả Peer Review",
        question:
          "Vì sao quy tắc thời gian Peer Review (Slide 168) yêu cầu mỗi phiên không kéo dài quá 2 giờ? Nêu 4 độ đo dùng để đánh giá hiệu quả hoạt động Peer Review trong tổ chức (Slide 169).",
        hint: "Sau 2 giờ sự tập trung suy giảm mạnh khiến bỏ sót lỗi. 4 độ đo: số giờ/lỗi, mật độ thiếu sót/trang, hiệu năng bên trong, peer review coverage.",
        minChars: 70,
        modelAnswer:
          "Mỗi phiên Peer Review không nên kéo dài quá 2 giờ (và không lập lịch quá 2 ngày) vì hoạt động rà soát đòi hỏi sự tập trung trí óc rất cao; nếu kéo dài quá lâu, người tham gia sẽ mệt mỏi, mất tập trung và dễ lướt qua các lỗi quan trọng. Để đo lường hiệu quả Peer Review, bài giảng đề xuất 4 độ đo: (1) Số giờ trung bình trên một lỗi phát hiện được, (2) Mật độ phát hiện thiếu sót (số thiếu sót trung bình trên mỗi trang tài liệu thiết kế), (3) Hiệu năng peer review bên trong, và (4) Peer review coverage (tỷ lệ phần trăm tài liệu và mã nguồn đã được rà soát ngang hàng).",
        rubricPoints: [
          {
            label: "Giải thích lý do giới hạn 2 giờ (tránh mệt mỏi, suy giảm khả năng phát hiện lỗi)",
            keywords: ["2 giờ", "mệt mỏi", "tập trung", "bỏ sót", "hiệu quả"],
          },
          {
            label: "Liệt kê đúng ít nhất 3/4 độ đo hiệu quả Peer Review",
            keywords: ["giờ", "mật độ", "trang", "coverage", "tỷ lệ", "hiệu năng"],
          },
        ],
      },
      {
        id: "e-3-3-3",
        topic: "Ý chính 3: Ý kiến chuyên gia & Tiêu chí chọn phương pháp rà soát",
        question:
          "Nêu 4 trường hợp nên sử dụng 'Ý kiến chuyên gia (Expert Opinions)' (Slide 171). Giả sử một công ty khởi nghiệp chỉ có 6 kỹ sư đang phát triển module mã hóa bảo mật thanh toán mới nhưng hai kỹ sư cao cấp bất đồng về kiến trúc, bạn chọn phương pháp rà soát nào và vì sao?",
        hint: "4 trường hợp: thiếu hiểu biết chuyên sâu, tạm thiếu nhân sự, chuyên gia nội bộ bất đồng, tổ chức quá nhỏ. Tình huống trên hội tụ cả thiếu chuyên sâu/bất đồng/tổ chức nhỏ → Ý kiến chuyên gia.",
        minChars: 75,
        modelAnswer:
          "Bốn trường hợp nên mời Ý kiến chuyên gia (Slide 171) gồm: (1) Thiếu hiểu biết đầy đủ về một lĩnh vực chuyên sâu; (2) Tạm thời thiếu nhân sự chuyên nghiệp cho đội rà soát; (3) Các chuyên gia cao cấp nội bộ không thống nhất được với nhau; và (4) Tổ chức quá nhỏ không đủ ứng viên phù hợp lập hội đồng rà soát. Trong tình huống công ty 6 kỹ sư gặp bất đồng về kiến trúc mã hóa bảo mật thanh toán, phương pháp tối ưu là mời Ý kiến chuyên gia bảo mật độc lập từ bên ngoài vì dự án vừa thuộc lĩnh vực chuyên sâu rủi ro cao, quy mô công ty nhỏ, lại vừa có bất đồng giữa các kỹ sư cao cấp nội bộ.",
        rubricPoints: [
          {
            label: "Nêu đúng ít nhất 3/4 trường hợp dùng Ý kiến chuyên gia",
            keywords: ["chuyên sâu", "thiếu nhân sự", "không thống nhất", "bất đồng", "nhỏ"],
          },
          {
            label: "Chọn đúng Ý kiến chuyên gia cho tình huống và lập luận gắn với dữ kiện",
            keywords: ["ý kiến chuyên gia", "bảo mật", "6 kỹ sư", "bất đồng", "độc lập"],
          },
        ],
      },
    ],
  },

  "3.4": {
    firstEssayTopic: "Ý chính 3: Checklist Thiết kế CSDL & Giao diện người dùng (UI)",
    extraQuizzes: [
      {
        id: "q-3-4-4",
        question:
          "Theo Slide 174 (9 mục tiêu rà soát bản dự thảo đề xuất), nếu công ty chủ động chào giá thấp vì mục tiêu bán hàng dựa trên một ước lượng tài nguyên thực tế thì tổn thất dự tính đó được đánh giá thế nào?",
        options: [
          "Luôn bị coi là hợp đồng thất bại về mặt quản lý chất lượng",
          "Không bị coi là hợp đồng thất bại nếu quyết định xuất phát từ ước lượng thực tế",
          "Bắt buộc phải cắt bỏ toàn bộ giai đoạn kiểm thử để bù lỗ",
          "Phải hủy bỏ bản dự thảo đề xuất ngay lập tức",
        ],
        correctIndex: 1,
        explanation:
          "Slide 174 mục 5 lưu ý rõ: Nếu công ty chủ động chào giá thấp vì mục tiêu bán hàng trên cơ sở ước lượng thực tế thì tổn thất dự tính không bị coi là hợp đồng thất bại.",
      },
      {
        id: "q-3-4-5",
        question:
          "Nội dung nào sau đây là 1 trong 3 mục tiêu rà soát bản dự thảo hợp đồng trước khi ký (Slide 175)?",
        options: [
          "Đảm bảo không còn vấn đề chưa rõ ràng và không có thay đổi/thiếu sót bất ngờ đưa vào dự thảo",
          "Đảm bảo mã nguồn đã vượt qua 100% kiểm thử đơn vị",
          "Đảm bảo toàn bộ lập trình viên đã ký vào hợp đồng",
          "Đảm bảo chỉ số index của cơ sở dữ liệu đã được tối ưu",
        ],
        correctIndex: 0,
        explanation:
          "3 mục tiêu rà soát dự thảo hợp đồng (Slide 175): (1) Không còn vấn đề chưa rõ ràng; (2) Mọi thỏa thuận sau khi xem xét đề xuất được chú giải chính xác; (3) Không có thay đổi, bổ sung hay thiếu sót bất ngờ.",
      },
      {
        id: "q-3-4-6",
        question:
          "Trong Danh mục rà soát Kế hoạch, Thủ tục và Ca kiểm thử (Slide 184–186), các ca kiểm thử cần đảm bảo bao phủ đủ 3 nhóm điều kiện nào?",
        options: [
          "Điều kiện phần cứng, điều kiện mạng và điều kiện điện năng",
          "Điều kiện hợp lệ, điều kiện không hợp lệ và giá trị biên",
          "Điều kiện giá thành, điều kiện nhân sự và điều kiện pháp lý",
          "Điều kiện cài đặt, điều kiện gỡ bỏ và điều kiện bảo hành",
        ],
        correctIndex: 1,
        explanation:
          "Slide 185–186: Danh mục rà soát ca kiểm thử kiểm tra xem các ca kiểm thử đã bao phủ đủ 3 nhóm: điều kiện hợp lệ, không hợp lệ và giá trị biên cùng tiền điều kiện hay chưa.",
      },
    ],
    extraEssays: [
      {
        id: "e-3-4-2",
        topic: "Ý chính 1: 9 mục tiêu rà soát Đề xuất & 3 mục tiêu rà soát Hợp đồng",
        question:
          "Trình bày 3 mục tiêu bắt buộc khi rà soát bản dự thảo hợp đồng trước khi ký (Slide 175) và nêu ít nhất 4 trong 9 mục tiêu rà soát bản dự thảo đề xuất (Slide 174).",
        hint: "Hợp đồng: không còn điểm mơ hồ, chú giải đủ thỏa thuận sau thương thảo, không có thay đổi/thiếu sót bất ngờ. Đề xuất: giải thích yêu cầu, phương pháp, rủi ro, ước lượng tài nguyên/thời gian, năng lực công ty/khách hàng, đối tác/thầu phụ, quyền sở hữu.",
        minChars: 75,
        modelAnswer:
          "Ba mục tiêu rà soát bản dự thảo hợp đồng trước khi ký gồm: (1) Không còn vấn đề nào chưa rõ ràng; (2) Mọi thỏa thuận đạt được sau quá trình xem xét đề xuất đều được chú giải chính xác; (3) Không có sự thay đổi, bổ sung hoặc thiếu sót bất ngờ nào bị lọt vào dự thảo. Trước đó, rà soát bản dự thảo đề xuất cần kiểm tra các mục tiêu cốt lõi như: yêu cầu khách hàng được giải thích chi tiết có chú giải; kiểm tra phương pháp thực hiện và xác định rủi ro phát triển; ước lượng đầy đủ tài nguyên và thời gian biểu; đánh giá năng lực của cả công ty lẫn khách hàng; xác định rõ đối tác/nhà thầu phụ và bảo vệ quyền sở hữu trí tuệ.",
        rubricPoints: [
          {
            label: "Nêu đúng đủ 3 mục tiêu rà soát dự thảo hợp đồng trước khi ký",
            keywords: ["rõ ràng", "thỏa thuận", "chú giải", "bất ngờ", "thiếu sót"],
          },
          {
            label: "Nêu đúng ít nhất 4/9 mục tiêu rà soát dự thảo đề xuất",
            keywords: ["yêu cầu", "rủi ro", "tài nguyên", "thời gian", "năng lực", "thầu phụ", "quyền sở hữu"],
          },
        ],
      },
      {
        id: "e-3-4-3",
        topic: "Ý chính 2: Checklist Lập kế hoạch, Yêu cầu & Rà soát Mã nguồn",
        question:
          "Khi rà soát Mã nguồn (Code Review Checklist — Slide 181–182) và Kế hoạch dự án (Slide 176), bạn sẽ kiểm tra những tiêu chí cụ thể nào để đảm bảo code dễ bảo trì và ước tính chi phí dự án đáng tin cậy?",
        hint: "Code: tuân thủ coding convention, comment giải thích WHY thay vì chỉ HOW, tách hàm dài, giảm vòng lặp lồng, tránh giải pháp 'thông minh' khó hiểu, đặt tên có ý nghĩa. Kế hoạch: ước tính chi phí từ ≥ 2 nguồn + dữ liệu lịch sử.",
        minChars: 75,
        modelAnswer:
          "Khi rà soát mã nguồn để dễ bảo trì, cần kiểm tra theo checklist: (1) Code tuân thủ coding convention và đặt tên biến/hàm có ý nghĩa; (2) Chú thích (comment) tập trung giải thích TẠI SAO (why) thay vì chỉ lặp lại NHƯ THẾ NÀO (how) và luôn cập nhật khi code thay đổi; (3) Tách nhỏ các hàm quá dài, tối thiểu hóa nhánh rẽ/vòng lặp lồng nhau và tránh các mẹo 'thông minh' khó hiểu. Khi rà soát Kế hoạch dự án để ước tính chi phí đáng tin cậy, cần kiểm tra phạm vi rõ ràng, nguồn lực sẵn sàng, và đặc biệt cơ sở ước tính chi phí phải được xây dựng từ ít nhất 2 nguồn thông tin độc lập có đối chiếu với dữ liệu lịch sử về năng suất và chất lượng.",
        rubricPoints: [
          {
            label: "Nêu đúng ít nhất 3 tiêu chí checklist Code (convention, comment why, tách hàm/giảm lồng, tránh mẹo khó hiểu)",
            keywords: ["convention", "comment", "tại sao", "why", "vòng lặp", "thông minh", "đặt tên"],
          },
          {
            label: "Nêu đúng tiêu chí ước tính chi phí trong checklist Kế hoạch dự án (≥ 2 nguồn & dữ liệu lịch sử)",
            keywords: ["hai nguồn", "2 nguồn", "lịch sử", "năng suất", "phạm vi", "ngân sách"],
          },
        ],
      },
    ],
  },
}
