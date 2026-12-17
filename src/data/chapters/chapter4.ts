import type { Chapter } from "@/types/course"

export const chapter4: Chapter = {
  id: 4,
  code: "Chương 4",
  title: "Kiểm thử phần mềm",
  summary:
    "Quy trình kiểm thử tổng quát & Input/Output, Lập kế hoạch kiểm thử (Test Plan 7 phần), Thiết kế – Thực thi – Quy trình xử lý lỗi – Kết thúc, 4 cấp độ kiểm thử (Unit/Driver/Stub, Integration, System, Acceptance) và Gỡ lỗi (Debug).",
  slideRange: "Slide 192–270",
  sections: [
    {
      id: "4.1",
      chapterId: 4,
      code: "4.1",
      title: "Quy trình kiểm thử tổng quát & Input/Output các giai đoạn",
      slideRange: "Slide 193–204",
      durationMin: 11,
      objectives: [
        "Hiểu khái niệm Quy trình (theo IEEE) và Quy trình kiểm thử phần mềm.",
        "Trình bày 4 bước quy trình kiểm thử tổng quát và mô hình 5 giai đoạn kèm Input/Output cụ thể.",
        "Phân biệt 3 câu hỏi cốt lõi: Tính chất kiểm thử (Tại sao?), Bước kiểm thử (Khi nào?), Kỹ thuật kiểm thử (Bằng cách nào?).",
      ],
      blocks: [
        { type: "heading", text: "Khái niệm & Tầm quan trọng của quy trình kiểm thử (Slide 194–198)" },
        {
          type: "bullets",
          items: [
            "Quy trình (IEEE): Một tập hợp các bước có thứ tự được thực hiện cho một mục đích cụ thể.",
            "Quy trình kiểm thử phần mềm: Một tập các hoạt động, phương thức mà con người phải làm để thực hiện kiểm thử cho phần mềm hay hệ thống phần mềm.",
            "Tầm quan trọng: Làm rõ vai trò & trách nhiệm; làm rõ các công đoạn/bước kiểm thử; phân biệt rõ Tính chất kiểm thử (Tại sao phải kiểm thử?), Bước kiểm thử (Khi nào thực hiện?) và Kỹ thuật kiểm thử (Kiểm thử bằng cách nào?).",
            "Vị trí trong vòng đời: Thực hiện sau mỗi bước lặp (RUP) hoặc đối xứng từng cấp độ với pha phân tích/thiết kế trong Mô hình chữ V.",
          ],
        },
        { type: "heading", text: "4 bước tổng quát & Input/Output từng giai đoạn (Slide 199–204)" },
        {
          type: "diagram",
          diagramId: "test-process-io",
          title: "Luồng 5 giai đoạn kiểm thử & Tài liệu Đầu vào / Đầu ra (Slide 204)",
        },
        {
          type: "table",
          caption: "Chi tiết Đầu vào (Input) và Đầu ra (Output) của quy trình kiểm thử",
          headers: ["Giai đoạn", "Đầu vào (Input)", "Đầu ra (Output)"],
          rows: [
            [
              "1. Planning & Control (Lập kế hoạch & Kiểm soát)",
              "Business Requirements, Functional Specification, User Stories (Draft), Project Plan Document, Solution Document",
              "Test Plan (Tài liệu Kế hoạch kiểm thử)",
            ],
            [
              "2. Analysis & Design (Phân tích & Thiết kế)",
              "Business Requirements, Functional Spec, User Stories, Project Plan, Solution Doc, Test Plan",
              "Test Designs, Test Cases, Test Procedures, Test Data",
            ],
            [
              "3. Implementation & Execution (Triển khai & Thực thi)",
              "Test Designs, Test Cases, Test Procedures, Test Data, Modules/Build",
              "Test Results, Test Scripts, Defects (Danh sách lỗi)",
            ],
            [
              "4. Test Report & Evaluation (Báo cáo & Đánh giá)",
              "Test Results, Test Scripts",
              "Test Reports, Exit Criteria Evaluation (Đánh giá tiêu chí dừng)",
            ],
            [
              "5. Test Closure (Kết thúc kiểm thử)",
              "Test Plan, Test Reports",
              "Test Report Summary (Báo cáo tổng kết, lưu trữ bài học)",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-4-1-1",
          question: "Trong quy trình kiểm thử tổng quát (Slide 199), 4 bước chính theo đúng thứ tự là gì?",
          options: [
            "Lập trình → Biên dịch → Triển khai → Bảo trì",
            "Lập kế hoạch kiểm thử → Phân tích và thiết kế kiểm thử → Thực thi kiểm thử → Báo cáo và đánh giá kiểm thử",
            "Báo cáo lỗi → Viết Test Plan → Lập trình → Đóng lỗi",
            "Kiểm thử hệ thống → Kiểm thử tích hợp → Kiểm thử đơn vị → Viết đặc tả",
          ],
          correctIndex: 1,
          explanation:
            "Slide 199 nêu 4 bước quy trình kiểm thử tổng quát: (1) Lập kế hoạch kiểm thử, (2) Phân tích và thiết kế kiểm thử, (3) Thực thi kiểm thử, (4) Báo cáo và đánh giá kiểm thử.",
        },
        {
          id: "q-4-1-2",
          question: "Đầu ra (Output) chính của giai đoạn 'Analysis & Design' (Phân tích và Thiết kế kiểm thử) là gì?",
          options: [
            "Test Plan duy nhất",
            "Test Designs, Test Cases, Test Procedures và Test Data",
            "Danh sách lỗi (Defects) và Báo cáo tổng kết (Test Report Summary)",
            "Tài liệu yêu cầu nghiệp vụ (Business Requirements)",
          ],
          correctIndex: 1,
          explanation:
            "Slide 203–204: Giai đoạn Analysis & Design nhận đầu vào gồm Yêu cầu, Thiết kế, Test Plan và xuất ra Test Designs, Test Cases, Test Procedures, Test Data.",
        },
        {
          id: "q-4-1-3",
          question: "Theo Slide 195, 'Kỹ thuật kiểm thử' trả lời cho câu hỏi nào trong ba câu hỏi nền tảng của quy trình kiểm thử?",
          options: [
            "Tại sao phải kiểm thử?",
            "Khi nào thực hiện kiểm thử?",
            "Kiểm thử bằng cách nào?",
            "Ai chịu trách nhiệm trả lương cho đội kiểm thử?",
          ],
          correctIndex: 2,
          explanation:
            "Slide 195: Tính chất kiểm thử (tại sao?), Các bước kiểm thử (khi nào?), và Các kỹ thuật kiểm thử (kiểm thử bằng cách nào?).",
        },
      ],
      essay: {
        id: "e-4-1",
        question:
          "Vì sao đầu ra (Output) của giai đoạn trước trong quy trình kiểm thử lại bắt buộc trở thành đầu vào (Input) của giai đoạn sau? Minh họa bằng mối liên hệ giữa Test Planning → Test Design → Test Execution.",
        hint: "Chỉ rõ Test Plan định hướng phạm vi/chiến lược cho Test Design tạo Test Cases & Test Data, và bộ Test Cases đó là cơ sở trực tiếp để thực thi và ghi nhận Defects.",
        minChars: 70,
        modelAnswer:
          "Quy trình kiểm thử có tính liên kết chặt chẽ nhằm đảm bảo mọi hoạt động kiểm thử đều truy xuất được về yêu cầu và tiêu chí nghiệm thu ban đầu. Cụ thể: Test Planning tạo ra Test Plan xác định phạm vi, chiến lược, nguồn lực và tiêu chí dừng; Test Design dùng Test Plan cùng tài liệu yêu cầu/thiết kế chi tiết để sinh ra Test Cases, Test Procedures và Test Data; cuối cùng Test Execution chạy chính các Test Cases và Test Data đó để tạo ra Test Results và danh sách Defects. Nếu bỏ qua hoặc làm sơ sài đầu ra của một bước, bước kế tiếp sẽ kiểm thử thiếu trọng tâm và không có cơ sở đối chiếu Pass/Fail.",
        rubricPoints: [
          {
            label: "Nêu đúng đầu ra của Test Planning (Test Plan) làm đầu vào cho Test Design",
            keywords: ["test plan", "kế hoạch", "phạm vi", "chiến lược"],
          },
          {
            label: "Nêu đúng đầu ra của Test Design (Test Cases, Procedures, Test Data) làm đầu vào cho Execution",
            keywords: ["test case", "dữ liệu", "kịch bản", "thực thi"],
          },
          {
            label: "Nêu đúng đầu ra của Execution (Test Results, Defects) và giải thích tính liên kết",
            keywords: ["kết quả", "lỗi", "defect", "truy xuất", "đối chiếu"],
          },
        ],
      },
    },
    {
      id: "4.2",
      chapterId: 4,
      code: "4.2",
      title: "Lập kế hoạch kiểm thử & Cấu trúc Bản kế hoạch kiểm thử (Test Plan)",
      slideRange: "Slide 205–220",
      durationMin: 13,
      objectives: [
        "Nắm vững 6 nhiệm vụ của Lập kế hoạch kiểm thử và 5 nhiệm vụ của Kiểm soát kiểm thử.",
        "Trình bày quy trình xây dựng Test Plan và ai là người lập, xem xét, phê duyệt.",
        "Ghi nhớ 7 thành phần cấu trúc của Bản kế hoạch kiểm thử và phân biệt chiến lược Big bang vs Gia tăng (4 mức).",
      ],
      blocks: [
        { type: "heading", text: "Lập kế hoạch & Kiểm soát kiểm thử (Slide 205–210)" },
        {
          type: "bullets",
          title: "Vai trò phê duyệt & 6 nhiệm vụ lập kế hoạch (Slide 205, 208)",
          items: [
            "Ai xây dựng? Test Manager hoặc Test Leader. Ai xem lại? QA, Business Analysis, PM, Customer. Ai chấp thuận? PM và Customer. Cần hiệu chỉnh trong suốt chu kỳ nếu có thay đổi.",
            "6 nhiệm vụ chính của lập kế hoạch: (1) Xác định phạm vi, rủi ro, mục tiêu đo đạc chất lượng; (2) Xác định cách tiếp cận (kỹ thuật, độ bao phủ); (3) Thực thi theo chính sách & chiến lược; (4) Xác định nguồn lực; (5) Lên kế hoạch phân tích, thiết kế, thực thi; (6) Xác định tiêu chí kết thúc kiểm thử.",
            "5 nhiệm vụ của kiểm soát kiểm thử (Test Control): (1) Đo đạc, phân tích kết quả; (2) Giám sát & ghi lại tiến độ, độ bao phủ, tiêu chí kết thúc; (3) Cung cấp thông tin thường xuyên cho các bên liên quan; (4) Đề xuất hành động hiệu chỉnh; (5) Ra quyết định tiếp tục hay dừng việc kiểm thử.",
          ],
        },
        { type: "heading", text: "Cấu trúc 7 thành phần của Bản kế hoạch kiểm thử (Slide 214–220)" },
        {
          type: "table",
          caption: "7 mục tiêu chuẩn trong một Bản kế hoạch kiểm thử (Test Plan)",
          headers: ["Thành phần", "Nội dung chi tiết cần trình bày"],
          rows: [
            [
              "1. Introduction (Giới thiệu chung)",
              "Mục đích, định nghĩa/thuật ngữ viết tắt, tài liệu tham khảo, thông tin dự án, Phạm vi kiểm thử (giai đoạn, loại hình, giả định, khiếm khuyết dự kiến), Danh mục rủi ro, Nhu cầu đào tạo.",
            ],
            [
              "2. Acceptance criteria (Tiêu chí chấp nhận)",
              "Mức độ chất lượng đủ để bàn giao hoặc sang pha sau: tỷ lệ bao phủ kiểm thử, tỷ lệ bao phủ thành công, số lượng ca kiểm thử, tỷ lệ lỗi tìm được, tỷ lệ bỏ qua lỗi.",
            ],
            [
              "3. Requirements for test (Yêu cầu cần kiểm thử)",
              "Liệt kê các yêu cầu chức năng, phi chức năng cần test VÀ liệt kê rõ các đặc tính/chức năng KHÔNG cần kiểm thử.",
            ],
            [
              "4. Test strategy (Chiến lược kiểm thử)",
              "Các loại kiểm thử, các cấp độ kiểm thử, công cụ hỗ trợ. Hai chiến lược cơ bản: Big bang (tích hợp toàn bộ 1 lần) vs Kiểm thử gia tăng (4 mức từ thấp tới cao: Đơn vị → Tích hợp → Hệ thống → Chấp nhận).",
            ],
            [
              "5. Resources for testing (Nguồn lực)",
              "Nhân lực (chỉ rõ ai làm gì) và Nguồn lực hệ thống (phần cứng, phần mềm đáp ứng môi trường kiểm thử).",
            ],
            [
              "6. Test milestones (Các cột mốc)",
              "Sự kiện/thành tích quan trọng cần đạt; mỗi cột mốc gắn với ≥ 1 hoạt động kiểm thử và ≥ 1 sản phẩm kiểm thử.",
            ],
            [
              "7. Deliverables of test (Sản phẩm bàn giao)",
              "Test Plan, Test Case, Test Reports (và các tài liệu kiểm thử liên quan).",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-4-2-1",
          question: "Theo Slide 205, ai chịu trách nhiệm xây dựng Bản kế hoạch kiểm thử và ai có thẩm quyền CHẤP THUẬN nó?",
          options: [
            "Lập trình viên xây dựng; Tester chấp thuận",
            "Test Manager hoặc Test Leader xây dựng; PM và Customer chấp thuận",
            "Khách hàng tự xây dựng; Business Analyst chấp thuận",
            "Scrum Master xây dựng; Dev Lead chấp thuận",
          ],
          correctIndex: 1,
          explanation:
            "Slide 205: Test Manager hoặc Test Leader xây dựng; QA, BA, PM, Customer xem lại; PM và Customer chấp thuận.",
        },
        {
          id: "q-4-2-2",
          question: "Trong mục '3. Requirements for test' của Test Plan (Slide 217), ngoài các yêu cầu chức năng và phi chức năng cần kiểm thử, cần liệt kê thêm nội dung quan trọng nào?",
          options: [
            "Danh sách lương thưởng của nhóm kiểm thử",
            "Các đặc tính và chức năng KHÔNG cần kiểm thử",
            "Toàn bộ mã nguồn của hệ thống",
            "Danh sách các lỗi đã đóng từ dự án năm trước",
          ],
          correctIndex: 1,
          explanation:
            "Slide 217: Liệt kê rõ cả những yêu cầu cần kiểm thử (chức năng, phi chức năng) VÀ các đặc tính/chức năng không cần kiểm thử để khoanh vùng phạm vi.",
        },
        {
          id: "q-4-2-3",
          question: "Chiến lược 'Kiểm thử gia tăng' trong Test Strategy (Slide 219) gồm 4 mức từ thấp tới cao nào?",
          options: [
            "Bảo mật → Hiệu năng → Giao diện → Cài đặt",
            "Kiểm thử đơn vị → Kiểm thử tích hợp → Kiểm thử hệ thống → Kiểm thử chấp nhận",
            "Kiểm thử tĩnh → Kiểm thử hộp đen → Kiểm thử hộp trắng → Kiểm thử ngẫu nhiên",
            "Alpha → Beta → Gamma → Production",
          ],
          correctIndex: 1,
          explanation:
            "Slide 219: Kiểm thử gia tăng gồm 4 mức từ thấp tới cao: Đơn vị (Unit) → Tích hợp (Integration) → Hệ thống (System) → Chấp nhận (Acceptance).",
        },
        {
          id: "q-4-2-4",
          question: "Hoạt động nào sau đây thuộc 5 nhiệm vụ của 'Kiểm soát kiểm thử (Test Control)' (Slide 210)?",
          options: [
            "Viết mã nguồn cho các module nghiệp vụ",
            "Giám sát tiến độ, độ bao phủ, đề xuất hành động hiệu chỉnh và ra quyết định tiếp tục hay dừng kiểm thử",
            "Ký hợp đồng thương mại với khách hàng",
            "Cài đặt máy chủ sản xuất cho khách hàng",
          ],
          correctIndex: 1,
          explanation:
            "Slide 210 liệt kê 5 nhiệm vụ của kiểm soát kiểm thử: đo đạc phân tích, giám sát tiến độ/độ phủ/tiêu chí kết thúc, thông tin các bên, đề xuất hiệu chỉnh, và quyết định tiếp tục hay dừng.",
        },
      ],
      essay: {
        id: "e-4-2",
        question:
          "Tại sao trong một Bản kế hoạch kiểm thử (Test Plan) cần định nghĩa rõ cả 'Các chức năng KHÔNG cần kiểm thử' và 'Tiêu chí chấp nhận / dừng kiểm thử (Acceptance / Exit criteria)'? Nêu 2 ví dụ cụ thể về tiêu chí dừng kiểm thử.",
        hint: "Liên hệ giới hạn nguồn lực/thời gian, tránh tranh cãi phạm vi (out of scope), và các chỉ số cụ thể ở Slide 216 (tỷ lệ bao phủ, tỷ lệ pass, tỷ lệ lỗi nghiêm trọng = 0).",
        minChars: 75,
        modelAnswer:
          "Định nghĩa rõ 'Các chức năng không cần kiểm thử' giúp các bên (PM, Khách hàng, đội QA) thống nhất ranh giới phạm vi ngay từ đầu, tránh lãng phí nguồn lực vào các module bên thứ ba hoặc ngoài phạm vi phát hành và tránh tranh chấp trách nhiệm về sau. Định nghĩa rõ 'Tiêu chí chấp nhận/dừng kiểm thử' giúp Test Manager có căn cứ định lượng khách quan để quyết định khi nào phần mềm đủ chất lượng để bàn giao hoặc chuyển pha thay vì dừng cảm tính. Hai ví dụ tiêu chí dừng: (1) Đạt tỷ lệ bao phủ kiểm thử 100% các yêu cầu chức năng trọng yếu và tỷ lệ test case pass ≥ 98%; (2) Không còn bất kỳ lỗi mức nghiêm trọng (Critical/Blocker) nào ở trạng thái mở.",
        rubricPoints: [
          {
            label: "Giải thích ý nghĩa của việc liệt kê chức năng KHÔNG cần test (khoanh vùng phạm vi, tiết kiệm nguồn lực)",
            keywords: ["phạm vi", "nguồn lực", "tranh chấp", "không cần"],
          },
          {
            label: "Giải thích vai trò của tiêu chí chấp nhận/dừng kiểm thử (căn cứ khách quan để bàn giao)",
            keywords: ["tiêu chí", "dừng", "chấp nhận", "bàn giao", "khách quan"],
          },
          {
            label: "Đưa ra ít nhất 2 ví dụ định lượng cụ thể (độ phủ, tỷ lệ pass, số lỗi nghiêm trọng...)",
            keywords: ["%", "bao phủ", "tỷ lệ", "lỗi", "ca kiểm thử"],
          },
        ],
      },
    },
    {
      id: "4.3",
      chapterId: 4,
      code: "4.3",
      title: "Thiết kế Test Case, Thực thi, Quy trình xử lý lỗi & Kết thúc kiểm thử",
      slideRange: "Slide 221–234",
      durationMin: 14,
      objectives: [
        "Nắm vững 7 hoạt động của phân tích & thiết kế kiểm thử và cấu trúc một bản Test Cases thực tế.",
        "Trình bày 8 nhiệm vụ của thực hiện kiểm thử và phân tích sơ đồ Quy trình xử lý lỗi (Defect Lifecycle).",
        "Ghi nhớ 3 nhiệm vụ báo cáo/đánh giá và 7 hoạt động chính của giai đoạn Kết thúc kiểm thử (Test Closure).",
      ],
      blocks: [
        { type: "heading", text: "Phân tích, Thiết kế & Thực hiện kiểm thử (Slide 221–229)" },
        {
          type: "bullets",
          title: "7 hoạt động Phân tích & Thiết kế kiểm thử (Slide 223)",
          items: [
            "1) Kiểm tra lại toàn bộ tài liệu dự án (SRS, kiến trúc, thiết kế chi tiết, nguyên mẫu UI) • 2) Đánh giá khả năng kiểm thử được.",
            "3) Xác định & đặt thứ tự ưu tiên điều kiện kiểm thử • 4) Thiết kế & ưu tiên tình huống kiểm thử mức cao (high-level test cases).",
            "5) Xác định dữ liệu kiểm thử • 6) Thiết kế thiết lập môi trường & công cụ • 7) Tạo liên kết truy xuất (traceability) giữa yêu cầu khách hàng và test cases.",
            "Test cases cần được xem xét bởi Project Leader, Dev, Tester khác, Test Leader, BA, Customer và chấp thuận bởi Test Leader hoặc Customer; cập nhật bổ sung khi phát hiện lỗi ngoài test case hiện có.",
          ],
        },
        {
          type: "table",
          caption: "Trích ví dụ Bản Test Cases thực tế trong bài giảng (Module QLTTKH — Slide 225)",
          headers: ["Mã", "Mô tả", "Quy trình thực hiện", "Kết quả mong muốn", "Kết quả thực tế", "Kết luận"],
          rows: [
            [
              "TC-01",
              "Kiểm thử giao diện màn hình quản lý danh mục",
              "1. Chạy ứng dụng → 2. Nhấn 'Quản lý Khách Hàng'",
              "Hiển thị đủ cột, 4 nút chức năng; thứ tự Tab: Thêm → Sửa → Tra cứu → Phong tỏa → Datagridview",
              "Thứ tự Tab chạy từ Datagridview trước nút Thêm (sai thiết kế)",
              "Fail",
            ],
            [
              "TC-02",
              "Kiểm thử di chuyển nút 'Thêm'",
              "Tại màn hình QLTTKH, nhấn nút 'Thêm'",
              "Hiển thị màn hình 'Thêm mới tài khoản'",
              "Hiển thị màn hình 'Thêm mới tài khoản'",
              "Pass",
            ],
            [
              "TC-03",
              "Kiểm thử nút 'Hủy' khi thêm mới",
              "Tại màn hình 'Thêm mới tài khoản', nhấn 'Hủy'",
              "Đóng màn hình thêm mới, trở về QLTTKH",
              "Đóng màn hình thêm mới, trở về QLTTKH",
              "Pass",
            ],
          ],
        },
        { type: "heading", text: "Quy trình xử lý lỗi (Defect Workflow — Slide 230)" },
        {
          type: "diagram",
          diagramId: "defect-lifecycle",
          title: "Sơ đồ Quy trình xử lý lỗi trong thực hiện kiểm thử (Slide 230)",
        },
        { type: "heading", text: "Báo cáo đánh giá & 7 hoạt động Kết thúc kiểm thử (Slide 231–234)" },
        {
          type: "bullets",
          title: "3 nhiệm vụ Báo cáo đánh giá & 7 hoạt động Test Closure",
          items: [
            "3 nhiệm vụ báo cáo/đánh giá: (1) So sánh kết quả kiểm thử với tiêu chí dừng; (2) Đánh giá tình trạng hiện tại để quyết định có test thêm không; (3) Viết báo cáo tổng kết cho các bên liên quan.",
            "7 hoạt động Kết thúc kiểm thử (Slide 234): (1) Kiểm tra sản phẩm bàn giao thực tế so với kế hoạch; (2) Đóng báo cáo sự cố hoặc ghi nhận thay đổi cho vấn đề còn mở; (3) Viết biên bản chấp nhận phần mềm; (4) Lưu trữ sản phẩm, môi trường và hạ tầng kiểm thử; (5) Bàn giao tài sản kiểm thử cho đội quản lý dữ liệu & bảo trì; (6) Phân tích bài học rút ra cho dự án sau; (7) Dùng thông tin thu thập được để cải tiến công việc.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-4-3-1",
          question: "Trong Quy trình xử lý lỗi (Slide 230), sau khi Test Lead / Dev Lead / PM rà soát lỗi trong hàng đợi và thấy 'Đủ thông tin' nhưng kết luận 'KHÔNG thực sự là lỗi', bước tiếp theo là gì?",
          options: [
            "Phân công ngay cho lập trình viên sửa mã nguồn",
            "Trả lại cho tester và yêu cầu đóng lỗi (Đóng lỗi)",
            "Chuyển sang trạng thái treo vô thời hạn",
            "Từ chối toàn bộ bản build hiện tại",
          ],
          correctIndex: 1,
          explanation:
            "Theo sơ đồ Slide 230: Đủ thông tin = Yes → Thực sự là lỗi? = No → Trả lại cho tester, yêu cầu đóng lỗi → Đóng lỗi.",
        },
        {
          id: "q-4-3-2",
          question: "Trong Quy trình xử lý lỗi (Slide 230), khi một lỗi đã được xác nhận là lỗi thật và phân công cho Dev nhưng Dev đánh giá 'KHÔNG có khả năng sửa lỗi', hệ thống xử lý thế nào?",
          options: [
            "Tự động đóng lỗi mà không cần báo cáo ai",
            "Giải thích với PM/Leaders và chuyển lỗi sang trạng thái treo (Deferred/Hold)",
            "Yêu cầu tester tự sửa mã nguồn",
            "Xóa lỗi khỏi hệ thống theo dõi",
          ],
          correctIndex: 1,
          explanation:
            "Sơ đồ Slide 230: Có khả năng sửa lỗi? = No → Giải thích với PM/Leaders → Lỗi trong trạng thái treo.",
        },
        {
          id: "q-4-3-3",
          question: "Trong quy trình thực thi build (Slide 229), nếu kiểm tra lại (Re-test) một lỗi đã được Dev sửa mà kết quả là 'Pass = No', điều gì xảy ra?",
          options: [
            "Đóng lỗi (Close defects) ngay lập tức",
            "Mở lại lỗi (Submit / Re-open defects) vào hệ thống theo dõi lỗi",
            "Bỏ qua không cần tạo báo cáo kiểm thử",
            "Chuyển thẳng sang giai đoạn Test Closure",
          ],
          correctIndex: 1,
          explanation:
            "Slide 229: Re-test (Found defects) → Pass? = Yes → Close defects; Pass? = No → Submit/Re-open Defects to tracking system.",
        },
        {
          id: "q-4-3-4",
          question: "Mục tiêu chính của hoạt động Kết thúc kiểm thử (Test Closure — Slide 233) KHÔNG bao gồm nội dung nào sau đây?",
          options: [
            "Cung cấp dữ liệu cho việc bàn giao sản phẩm phần mềm",
            "Lưu trữ dữ liệu và sản phẩm kiểm thử cho lần dùng sau",
            "Phân tích bài học cho các hoạt động cải tiến sau này",
            "Bắt đầu viết mã nguồn cho các tính năng mới của phiên bản tiếp theo",
          ],
          correctIndex: 3,
          explanation:
            "Slide 233: 3 mục tiêu chính của kết thúc kiểm thử là cung cấp dữ liệu bàn giao, lưu trữ dữ liệu và phân tích cho cải tiến sau này.",
        },
      ],
      essay: {
        id: "e-4-3",
        question:
          "Mô tả lại luồng đi đầy đủ của một lỗi từ lúc Tester ghi nhận vào hàng đợi cho đến khi 'Đóng lỗi' theo sơ đồ Quy trình xử lý lỗi (Slide 230), bao gồm cả trường hợp báo cáo lỗi thiếu thông tin và trường hợp sửa lỗi chưa đạt khi re-test.",
        hint: "Đi từng nhánh: Hàng đợi → Rà soát (Test Lead/Dev Lead/PM) → Đủ thông tin? (No → trả tester cập nhật) → Thực sự là lỗi? → Phân công Dev → Có khả năng sửa? → Sửa & trả Tester test lại → Lỗi đã được sửa? (Yes → Đóng; No → quay lại hàng đợi).",
        minChars: 85,
        modelAnswer:
          "Khi lỗi vào hàng đợi, Test Lead, Dev Lead và PM sẽ rà soát: (1) Nếu chưa đủ thông tin, lỗi được trả lại cho Tester để bổ sung mô tả/bước tái hiện rồi đưa lại vào hàng đợi. (2) Nếu đủ thông tin nhưng không phải lỗi thật, trả lại Tester yêu cầu đóng lỗi. (3) Nếu đúng là lỗi, phân công Dev sửa; trường hợp không có khả năng sửa thì giải thích với PM/Leaders và đưa vào trạng thái treo. (4) Khi Dev sửa xong, trả lại Tester để kiểm thử lại (re-test): nếu lỗi đã khắc phục (Yes) thì tiến hành Đóng lỗi; nếu vẫn chưa khắc phục (No) thì mở lại và đẩy ngược về hàng đợi để xử lý tiếp.",
        rubricPoints: [
          {
            label: "Nêu bước rà soát hàng đợi (Test Lead, Dev Lead, PM) và nhánh thiếu thông tin",
            keywords: ["hàng đợi", "rà soát", "thiếu thông tin", "bổ sung", "cập nhật"],
          },
          {
            label: "Nêu nhánh xác nhận lỗi thật, phân công Dev và nhánh trạng thái treo",
            keywords: ["thực sự", "phân công", "dev", "treo"],
          },
          {
            label: "Nêu nhánh Re-test sau khi sửa (Yes → Đóng lỗi, No → quay lại hàng đợi)",
            keywords: ["test lại", "re-test", "đóng lỗi", "quay lại", "chưa"],
          },
        ],
      },
    },
    {
      id: "4.4",
      chapterId: 4,
      code: "4.4",
      title: "Kiểm thử đơn vị: 7 nội dung, Giá trị biên vòng lặp & Driver / Stub",
      slideRange: "Slide 235–257",
      durationMin: 16,
      objectives: [
        "Liệt kê đầy đủ 7 nội dung của kiểm thử đơn vị (giao diện, vào/ra, cấu trúc dữ liệu cục bộ, xử lý, điều kiện logic, sai tiềm ẩn, giá trị biên).",
        "Phân tích được các kịch bản giá trị biên cho vòng lặp lồng nhau (i từ 1..10, j từ i+1..10).",
        "Phân biệt chính xác vai trò và cách viết mã C cho Bộ lái (Driver) và Cuống (Stub).",
      ],
      blocks: [
        { type: "heading", text: "Bản chất & 7 nội dung của Kiểm thử đơn vị (Slide 237–248)" },
        {
          type: "bullets",
          items: [
            "Kiểm thử đơn vị (Unit Testing) kiểm tra đơn vị thiết kế nhỏ nhất (module mã nguồn) ngay sau khi biên dịch thành công; người thực hiện là lập trình viên cùng nhóm; kỹ thuật chủ yếu là Hộp trắng (kết hợp hộp đen khi cần).",
            "7 nội dung bắt buộc kiểm tra: (a) Giao diện (số lượng, kiểu, đơn vị, thứ tự tham số vs đối số); (b) Vào/ra (OPEN/CLOSE, file mở trước khi dùng, xử lý EOF); (c) Cấu trúc dữ liệu cục bộ (biến chưa khai báo, khởi tạo sai, sai kiểu); (d) Xử lý (thứ tự ưu tiên toán học, chia chuỗi, độ chính xác); (e) Điều kiện logic (so sánh khác kiểu `int == char[]`, sai số dấu phẩy động); (f) Sai tiềm ẩn (thiếu nhánh như `a < 0`, xử lý ngoại lệ kém); (g) Giá trị biên & vòng lặp.",
          ],
        },
        { type: "heading", text: "Phân tích giá trị biên cho vòng lặp lồng nhau (Slide 249–251)" },
        {
          type: "code",
          language: "c",
          title: "Đoạn mã vòng lặp lồng nhau phụ thuộc nhau (Slide 249)",
          code: `int i, j;
for (i = 1; i <= 10; i++) {
  for (j = i + 1; j <= 10; j++) {
    // {...} cấu trúc code
  }
}`,
        },
        {
          type: "table",
          caption: "6 kịch bản kiểm thử biên quan trọng nhất cho vòng lặp lồng (i, j) (Slide 251)",
          headers: ["STT", "Giá trị i", "Giá trị j dự kiến", "Trạng thái vòng lặp / Kết quả mong đợi"],
          rows: [
            ["1", "0", "Không xác định", "Ngoài biên dưới: vòng lặp i không chạy."],
            ["2", "1", "2", "Biên dưới của cả i và j; vòng lặp trong bắt đầu chạy (j từ 2..10)."],
            ["3", "1", "10", "Biên dưới của i, biên trên của j."],
            ["4", "2", "3", "Cận biên dưới của i (Min + 1)."],
            ["5", "9", "10", "Cận biên trên của i (Max - 1): vòng lặp j chỉ chạy đúng 1 lần (10 ≤ j ≤ 10)."],
            ["6", "10", "Không chạy", "Biên trên của i: điều kiện (11 ≤ j ≤ 10) sai → vòng lặp j KHÔNG chạy lần nào!"],
          ],
        },
        { type: "heading", text: "Kỹ thuật Bộ lái (Driver) và Cuống (Stub) (Slide 239–240, 252–257)" },
        {
          type: "diagram",
          diagramId: "driver-stub",
          title: "Kiến trúc kiểm thử module B dùng Bộ lái (thay A) và Cuống (thay D, E)",
        },
        {
          type: "bullets",
          items: [
            "Vì một module không phải chương trình độc lập, ta phải xây dựng Driver và/hoặc Stub (lưu ý: chi phí tạo driver/stub có thể chiếm tới ~70% tổn phí kiểm thử đơn vị!).",
            "Bộ lái (Driver): Hàm main điều khiển truyền dữ liệu đầu vào xuống module đang kiểm thử (Unit Under Test) và nhận/in kết quả kiểm tra.",
            "Cuống (Stub / dummy program): Đoạn mã giả lập thay thế cho module cấp dưới được gọi bởi module đang test — nhận đúng tham số và trả về giá trị cố định để biên dịch và test thông suốt.",
          ],
        },
        {
          type: "code",
          language: "c",
          title: "Minh họa Stub (calculate_total) và Driver (main_driver.c) (Slide 255–257)",
          code: `// --- VÍ DỤ STUB (Giả lập module cấp dưới chưa hoàn thiện) ---
float calculate_total(int quantity, float price) {
  return 100.0f; // Giá trị giả lập cố định để test hàm gọi nó
}

// --- VÍ DỤ DRIVER (Hàm main gọi kiểm thử module tinh_tong) ---
int input_a[]  = {2, -5, 0, 100};
int input_b[]  = {3,  5, 0, -50};
int expected[] = {5,  0, 0,  50};
for (int i = 0; i < 4; i++) {
  int result = tinh_tong(input_a[i], input_b[i]);
  printf("Test %d: %s\\n", i + 1, result == expected[i] ? "PASS" : "FAIL");
}`,
        },
      ],
      quizzes: [
        {
          id: "q-4-4-1",
          question: "Trong kiểm thử đơn vị cho module B (vốn được gọi bởi module A ở trên và gọi xuống module D, E ở dưới), ta cần dùng Driver và Stub thay cho những module nào?",
          options: [
            "Driver thay cho D, E; Stub thay cho A",
            "Driver thay cho A (gọi xuống B); Stub thay cho D, E (được B gọi)",
            "Dùng Stub thay cho cả A, D và E",
            "Dùng Driver thay cho cả A, D và E",
          ],
          correctIndex: 1,
          explanation:
            "Sơ đồ Slide 253: Bộ lái (Driver) thay cho module cha A để truyền dữ liệu vào B và nhận kết quả; Cuống (Stub) thay cho module con D, E mà B gọi xuống.",
        },
        {
          id: "q-4-4-2",
          question: "Trong ví dụ vòng lặp lồng for(i=1; i<=10; i++) for(j=i+1; j<=10; j++), điều gì xảy ra tại điểm biên i = 10?",
          options: [
            "Vòng lặp trong j chạy 10 lần",
            "Vòng lặp trong j chạy đúng 1 lần với j = 10",
            "Vòng lặp trong j không chạy lần nào vì điều kiện 11 <= 10 là sai",
            "Chương trình rơi vào vòng lặp vô hạn",
          ],
          correctIndex: 2,
          explanation:
            "Slide 250–251: Khi i = 10, điều kiện vòng lặp trong là 11 ≤ j ≤ 10 nên vòng lặp j không được thực hiện lần nào — một điểm biên cực kỳ quan trọng.",
        },
        {
          id: "q-4-4-3",
          question: "Đoạn mã `if (a > 0) {...} if (a == 0) {...}` bỏ quên trường hợp `a < 0` thuộc nhóm lỗi nào trong 7 nội dung kiểm thử đơn vị?",
          options: [
            "Kiểm thử vào/ra (file, EOF)",
            "Kiểm thử sai tiềm ẩn",
            "Kiểm thử dữ liệu qua giao diện",
            "Kiểm thử cấu trúc dữ liệu cục bộ",
          ],
          correctIndex: 1,
          explanation:
            "Slide 248 (f. Kiểm thử sai tiềm ẩn) lấy chính ví dụ thiếu trường hợp xét a < 0.",
        },
        {
          id: "q-4-4-4",
          question: "Ai là người chủ yếu thực hiện kiểm thử đơn vị và kỹ thuật chính được sử dụng là gì?",
          options: [
            "Khách hàng cuối — kỹ thuật hộp đen",
            "Lập trình viên cùng nhóm — chủ yếu là kỹ thuật hộp trắng",
            "Nhóm bảo trì độc lập — chỉ dùng kiểm thử tải",
            "Ban giám đốc dự án — kỹ thuật walkthrough",
          ],
          correctIndex: 1,
          explanation:
            "Slide 238: Người tiến hành kiểm thử đơn vị là lập trình viên cùng nhóm; kỹ thuật chủ yếu là hộp trắng (có thể kết hợp thêm hộp đen).",
        },
      ],
      essay: {
        id: "e-4-4",
        question:
          "Phân biệt Driver và Stub trong kiểm thử đơn vị. Giả sử bạn cần kiểm thử module `tinhThueThuNhap()` — hàm này được gọi bởi `bangLuongThang()` và bên trong nó gọi hai hàm chưa viết xong là `layMucGiamTru()` và `traBieuThue()`. Bạn cần tạo bao nhiêu Driver và bao nhiêu Stub, và mỗi cái làm nhiệm vụ gì?",
        hint: "Chỉ rõ Driver thay cho `bangLuongThang()`, còn 2 Stub thay cho `layMucGiamTru()` và `traBieuThue()`.",
        minChars: 80,
        modelAnswer:
          "Driver (Bộ lái) là chương trình chính giả lập module cấp trên để truyền dữ liệu đầu vào cho module đang kiểm thử và đối chiếu kết quả trả về. Stub (Cuống) là đoạn mã giả lập thay thế cho các module cấp dưới chưa hoàn thiện mà module đang test gọi tới, trả về giá trị cố định giúp biên dịch và chạy thử độc lập. Trong tình huống trên, để test `tinhThueThuNhap()` ta cần: (1) 1 Driver đóng vai `bangLuongThang()` để gọi `tinhThueThuNhap()` với các bộ dữ liệu test (thu nhập thấp, trung bình, biên, âm...) và in kết quả PASS/FAIL; (2) 2 Stub giả lập `layMucGiamTru()` và `traBieuThue()` trả về các con số cố định định trước.",
        rubricPoints: [
          {
            label: "Định nghĩa chính xác Driver (mô phỏng cấp trên, gọi & nhận kết quả)",
            keywords: ["driver", "bộ lái", "cấp trên", "truyền dữ liệu", "gọi"],
          },
          {
            label: "Định nghĩa chính xác Stub (mô phỏng cấp dưới chưa hoàn thiện, trả giá trị giả lập)",
            keywords: ["stub", "cuống", "cấp dưới", "giả lập", "cố định"],
          },
          {
            label: "Áp dụng đúng vào bài toán: 1 Driver (thay bangLuongThang) và 2 Stub (thay layMucGiamTru, traBieuThue)",
            keywords: ["bangluongthang", "laymucgiamtru", "trabieuthue", "1 driver", "2 stub"],
          },
        ],
      },
    },
    {
      id: "4.5",
      chapterId: 4,
      code: "4.5",
      title: "Kiểm thử Tích hợp, Hệ thống, Chấp nhận (Alpha/Beta) & Gỡ lỗi (Debug)",
      slideRange: "Slide 258–270",
      durationMin: 14,
      objectives: [
        "So sánh 4 chiến lược kiểm thử tích hợp: Top-down, Bottom-up, Sandwich và Big-bang.",
        "Nắm vững mục đích, điều kiện thực hiện Kiểm thử hệ thống và phân biệt Kiểm thử Alpha với Beta.",
        "Hiểu bản chất của Gỡ lỗi (Debug) và 2 phương pháp gỡ lỗi: Loại trừ nguyên nhân (nhị phân) và Theo vết (Backtracking).",
      ],
      blocks: [
        { type: "heading", text: "Kiểm thử tích hợp (Integration Testing — Slide 258–262)" },
        {
          type: "diagram",
          diagramId: "integration-tree",
          title: "So sánh tích hợp Từ dưới lên (Bottom-up) vs Từ trên xuống (Top-down) trên cây M1–M11",
        },
        {
          type: "table",
          caption: "4 chiến lược Kiểm thử tích hợp",
          headers: ["Chiến lược", "Cơ chế thực hiện", "Đặc điểm về Driver / Stub"],
          rows: [
            [
              "Tích hợp từ trên xuống (Top-down)",
              "Module chính làm Driver; thay thế dần các Stub con theo chiều sâu (depth-first) hoặc chiều ngang (breadth-first); chạy hồi quy sau mỗi lần thay.",
              "Cần nhiều Stub; phát hiện sớm lỗi thiết kế/kiến trúc mức cao.",
            ],
            [
              "Tích hợp từ dưới lên (Bottom-up)",
              "Gộp các module mức thấp thành từng nhóm (Cluster) rồi tích hợp dần lên đỉnh sơ đồ phân cấp.",
              "Tạo Driver thao tác test-case cho cluster; TIẾT KIỆM chi phí tạo Stub.",
            ],
            [
              "Tích hợp Sandwich",
              "Kết hợp cả Top-down (từ tầng trên xuống) và Bottom-up (từ tầng dưới lên) gặp nhau ở tầng giữa.",
              "Cân bằng chi phí Driver và Stub cho hệ thống lớn.",
            ],
            [
              "Tích hợp đồng thời (Big-bang)",
              "Gộp toàn bộ module cùng một lúc để chạy kiểm thử một lần duy nhất.",
              "Khó khoanh vùng nguyên nhân lỗi khi nhiều module cùng tương tác.",
            ],
          ],
        },
        { type: "heading", text: "Kiểm thử Hệ thống, Chấp nhận & Chức năng (Slide 263–267)" },
        {
          type: "bullets",
          items: [
            "Kiểm thử hệ thống (System Testing): Do kiểm thử viên thực hiện bằng phương pháp Hộp đen sau khi xong Unit & Integration test và bản đặc tả đã chốt cuối cùng. Trọng tâm đánh giá toàn hệ thống, đặc biệt phát hiện lỗi giao tiếp phần cứng/phần mềm ngoài như tắc nghẽn (deadlock) hay chiếm dụng bộ nhớ.",
            "Kiểm thử chấp nhận (Acceptance Testing): Vận hành hệ thống trong môi trường người sử dụng.",
            "Kiểm thử Alpha: Thực hiện ngay tại nơi sản xuất phần mềm (môi trường phát triển), với số liệu giả lập; nhà phát triển trực tiếp quan sát người dùng và ghi nhận lỗi.",
            "Kiểm thử Beta: Thực hiện bên ngoài phạm vi đơn vị sản xuất (môi trường ứng dụng thực), với số liệu thực; khách hàng tự sử dụng và gửi báo cáo lỗi về cho nhà phát triển.",
          ],
        },
        { type: "heading", text: "Nghệ thuật gỡ lỗi — DEBUG (Slide 268–270)" },
        {
          type: "callout",
          variant: "info",
          title: "Phân biệt Kiểm thử (Testing) và Gỡ lỗi (Debugging)",
          text: "Kiểm thử nhằm PHÁT HIỆN sự tồn tại của lỗi; Gỡ lỗi (Debug) diễn ra như kết quả sau kiểm thử nhằm TÌM NGUYÊN NHÂN và LOẠI BỎ lỗi đó. Hai kỹ thuật kinh điển trong bài giảng: (1) Loại trừ nguyên nhân — dựa trên nguyên tắc phân chia nhị phân (liệt kê giả thuyết → nghiệm loại dần → tinh chế dữ liệu test); (2) Theo vết (Backtracking) — bắt đầu từ dòng code có triệu chứng lỗi, lần ngược từng dòng lên nguồn gốc (hiệu quả cho chương trình nhỏ, khó cho chương trình rất lớn).",
        },
      ],
      quizzes: [
        {
          id: "q-4-5-1",
          question: "Ưu điểm nổi bật về chi phí công cụ giả lập của chiến lược tích hợp từ dưới lên (Bottom-up) so với từ trên xuống (Top-down) là gì?",
          options: [
            "Không cần viết bất kỳ Driver nào",
            "Tiết kiệm được chi phí tạo các Stub",
            "Không cần chạy kiểm thử đơn vị trước đó",
            "Phát hiện ngay lỗi giao diện người dùng trước khi viết logic",
          ],
          correctIndex: 1,
          explanation:
            "Slide 260: Tích hợp từ dưới lên gộp các module thấp thành cluster, dùng Driver để test rồi bỏ Driver khi ghép lên trên → tiết kiệm được chi phí tạo các Stub.",
        },
        {
          id: "q-4-5-2",
          question: "Điểm khác biệt chính xác giữa Kiểm thử Alpha và Kiểm thử Beta là gì?",
          options: [
            "Alpha dùng hộp trắng, Beta dùng hộp đen",
            "Alpha thực hiện tại môi trường phát triển với số liệu giả lập (dev quan sát); Beta thực hiện tại môi trường thực bên ngoài với số liệu thực (khách hàng tự báo lỗi)",
            "Alpha do khách hàng tự chạy ở nhà, Beta do lập trình viên chạy trong phòng lab",
            "Alpha chỉ áp dụng cho web, Beta chỉ áp dụng cho mobile",
          ],
          correctIndex: 1,
          explanation:
            "Slide 265 & 267: Alpha tại nơi sản xuất/môi trường phát triển với số liệu giả lập; Beta bên ngoài đơn vị sản xuất/môi trường thực với số liệu thực.",
        },
        {
          id: "q-4-5-3",
          question: "Mức kiểm thử nào đặc biệt thích hợp để phát hiện các lỗi giao tiếp với phần mềm/phần cứng bên ngoài như 'tắc nghẽn (deadlock)' hoặc 'chiếm dụng bộ nhớ'?",
          options: [
            "Kiểm thử đơn vị (Unit Testing)",
            "Kiểm thử hệ thống (System Testing)",
            "Rà soát ngang hàng (Walkthrough)",
            "Kiểm thử cú pháp tĩnh",
          ],
          correctIndex: 1,
          explanation:
            "Slide 263: Kiểm thử hệ thống đặc biệt thích hợp phát hiện lỗi giao tiếp với phần mềm/phần cứng bên ngoài như deadlock hoặc chiếm dụng bộ nhớ.",
        },
        {
          id: "q-4-5-4",
          question: "Phương pháp gỡ lỗi 'Theo vết (Backtracking)' có đặc điểm và hạn chế nào (Slide 270)?",
          options: [
            "Lần ngược từ dòng code có triệu chứng lỗi về nguồn gốc; hiệu quả với chương trình nhỏ nhưng khó áp dụng cho chương trình rất lớn",
            "Chia đôi mã nguồn theo nguyên tắc nhị phân để loại trừ nguyên nhân",
            "Chỉ dùng được cho kiểm thử hộp đen không cần đọc mã nguồn",
            "Tự động sửa mã nguồn mà không cần lập trình viên",
          ],
          correctIndex: 0,
          explanation:
            "Slide 270: Theo vết bắt đầu tại dòng có triệu chứng lỗi, lần ngược từng dòng mã nguồn; phù hợp chương trình nhỏ nhưng khó áp dụng cho chương trình rất lớn.",
        },
      ],
      essay: {
        id: "e-4-5",
        question:
          "So sánh 2 phương pháp gỡ lỗi (Debug): 'Loại trừ nguyên nhân' và 'Theo vết'. Trong một dự án lớn hơn 100.000 dòng code vừa xảy ra sự cố sai dữ liệu báo cáo cuối tháng, bạn sẽ ưu tiên phương pháp nào và thực hiện các bước ra sao?",
        hint: "So sánh cơ chế (phân chia nhị phân danh sách nguyên nhân vs lần ngược từng dòng) và giải thích tại sao chương trình lớn nên ưu tiên Loại trừ nguyên nhân.",
        minChars: 75,
        modelAnswer:
          "Phương pháp Theo vết (Backtracking) bắt đầu tại dòng code có triệu chứng lỗi và lần ngược từng dòng về nguồn gốc — rất trực quan với chương trình nhỏ nhưng số nhánh ngược bùng nổ ở chương trình lớn. Phương pháp Loại trừ nguyên nhân dựa trên nguyên tắc phân chia nhị phân: liệt kê danh sách các nguyên nhân khả nghi, thực nghiệm kiểm chứng để loại bỏ dần các giả thuyết sai cho đến khi khoanh vùng nguyên nhân đúng nhất rồi tinh chế dữ liệu test. Với dự án lớn >100.000 dòng code, nên ưu tiên phương pháp Loại trừ nguyên nhân: lập giả thuyết (dữ liệu đầu vào, truy vấn SQL, công thức tổng hợp, múi giờ...), dùng cách chia đôi từng tầng xử lý để loại trừ nhanh các thành phần chạy đúng cho đến khi cô lập đúng module gây lỗi.",
        rubricPoints: [
          {
            label: "Mô tả đúng phương pháp Theo vết và hạn chế trên chương trình lớn",
            keywords: ["theo vết", "lần ngược", "chương trình nhỏ", "lớn"],
          },
          {
            label: "Mô tả đúng phương pháp Loại trừ nguyên nhân (phân chia nhị phân, danh sách giả thuyết)",
            keywords: ["loại trừ", "nhị phân", "nguyên nhân", "danh sách", "loại bỏ"],
          },
          {
            label: "Chọn đúng Loại trừ nguyên nhân cho dự án 100.000 dòng và nêu cách áp dụng",
            keywords: ["ưu tiên", "khoanh vùng", "tinh chế", "dữ liệu"],
          },
        ],
      },
    },
  ],
}
