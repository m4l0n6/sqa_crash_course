import type { SectionAssessmentExpansion } from "./expandPart1"

export const EXPAND_PART_2: Record<string, SectionAssessmentExpansion> = {
  // ==================== CHƯƠNG 4 ====================
  "4.1": {
    firstEssayTopic: "Ý chính 2: Luồng 5 giai đoạn & tính liên kết Input/Output",
    extraQuizzes: [
      {
        id: "q-4-1-4",
        question:
          "Trong mô hình 5 giai đoạn kiểm thử kèm Input/Output (Slide 204), giai đoạn 'Test Closure (Kết thúc kiểm thử)' nhận đầu vào nào và xuất ra tài liệu đầu ra chính nào?",
        options: [
          "Đầu vào: User Stories → Đầu ra: Test Cases",
          "Đầu vào: Test Plan, Test Reports → Đầu ra: Test Report Summary (Báo cáo tổng kết)",
          "Đầu vào: Modules/Build → Đầu ra: Defects",
          "Đầu vào: Test Data → Đầu ra: Test Plan",
        ],
        correctIndex: 1,
        explanation:
          "Slide 204: Giai đoạn 5 (Test Closure) nhận đầu vào là Test Plan và Test Reports để xuất ra Test Report Summary (báo cáo tổng kết và lưu trữ bài học).",
      },
      {
        id: "q-4-1-5",
        question:
          "Theo Slide 195, 'Tính chất kiểm thử' và 'Các bước kiểm thử' lần lượt trả lời cho hai câu hỏi nền tảng nào?",
        options: [
          "Ai trả tiền? và Dùng ngôn ngữ nào?",
          "Tại sao phải kiểm thử? và Khi nào thực hiện kiểm thử?",
          "Kiểm thử bằng cách nào? và Bao nhiêu dòng code?",
          "Cài đặt ở đâu? và Bảo hành bao lâu?",
        ],
        correctIndex: 1,
        explanation:
          "Slide 195: Ba câu hỏi nền tảng gồm: Tính chất kiểm thử (Tại sao?), Bước kiểm thử (Khi nào?), và Kỹ thuật kiểm thử (Bằng cách nào?).",
      },
    ],
    extraEssays: [
      {
        id: "e-4-1-2",
        topic: "Ý chính 1: Khái niệm, Tầm quan trọng & 3 câu hỏi nền tảng của quy trình kiểm thử",
        question:
          "Trình bày khái niệm quy trình kiểm thử phần mềm và giải thích tầm quan trọng của việc chuẩn hóa quy trình này trong dự án thông qua 3 câu hỏi nền tảng: Tại sao (Tính chất), Khi nào (Các bước), và Bằng cách nào (Kỹ thuật).",
        hint: "Định nghĩa quy trình (IEEE: tập các bước có thứ tự vì mục đích cụ thể); tầm quan trọng làm rõ vai trò/trách nhiệm, công đoạn và trả lời rõ 3 câu hỏi trên.",
        minChars: 70,
        modelAnswer:
          "Theo IEEE, quy trình là tập hợp các bước có thứ tự được thực hiện cho một mục đích cụ thể; do đó quy trình kiểm thử phần mềm là tập các hoạt động và phương thức có trình tự để thực hiện kiểm thử hệ thống. Chuẩn hóa quy trình giúp dự án làm rõ vai trò – trách nhiệm từng thành viên, phân định mạch lạc các công đoạn và giải đáp 3 câu hỏi cốt lõi: (1) Tính chất kiểm thử — Tại sao phải kiểm thử (mục tiêu chất lượng, giảm rủi ro); (2) Các bước kiểm thử — Khi nào thực hiện (gắn với từng pha V-Model hoặc từng vòng lặp RUP); và (3) Kỹ thuật kiểm thử — Kiểm thử bằng cách nào (hộp đen, hộp trắng, công cụ tự động).",
        rubricPoints: [
          {
            label: "Nêu đúng khái niệm quy trình / quy trình kiểm thử (tập các bước có thứ tự)",
            keywords: ["quy trình", "thứ tự", "hoạt động", "mục đích"],
          },
          {
            label: "Phân biệt đủ 3 câu hỏi: Tính chất (Tại sao), Bước (Khi nào), Kỹ thuật (Bằng cách nào)",
            keywords: ["tại sao", "khi nào", "bằng cách nào", "tính chất", "kỹ thuật"],
          },
          {
            label: "Nêu được lợi ích làm rõ vai trò, trách nhiệm và vị trí trong vòng đời",
            keywords: ["vai trò", "trách nhiệm", "công đoạn", "vòng đời"],
          },
        ],
      },
    ],
  },

  "4.2": {
    firstEssayTopic: "Ý chính 3: Cấu trúc 7 phần Test Plan (Ngoài phạm vi & Tiêu chí dừng)",
    extraQuizzes: [
      {
        id: "q-4-2-5",
        question:
          "Trong cấu trúc 7 thành phần của Bản kế hoạch kiểm thử (Test Plan — Slide 214–220), danh sách các tài liệu đầu ra như Test Plan, Test Case, Test Reports được trình bày ở mục nào?",
        options: [
          "2. Acceptance criteria (Tiêu chí chấp nhận)",
          "5. Resources for testing (Nguồn lực)",
          "6. Test milestones (Các cột mốc)",
          "7. Deliverables of test (Sản phẩm bàn giao)",
        ],
        correctIndex: 3,
        explanation:
          "Slide 220: Mục 7 (Deliverables of test) liệt kê các sản phẩm bàn giao của kiểm thử gồm Test Plan, Test Case, Test Reports.",
      },
      {
        id: "q-4-2-6",
        question:
          "Nhiệm vụ nào dưới đây thuộc 6 nhiệm vụ của 'Lập kế hoạch kiểm thử (Test Planning)' (Slide 208) chứ KHÔNG phải 'Kiểm soát kiểm thử (Test Control)'?",
        options: [
          "Xác định phạm vi, rủi ro, cách tiếp cận, nguồn lực và tiêu chí kết thúc kiểm thử",
          "Đo đạc kết quả chạy test thực tế hàng ngày",
          "Đề xuất hành động hiệu chỉnh khi tiến độ kiểm thử bị chậm",
          "Ra quyết định dừng đột xuất hoạt động kiểm thử đang chạy",
        ],
        correctIndex: 0,
        explanation:
          "Slide 208: Lập kế hoạch xác định phạm vi, rủi ro, cách tiếp cận, nguồn lực, lịch trình và tiêu chí kết thúc; còn đo đạc/giám sát/hiệu chỉnh/ra quyết định tiếp tục hay dừng thuộc Test Control (Slide 210).",
      },
      {
        id: "q-4-2-7",
        question:
          "Theo Slide 205, những vai trò nào tham gia XEM LẠI (review) Bản kế hoạch kiểm thử trước khi PM và Customer chấp thuận?",
        options: [
          "Chỉ có duy nhất lập trình viên viết code",
          "QA, Business Analysis (BA), Project Manager (PM) và Customer",
          "Chỉ có nhân viên hành chính văn phòng",
          "Không cần bất kỳ ai xem lại trước khi ban hành",
        ],
        correctIndex: 1,
        explanation:
          "Slide 205: Test Manager/Test Leader xây dựng; QA, BA, PM, Customer xem lại; PM và Customer chấp thuận.",
      },
    ],
    extraEssays: [
      {
        id: "e-4-2-2",
        topic: "Ý chính 1: Phân biệt Test Planning (6 nhiệm vụ) & Test Control (5 nhiệm vụ)",
        question:
          "Phân biệt vai trò giữa Lập kế hoạch kiểm thử (Test Planning) và Kiểm soát kiểm thử (Test Control). Vì sao Bản kế hoạch kiểm thử không phải là tài liệu tĩnh viết một lần rồi bỏ đó mà cần liên tục hiệu chỉnh?",
        hint: "Planning = chuẩn bị định hướng trước (phạm vi, rủi ro, nguồn lực, tiêu chí dừng); Control = giám sát trong khi chạy (đo đạc, theo dõi độ phủ, báo cáo, hiệu chỉnh, quyết định tiếp/dừng).",
        minChars: 75,
        modelAnswer:
          "Lập kế hoạch kiểm thử (Test Planning) thực hiện trước để định khung chiến lược: xác định phạm vi, rủi ro, kỹ thuật tiếp cận, nguồn lực, lịch trình và tiêu chí kết thúc. Kiểm soát kiểm thử (Test Control) diễn ra xuyên suốt quá trình chạy test để đo đạc kết quả thực tế, giám sát tiến độ/độ bao phủ, thông báo cho các bên liên quan, đề xuất hành động hiệu chỉnh và ra quyết định tiếp tục hay dừng kiểm thử. Test Plan cần được cập nhật liên tục vì yêu cầu khách hàng, tiến độ bản build, rủi ro kỹ thuật và nhân sự trong dự án luôn thay đổi theo thực tế.",
        rubricPoints: [
          {
            label: "Nêu đúng trọng tâm của Test Planning (phạm vi, rủi ro, nguồn lực, chiến lược, tiêu chí)",
            keywords: ["lập kế hoạch", "phạm vi", "rủi ro", "nguồn lực", "chiến lược"],
          },
          {
            label: "Nêu đúng trọng tâm của Test Control (đo đạc, giám sát, báo cáo, hiệu chỉnh, quyết định dừng)",
            keywords: ["kiểm soát", "giám sát", "đo đạc", "hiệu chỉnh", "quyết định"],
          },
          {
            label: "Giải thích lý do cần hiệu chỉnh Test Plan trong suốt chu kỳ",
            keywords: ["thay đổi", "hiệu chỉnh", "cập nhật", "thực tế"],
          },
        ],
      },
      {
        id: "e-4-2-3",
        topic: "Ý chính 2: Chiến lược Big Bang vs Kiểm thử Gia tăng (4 mức)",
        question:
          "So sánh hai chiến lược kiểm thử cơ bản trong mục Test Strategy (Slide 219): 'Big Bang' và 'Kiểm thử gia tăng (Incremental)'. Liệt kê đúng thứ tự 4 mức của Kiểm thử gia tăng và giải thích vì sao các dự án lớn ưu tiên chiến lược này.",
        hint: "Big bang tích hợp toàn bộ 1 lần → khó khoanh vùng lỗi. Gia tăng đi từ thấp đến cao: Đơn vị → Tích hợp → Hệ thống → Chấp nhận.",
        minChars: 75,
        modelAnswer:
          "Chiến lược Big Bang gộp toàn bộ các module lại cùng lúc để kiểm thử một lần duy nhất; cách này tốn ít thời gian chuẩn bị ban đầu nhưng khi xảy ra lỗi thì cực kỳ khó khoanh vùng nguyên nhân nằm ở module nào hay giao tiếp nào. Ngược lại, Kiểm thử gia tăng (Incremental) kiểm thử lần lượt theo 4 mức từ thấp tới cao: (1) Kiểm thử đơn vị (Unit) → (2) Kiểm thử tích hợp (Integration) → (3) Kiểm thử hệ thống (System) → (4) Kiểm thử chấp nhận (Acceptance). Các dự án lớn ưu tiên chiến lược gia tăng vì lỗi được phát hiện và cô lập sớm ở từng tầng nhỏ, giảm mạnh chi phí sửa lỗi và độ rủi ro tích hợp.",
        rubricPoints: [
          {
            label: "Mô tả đúng Big Bang và nhược điểm khó khoanh vùng lỗi",
            keywords: ["big bang", "toàn bộ", "cùng lúc", "khoanh vùng", "nguyên nhân"],
          },
          {
            label: "Liệt kê đúng thứ tự 4 mức Kiểm thử gia tăng (Đơn vị → Tích hợp → Hệ thống → Chấp nhận)",
            keywords: ["đơn vị", "tích hợp", "hệ thống", "chấp nhận"],
          },
          {
            label: "Giải thích lợi ích cho dự án lớn (cô lập lỗi sớm, giảm rủi ro/chi phí)",
            keywords: ["sớm", "cô lập", "rủi ro", "chi phí"],
          },
        ],
      },
    ],
  },

  "4.3": {
    firstEssayTopic: "Ý chính 2: Luồng xử lý lỗi đầy đủ (Defect Workflow)",
    extraQuizzes: [
      {
        id: "q-4-3-5",
        question:
          "Hoạt động số 7 trong 7 hoạt động Phân tích & Thiết kế kiểm thử (Slide 223) yêu cầu tạo ra liên kết gì?",
        options: [
          "Liên kết giữa lương của tester và số lỗi tìm được",
          "Liên kết truy xuất hai chiều (traceability) giữa yêu cầu khách hàng và các ca kiểm thử (test cases)",
          "Liên kết trực tiếp từ cơ sở dữ liệu sản xuất sang máy cá nhân",
          "Liên kết giữa phòng kinh doanh và đội bảo trì phần cứng",
        ],
        correctIndex: 1,
        explanation:
          "Slide 223 hoạt động 7: Tạo liên kết truy xuất (traceability) giữa yêu cầu khách hàng và các test cases để đảm bảo không bỏ sót yêu cầu nào.",
      },
      {
        id: "q-4-3-6",
        question:
          "Trong ví dụ bản Test Cases của Module QLTTKH (Slide 225), TC-01 bị kết luận 'Fail' vì nguyên nhân gì?",
        options: [
          "Ứng dụng bị sập ngay khi mở lên",
          "Thứ tự di chuyển phím Tab chạy từ Datagridview trước nút Thêm (sai so với thiết kế mong muốn)",
          "Nút Hủy không đóng được màn hình thêm mới",
          "Không kết nối được máy in hóa đơn",
        ],
        correctIndex: 1,
        explanation:
          "Slide 225 (TC-01): Thiết kế yêu cầu thứ tự Tab là Thêm → Sửa → Tra cứu → Phong tỏa → Datagridview, nhưng thực tế chạy từ Datagridview trước nút Thêm → Fail.",
      },
      {
        id: "q-4-3-7",
        question:
          "Trong 3 nhiệm vụ của giai đoạn 'Báo cáo đánh giá kiểm thử' (Slide 231–232), công việc đầu tiên cần làm là gì?",
        options: [
          "So sánh kết quả kiểm thử thực tế với các tiêu chí dừng (exit criteria) đã định trong Test Plan",
          "Xóa toàn bộ log lỗi cũ trên hệ thống",
          "Ký hợp đồng mới cho dự án năm tiếp theo",
          "Bắt đầu gỡ cài đặt môi trường kiểm thử",
        ],
        correctIndex: 0,
        explanation:
          "Slide 231–232: 3 nhiệm vụ gồm (1) So sánh kết quả test với tiêu chí dừng; (2) Đánh giá tình trạng để quyết định có cần test thêm không; (3) Viết báo cáo tổng kết cho các bên liên quan.",
      },
    ],
    extraEssays: [
      {
        id: "e-4-3-2",
        topic: "Ý chính 1: 7 hoạt động thiết kế Test Case & Thực thi theo bản Build",
        question:
          "Trình bày vai trò của liên kết truy xuất (traceability) khi thiết kế Test Cases và giải thích vì sao Test Cases cần được nhiều vai trò xem xét (review) và tiếp tục cập nhật bổ sung trong quá trình thực thi bản Build.",
        hint: "Traceability đảm bảo mọi yêu cầu khách hàng đều có test case phủ; review đa vai trò (Dev, BA, Test Lead, Customer) tránh hiểu sai nghiệp vụ; cập nhật khi phát hiện lỗi ngoài test case có sẵn.",
        minChars: 75,
        modelAnswer:
          "Liên kết truy xuất (traceability) giữa yêu cầu khách hàng và bộ Test Cases giúp kiểm soát 100% yêu cầu đều được kiểm chứng và dễ dàng xác định test case nào cần chạy lại khi yêu cầu thay đổi. Việc để nhiều vai trò (Project Leader, Dev, Tester khác, Test Leader, BA, Customer) xem xét Test Cases giúp phát hiện sớm các bước kiểm thử thiếu sót hoặc hiểu sai nghiệp vụ trước khi tốn công chạy test. Trong quá trình thực thi trên từng bản Build, khi tester phát hiện ra lỗi nằm ngoài các kịch bản đã viết sẵn, việc cập nhật bổ sung Test Case mới giúp làm giàu bộ kiểm thử hồi quy cho các bản build sau.",
        rubricPoints: [
          {
            label: "Giải thích đúng giá trị của liên kết truy xuất (traceability) với yêu cầu",
            keywords: ["truy xuất", "traceability", "yêu cầu", "bao phủ", "thay đổi"],
          },
          {
            label: "Nêu đúng lợi ích review Test Cases bởi nhiều vai trò (BA, Dev, Test Lead, Customer)",
            keywords: ["xem xét", "review", "ba", "customer", "hiểu sai", "thiếu sót"],
          },
          {
            label: "Giải thích lý do cập nhật bổ sung Test Cases khi phát hiện lỗi mới ở pha thực thi",
            keywords: ["bổ sung", "cập nhật", "lỗi", "hồi quy", "build"],
          },
        ],
      },
      {
        id: "e-4-3-3",
        topic: "Ý chính 3: Báo cáo đánh giá & 7 hoạt động Kết thúc kiểm thử (Test Closure)",
        question:
          "Vì sao khi phần mềm đã bàn giao xong vẫn cần thực hiện giai đoạn Kết thúc kiểm thử (Test Closure)? Nêu ít nhất 4 trong 7 hoạt động chính của Test Closure (Slide 234).",
        hint: "7 hoạt động: kiểm tra sản phẩm bàn giao so với kế hoạch, đóng sự cố/ghi nhận thay đổi còn mở, viết biên bản chấp nhận, lưu trữ môi trường/hạ tầng test, bàn giao cho đội bảo trì, phân tích bài học, cải tiến quy trình.",
        minChars: 75,
        modelAnswer:
          "Test Closure không chỉ là thủ tục hành chính mà nhằm đảm bảo bàn giao minh bạch, bảo toàn tài sản kiểm thử cho giai đoạn bảo trì và tích lũy tri thức cải tiến cho các dự án tương lai. Bốn hoạt động tiêu biểu trong 7 hoạt động Test Closure (Slide 234) gồm: (1) Kiểm tra các sản phẩm bàn giao thực tế so với kế hoạch; (2) Đóng các báo cáo sự cố đã xong hoặc ghi nhận yêu cầu thay đổi cho vấn đề còn mở và lập biên bản chấp nhận phần mềm; (3) Lưu trữ sản phẩm, dữ liệu, môi trường kiểm thử và bàn giao tài sản kiểm thử cho đội bảo trì; (4) Phân tích bài học rút ra để cải tiến quy trình kiểm thử các dự án sau.",
        rubricPoints: [
          {
            label: "Giải thích mục tiêu của Test Closure (bàn giao, lưu trữ cho bảo trì, cải tiến tương lai)",
            keywords: ["bàn giao", "lưu trữ", "bảo trì", "cải tiến", "bài học"],
          },
          {
            label: "Liệt kê đúng ít nhất 4 trong 7 hoạt động cụ thể ở Slide 234",
            keywords: ["kế hoạch", "biên bản", "đóng", "môi trường", "tài sản", "phân tích"],
          },
        ],
      },
    ],
  },

  "4.4": {
    firstEssayTopic: "Ý chính 3: Phân biệt & áp dụng Driver và Stub",
    extraQuizzes: [
      {
        id: "q-4-4-5",
        question:
          "Theo Slide 239–240, chi phí xây dựng các công cụ hỗ trợ giả lập (Driver và Stub) có thể chiếm tới khoảng bao nhiêu phần trăm tổng tổn phí của Kiểm thử đơn vị?",
        options: ["Khoảng 5%", "Khoảng 20%", "Tới khoảng 70%", "Luôn bằng 0%"],
        correctIndex: 2,
        explanation:
          "Slide 239–240 lưu ý rất rõ: chi phí tạo Driver và Stub có thể chiếm tới ~70% tổn phí kiểm thử đơn vị.",
      },
      {
        id: "q-4-4-6",
        question:
          "Trong 7 nội dung Kiểm thử đơn vị (Slide 241–248), việc kiểm tra 'số lượng, kiểu dữ liệu, đơn vị và thứ tự giữa tham số hình thức với đối số truyền vào' thuộc nội dung nào?",
        options: [
          "Kiểm thử giao diện (Interface)",
          "Kiểm thử vào/ra (Input/Output)",
          "Kiểm thử cấu trúc dữ liệu cục bộ",
          "Kiểm thử điều kiện logic",
        ],
        correctIndex: 0,
        explanation:
          "Slide 241: Kiểm thử giao diện (a) kiểm tra số lượng, kiểu, đơn vị và thứ tự giữa tham số hình thức của module và đối số truyền vào.",
      },
      {
        id: "q-4-4-7",
        question:
          "Trong ví dụ vòng lặp lồng `for (i = 1; i <= 10; i++) for (j = i + 1; j <= 10; j++)` (Slide 251), tại giá trị cận biên trên `i = 9` (Max − 1), vòng lặp trong `j` sẽ chạy bao nhiêu lần?",
        options: [
          "0 lần",
          "Đúng 1 lần (với j = 10)",
          "9 lần (từ j = 2 đến 10)",
          "10 lần",
        ],
        correctIndex: 1,
        explanation:
          "Slide 251: Khi i = 9, j khởi tạo bằng i + 1 = 10 và thỏa mãn điều kiện 10 ≤ j ≤ 10 nên vòng lặp trong chạy đúng 1 lần duy nhất.",
      },
    ],
    extraEssays: [
      {
        id: "e-4-4-2",
        topic: "Ý chính 1: 7 nội dung bắt buộc của Kiểm thử đơn vị (Unit Testing)",
        question:
          "Liệt kê 7 nội dung kiểm tra trong Kiểm thử đơn vị (Slide 241–248) và nêu 1 ví dụ lỗi cụ thể có thể bắt được ở 3 nội dung bất kỳ (ví dụ: Giao diện, Vào/Ra, Điều kiện logic hoặc Sai tiềm ẩn).",
        hint: "7 nội dung: (a) Giao diện, (b) Vào/ra, (c) Cấu trúc dữ liệu cục bộ, (d) Xử lý, (e) Điều kiện logic, (f) Sai tiềm ẩn, (g) Giá trị biên & vòng lặp.",
        minChars: 80,
        modelAnswer:
          "7 nội dung kiểm thử đơn vị gồm: (1) Giao diện, (2) Vào/ra, (3) Cấu trúc dữ liệu cục bộ, (4) Xử lý, (5) Điều kiện logic, (6) Sai tiềm ẩn, và (7) Giá trị biên & vòng lặp. Ví dụ 3 lỗi cụ thể: (a) Giao diện: truyền ngược thứ tự đối số `(price, qty)` thay vì `(qty, price)` hoặc lệch đơn vị đo; (b) Vào/ra: đọc file khi chưa OPEN, quên CLOSE hoặc xử lý sai dấu hiệu kết thúc file EOF; (c) Sai tiềm ẩn: viết `if (a > 0)` và `if (a == 0)` nhưng quên mất nhánh `a < 0` hoặc không đón ngoại lệ chia cho 0.",
        rubricPoints: [
          {
            label: "Liệt kê đúng ít nhất 5/7 nội dung của Kiểm thử đơn vị",
            keywords: ["giao diện", "vào/ra", "cục bộ", "xử lý", "logic", "tiềm ẩn", "biên"],
          },
          {
            label: "Đưa ra ví dụ lỗi cụ thể hợp lý cho ít nhất 3 nội dung",
            keywords: ["tham số", "eof", "open", "a < 0", "dấu phẩy động", "khởi tạo", "vòng lặp"],
          },
        ],
      },
      {
        id: "e-4-4-3",
        topic: "Ý chính 2: Phân tích giá trị biên cho vòng lặp lồng nhau (i, j)",
        question:
          "Với đoạn mã vòng lặp lồng nhau phụ thuộc nhau `for (i = 1; i <= 10; i++) for (j = i + 1; j <= 10; j++)` (Slide 249–251), hãy giải thích vì sao cần kiểm thử các mốc `i = 0`, `i = 1`, `i = 9` và `i = 10` và mô tả hành vi của vòng lặp trong `j` tại từng mốc này.",
        hint: "i = 0: ngoài biên dưới, không chạy; i = 1: biên dưới, j chạy đầy đủ 2..10; i = 9: cận biên trên, j chạy đúng 1 lần (j=10); i = 10: biên trên, điều kiện 11 <= 10 sai → j không chạy lần nào.",
        minChars: 75,
        modelAnswer:
          "Vì biên dưới của vòng lặp trong `j` phụ thuộc trực tiếp vào `i` (`j = i + 1`), việc kiểm tra 4 mốc biên của `i` giúp phát hiện sớm lỗi off-by-one (`<` vs `<=`): (1) `i = 0` (ngoài biên dưới): vòng lặp ngoài không chạy, `j` không xác định; (2) `i = 1` (biên dưới): vòng lặp ngoài bắt đầu chạy, vòng lặp `j` chạy tối đa 9 lần từ `j = 2` đến `j = 10`; (3) `i = 9` (cận biên trên `Max − 1`): vòng lặp `j` chạy đúng 1 lần duy nhất tại `j = 10`; (4) `i = 10` (biên trên `Max`): biểu thức `j = 11 <= 10` sai ngay từ đầu nên vòng lặp `j` không chạy lần nào.",
        rubricPoints: [
          {
            label: "Phân tích đúng mốc i = 0 (không chạy) và i = 1 (j chạy từ 2 đến 10)",
            keywords: ["i = 0", "i = 1", "j = 2", "10", "không chạy"],
          },
          {
            label: "Phân tích đúng mốc i = 9 (j chạy đúng 1 lần với j = 10)",
            keywords: ["i = 9", "1 lần", "j = 10"],
          },
          {
            label: "Phân tích đúng mốc i = 10 (11 <= 10 sai nên j không chạy lần nào)",
            keywords: ["i = 10", "11", "không chạy", "sai"],
          },
        ],
      },
    ],
  },

  "4.5": {
    firstEssayTopic: "Ý chính 3: So sánh 2 phương pháp Debug (Loại trừ vs Theo vết)",
    extraQuizzes: [
      {
        id: "q-4-5-5",
        question:
          "Trong Kiểm thử tích hợp từ trên xuống (Top-down Integration — Slide 259), vai trò của module chính (tầng trên cùng) là gì và ta cần tạo nhiều thành phần giả lập nào?",
        options: [
          "Module chính làm Driver; cần tạo nhiều Stub cho các module cấp dưới rồi thay thế dần",
          "Module chính làm Stub; cần tạo nhiều Driver cho các module cấp dưới",
          "Không cần cả Driver lẫn Stub",
          "Chỉ dùng cho các phần mềm không có giao diện",
        ],
        correctIndex: 0,
        explanation:
          "Slide 259: Trong tích hợp từ trên xuống, module chính đóng vai trò Driver và ta thay thế dần các Stub cấp dưới theo chiều sâu hoặc chiều ngang.",
      },
      {
        id: "q-4-5-6",
        question:
          "Chiến lược Kiểm thử tích hợp 'Sandwich' (Slide 261) hoạt động theo cơ chế nào?",
        options: [
          "Chỉ kiểm thử duy nhất các module ở tầng giữa",
          "Kết hợp cả Top-down (từ tầng trên xuống) và Bottom-up (từ tầng dưới lên) gặp nhau ở tầng giữa",
          "Gộp toàn bộ module cùng một lúc không cần thứ tự",
          "Chỉ chạy kiểm thử sau khi khách hàng đã triển khai thực tế",
        ],
        correctIndex: 1,
        explanation:
          "Slide 261: Tích hợp Sandwich kết hợp Top-down từ tầng trên và Bottom-up từ tầng dưới gặp nhau ở tầng giữa, giúp cân bằng chi phí Driver và Stub cho hệ thống lớn.",
      },
      {
        id: "q-4-5-7",
        question:
          "Phát biểu nào phân biệt đúng mục đích giữa Kiểm thử (Testing) và Gỡ lỗi (Debugging) ở Slide 268?",
        options: [
          "Kiểm thử nhằm tự động sửa lỗi; Gỡ lỗi nhằm viết tài liệu đặc tả",
          "Kiểm thử nhằm PHÁT HIỆN sự tồn tại của lỗi; Gỡ lỗi diễn ra sau kiểm thử nhằm TÌM NGUYÊN NHÂN và LOẠI BỎ lỗi",
          "Hai hoạt động này hoàn toàn giống nhau và chỉ do Tester thực hiện",
          "Gỡ lỗi luôn được thực hiện trước khi biên dịch chương trình",
        ],
        correctIndex: 1,
        explanation:
          "Slide 268: Kiểm thử nhằm phát hiện lỗi; Gỡ lỗi (Debug) diễn ra như kết quả sau kiểm thử nhằm tìm nguyên nhân gốc rễ và loại bỏ lỗi đó.",
      },
    ],
    extraEssays: [
      {
        id: "e-4-5-2",
        topic: "Ý chính 1: So sánh 4 chiến lược Kiểm thử tích hợp",
        question:
          "So sánh 4 chiến lược Kiểm thử tích hợp: Top-down, Bottom-up, Sandwich và Big-bang (Slide 258–262) dựa trên cơ chế ghép module, nhu cầu viết Driver/Stub và ưu/nhược điểm chính của mỗi chiến lược.",
        hint: "Top-down (nhiều Stub, phát hiện sớm lỗi kiến trúc mức cao); Bottom-up (gom Cluster, nhiều Driver, tiết kiệm Stub); Sandwich (kết hợp hai đầu gặp ở giữa); Big-bang (ghép tất cả 1 lần, khó khoanh vùng lỗi).",
        minChars: 85,
        modelAnswer:
          "Bốn chiến lược kiểm thử tích hợp gồm: (1) Top-down: dùng module chính làm Driver, thay dần Stub con theo chiều sâu/ngang — ưu điểm phát hiện sớm lỗi thiết kế mức cao nhưng tốn công viết nhiều Stub; (2) Bottom-up: gom module thấp thành Cluster, dùng Driver kiểm thử rồi ghép dần lên trên — tiết kiệm chi phí tạo Stub nhưng khó nhìn thấy tổng thể sớm; (3) Sandwich: kết hợp Top-down ở tầng trên và Bottom-up ở tầng dưới gặp nhau ở tầng giữa — cân bằng chi phí Driver/Stub, phù hợp hệ thống lớn; (4) Big-bang: ghép toàn bộ module cùng một lúc — đơn giản bước đầu nhưng cực kỳ khó khoanh vùng nguyên nhân khi có lỗi.",
        rubricPoints: [
          {
            label: "Nêu đúng cơ chế và ưu/nhược Top-down (nhiều Stub, phát hiện sớm lỗi kiến trúc)",
            keywords: ["top-down", "trên xuống", "stub", "kiến trúc"],
          },
          {
            label: "Nêu đúng cơ chế và ưu/nhược Bottom-up (Cluster, dùng Driver, tiết kiệm Stub)",
            keywords: ["bottom-up", "dưới lên", "cluster", "driver", "tiết kiệm"],
          },
          {
            label: "Nêu đúng Sandwich (kết hợp hai chiều) và Big-bang (ghép 1 lần, khó khoanh vùng lỗi)",
            keywords: ["sandwich", "big-bang", "big bang", "tầng giữa", "khoanh vùng"],
          },
        ],
      },
      {
        id: "e-4-5-3",
        topic: "Ý chính 2: Kiểm thử Hệ thống & Chấp nhận (Alpha vs Beta)",
        question:
          "Trình bày điều kiện bắt đầu và trọng tâm của Kiểm thử hệ thống (System Testing), đồng thời so sánh Kiểm thử Alpha và Kiểm thử Beta theo 3 tiêu chí: Địa điểm/Môi trường, Dữ liệu sử dụng và Cách thức ghi nhận lỗi.",
        hint: "System Test: sau Unit & Integration và chốt đặc tả cuối, dùng hộp đen, bắt lỗi deadlock/bộ nhớ/giao tiếp ngoài. Alpha (nơi sản xuất, số liệu giả lập, dev quan sát trực tiếp) vs Beta (môi trường thực khách hàng, số liệu thực, khách hàng tự báo lỗi).",
        minChars: 80,
        modelAnswer:
          "Kiểm thử hệ thống (System Testing) được tester thực hiện bằng kỹ thuật hộp đen sau khi hoàn tất Unit Test, Integration Test và bản đặc tả yêu cầu đã chốt cuối cùng; trọng tâm là đánh giá toàn hệ thống tích hợp, đặc biệt phát hiện lỗi giao tiếp với phần mềm/phần cứng bên ngoài như tắc nghẽn (deadlock) hay chiếm dụng bộ nhớ. So sánh Alpha và Beta trong Kiểm thử chấp nhận: (1) Môi trường: Alpha chạy tại nơi sản xuất/môi trường phát triển, còn Beta chạy bên ngoài tại môi trường ứng dụng thực của khách hàng; (2) Dữ liệu: Alpha dùng số liệu giả lập, Beta dùng số liệu thực tế; (3) Ghi nhận lỗi: ở Alpha nhà phát triển trực tiếp quan sát người dùng và ghi lỗi, còn ở Beta khách hàng tự sử dụng và gửi báo cáo lỗi về cho nhà phát triển.",
        rubricPoints: [
          {
            label: "Nêu đúng đặc điểm System Testing (hộp đen, sau Unit/Integration, phát hiện deadlock/bộ nhớ)",
            keywords: ["hệ thống", "hộp đen", "deadlock", "tắc nghẽn", "bộ nhớ"],
          },
          {
            label: "So sánh đúng Alpha vs Beta về Môi trường & Dữ liệu (giả lập vs thực)",
            keywords: ["alpha", "beta", "giả lập", "thực", "môi trường"],
          },
          {
            label: "So sánh đúng cách ghi nhận lỗi (dev trực tiếp quan sát vs khách hàng tự gửi báo cáo)",
            keywords: ["quan sát", "báo cáo", "khách hàng", "phát triển"],
          },
        ],
      },
    ],
  },

  // ==================== CHƯƠNG 5 ====================
  "5.1": {
    firstEssayTopic: "Ý chính 2: Thực hành Phân lớp tương đương (EP) trên bài toán thực tế",
    extraQuizzes: [
      {
        id: "q-5-1-5",
        question:
          "Trong 3 nhóm phương pháp kiểm thử ở Slide 272–273, Kiểm thử Hộp đen (Functional) và Kiểm thử Hộp trắng (Structural) lần lượt trả lời cho hai câu hỏi nào?",
        options: [
          "Hộp đen: Phần mềm LÀM GÌ? — Hộp trắng: Phần mềm LÀM NHƯ THẾ NÀO?",
          "Hộp đen: Phần mềm viết bằng ngôn ngữ gì? — Hộp trắng: Khách hàng trả bao nhiêu tiền?",
          "Hộp đen: Phần mềm LÀM NHƯ THẾ NÀO? — Hộp trắng: Phần mềm LÀM GÌ?",
          "Cả hai chỉ kiểm tra kinh nghiệm cảm tính của kiểm thử viên",
        ],
        correctIndex: 0,
        explanation:
          "Slide 272–273: Functional (Hộp đen) tập trung phần mềm LÀM GÌ (không cần biết cấu trúc bên trong); Structural (Hộp trắng) tập trung phần mềm LÀM NHƯ THẾ NÀO.",
      },
      {
        id: "q-5-1-6",
        question:
          "Áp dụng Nguyên tắc 4 ('Điều kiện đặc biệt' — Slide 286) cho đặc tả 'Ký tự đầu tiên của mã sản phẩm phải là một chữ cái', ta chia được các lớp tương đương nào?",
        options: [
          "26 lớp hợp lệ cho 26 chữ cái và 10 lớp không hợp lệ cho 10 chữ số",
          "1 lớp hợp lệ (ký tự đầu là chữ cái) và 1 lớp không hợp lệ (ký tự đầu là số hoặc ký tự đặc biệt)",
          "Chỉ cần 1 lớp hợp lệ duy nhất",
          "Không thể áp dụng phân lớp tương đương cho điều kiện chuỗi ký tự",
        ],
        correctIndex: 1,
        explanation:
          "Slide 286 (Nguyên tắc 4): Với điều kiện phải đúng/sai (must be), ta xác định 1 lớp hợp lệ (thỏa điều kiện — là chữ cái) và 1 lớp không hợp lệ (không phải chữ cái).",
      },
    ],
    extraEssays: [
      {
        id: "e-5-1-2",
        topic: "Ý chính 1: Tổng quan Kiểm thử hộp đen & 4 nguyên tắc phân lớp tương đương",
        question:
          "Nêu 5 loại lỗi mà Kiểm thử hộp đen phát hiện được (Slide 276) và trình bày ngắn gọn 4 nguyên tắc xác định lớp tương đương (vùng giá trị, số lượng, tập hợp giá trị, điều kiện đặc biệt) kèm 1 ví dụ nhỏ.",
        hint: "5 loại lỗi: thiếu/sai chức năng, sai giao diện, sai cấu trúc/truy cập dữ liệu ngoài, sai thực thi chức năng, sai khởi đầu/kết thúc module.",
        minChars: 80,
        modelAnswer:
          "Kiểm thử hộp đen phát hiện 5 loại lỗi chính: (1) Chức năng thiếu hoặc không đúng đắn; (2) Sai về giao diện; (3) Sai trong cấu trúc hoặc truy cập dữ liệu ngoài; (4) Sai khi thực thi chức năng; (5) Sai khởi đầu hoặc kết thúc module. Bốn nguyên tắc xác định lớp tương đương (Slide 285–286): (1) Một vùng giá trị (VD `[0, 100]` → 1 lớp hợp lệ, 2 lớp không hợp lệ `<0` và `>100`); (2) Một số lượng giá trị (VD `1..6` người → 1 hợp lệ, 2 không hợp lệ `0` và `>6`); (3) Một tập hợp rời rạc (VD 5 loại xe → mỗi phần tử là 1 lớp hợp lệ + 1 lớp không hợp lệ ngoài tập); (4) Điều kiện đặc biệt (VD ký tự đầu là chữ → 1 lớp hợp lệ, 1 lớp không hợp lệ).",
        rubricPoints: [
          {
            label: "Nêu đúng ít nhất 4/5 loại lỗi kiểm thử hộp đen phát hiện được",
            keywords: ["chức năng", "giao diện", "dữ liệu", "khởi đầu", "kết thúc"],
          },
          {
            label: "Trình bày đủ 4 nguyên tắc phân lớp tương đương (vùng, số lượng, tập hợp, điều kiện đặc biệt)",
            keywords: ["vùng", "số lượng", "tập hợp", "điều kiện", "hợp lệ", "không hợp lệ"],
          },
        ],
      },
    ],
  },

  "5.2": {
    firstEssayTopic: "Ý chính 3: Thiết kế Standard BVA & Robustness cho bài toán 2 biến",
    extraQuizzes: [
      {
        id: "q-5-2-5",
        question:
          "Theo quy tắc phân tích giá trị biên cho điều kiện XUẤT (Output — Slide 299) với đặc tả 'Màn hình hiển thị nhiều nhất 4 tin tức cùng lúc', các giá trị số lượng tin cần kiểm thử là gì?",
        options: [
          "Chỉ cần kiểm thử 2 tin",
          "0, 1, 4 tin (hợp lệ) và 5 tin (không hợp lệ)",
          "4, 8, 12 tin",
          "-5, 0, 100 tin",
        ],
        correctIndex: 1,
        explanation:
          "Slide 299: Khi đặc tả quy định đầu ra 'nhiều nhất 4 tin', ta kiểm thử biên xuất 0, 1, 4 (hợp lệ) và 5 (vượt biên không hợp lệ).",
      },
      {
        id: "q-5-2-6",
        question:
          "Trong bài toán Hàm kiểm tra tam giác (1 ≤ a, b, c ≤ 200) áp dụng Standard BVA (13 test cases — Slide 301), kết quả đầu ra nào sau đây KHÔNG hề xuất hiện trong 13 ca kiểm thử chuẩn đó?",
        options: [
          "Equilateral (Tam giác đều)",
          "Isosceles (Tam giác cân)",
          "Not a Triangle (Không phải tam giác)",
          "Scalene (Tam giác thường có 3 cạnh đôi một khác nhau)",
        ],
        correctIndex: 3,
        explanation:
          "Slide 301: Vì Standard BVA luôn giữ n−1 = 2 cạnh bằng nhau ở giá trị Nom = 100, nên 13 test cases chỉ tạo ra Tam giác đều (100,100,100), Tam giác cân (9 ca) và Không phải tam giác (3 ca) — không có ca nào là Tam giác thường (Scalene)!",
      },
      {
        id: "q-5-2-7",
        question:
          "Theo Slide 291, điều kiện quan trọng để áp dụng Phân tích giá trị biên (BVA) hiệu quả là gì?",
        options: [
          "Các biến đầu vào phải độc lập nhau và có miền giá trị hữu hạn",
          "Chương trình bắt buộc phải có ít nhất 10 vòng lặp lồng nhau",
          "Phải có mã nguồn chi tiết mới thiết kế được BVA",
          "Các biến đầu vào phải là chuỗi văn bản tự do không giới hạn độ dài",
        ],
        correctIndex: 0,
        explanation:
          "Slide 291: BVA phát huy hiệu quả cao nhất khi hàm có các biến đầu vào độc lập và có miền giá trị hữu hạn [Min, Max].",
      },
    ],
    extraEssays: [
      {
        id: "e-5-2-2",
        topic: "Ý chính 1: So sánh 4 dạng BVA (4n+1, 6n+1, 5ⁿ, 7ⁿ) & đánh đổi chi phí",
        question:
          "So sánh 4 biến thể của kỹ thuật Phân tích giá trị biên: Standard BVA, Robustness Testing, Worst-case Testing và Robust Worst-case Testing về công thức số ca kiểm thử và giả thuyết lỗi. Với bài toán có n = 5 biến, vì sao ít khi dùng Robust Worst-case?",
        hint: "4n+1 vs 6n+1 (giả thuyết lỗi đơn — mỗi lần chỉ 1 biến sai biên); 5^n vs 7^n (loại bỏ giả thuyết lỗi đơn — nhiều biến cùng lúc ở biên). Với n=5: 7^5 = 16.807 ca quá lớn!",
        minChars: 80,
        modelAnswer:
          "Bốn dạng BVA gồm: (1) Standard BVA (`4n + 1`): chọn 5 giá trị hợp lệ `{Min, Min+, Nom, Max−, Max}`, giữ `n−1` biến ở `Nom` (giả thuyết lỗi đơn); (2) Robustness (`6n + 1`): thêm 2 giá trị ngoại lệ `{Min−, Max+}` để kiểm thử xử lý ngoại lệ; (3) Worst-case (`5ⁿ`): bỏ giả thuyết lỗi đơn, lấy tích Descartes 5 giá trị hợp lệ giữa mọi biến; (4) Robust Worst-case (`7ⁿ`): tích Descartes toàn bộ 7 giá trị cả trong lẫn ngoài biên. Với `n = 5` biến, Standard BVA chỉ cần `21` ca và Robustness cần `31` ca, trong khi Robust Worst-case bùng nổ lên tới `7⁵ = 16.807` ca — tốn kém quá lớn so với nguồn lực kiểm thử.",
        rubricPoints: [
          {
            label: "Nêu đúng đủ 4 công thức: 4n+1, 6n+1, 5^n, 7^n",
            keywords: ["4n+1", "4n + 1", "6n+1", "6n + 1", "5^n", "5ⁿ", "7^n", "7ⁿ"],
          },
          {
            label: "Phân biệt đúng Standard/Robustness (thêm Min-, Max+) với Worst-case (tổ hợp đồng thời)",
            keywords: ["min-", "max+", "ngoại lệ", "tổ hợp", "đồng thời", "đơn"],
          },
          {
            label: "Tính/chỉ ra sự bùng nổ khi n = 5 (7^5 = 16.807 ca)",
            keywords: ["16.807", "16807", "bùng nổ", "quá lớn", "chi phí"],
          },
        ],
      },
      {
        id: "e-5-2-3",
        topic: "Ý chính 2: Quy tắc chọn biên đầu vào, đầu ra & danh sách có thứ tự",
        question:
          "Ngoài biên của miền giá trị đầu vào, Slide 299 còn nhắc cần chú ý phân tích giá trị biên cho hai đối tượng nào khác? Hãy cho ví dụ cụ thể bộ giá trị biên cho mỗi đối tượng đó.",
        hint: "(1) Điều kiện xuất / đầu ra (VD hiển thị tối đa 4 tin → test 0, 1, 4 và 5); (2) Cấu trúc dữ liệu / danh sách có thứ tự (tập trung phần tử đầu tiên và cuối cùng, danh sách rỗng hoặc 1 phần tử).",
        minChars: 70,
        modelAnswer:
          "Ngoài miền giá trị đầu vào, Slide 299 nhấn mạnh còn phải kiểm thử biên cho: (1) Điều kiện xuất (Output): kiểm tra giới hạn số lượng hoặc phạm vi kết quả đầu ra — ví dụ yêu cầu 'hiển thị nhiều nhất 4 tin tức' thì thiết kế dữ liệu để kiểm tra đầu ra 0 tin, 1 tin, 4 tin (hợp lệ) và thử tình huống có 5 tin (ngoài biên để xem có bị tràn hoặc cắt đúng 4 tin không); (2) Danh sách / tập hợp có thứ tự: tập trung kiểm tra phần tử đầu tiên (chỉ số 0) và phần tử cuối cùng (chỉ số n−1), cũng như trường hợp danh sách rỗng hoặc chỉ có 1 phần tử.",
        rubricPoints: [
          {
            label: "Nêu đúng đối tượng 1: Điều kiện xuất (Output) kèm ví dụ cụ thể",
            keywords: ["xuất", "output", "đầu ra", "4 tin", "0", "5"],
          },
          {
            label: "Nêu đúng đối tượng 2: Danh sách có thứ tự (phần tử đầu tiên & cuối cùng)",
            keywords: ["danh sách", "thứ tự", "đầu tiên", "cuối cùng"],
          },
        ],
      },
    ],
  },

  "5.3": {
    firstEssayTopic: "Ý chính 2: Thực hành lập Bảng quyết định rút gọn cho bài toán nghiệp vụ",
    extraQuizzes: [
      {
        id: "q-5-3-4",
        question:
          "Trong cấu trúc ma trận Bảng quyết định (Slide 304–305), phần trên và phần dưới của bảng lần lượt biểu diễn nội dung gì?",
        options: [
          "Phần trên: Các hành động/kết quả; Phần dưới: Các nguyên nhân/điều kiện",
          "Phần trên: Các nguyên nhân/điều kiện (Causes = Conditions); Phần dưới: Các hành động/kết quả kỳ vọng (Effects = Actions)",
          "Phần trên: Danh sách lập trình viên; Phần dưới: Lịch biểu kiểm thử",
          "Phần trên: Mã nguồn C; Phần dưới: Biểu đồ dòng điều khiển",
        ],
        correctIndex: 1,
        explanation:
          "Slide 304–305: Ma trận Cause–Effect đặt Causes (Conditions) ở phần trên và Effects (Actions / Expected Results) ở phần dưới; mỗi cột (Rule) sinh ra 1 ca kiểm thử.",
      },
      {
        id: "q-5-3-5",
        question:
          "Trong Ví dụ 1 Học bổng Honda (Slide 307–308), một sinh viên KHÔNG phải cán bộ lớp (N) nhưng LÀ sinh viên giỏi (Y) sẽ nhận mức học bổng kỳ vọng bao nhiêu?",
        options: ["0$", "300$", "400$", "600$"],
        correctIndex: 2,
        explanation:
          "Slide 308 (Luật 3): Cán bộ lớp = N, Sinh viên giỏi = Y → Học bổng = 400$ (Cả 2 = 600$, chỉ Cán bộ lớp = 300$, không đạt = 0$).",
      },
    ],
    extraEssays: [
      {
        id: "e-5-3-2",
        topic: "Ý chính 1: 6 bước xây dựng Bảng quyết định & Kỹ thuật rút gọn cột",
        question:
          "Trình bày 6 bước tạo Bảng quyết định (Slide 306) và giải thích cách rút gọn bảng ở Bước 4 bằng ký hiệu không quan tâm (`—`) hoặc loại bỏ tổ hợp loại trừ nhau (minh họa bằng ví dụ Vé bảo tàng ở Slide 309–311).",
        hint: "6 bước: liệt kê nguyên nhân → tính tổng tổ hợp → điền cột → rút gọn dư thừa/vô lý → kiểm tra bao phủ → điền kết quả. Ví dụ bảo tàng: 3 nhóm tuổi loại trừ lẫn nhau nên từ 16 rút gọn còn 6 luật.",
        minChars: 75,
        modelAnswer:
          "Sáu bước xây dựng Bảng quyết định gồm: (1) Liệt kê tất cả các nguyên nhân/điều kiện; (2) Tính tổng số tổ hợp có thể (`2ⁿ` với n điều kiện nhị phân); (3) Điền toàn bộ các cột tổ hợp; (4) Rút bớt các cột dư thừa (gộp bằng ký hiệu `—` khi một điều kiện không làm đổi hành động) và loại bỏ các cột vô lý; (5) Kiểm tra độ bao phủ mọi trường hợp hợp lệ; (6) Bổ sung các kết quả/hành động (Effects) tương ứng cho từng cột. Ví dụ Vé bảo tàng có 3 điều kiện tuổi (`<5`, `5–65`, `>65`) và 1 điều kiện giới tính: nếu liệt kê thô sẽ có `2⁴ = 16` cột, nhưng vì 3 khoảng tuổi loại trừ lẫn nhau nên ta loại bỏ các cột vô lý (như vừa `<5` vừa `>65`) để rút gọn còn đúng `3 × 2 = 6` luật sạch sẽ.",
        rubricPoints: [
          {
            label: "Nêu đúng trình tự 6 bước lập Bảng quyết định",
            keywords: ["nguyên nhân", "tổ hợp", "điền", "rút", "bao phủ", "kết quả"],
          },
          {
            label: "Giải thích đúng cơ chế rút gọn (dư thừa/vô lý/loại trừ) và minh họa ví dụ Vé bảo tàng (16 → 6)",
            keywords: ["loại trừ", "vô lý", "bảo tàng", "6", "16", "tuổi"],
          },
        ],
      },
    ],
  },

  "5.4": {
    firstEssayTopic: "Ý chính 2: Phân biệt Phủ cấp 1 vs Phủ cấp 3 & 5 đường chạy vé máy bay",
    extraQuizzes: [
      {
        id: "q-5-4-4",
        question:
          "Trong lược đồ 6 trạng thái Đặt mua vé máy bay (Slide 313), khi người dùng nhập xong thông tin khách hàng (`giveInfo`) và hệ thống chuyển sang trạng thái `Made`, hành động tự động nào được kích hoạt kèm theo?",
        options: [
          "Tự động in vé máy bay ngay lập tức",
          "Khởi động bộ đếm thời gian giữ chỗ `startPayTimer` (timer T0)",
          "Hoàn tiền (Refund) vào tài khoản khách hàng",
          "Đánh dấu vé đã sử dụng (Used)",
        ],
        correctIndex: 1,
        explanation:
          "Slide 313: Ngay khi vào trạng thái `Made` (sau `giveInfo`), hệ thống thực hiện hành động `startPayTimer` để khởi động timer T0 đếm hạn thanh toán.",
      },
      {
        id: "q-5-4-5",
        question:
          "Sự khác biệt giữa 'Phủ cấp 2' và 'Phủ cấp 4' trong kiểm thử chuyển dịch trạng thái (Slide 315–316) là gì?",
        options: [
          "Phủ cấp 2 yêu cầu mỗi SỰ KIỆN (chuyển tiếp) xảy ra ít nhất 1 lần; Phủ cấp 4 yêu cầu mỗi PATH CHUYỂN TUYẾN TÍNH xảy ra ít nhất 1 lần",
          "Phủ cấp 2 chỉ kiểm tra trạng thái cuối; Phủ cấp 4 không cần test sự kiện",
          "Phủ cấp 2 và Phủ cấp 4 hoàn toàn giống nhau",
          "Phủ cấp 4 chỉ áp dụng khi không có trạng thái kết thúc",
        ],
        correctIndex: 0,
        explanation:
          "Slide 315–316: Phủ cấp 1 = phủ trạng thái; Phủ cấp 2 = phủ sự kiện/chuyển tiếp; Phủ cấp 3 = phủ tất cả path từ đầu đến cuối; Phủ cấp 4 = phủ mỗi path chuyển tuyến tính.",
      },
    ],
    extraEssays: [
      {
        id: "e-5-4-2",
        topic: "Ý chính 1: Bản chất hệ thống có 'trí nhớ' & Kiểm thử chuyển trạng thái bất hợp lệ",
        question:
          "Khi nào nên áp dụng kỹ thuật Kiểm thử chuyển dịch trạng thái (State Transition Testing)? Ngoài các đường chuyển hợp lệ trong lược đồ Vé máy bay (Slide 313), hãy nêu 2 ví dụ về 'chuyển dịch không hợp lệ (invalid transition)' cần kiểm thử để bảo vệ nghiệp vụ.",
        hint: "Dùng khi hệ thống phải nhớ trạng thái trước đó và phụ thuộc trình tự sự kiện. Chuyển đổi bất hợp lệ VD: đang ở `Made` (chưa trả tiền) nhưng gửi lệnh `print/Ticket` (in vé) hoặc `giveTicket` (dùng vé), hoặc đang ở `Cancelled` lại gọi `payMoney`.",
        minChars: 75,
        modelAnswer:
          "Kỹ thuật Kiểm thử chuyển dịch trạng thái được dùng khi hành vi của hệ thống phụ thuộc vào 'trí nhớ' trạng thái trước đó và cần kiểm soát chặt chẽ trình tự sự kiện hợp lệ/không hợp lệ. Ngoài việc kiểm thử các nhánh hợp lệ, tester bắt buộc phải kiểm thử các chuyển dịch không hợp lệ để đảm bảo hệ thống chặn đúng; ví dụ trên module Vé máy bay: (1) Ở trạng thái `Made` (chưa thanh toán) thử kích hoạt sự kiện `print/Ticket` (in vé) hoặc `giveTicket` (sử dụng vé) → hệ thống phải từ chối; (2) Ở trạng thái `Cancelled (NonPay)` hoặc `Used` thử gửi lại lệnh `payMoney` hoặc `cancel/Refund` → hệ thống phải báo lỗi, không cho hoàn tiền trùng lặp.",
        rubricPoints: [
          {
            label: "Nêu đúng bối cảnh áp dụng (hệ thống nhớ trạng thái trước, kiểm soát trình tự sự kiện)",
            keywords: ["trí nhớ", "trạng thái trước", "trình tự", "sự kiện"],
          },
          {
            label: "Đưa ra ít nhất 2 ví dụ chuyển dịch không hợp lệ chính xác trên module Vé máy bay",
            keywords: ["made", "cancelled", "used", "print", "refund", "từ chối", "không hợp lệ"],
          },
        ],
      },
    ],
  },

  "5.5": {
    firstEssayTopic: "Ý chính 2: Thiết kế bộ Test Pairwise thực chiến (ma trận 3×2×2)",
    extraQuizzes: [
      {
        id: "q-5-5-4",
        question:
          "Trong ví dụ Tab View Preferences của PowerPoint (Slide 318–320), kỹ thuật Pairwise Testing đã rút gọn từ 384 tổ hợp vét cạn xuống còn bao nhiêu test cases mà vẫn phủ 100% các cặp?",
        options: ["7 test cases", "13 test cases", "48 test cases", "192 test cases"],
        correctIndex: 1,
        explanation:
          "Slide 319–320: Với 7 thuộc tính (2×4×3×2×2×2×2 = 384 tổ hợp), Pairwise Testing chỉ cần đúng 13 test cases là phủ đủ 100% mọi cặp giá trị.",
      },
      {
        id: "q-5-5-5",
        question:
          "Đâu là trình tự ĐÚNG của 3 bước thực hiện Kiểm thử theo cặp (Pairwise Testing — Slide 317)?",
        options: [
          "Viết code → Tính Cyclomatic → Chạy Unit Test",
          "Lựa chọn tham số & tập giá trị → Lấy tất cả tổ hợp từng cặp giữa 2 tham số bất kỳ → Xây dựng bộ test case tối giản phủ 100% các cặp đó",
          "Liệt kê mọi tổ hợp toàn phần → Xóa ngẫu nhiên 50% số dòng → Chạy kiểm thử",
          "Chỉ chọn 1 tham số đầu tiên → Thử giá trị biên → Kết thúc",
        ],
        correctIndex: 1,
        explanation:
          "Slide 317: 3 bước Pairwise gồm (1) Chọn tham số và tập giá trị; (2) Lấy tất cả tổ hợp cặp giữa 2 tham số bất kỳ; (3) Xây dựng bộ test tối giản phủ 100% các cặp.",
      },
    ],
    extraEssays: [
      {
        id: "e-5-5-2",
        topic: "Ý chính 1: Giả thuyết lỗi tổ hợp & Hiệu quả rút gọn của Pairwise Testing",
        question:
          "Giải thích cơ sở thực nghiệm giúp Pairwise Testing đạt hiệu quả phát hiện lỗi cao dù cắt giảm cực mạnh số lượng ca kiểm thử (như ví dụ PowerPoint từ 384 xuống 13 test cases). Nêu 1 hạn chế cần lưu ý của Pairwise Testing.",
        hint: "Thực tế hầu hết lỗi sinh ra từ 1 tham số hoặc sự tương tác giữa cặp 2 tham số; mỗi test case với k thuộc tính đồng thời phủ C(k,2) cặp. Hạn chế: có thể bỏ sót lỗi hiếm chỉ xảy ra khi tổ hợp đặc thù ≥ 3 tham số cùng lúc.",
        minChars: 75,
        modelAnswer:
          "Cơ sở thực nghiệm của Pairwise Testing là phần lớn lỗi phần mềm thực tế phát sinh từ 1 tham số đơn lẻ hoặc tương tác giữa cặp 2 tham số đầu vào. Khi một màn hình có nhiều cấu hình (như PowerPoint có 7 thuộc tính với 384 tổ hợp toàn phần), mỗi test case đơn lẻ đã đồng thời phủ cùng lúc `C(7, 2) = 21` cặp giá trị, nên chỉ cần 13 test cases được sắp xếp tối ưu là đã phủ 100% mọi cặp có thể. Tuy nhiên, hạn chế cần lưu ý của Pairwise là nếu có một lỗi hiếm chỉ kích hoạt khi đồng thời 3 hoặc nhiều hơn tham số rơi vào một tổ hợp rất cụ thể (3-way interaction), bộ test Pairwise thuần túy có thể bỏ sót nên vẫn cần bổ sung thêm các ca rủi ro cao theo nghiệp vụ.",
        rubricPoints: [
          {
            label: "Nêu đúng giả thuyết cốt lõi (hầu hết lỗi do 1 hoặc cặp 2 tham số gây ra)",
            keywords: ["cặp", "2 tham số", "tương tác", "hầu hết"],
          },
          {
            label: "Giải thích được cơ chế rút gọn (mỗi TC phủ C(k,2) cặp — VD 21 cặp, 384 → 13)",
            keywords: ["384", "13", "21", "c(7,2)", "phủ"],
          },
          {
            label: "Chỉ ra hạn chế của Pairwise (lỗi tương tác từ 3 tham số trở lên)",
            keywords: ["3 tham số", "nhiều hơn", "bỏ sót", "hạn chế"],
          },
        ],
      },
    ],
  },

  // ==================== CHƯƠNG 6 ====================
  "6.1": {
    firstEssayTopic: "Ý chính 2: So sánh Phủ lệnh (Cấp 1) vs Phủ nhánh (Cấp 2)",
    extraQuizzes: [
      {
        id: "q-6-1-5",
        question:
          "Hai nhánh phương pháp chính của Kiểm thử hộp trắng (White-Box Testing — Slide 322–324) là gì?",
        options: [
          "Phân lớp tương đương và Giá trị biên",
          "Kiểm thử luồng điều khiển (Control flow testing) và Kiểm thử luồng dữ liệu (Data flow testing)",
          "Kiểm thử Alpha và Kiểm thử Beta",
          "Kiểm thử tải (Load) và Kiểm thử bảo mật (Security)",
        ],
        correctIndex: 1,
        explanation:
          "Slide 322–324: Hai nhánh chính của Kiểm thử hộp trắng là Kiểm thử luồng điều khiển (Control flow) và Kiểm thử luồng dữ liệu (Data flow).",
      },
      {
        id: "q-6-1-6",
        question:
          "Trong 5 cấp độ phủ kiểm thử (Slide 331–334), 'Phủ cấp 4 (Branch & Subcondition Coverage)' yêu cầu điều gì?",
        options: [
          "Chỉ cần mỗi dòng lệnh chạy ít nhất 1 lần",
          "Mỗi điều kiện con đều nhận cả TRUE và FALSE ít nhất 1 lần VÀ điểm quyết định tổng cũng phải chạy cả 2 nhánh TRUE và FALSE",
          "Chỉ cần thử đường chạy ngắn nhất của hàm",
          "Để người dùng tự phát hiện lỗi trong quá trình sử dụng",
        ],
        correctIndex: 1,
        explanation:
          "Slide 334: Phủ cấp 4 kết hợp chặt chẽ Phủ cấp 2 và Phủ cấp 3 — mọi điều kiện con đều thử cả TRUE/FALSE và nhánh quyết định tổng cũng thử đủ cả TRUE/FALSE.",
      },
    ],
    extraEssays: [
      {
        id: "e-6-1-2",
        topic: "Ý chính 1: Bùng nổ đường đi, Điểm mù hộp trắng & Phủ cấp 3 vs Cấp 4",
        question:
          "Giải thích 2 trở ngại lớn nhất của Kiểm thử hộp trắng (bùng nổ đường thi hành và điểm mù viết thiếu chức năng — Slide 328–329). Đồng thời cho 1 ví dụ ngắn giải thích vì sao Phủ điều kiện con (Cấp 3) chưa chắc đảm bảo Phủ nhánh (Cấp 2).",
        hint: "32 if-else → 2³² đường; thiếu nhánh `a < 0` hộp trắng không biết. Với `if (A || B)`: TC1(A=T, B=F) → tổng TRUE; TC2(A=F, B=T) → tổng TRUE ⇒ A và B đều đủ T/F (100% Cấp 3) nhưng nhánh FALSE tổng chưa chạy (50% Cấp 2)!",
        minChars: 80,
        modelAnswer:
          "Hai trở ngại lớn của Kiểm thử hộp trắng là: (1) Bùng nổ tổ hợp đường thi hành — ví dụ 32 lệnh `if-else` nối tiếp tạo ra `2³² ≈ 4 tỷ` đường đi nên không thể kiểm thử vét cạn mọi đường; (2) Điểm mù thiếu chức năng — vì thiết kế test dựa trên mã nguồn hiện có, nếu lập trình viên quên viết hẳn một nhánh xử lý theo đặc tả (VD thiếu `if (a < 0)`) thì hộp trắng không phát hiện được (phải kết hợp hộp đen). Về Phủ cấp 3 vs Cấp 2: xét `if (A || B)`, hai test case `(A=True, B=False)` và `(A=False, B=True)` đều làm điều kiện tổng bằng TRUE; như vậy cả `A` lẫn `B` đều nhận đủ TRUE/FALSE (đạt 100% Phủ cấp 3) nhưng nhánh FALSE tổng chưa bao giờ chạy (không đạt Phủ cấp 2) — do đó cần Phủ cấp 4.",
        rubricPoints: [
          {
            label: "Nêu đúng 2 trở ngại: bùng nổ đường thi hành (2^32 / 1000^3) và điểm mù viết thiếu nhánh",
            keywords: ["bùng nổ", "2^32", "2³²", "thiếu", "đặc tả"],
          },
          {
            label: "Chứng minh được Phủ cấp 3 (điều kiện con) chưa chắc đảm bảo Phủ cấp 2 (nhánh tổng)",
            keywords: ["cấp 3", "cấp 2", "||", "&&", "true", "false", "nhánh"],
          },
        ],
      },
    ],
  },

  "6.2": {
    firstEssayTopic: "Ý chính 2: Tính V(G), tìm tập đường độc lập & chọn dữ liệu test",
    extraQuizzes: [
      {
        id: "q-6-2-5",
        question:
          "Trong đồ thị dòng phẳng (Flow Graph), ngoài 2 công thức `V(G) = E − N + 2` và `V(G) = P + 1`, công thức thứ 3 để tính Độ phức tạp Cyclomatic `V(G)` là gì?",
        options: [
          "V(G) = E + N",
          "V(G) = Số miền phẳng của đồ thị (tính cả miền bao ngoài)",
          "V(G) = Tổng số dòng lệnh chia 2",
          "V(G) = Số lượng biến đầu vào của hàm",
        ],
        correctIndex: 1,
        explanation:
          "Slide 341–344: Cả 3 công thức đều cho cùng một kết quả: V(G) = E − N + 2 = P + 1 = Số miền phẳng (bao gồm cả miền bao bên ngoài).",
      },
      {
        id: "q-6-2-6",
        question:
          "Trong 5 bước xác định tập C đường thi hành tuyến tính độc lập (Slide 336), điều kiện để một đường mới được coi là độc lập tuyến tính với các đường đã chọn trước đó là gì?",
        options: [
          "Đường mới phải đi qua tất cả các nút ít nhất 2 lần",
          "Đường mới phải chứa ít nhất 1 cạnh (hoặc câu lệnh) mới chưa từng xuất hiện ở các đường trước đó",
          "Đường mới phải có độ dài ngắn hơn đường cơ bản",
          "Đường mới không được đi qua nút kết thúc",
        ],
        correctIndex: 1,
        explanation:
          "Slide 336 & 346: Một đường thi hành độc lập mới phải chứa ít nhất một cung/cạnh hoặc câu lệnh mới chưa xuất hiện trong các đường đã chọn trước đó.",
      },
      {
        id: "q-6-2-7",
        question:
          "Trong ví dụ `WHILE NOT EOF LOOP` ở Slide 352–353 (`V(G) = 4`), bộ dữ liệu đầu vào nào kích hoạt đường chạy ngắn nhất `Path 1: 1, 9`?",
        options: [
          "File có 1 bản ghi với field1 = 0, field2 = 2",
          "File có 1 bản ghi với field1 = 3, field2 = 0",
          "File rỗng (EOF ngay từ đầu, bỏ qua thân vòng lặp)",
          "File có 100 bản ghi với field1 = 3, field2 = 6",
        ],
        correctIndex: 2,
        explanation:
          "Slide 353: Path 1 (`1, 9`) đi thẳng từ điều kiện `WHILE NOT EOF` sang `Print Counter`, tương ứng dữ liệu đầu vào là File rỗng.",
      },
    ],
    extraEssays: [
      {
        id: "e-6-2-2",
        topic: "Ý chính 1: 3 công thức tính V(G) & Tách điều kiện ghép trong CFG",
        question:
          "Trình bày 3 công thức tính Độ phức tạp Cyclomatic `V(G)` và giải thích cách xử lý các câu lệnh có điều kiện ghép (`&&`, `||`) như `while (a != -999 && tcnt < 100)` khi vẽ Đồ thị dòng (CFG) để không tính sai `V(G)`.",
        hint: "3 công thức: E−N+2, P+1, Số miền phẳng (kể cả miền ngoài). Với điều kiện ghép `A && B` hoặc `A || B`, phải tách thành 2 nút quyết định nhị phân riêng biệt (như hàm `average` Slide 350–351 có P = 5 → V(G) = 6).",
        minChars: 75,
        modelAnswer:
          "Ba công thức tính Độ phức tạp Cyclomatic `V(G)` gồm: (1) `V(G) = E − N + 2` (với `E` là số cung, `N` là số nút); (2) `V(G) = P + 1` (với `P` là số nút quyết định nhị phân); (3) `V(G) =` Số miền phẳng được chia bởi đồ thị dòng (tính cả 1 miền vô hạn bao bên ngoài). Khi gặp câu lệnh chứa điều kiện ghép dùng toán tử logic `&&` hoặc `||` (như `while (a != -999 && tcnt < 100)`), ta KHÔNG gộp thành 1 nút mà bắt buộc phải tách mỗi điều kiện đơn thành một nút quyết định nhị phân riêng biệt trên CFG (tức góp 2 vào `P`); nếu gộp chung sẽ làm tính thiếu `V(G)` và bỏ sót nhánh ngắn mạch.",
        rubricPoints: [
          {
            label: "Viết đúng đủ 3 công thức V(G) (E−N+2, P+1, số miền phẳng)",
            keywords: ["e - n + 2", "e − n + 2", "p + 1", "miền", "ngoài"],
          },
          {
            label: "Giải thích đúng quy tắc tách điều kiện ghép && / || thành từng nút nhị phân riêng",
            keywords: ["tách", "điều kiện ghép", "&&", "||", "nhị phân", "riêng"],
          },
        ],
      },
      {
        id: "e-6-2-3",
        topic: "Ý chính 3: Ngưỡng V(G) > 10, 5 bước tìm đường cơ sở & Khoanh vùng lỗi",
        question:
          "Nêu ý nghĩa kỹ nghệ của ngưỡng khuyến nghị `V(G) > 10` (Slide 335), tóm tắt 5 bước tìm tập `C` đường thi hành độc lập và giải thích lợi ích 'khoanh vùng lỗi' của phương pháp đường cơ sở (Slide 353).",
        hint: "V(G) > 10 → module quá phức tạp, khó hiểu/khó test, xác suất lỗi cao → nên tách nhỏ. 5 bước: chọn đường cơ bản → lần lượt đảo cung xuất từng nút quyết định. Khoanh vùng: mỗi test case gắn 1 path cụ thể → fail biết ngay lỗi ở cụm lệnh nào.",
        minChars: 80,
        modelAnswer:
          "Theo khuyến nghị ở Slide 335, nếu một module có `V(G) > 10` thì cấu trúc rẽ nhánh quá phức tạp, đòi hỏi quá nhiều đường kiểm thử, khó đọc hiểu và xác suất chứa lỗi rất cao → cần tái cấu trúc tách thành các module nhỏ hơn. Quy trình 5 bước tìm tập `C = V(G)` đường độc lập: chọn 1 đường cơ bản phổ biến từ đầu đến cuối, sau đó lần lượt đảo cung xuất của nút quyết định thứ nhất, thứ hai... trên đường cơ bản (giữ tối đa phần còn lại), rồi dùng các đường mới tìm được làm cơ sở để đảo các nút mới gặp cho tới khi đủ `C` đường. Lợi ích khoanh vùng lỗi (Slide 353): tuy hộp trắng thuần túy không tự biết Expected Output nghiệp vụ, nhưng vì mỗi Test Case gắn chặt với một đường đi cụ thể nên khi một đường bị lỗi (VD đường `1–9`), kỹ sư khoanh vùng được ngay lỗi nằm ở câu lệnh 1 hoặc 9.",
        rubricPoints: [
          {
            label: "Giải thích đúng ý nghĩa ngưỡng V(G) > 10 (tách nhỏ module để giảm xác suất lỗi)",
            keywords: ["10", "tách", "chia", "nhỏ", "xác suất lỗi", "phức tạp"],
          },
          {
            label: "Tóm tắt đúng nguyên lý đảo cung xuất trong 5 bước tìm C đường độc lập",
            keywords: ["đường cơ bản", "đảo", "nút quyết định", "độc lập"],
          },
          {
            label: "Giải thích được lợi ích khoanh vùng vị trí lỗi theo từng đường chạy",
            keywords: ["khoanh vùng", "vị trí", "câu lệnh", "đặc tả"],
          },
        ],
      },
    ],
  },

  "6.3": {
    firstEssayTopic: "Ý chính 2: Thực hành Simple Loop Testing (thiết kế bảng Test Cases)",
    extraQuizzes: [
      {
        id: "q-6-3-4",
        question:
          "Trong kỹ thuật Kiểm thử Vòng lặp đơn (Simple Loop Testing — Slide 354) với số lần lặp tối đa là `n`, danh sách 7 trường hợp tiêu chuẩn bao gồm các mốc số lần lặp nào?",
        options: [
          "Chỉ cần thử 1 lần và n lần",
          "0 lần (bỏ qua), 1 lần, 2 lần, k lần điển hình (k < n), n − 1 lần, n lần (tối đa) và n + 1 / ngoài biên",
          "Chỉ thử các số lẻ từ 1 đến n",
          "Chỉ thử giá trị âm và số 0",
        ],
        correctIndex: 1,
        explanation:
          "Slide 354: 7 tình huống chuẩn của Simple Loop Testing là: 0 lần, 1 lần, 2 lần, k điển hình (< n), n − 1, n, và n + 1 (ngoài biên).",
      },
      {
        id: "q-6-3-5",
        question:
          "Trong ví dụ Java `LoopTestExampleApp` (`MINIMUM = 1, MAXIMUM = 10`, `N = 11 − input` khi `1 ≤ input ≤ 10` — Slide 360), các ca kiểm thử `TC01 (input = -1)`, `TC02 (input = 0)` và `TC08 (input = 11)` đều có số lần lặp mong đợi bằng bao nhiêu?",
        options: ["10 lần", "1 lần", "0 lần (bỏ qua vòng lặp)", "11 lần"],
        correctIndex: 2,
        explanation:
          "Slide 360: Khi `input < 1` (-1, 0) hoặc `input > 10` (11), điều kiện `index >= 1 && index <= 10` sai ngay từ đầu nên vòng lặp chạy 0 lần.",
      },
    ],
    extraEssays: [
      {
        id: "e-6-3-2",
        topic: "Ý chính 1: Chiến lược kiểm thử Vòng lặp lồng nhau & Vòng lặp ghép nối",
        question:
          "Trình bày quy trình 3 bước kiểm thử Vòng lặp lồng nhau (Nested Loops — Slide 355) và phân biệt 2 trường hợp xử lý đối với Vòng lặp ghép nối (Concatenated Loops — Slide 356). Vì sao ta không tổ hợp đồng thời tất cả 7 mốc của mọi vòng lồng nhau?",
        hint: "Nếu có 3 vòng lồng mà tổ hợp vét cạn thì số test case tăng theo hàm mũ (7³ = 343 ca). Do đó đi từ vòng trong cùng ra ngoài (đặt vòng ngoài ở min, test vòng trong; dịch dần ra ngoài giữ vòng trong ở giá trị tiêu biểu). Ghép nối độc lập → test như vòng đơn; phụ thuộc → test như vòng lồng.",
        minChars: 80,
        modelAnswer:
          "Nếu tổ hợp đồng thời mọi mốc kiểm thử của các vòng lặp lồng nhau, số lượng ca kiểm thử sẽ bùng nổ theo hàm mũ (ví dụ 3 vòng lồng tốn tới `7³ = 343` ca). Vì vậy Slide 355 đề xuất chiến lược 3 bước từ trong ra ngoài để giữ số ca tăng tuyến tính: (1) Bắt đầu ở vòng lặp trong cùng, đặt mọi vòng bên ngoài ở giá trị tham số tối thiểu; (2) Thực hiện kiểm thử Simple Loop (min, điển hình, max−1, max) cho vòng trong cùng; (3) Dịch dần ra ngoài từng lớp vòng, kiểm thử vòng đang xét trong khi giữ các vòng bên trong ở giá trị tiêu biểu cho đến vòng ngoài cùng. Với Vòng lặp ghép nối (Slide 356): nếu 2 vòng độc lập nhau thì kiểm thử riêng như 2 vòng lặp đơn; nếu giá trị kết thúc vòng 1 làm giá trị đầu cho vòng 2 (phụ thuộc) thì kiểm thử chúng như vòng lặp lồng nhau.",
        rubricPoints: [
          {
            label: "Nêu đúng 3 bước kiểm thử vòng lặp lồng nhau (từ trong ra ngoài, giữ vòng ngoài ở min rồi vòng trong ở tiêu biểu)",
            keywords: ["trong cùng", "tối thiểu", "min", "dịch dần", "tiêu biểu", "ngoài cùng"],
          },
          {
            label: "Phân biệt đúng 2 trường hợp của Vòng lặp ghép nối (độc lập → vòng đơn; phụ thuộc → vòng lồng)",
            keywords: ["ghép nối", "độc lập", "phụ thuộc", "vòng đơn", "lồng nhau"],
          },
          {
            label: "Giải thích lý do không tổ hợp đồng thời (tránh bùng nổ hàm mũ số ca kiểm thử)",
            keywords: ["bùng nổ", "hàm mũ", "tuyến tính", "số lượng"],
          },
        ],
      },
    ],
  },

  "6.4": {
    firstEssayTopic: "Ý chính 2: Phân tích chuỗi đời sống biến `total` & phát hiện lỗi",
    extraQuizzes: [
      {
        id: "q-6-4-5",
        question:
          "Trong bảng 9 cặp đôi hành động trên biến (Slide 363), hai cặp đôi nào được đánh giá là 'Hơi lạ — có thể chấp nhận được nhưng NGHI NGỜ có lỗi lập trình'?",
        options: [
          "dr và rr",
          "dd và du",
          "ur và uu",
          "rd và ru",
        ],
        correctIndex: 1,
        explanation:
          "Slide 363: `dd` (định nghĩa 2 lần liên tiếp chưa kịp dùng) và `du` (định nghĩa rồi hủy ngay không dùng) là 2 cặp bất thường nghi ngờ có lỗi lập trình.",
      },
      {
        id: "q-6-4-6",
        question:
          "Trong bảng 9 cặp đôi hành động trên biến (Slide 363), cặp đôi `uu` (biến bị xóa bỏ rồi lại bị xóa bỏ lần nữa) báo hiệu điều gì?",
        options: [
          "Cặp đôi hoàn toàn bình thường và chuẩn mực",
          "Có lẽ là lỗi lập trình (ví dụ giải phóng/hủy bộ nhớ 2 lần — double-free)",
          "Biến được dùng lặp lại nhiều lần trong vòng lặp",
          "Biến chưa từng được khai báo trước khi đọc",
        ],
        correctIndex: 1,
        explanation:
          "Slide 363 đánh giá `uu` (bị xóa bỏ rồi lại bị xóa lần nữa) là 'Có lẽ là lỗi lập trình' (như double-free con trỏ).",
      },
    ],
    extraEssays: [
      {
        id: "e-6-4-2",
        topic: "Ý chính 1: Phân loại 3 mở đầu & 9 cặp đôi `(d, r, u)` + Quy trình 4 bước",
        question:
          "Phân loại 3 trạng thái mở đầu (`~d`, `~r`, `~u`) và 9 cặp đôi hành động (`dr, rd, rr, ru, ud, dd, du, ur, uu`) thành 3 nhóm: Bình thường/Chấp nhận được, Bất thường nghi ngờ, và Lỗi. Tóm tắt 4 bước của quy trình kiểm thử luồng dữ liệu (Slide 364–365).",
        hint: "Mở đầu: ~d (bình thường), ~r (lỗi dùng biến chưa khởi tạo), ~u (bất thường). 9 cặp: Bình thường (dr, rd, rr, ru, ud), Nghi ngờ (dd, du), Lỗi (ur, uu). 4 bước gắn chặt với đồ thị dòng & C = P + 1.",
        minChars: 80,
        modelAnswer:
          "Về 3 khả năng mở đầu: `~d` là bình thường (tạo rồi định nghĩa); `~r` là LỖI (chưa định nghĩa đã đọc giá trị rác); `~u` là không bình thường (chưa tồn tại đã hủy). Về 9 cặp đôi: (1) Nhóm Bình thường / Chấp nhận được gồm 5 cặp `dr, rd, rr, ru, ud`; (2) Nhóm Bất thường nghi ngờ có lỗi gồm 2 cặp `dd` (gán đè chưa kịp dùng) và `du` (gán xong hủy bỏ không dùng); (3) Nhóm Lỗi gồm `ur` (chắc chắn lỗi: xóa rồi vẫn đọc) và `uu` (có lẽ là lỗi lập trình: hủy 2 lần). Quy trình kiểm thử luồng dữ liệu gồm 4 bước: (1) Vẽ đồ thị dòng điều khiển nhị phân rồi gắn nhãn thao tác biến thành đồ thị dòng dữ liệu; (2) Tính Cyclomatic `C = P + 1`; (3) Xác định `C` đường tuyến tính độc lập; (4) Kiểm tra đời sống từng biến trên tối đa `C` đường đó để phát hiện các cặp bất thường.",
        rubricPoints: [
          {
            label: "Phân loại đúng 3 trạng thái mở đầu (~d, ~r, ~u)",
            keywords: ["~d", "~r", "~u"],
          },
          {
            label: "Phân loại đúng 3 nhóm của 9 cặp đôi (bình thường: dr/rd/rr/ru/ud; nghi ngờ: dd/du; lỗi: ur/uu)",
            keywords: ["dd", "du", "ur", "uu", "dr"],
          },
          {
            label: "Nêu đúng 4 bước quy trình gắn với Cyclomatic C = P + 1",
            keywords: ["đồ thị", "cyclomatic", "độc lập", "c đường", "kịch bản"],
          },
        ],
      },
    ],
  },

  // ==================== CHƯƠNG 7 ====================
  "7.1": {
    firstEssayTopic: "Ý chính 3: Đề xuất hệ sinh thái QA + Unit Test + Static Analysis cho dự án Java Scrum",
    extraQuizzes: [
      {
        id: "q-7-1-5",
        question:
          "Công cụ nào sau đây thuộc họ xUnit dành riêng cho nền tảng `.NET` và công cụ nào dành cho `C++` (Slide 376)?",
        options: [
          "JUnit cho .NET và PHPUnit cho C++",
          "NUnit cho .NET và CppUnit cho C++",
          "Bugzilla cho .NET và Redmine cho C++",
          "Appium cho .NET và Selenium cho C++",
        ],
        correctIndex: 1,
        explanation:
          "Slide 376: Họ xUnit gồm JUnit (Java), NUnit (.NET), PHPUnit (PHP), CppUnit (C++), TestDriven.NET và SQL Test (tSQLt).",
      },
      {
        id: "q-7-1-6",
        question:
          "Công cụ thương mại nào của Parasoft chuyên kiểm thử Java tự động, kết hợp cả Unit Test, phân tích mã tĩnh (Static Analysis), hồi quy và review code (Slide 377)?",
        options: ["Parasoft Jtest", "Apache JMeter", "Bugzilla", "Wapiti"],
        correctIndex: 0,
        explanation:
          "Slide 377: Parasoft Jtest hỗ trợ kiểm thử Java tự động, tạo/chạy Unit Test, phân tích tĩnh, hồi quy, phát hiện lỗi runtime và review code.",
      },
      {
        id: "q-7-1-7",
        question:
          "Nhiệm vụ nào dưới đây thuộc 6 nhiệm vụ chính của Công cụ quản lý QA (Slide 369)?",
        options: [
          "Thiết lập truy xuất nguồn gốc (traceability) & độ phủ (coverage), quản lý tài liệu test, theo dõi lỗi và thu thập báo cáo/biểu đồ",
          "Thay thế hoàn toàn trình biên dịch ngôn ngữ lập trình",
          "Tự động ký kết hợp đồng thương mại với khách hàng",
          "Sản xuất phần cứng máy chủ vật lý",
        ],
        correctIndex: 0,
        explanation:
          "Slide 369 nêu 6 nhiệm vụ của công cụ quản lý QA: Quản lý bản phát hành, Quản lý test artifacts, Truy xuất nguồn gốc & độ phủ, Hỗ trợ thực thi, Báo cáo/biểu đồ, và Theo dõi/quản lý lỗi.",
      },
    ],
    extraEssays: [
      {
        id: "e-7-1-2",
        topic: "Ý chính 1: 6 nhiệm vụ của Công cụ quản lý QA & Vòng đời lỗi (Bug Life Cycle)",
        question:
          "Liệt kê 6 nhiệm vụ của công cụ quản lý QA (Slide 369) và vẽ/mô tả luồng chuyển đổi trạng thái chuẩn trong sơ đồ Bug Life Cycle (Slide 371), bao gồm 3 nhánh ngoại lệ tại `Assigned` và nhánh `Re-Opened`.",
        hint: "Bug Life Cycle: New → Assigned (có thể rẽ Rejected / Deferred / Duplicate) → Fixed → Retested → Verified → Closed (nếu Retested fail → Re-Opened → quay lại Assigned).",
        minChars: 80,
        modelAnswer:
          "Sáu nhiệm vụ của công cụ quản lý QA gồm: (1) Quản lý bản phát hành/chu kỳ dự án; (2) Quản lý tài liệu kiểm thử (test artifacts); (3) Thiết lập truy xuất nguồn gốc (traceability) và độ phủ (coverage); (4) Hỗ trợ thực thi test suite; (5) Thu thập số liệu, báo cáo, biểu đồ; (6) Theo dõi và quản lý khiếm khuyết (defect management). Trong Bug Life Cycle (Slide 371): Lỗi mới tạo ở trạng thái `New` → được gán thành `Assigned` (tại đây có thể rẽ 3 nhánh ngoại lệ: `Rejected` — từ chối, `Deferred` — trì hoãn, hoặc `Duplicate` — trùng lặp). Nếu hợp lệ, Dev sửa sang `Fixed` → Tester kiểm thử lại (`Retested`): nếu đạt chuyển `Verified` rồi `Closed`; nếu vẫn còn lỗi chuyển `Re-Opened` và quay lại `Assigned`.",
        rubricPoints: [
          {
            label: "Nêu đúng ít nhất 4/6 nhiệm vụ của công cụ quản lý QA",
            keywords: ["phát hành", "tài liệu", "truy xuất", "độ phủ", "thực thi", "báo cáo", "lỗi"],
          },
          {
            label: "Mô tả đúng chuỗi chính New → Assigned → Fixed → Retested → Verified → Closed",
            keywords: ["new", "assigned", "fixed", "retested", "verified", "closed"],
          },
          {
            label: "Nêu đúng 3 nhánh ngoại lệ (Rejected, Deferred, Duplicate) và nhánh Re-Opened",
            keywords: ["rejected", "deferred", "duplicate", "re-opened", "reopened"],
          },
        ],
      },
      {
        id: "e-7-1-3",
        topic: "Ý chính 2: So sánh Bugzilla, Redmine và Atlassian JIRA",
        question:
          "So sánh 3 công cụ quản lý lỗi và dự án tiêu biểu trong bài giảng: Bugzilla, Redmine và Atlassian JIRA (Slide 372–375). Nêu tình huống dự án phù hợp nhất để chọn từng công cụ.",
        hint: "Bugzilla: nguồn mở, thuần theo dõi bug, tìm kiếm mạnh, gửi/sửa qua email. Redmine: nguồn mở, quản trị đa dự án, Gantt, Wiki, diễn đàn, tích hợp Git/SVN. JIRA: thương mại hàng đầu cho nhóm Agile/Scrum/Kanban.",
        minChars: 75,
        modelAnswer:
          "(1) Bugzilla là máy chủ quản lý lỗi mã nguồn mở, mạnh về tìm kiếm nâng cao, theo dõi thời gian, bảo mật và gửi/sửa bug qua email → phù hợp đội nhỏ/dự án mã nguồn mở chỉ cần công cụ theo dõi bug chuyên biệt, miễn phí. (2) Redmine là nền tảng quản trị dự án mã nguồn mở tích hợp sẵn đa dự án, biểu đồ Gantt, lịch, Wiki, diễn đàn và kết nối Git/SVN → phù hợp công ty muốn quản lý tổng thể dự án lẫn lỗi mà không tốn phí bản quyền. (3) Atlassian JIRA là nền tảng thương mại hàng đầu tối ưu cho nhóm Agile (Scrum/Kanban), quản lý xuyên suốt từ yêu cầu, backlog, sprint, test cases đến bug → phù hợp doanh nghiệp áp dụng Agile có ngân sách đầu tư bản quyền.",
        rubricPoints: [
          {
            label: "Nêu đúng đặc điểm & bối cảnh chọn Bugzilla (nguồn mở, chuyên bug, email)",
            keywords: ["bugzilla", "nguồn mở", "lỗi", "email"],
          },
          {
            label: "Nêu đúng đặc điểm & bối cảnh chọn Redmine (nguồn mở, Gantt, Wiki, Git/SVN)",
            keywords: ["redmine", "gantt", "wiki", "git", "đa dự án"],
          },
          {
            label: "Nêu đúng đặc điểm & bối cảnh chọn JIRA (thương mại, Agile/Scrum/Kanban)",
            keywords: ["jira", "agile", "scrum", "kanban", "thương mại"],
          },
        ],
      },
    ],
  },

  "7.2": {
    firstEssayTopic: "Ý chính 2: Thiết kế bộ công cụ Web / Mobile / API cho dự án TMĐT",
    extraQuizzes: [
      {
        id: "q-7-2-5",
        question:
          "So với Selenium (miễn phí, chuyên website), điểm khác biệt chính của công cụ UFT (Unified Functional Testing — Slide 378) là gì?",
        options: [
          "UFT là công cụ có phí và kiểm thử được cả website lẫn phần mềm chạy trên máy tính (desktop)",
          "UFT là công cụ mã nguồn mở chỉ kiểm thử được ứng dụng iOS",
          "UFT chỉ dùng để kiểm thử lỗ hổng bảo mật OWASP Top 10",
          "UFT chỉ chạy được trên trình duyệt Firefox",
        ],
        correctIndex: 0,
        explanation:
          "Slide 378: UFT (Unified Functional Testing) là công cụ có phí, hỗ trợ kiểm thử tự động cả website lẫn phần mềm desktop.",
      },
      {
        id: "q-7-2-6",
        question:
          "Trong 3 công cụ kiểm thử API ở Slide 380–382, công cụ thương mại nào kiểm thử liên tục theo hướng mô hình (model-based) cho Agile/DevOps và hỗ trợ đa giao thức như HTTPS, REST, JMS, AMQP, RabbitMQ, IBM MQ?",
        options: ["Postman", "Tricentis Tosca", "Selenium IDE", "Bugzilla"],
        correctIndex: 1,
        explanation:
          "Slide 380: Tricentis Tosca là công cụ mất phí kiểm thử liên tục theo hướng mô hình, hỗ trợ đa giao thức (HTTPS, REST, JMS, AMQP, RabbitMQ, IBM MQ, NET TCP).",
      },
    ],
    extraEssays: [
      {
        id: "e-7-2-2",
        topic: "Ý chính 1: Bộ 4 thành phần Selenium & So sánh 3 công cụ kiểm thử API",
        question:
          "Phân biệt vai trò 4 thành phần trong bộ công cụ Selenium (IDE, RC, WebDriver, Grid — Slide 379) và so sánh ngắn gọn ưu thế của Postman so với Apigee và Tricentis Tosca trong kiểm thử API (Slide 380–382).",
        hint: "IDE = plugin record thao tác; RC = khung tiên phong phức tạp hơn record/playback; WebDriver = thay thế RC, gửi lệnh trực tiếp trình duyệt; Grid = chạy song song đa máy/đa trình duyệt. Postman dễ tiếp cận HTTP/JSON; Apigee mạnh quản trị cloud/Swagger/proxy; Tosca mạnh model-based đa giao thức doanh nghiệp.",
        minChars: 80,
        modelAnswer:
          "Bộ Selenium gồm 4 thành phần: (1) Selenium IDE là plugin trình duyệt cho phép ghi lại (record) thao tác kiểm thử nhanh; (2) Selenium RC là khung kiểm thử tiên phong hỗ trợ kịch bản phức tạp hơn ghi/phát tuần tự; (3) Selenium WebDriver thay thế RC, truyền lệnh trực tiếp tới trình duyệt và nhận kết quả nhanh, ổn định hơn; (4) Selenium Grid điều phối chạy song song trên nhiều máy và nhiều trình duyệt cùng lúc để rút ngắn thời gian thực thi. Về kiểm thử API: Postman miễn phí/đa nền tảng, cực kỳ dễ dùng để gửi các request HTTP (GET, POST, PUT, DELETE), sửa Header và kiểm chứng JSON/XML; trong khi Apigee (trả phí, JavaScript trên cloud) mạnh về quản trị hiệu suất, Swagger và tạo proxy OpenAPI, còn Tricentis Tosca (thương mại) mạnh về kiểm thử liên tục dựa trên mô hình với đa giao thức doanh nghiệp (REST, JMS, RabbitMQ, IBM MQ...).",
        rubricPoints: [
          {
            label: "Nêu đúng vai trò đủ 4 thành phần Selenium (IDE, RC, WebDriver, Grid)",
            keywords: ["ide", "rc", "webdriver", "grid", "song song", "trực tiếp"],
          },
          {
            label: "So sánh được Postman với Apigee và Tricentis Tosca",
            keywords: ["postman", "apigee", "tosca", "http", "swagger", "giao thức"],
          },
        ],
      },
    ],
  },

  "7.3": {
    firstEssayTopic: "Ý chính 3: Chiến lược Tháp kiểm thử (Test Pyramid) & ánh xạ công cụ",
    extraQuizzes: [
      {
        id: "q-7-3-5",
        question:
          "Trong kiểm thử hiệu năng (Slide 383), sự khác biệt giữa Load Testing, Volume Testing và Stress Testing là gì?",
        options: [
          "Load kiểm tra ở mức tải cụ thể; Volume kiểm tra dưới khối lượng dữ liệu lớn; Stress kiểm tra tính tin cậy khi đẩy vượt ngưỡng tải",
          "Load kiểm tra bảo mật SQL Injection; Volume kiểm tra âm lượng loa; Stress kiểm tra độ mỏi mắt của tester",
          "Cả 3 loại đều chỉ chạy với 1 người dùng duy nhất",
          "Stress Testing luôn chạy với mức tải thấp hơn Load Testing",
        ],
        correctIndex: 0,
        explanation:
          "Slide 383: Load testing = kiểm tra hoạt động tốt ở mức tải xác định; Volume testing = khối lượng dữ liệu lớn; Stress testing = đẩy vượt ngưỡng tải để kiểm tra độ tin cậy.",
      },
      {
        id: "q-7-3-6",
        question:
          "Trong 9 tiện ích nổi bật của OWASP ZAP (Slide 389–390), tiện ích nào cho phép giải mã lưu lượng HTTPS theo cơ chế Man-in-the-Middle và tiện ích nào dùng để dò quét toàn bộ các đường dẫn URL của website?",
        options: [
          "Port scanner và Báo cáo XML",
          "Dynamic SSL certificates (chứng chỉ SSL động) và Spider (dò URL)",
          "JUnit và Selenium Grid",
          "Gantt Chart và Wiki",
        ],
        correctIndex: 1,
        explanation:
          "Slide 389–390: Dynamic SSL certificates giải mã lưu lượng HTTPS theo cơ chế MiTM; Spider tự động thu thập và dò tìm toàn bộ các URL của ứng dụng web.",
      },
      {
        id: "q-7-3-7",
        question:
          "Nhóm công cụ nào sau đây nằm trong 6 nhóm công cụ hỗ trợ kiểm thử bổ sung ở Slide 391?",
        options: [
          "Coverage Measurement Tools (đo độ phủ kiểm thử) và Static Testing Tools (kiểm thử tĩnh)",
          "Công cụ thiết kế đồ họa 3D và biên tập video",
          "Công cụ kế toán thuế và quản lý nhân sự",
          "Công cụ gửi thư quảng cáo tự động",
        ],
        correctIndex: 0,
        explanation:
          "Slide 391 liệt kê 6 nhóm công cụ bổ sung: Incident Management, Configuration Management, Coverage Measurement, Monitoring, Database Testing, và Static Testing Tools.",
      },
    ],
    extraEssays: [
      {
        id: "e-7-3-2",
        topic: "Ý chính 1: Phân biệt Load, Volume, Stress Testing & JMeter vs LoadRunner",
        question:
          "Phân biệt 3 dạng kiểm thử hiệu năng: Load Testing, Volume Testing và Stress Testing (Slide 383). Vì sao Apache JMeter lại rất phổ biến trong các dự án kiểm thử tải lớn (nhấn mạnh chế độ CLI/Non-GUI và đa nền tảng)?",
        hint: "Load = mức tải xác định (VD 1000 user đồng thời); Volume = khối lượng dữ liệu khổng lồ trong CSDL; Stress = đẩy vượt ngưỡng tải xem hệ thống sập/phục hồi thế nào. JMeter: mã nguồn mở Java, đa nền tảng, có Test IDE ghi kịch bản và chế độ CLI (Non-GUI) nhẹ để chạy tải lớn.",
        minChars: 80,
        modelAnswer:
          "Ba dạng kiểm thử hiệu năng có mục tiêu khác nhau: (1) Load Testing kiểm tra hệ thống có vận hành ổn định, đúng thời gian phản hồi tại một mức tải xác định (lượng người dùng đồng thời/request dự kiến) hay không; (2) Volume Testing kiểm tra chức năng và tốc độ xử lý khi bơm khối lượng dữ liệu cực lớn vào hệ thống/CSDL; (3) Stress Testing đẩy tải vượt quá ngưỡng giới hạn thiết kế để xem điểm gãy và khả năng phục hồi của hệ thống. Apache JMeter rất phổ biến vì hoàn toàn miễn phí (mã nguồn mở), viết bằng Java nên chạy đa nền tảng (Windows/Linux/macOS), hỗ trợ Test IDE ghi kịch bản dễ dàng, đồng thời có chế độ dòng lệnh CLI (Non-GUI) cực nhẹ cho phép chạy đa luồng tạo tải rất lớn và tự động xuất báo cáo HTML động.",
        rubricPoints: [
          {
            label: "Phân biệt chính xác Load Testing, Volume Testing và Stress Testing",
            keywords: ["load", "volume", "stress", "dữ liệu lớn", "vượt ngưỡng"],
          },
          {
            label: "Nêu đúng ưu điểm nổi bật của Apache JMeter (nguồn mở, Java đa nền tảng, CLI Non-GUI, báo cáo HTML)",
            keywords: ["jmeter", "java", "cli", "non-gui", "đa luồng", "html", "nguồn mở"],
          },
        ],
      },
      {
        id: "e-7-3-3",
        topic: "Ý chính 2: Kiểm thử Bảo mật & Cơ chế của OWASP ZAP, Wapiti, W3af",
        question:
          "Trình bày cơ chế hoạt động cốt lõi của OWASP ZAP (Intercepting Proxy) cùng ít nhất 4 tiện ích tích hợp của nó (Slide 389–390), và nêu sự khác biệt nhanh giữa OWASP ZAP, Wapiti và W3af (Slide 388).",
        hint: "ZAP là Intercepting Proxy chặn giữa trình duyệt và web server; tích hợp Automated/Passive scanner, Spider, Brute Force (Dir Buster), Fuzzer, Port scanner, Dynamic SSL, báo cáo HTML/XML. Wapiti: CLI hộp đen; W3af: Python phát hiện >200 lỗ hổng.",
        minChars: 80,
        modelAnswer:
          "OWASP ZAP (Zed Attack Proxy) có bản chất là một Intercepting Proxy đứng chặn giữa trình duyệt người dùng và máy chủ ứng dụng web để giám sát, chỉnh sửa gói tin và phát hiện lỗ hổng OWASP Top 10 (như Injection, XSS, Broken Authentication, CSRF...). Các tiện ích tích hợp nổi bật gồm: (1) Automated & Passive Scanner (quét chủ động/thụ động); (2) Spider (dò toàn bộ URL); (3) Brute Force Scanner (Dir Buster tìm thư mục ẩn) & Fuzzer (JbroFuz); (4) Dynamic SSL Certificates (giải mã HTTPS theo cơ chế MiTM) và xuất báo cáo HTML/XML. So sánh nhanh: OWASP ZAP đa nền tảng có giao diện trực quan & bộ tiện ích toàn diện; Wapiti chạy dòng lệnh (CLI) quét lỗ hổng web theo kiểu hộp đen; còn W3af là framework viết bằng Python có khả năng phát hiện hơn 200 loại lỗ hổng web.",
        rubricPoints: [
          {
            label: "Nêu đúng bản chất Intercepting Proxy của OWASP ZAP và OWASP Top 10",
            keywords: ["intercepting proxy", "proxy", "chặn", "owasp", "xss", "injection"],
          },
          {
            label: "Liệt kê đúng ít nhất 4 tiện ích tích hợp của ZAP (Spider, Fuzzer, Passive/Automated, SSL, Brute Force...)",
            keywords: ["spider", "fuzzer", "passive", "automated", "ssl", "brute force", "port"],
          },
          {
            label: "Phân biệt được Wapiti (CLI hộp đen) và W3af (Python, >200 lỗ hổng)",
            keywords: ["wapiti", "cli", "hộp đen", "w3af", "python", "200"],
          },
        ],
      },
    ],
  },
}
