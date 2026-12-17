import type { Chapter } from "@/types/course"

export const chapter2: Chapter = {
  id: 2,
  code: "Chương 2",
  title: "Đảm bảo chất lượng với mô hình vòng đời phát triển phần mềm",
  summary:
    "Các mô hình SDLC (Thác nước, Chữ V, Bản mẫu, Xoắn ốc, UP/RUP, Agile – Kanban – Scrum), hoạt động SQA theo từng pha, và toàn cảnh kiểm thử phần mềm.",
  slideRange: "Slide 49–150",
  sections: [
    {
      id: "2.1",
      chapterId: 2,
      code: "2.1",
      title: "SDLC & Các mô hình truyền thống (Thác nước, Chữ V, Bản mẫu, Xoắn ốc)",
      slideRange: "Slide 50–75",
      durationMin: 15,
      objectives: [
        "Hiểu khái niệm vòng đời phát triển phần mềm (SDLC), workflow và bản chất lặp trong thực tế.",
        "Trình bày đặc điểm, ưu/nhược điểm và phạm vi áp dụng của Mô hình Thác nước, Mô hình Chữ V, Bản mẫu và Xoắn ốc.",
        "Liên kết được từng giai đoạn phát triển với cấp độ kiểm thử tương ứng trong Mô hình Chữ V.",
      ],
      blocks: [
        { type: "heading", text: "Vòng đời phát triển phần mềm (SDLC)" },
        {
          type: "bullets",
          items: [
            "Vòng đời phần mềm là thời kỳ từ khi phần mềm được sinh ra (hình thành đáp ứng yêu cầu, vận hành, bảo dưỡng) cho đến khi chết đi (loại bỏ không dùng nữa).",
            "Các pha chính: Lấy yêu cầu → Phân tích → Thiết kế → Lập trình → Kiểm thử → Bảo trì.",
            "Lý tưởng là tuyến tính từ con số 0 (Classic mode / 'Big Bang' triển khai toàn bộ cùng lúc), nhưng thực tế lỗi xảy ra mọi nơi và yêu cầu luôn thay đổi → các pha kéo dài liên tục thành các workflow và bản chất phát triển phần mềm là lặp (iteration).",
          ],
        },
        { type: "heading", text: "Mô hình Thác nước (Waterfall) & Mô hình Chữ V (V-Model)" },
        {
          type: "bullets",
          title: "Mô hình Thác nước (Slide 56–64)",
          items: [
            "Đặc điểm quan trọng nhất: Các giai đoạn không giao nhau, không lặp lại trong một tiến trình; đầu ra giai đoạn trước là đầu vào giai đoạn sau.",
            "Sau khi bàn giao (signed off), muốn thay đổi phải qua quy trình thay đổi chính thức (formal change process). Giai đoạn bảo trì gồm 3 loại: Khắc phục (sửa lỗi), Thích ứng, Hoàn thiện (cải tiến).",
            "Điểm mạnh: Hoàn thành dứt điểm từng pha, nhấn mạnh lập kế hoạch sớm và kiểm tra ở mỗi pha.",
            "Điểm yếu: Phụ thuộc yêu cầu xác định sớm từ đầu, tách rời yêu cầu khỏi thiết kế, không khả thi khi có nhiều thay đổi, nặng về sản phẩm hơn quy trình.",
          ],
        },
        {
          type: "diagram",
          diagramId: "v-model",
          title: "Mô hình Chữ V — Ánh xạ đối xứng giữa phát triển (trái) và kiểm thử (phải)",
        },
        { type: "heading", text: "Mô hình Bản mẫu (Prototyping) & Mô hình Xoắn ốc (Spiral)" },
        {
          type: "table",
          caption: "So sánh Mô hình Bản mẫu và Mô hình Xoắn ốc (Slide 66–75)",
          headers: ["Tiêu chí", "Mô hình Bản mẫu (Prototyping)", "Mô hình Xoắn ốc (Spiral Model)"],
          rows: [
            [
              "Ý tưởng cốt lõi",
              "Phát triển nhanh các bản mẫu để khách hàng dùng thử và góp ý; lặp lại thiết kế – triển khai cho đến khi thỏa đáng.",
              "Kết hợp bản mẫu với phân tích rủi ro ở mỗi pha. Nếu rủi ro không giảm bớt → kết thúc dự án ngay lập tức.",
            ],
            [
              "Cấu trúc / Trục biểu diễn",
              "Lặp vòng đánh giá nguyên mẫu (Requirements fulfilled? No → chỉnh sửa; Yes → System/Acceptance Test → vận hành).",
              "4 góc phần tư mỗi vòng: Lập kế hoạch → Phân tích/Giải quyết rủi ro → Hoạt động kỹ thuật → Đánh giá khách hàng. Bán kính = chi phí tích lũy; Góc = tiến trình đi lên.",
            ],
            [
              "Ưu điểm",
              "Người dùng tham gia tích cực; phát hiện lỗi, chức năng thiếu/khó dùng rất sớm; tốt để làm rõ 'look and feel' và demo khả thi.",
              "Giảm thiểu rủi ro hiệu quả; phù hợp dự án lớn, đặc biệt quan trọng; bổ sung chức năng mới sau dễ dàng; có bản đầu sớm.",
            ],
            [
              "Nhược điểm",
              "Khách hàng tưởng làm phần mềm dễ nên yêu cầu không nhất quán; khó lập kế hoạch thời hạn/ngân sách; dev dễ bàn giao nguyên mẫu cơ bản thay vì sản phẩm hoàn thiện.",
              "Chi phí cao (thời gian, nhân lực, tiền bạc); đòi hỏi kỹ năng phân tích rủi ro cao; không phù hợp dự án nhỏ.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-2-1-1",
          question: "Đặc điểm quan trọng nhất của Mô hình Thác nước (Waterfall) theo bài giảng là gì?",
          options: [
            "Phân tích rủi ro trước mỗi vòng lặp",
            "Các giai đoạn (phases) không giao nhau và không lặp lại trong một tiến trình phát triển",
            "Phát hành bản mẫu liên tục mỗi 1–4 tuần",
            "Khách hàng trực tiếp tham gia viết mã nguồn ở mọi pha",
          ],
          correctIndex: 1,
          explanation:
            "Slide 57 nhấn mạnh: Đặc điểm quan trọng nhất của Quy trình thác nước là các giai đoạn (phases) không giao nhau, không lặp lại trong một tiến trình PTPM.",
        },
        {
          id: "q-2-1-2",
          question: "Trong Mô hình Chữ V (Slide 65), giai đoạn 'Architecture Design' ánh xạ tương ứng với cấp độ kiểm thử nào ở nhánh phải?",
          options: [
            "Acceptance Testing",
            "System Testing",
            "Integration Testing",
            "Unit Testing",
          ],
          correctIndex: 2,
          explanation:
            "Ánh xạ chuẩn của Mô hình Chữ V: Requirement Analysis ↔ Acceptance Testing; System Design ↔ System Testing; Architecture Design ↔ Integration Testing; Module Design ↔ Unit Testing.",
        },
        {
          id: "q-2-1-3",
          question: "Trong Mô hình Xoắn ốc (Spiral), chiều bán kính của đường xoắn biểu thị đại lượng nào?",
          options: [
            "Số lượng lỗi đã được sửa",
            "Chi phí tích lũy cho đến hiện tại",
            "Số lượng lập trình viên trong dự án",
            "Tỷ lệ độ phủ kiểm thử",
          ],
          correctIndex: 1,
          explanation:
            "Slide 71 nêu rõ: Chiều bán kính biểu thị chi phí tích lũy cho đến hiện tại; chiều góc biểu thị sự đi lên theo vòng ốc.",
        },
        {
          id: "q-2-1-4",
          question: "Một rủi ro điển hình của Mô hình Bản mẫu (Prototyping) là gì?",
          options: [
            "Khách hàng không được tham gia vào quá trình phát triển",
            "Các lỗi giao diện chỉ phát hiện được khi đã triển khai xong",
            "Lập trình viên có xu hướng bàn giao một nguyên mẫu hoạt động cơ bản thay vì sản phẩm hoàn thiện thực sự",
            "Chỉ áp dụng được cho các dự án quốc phòng siêu lớn",
          ],
          correctIndex: 2,
          explanation:
            "Slide 69 gạch chân nhược điểm lớn: Các người phát triển có xu hướng bàn giao một nguyên mẫu hoạt động cơ bản thay vì một sản phẩm hoàn thiện thực sự.",
        },
      ],
      essay: {
        id: "e-2-1",
        question:
          "Một công ty khởi nghiệp muốn xây dựng ứng dụng đặt đồ ăn nhưng khách hàng chưa mô tả rõ giao diện mong muốn ('look and feel'), trong khi một tập đoàn hàng không xây dựng hệ thống điều khiển không lưu quy mô lớn, độ rủi ro cực cao. Bạn chọn mô hình SDLC nào cho từng dự án và giải thích lý do?",
        hint: "Đối chiếu Mô hình Bản mẫu (khi yêu cầu chưa rõ, cần thử nghiệm giao diện) và Mô hình Xoắn ốc (dự án lớn, quan trọng đặc biệt, chú trọng phân tích rủi ro).",
        minChars: 80,
        modelAnswer:
          "Với ứng dụng đặt đồ ăn chưa rõ giao diện: nên chọn Mô hình Bản mẫu (Prototyping) vì bản mẫu nhanh giúp khách hàng trải nghiệm trực tiếp 'look and feel' vốn rất khó tả bằng tài liệu, lấy phản hồi sớm và phát hiện chức năng thiếu ngay từ đầu. Với hệ thống điều khiển không lưu quy mô lớn và rủi ro cao: nên chọn Mô hình Xoắn ốc (Spiral Model) vì mỗi vòng lặp đều có pha phân tích và giải quyết rủi ro bắt buộc (nếu không giảm được rủi ro thì dừng dự án), phù hợp với dự án lớn, đặc biệt quan trọng có ngân sách và chuyên gia phân tích rủi ro.",
        rubricPoints: [
          {
            label: "Chọn Mô hình Bản mẫu cho app đặt đồ ăn & giải thích (look and feel, yêu cầu chưa rõ)",
            keywords: ["bản mẫu", "prototyping", "giao diện", "phản hồi", "chưa rõ"],
          },
          {
            label: "Chọn Mô hình Xoắn ốc cho hệ thống không lưu & giải thích (dự án lớn, phân tích rủi ro)",
            keywords: ["xoắn ốc", "spiral", "rủi ro", "lớn", "quan trọng"],
          },
          {
            label: "Nêu được điểm mạnh/phù hợp bối cảnh của từng lựa chọn",
            keywords: ["sớm", "dừng", "chi phí", "khách hàng", "vòng lặp"],
          },
        ],
      },
    },
    {
      id: "2.2",
      chapterId: 2,
      code: "2.2",
      title: "Tiến trình thống nhất (UP/RUP) & Phương pháp Agile (Kanban, Scrum)",
      slideRange: "Slide 76–96",
      durationMin: 15,
      objectives: [
        "Mô tả 4 pha tăng trưởng của Mô hình Tiến trình thống nhất (Inception, Elaboration, Construction, Transition).",
        "Ghi nhớ 4 giá trị cốt lõi và 12 nguyên lý của triết lý Agile (2001).",
        "Phân biệt cách vận hành Kanban và Scrum (3 vai trò, Backlog, Sprint, Daily Scrum) và so sánh Agile với quản lý truyền thống.",
      ],
      blocks: [
        { type: "heading", text: "Mô hình Tiến trình thống nhất (Unified Process — UP / RUP)" },
        {
          type: "table",
          caption: "4 pha tăng trưởng trong Mô hình Tiến trình thống nhất (Slide 76–81)",
          headers: ["Pha", "Mục tiêu chính", "Sản phẩm / Hoạt động trọng tâm"],
          rows: [
            [
              "1. Khởi đầu (Inception)",
              "Đạt đồng thuận từ tất cả các bên liên quan",
              "Thu thập yêu cầu ban đầu, phân tích chi phí–lợi ích & rủi ro, phạm vi dự án, kiến trúc dự kiến, bản mẫu dùng một lần, Use Case ban đầu (10–20%), sơ bộ Domain Model.",
            ],
            [
              "2. Chi tiết hóa (Elaboration)",
              "Phân tích sâu và chốt nền tảng kiến trúc",
              "Hoàn thành 80% Use Case và mô hình Use Case; các kịch bản (Sequence, Collaboration, Class, Activity, Component, State); Bảng thuật ngữ; cập nhật rủi ro; Tài liệu kiến trúc.",
            ],
            [
              "3. Xây dựng (Construction)",
              "Hiện thực hóa thiết kế thành mã nguồn",
              "Gia tăng dần tính năng, hoàn thiện chi tiết từ mã giả/khung sườn, đạt độ ổn định cao; thiết kế và lập trình đóng vai trò chủ đạo.",
            ],
            [
              "4. Chuyển giao (Transition)",
              "Bàn giao hệ thống cho cộng đồng người dùng",
              "Chế tạo, lắp đặt, đào tạo, hỗ trợ kỹ thuật, bảo trì; thu hẹp đội phát triển, chuyển kiểm soát cho đội bảo trì; phát hành Alpha, Beta và bản chính thức.",
            ],
          ],
        },
        { type: "heading", text: "Phương pháp Agile: 4 Giá trị & 12 Nguyên lý" },
        {
          type: "callout",
          variant: "info",
          title: "4 Giá trị nền tảng của Tuyên ngôn Agile (2001 — Slide 84)",
          text: "1) Cá nhân và tương tác hơn quy trình và công cụ • 2) Phần mềm làm việc hơn tài liệu toàn diện • 3) Sự hợp tác với khách hàng hơn đàm phán hợp đồng • 4) Đáp ứng sự thay đổi hơn tuân theo kế hoạch.",
        },
        {
          type: "bullets",
          title: "Tóm lược 12 nguyên lý Agile (Slide 85–86)",
          items: [
            "Ưu tiên cao nhất: làm hài lòng khách hàng qua phân phối sớm và liên tục phần mềm có giá trị.",
            "Chào đón thay đổi yêu cầu ngay cả ở giai đoạn muộn; giao phần mềm thường xuyên (vài tuần đến vài tháng).",
            "Người kinh doanh & nhà phát triển làm việc cùng nhau hàng ngày; trò chuyện trực tiếp là kênh hiệu quả nhất.",
            "Xây dựng dự án quanh cá nhân có động lực; phần mềm chạy được là thước đo chính của tiến bộ.",
            "Phát triển bền vững với tốc độ ổn định; xuất sắc kỹ thuật & thiết kế tốt tăng sự nhanh nhẹn; đề cao sự đơn giản.",
            "Kiến trúc/thiết kế tốt nhất đến từ nhóm tự tổ chức; định kỳ phản ánh (retrospective) để điều chỉnh hiệu quả hơn.",
          ],
        },
        { type: "heading", text: "Kanban & Scrum trong Agile" },
        {
          type: "diagram",
          diagramId: "scrum-sprint",
          title: "Chu trình Scrum Sprint (1–4 tuần) & 3 vai trò cốt lõi",
        },
        {
          type: "bullets",
          title: "Kanban vs Scrum (Slide 89–95)",
          items: [
            "Kanban: Trực quan hóa luồng công việc hàng ngày trên bảng (Cần làm – Đang làm – Đã hoàn thành) để tăng minh bạch (Jira, Trello, Wrike...).",
            "Scrum: Chia phát triển thành các Sprint ngắn (1–4 tuần). Khởi đầu bằng Product Backlog (ưu tiên) → chọn ra Sprint Backlog → họp hàng ngày (Daily Scrum) → giao Increment 'Done & shippable' → đánh giá & rút kinh nghiệm.",
            "3 vai trò trong Scrum: Product Owner (1 người, đại diện khách hàng, quyết định tính năng), Scrum Master (1 người, hướng dẫn & hỗ trợ nhóm), Development Team (3–9 người, nhóm tự tổ chức).",
            "Khi Agile gặp rủi ro: dự án quy mô lớn, nhóm phân tán không ngồi chung, khách hàng không đáng tin cậy, lập trình viên thiếu kinh nghiệm.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-2-2-1",
          question: "Trong Mô hình Tiến trình thống nhất (UP/RUP), việc hoàn thành khoảng 80% Use Case và hoàn thiện Tài liệu Kiến trúc diễn ra ở pha nào?",
          options: [
            "Pha khởi đầu (Inception)",
            "Pha chi tiết hóa (Elaboration)",
            "Pha xây dựng (Construction)",
            "Pha chuyển giao (Transition)",
          ],
          correctIndex: 1,
          explanation:
            "Slide 77 và 79 ghi rõ: Pha Inception hoàn thành 10–20% Use Case trọng yếu; Pha Elaboration viết và xem xét 80% Use Case cùng Tài liệu Kiến trúc.",
        },
        {
          id: "q-2-2-2",
          question: "Trong Scrum, vai trò nào đại diện cho khách hàng và quyết định danh sách tính năng ưu tiên của sản phẩm?",
          options: [
            "Scrum Master",
            "Product Owner (Chủ sở hữu sản phẩm)",
            "Development Team",
            "Test Manager",
          ],
          correctIndex: 1,
          explanation:
            "Slide 92: Product Owner (1 người, định hướng nghiệp vụ) đại diện cho khách hàng và quyết định các tính năng của sản phẩm.",
        },
        {
          id: "q-2-2-3",
          question: "Theo 12 nguyên lý của Agile, thước đo chính của sự tiến bộ trong dự án phần mềm là gì?",
          options: [
            "Số trang tài liệu đặc tả đã được phê duyệt",
            "Số giờ họp đã thực hiện với khách hàng",
            "Phần mềm làm việc (Working software)",
            "Số lượng lỗi đã mở trong hệ thống quản lý lỗi",
          ],
          correctIndex: 2,
          explanation:
            "Nguyên lý số 7 (Slide 86): 'Phần mềm làm việc là thước đo chính của sự tiến bộ.'",
        },
        {
          id: "q-2-2-4",
          question: "Trường hợp nào sau đây khiến việc áp dụng Agile trở nên rủi ro theo bài giảng (Slide 88)?",
          options: [
            "Dự án nhỏ có yêu cầu thay đổi thường xuyên",
            "Khách hàng tham gia tương tác và phản hồi trực tiếp hàng tuần",
            "Nhóm phát triển phân tán (không ngồi chung), quy mô lớn hoặc nhà phát triển thiếu kinh nghiệm",
            "Sử dụng bảng Kanban trực quan hóa tiến độ",
          ],
          correctIndex: 2,
          explanation:
            "Slide 88 liệt kê 5 tình huống Agile có rủi ro: quy mô lớn, phát triển phân tán, khách hàng/đầu mối không đáng tin cậy, ép quy trình nhanh, và nhà phát triển thiếu kinh nghiệm.",
        },
      ],
      essay: {
        id: "e-2-2",
        question:
          "So sánh phương pháp quản lý dự án Agile (cụ thể là Scrum) với phương pháp quản lý truyền thống (như Thác nước) trên 3 khía cạnh: Yêu cầu & Thay đổi, Giao tiếp, và Chu kỳ bàn giao. Nêu 1 tình huống không nên dùng Scrum.",
        hint: "Tham khảo bảng so sánh Slide 95–96 và nhược điểm của Agile/Scrum (Slide 88, 95).",
        minChars: 80,
        modelAnswer:
          "1) Yêu cầu & Thay đổi: Truyền thống cố định yêu cầu từ đầu và tuân theo kế hoạch; Agile chào đón thay đổi ngay cả giai đoạn muộn để tối ưu giá trị khách hàng. 2) Giao tiếp: Truyền thống dựa nặng vào tài liệu viết và phân cấp chỉ huy; Agile khuyến khích giao tiếp trực tiếp hàng ngày (Daily Scrum) trong nhóm tự tổ chức chức năng chéo. 3) Chu kỳ bàn giao: Truyền thống kéo dài nhiều tháng/năm mới giao một lần; Scrum chia thành Sprint 1–4 tuần để giao liên tục các Increment dùng được. Không nên dùng Scrum khi đội ngũ phát triển còn quá trẻ, thiếu kinh nghiệm và chưa có năng lực tự tổ chức hoặc khách hàng không sẵn sàng hợp tác thường xuyên.",
        rubricPoints: [
          {
            label: "So sánh đúng về Yêu cầu & khả năng thích ứng thay đổi",
            keywords: ["thay đổi", "kế hoạch", "linh hoạt", "yêu cầu"],
          },
          {
            label: "So sánh đúng về Giao tiếp (trực tiếp/Daily Scrum vs tài liệu viết)",
            keywords: ["giao tiếp", "tài liệu", "trực tiếp", "daily", "tự tổ chức"],
          },
          {
            label: "So sánh đúng về Chu kỳ bàn giao (Sprint 1–4 tuần vs dài hạn/cuối kỳ)",
            keywords: ["sprint", "tuần", "bàn giao", "liên tục", "tháng"],
          },
          {
            label: "Chỉ ra ít nhất 1 tình huống rủi ro không nên dùng Scrum",
            keywords: ["thiếu kinh nghiệm", "trẻ", "phân tán", "quy mô lớn", "khách hàng"],
          },
        ],
      },
    },
    {
      id: "2.3",
      chapterId: 2,
      code: "2.3",
      title: "Các hoạt động đảm bảo chất lượng theo từng pha phát triển",
      slideRange: "Slide 97–105",
      durationMin: 10,
      objectives: [
        "Nắm vững 2 giai đoạn đảm bảo chất lượng hợp đồng.",
        "Liệt kê 6 nội dung của bản đặc tả tốt (chức năng và 5 thuộc tính phi chức năng) và 3 công cụ đảm bảo chất lượng đặc tả.",
        "Hiểu vai trò của 17 thành phần phân tích thiết kế, thiết kế mức cao vs chi tiết, và đảm bảo chất lượng pha lập trình.",
      ],
      blocks: [
        { type: "heading", text: "1. Đảm bảo chất lượng hợp đồng (Slide 97)" },
        {
          type: "bullets",
          items: [
            "Giai đoạn 1 — Rà soát bản dự thảo đề xuất (trước khi gửi khách hàng tiềm năng): kiểm tra tài liệu yêu cầu khách hàng, diễn giải yêu cầu, ước lượng chi phí/tài nguyên, dự thảo hợp đồng với đối tác và nhà thầu phụ.",
            "Giai đoạn 2 — Rà soát bản dự thảo hợp đồng (trước khi ký): đối chiếu hợp đồng dựa trên đề xuất và toàn bộ sự hiểu biết/thay đổi đạt được trong quá trình thương thảo.",
          ],
        },
        { type: "heading", text: "2. Đảm bảo chất lượng đặc tả (Slide 98–100)" },
        {
          type: "bullets",
          title: "6 nội dung bắt buộc của bản đặc tả đầy đủ",
          items: [
            "1. Chức năng (Functional): đặc tả các chức năng sẽ được phát triển.",
            "2–6. Phi chức năng (Non-functional): (a) Khả năng chịu tải (VD: 100 người thao tác cùng lúc), (b) Intended use (yêu cầu mục đích sử dụng cần thỏa mãn), (c) Tính tin cậy (thời gian hoạt động tốt trước bảo trì), (d) Tính an toàn (ngưỡng an toàn cho con người), (e) Tính bảo mật (các mối đe dọa cần chuẩn bị).",
          ],
        },
        {
          type: "paragraph",
          text: "Để xây dựng đặc tả chuẩn, chuyên viên phân tích cần gặp đủ 3 nhóm đối tượng: người dùng cuối, trưởng các bộ phận và người quản lý; sau đó tổng hợp, trình bày lấy phản hồi và hiệu chỉnh. Ba công cụ SQA cho đặc tả là: Tài liệu quy trình, Các chuẩn/hướng dẫn/biểu mẫu (Standard, Guideline, Template), và Danh sách kiểm tra (Checklist).",
        },
        { type: "heading", text: "3. Đảm bảo chất lượng Phân tích – Thiết kế & Lập trình (Slide 101–105)" },
        {
          type: "table",
          caption: "Phân tách pha Thiết kế và pha Lập trình trong SQA",
          headers: ["Pha", "Nội dung kỹ thuật chính", "Biện pháp & Công cụ SQA"],
          rows: [
            [
              "Phân tích – Thiết kế mức cao",
              "Kiến trúc tổng thể (số tầng, số module), thiết kế CSDL, điều hướng, nền tảng phát triển/triển khai, bảo mật, chịu lỗi, chịu tải, hiệu quả đồng thời, kết nối, thiết kế kiểm thử (17 thành phần).",
              "Tài liệu quy trình xem xét thiết kế; Chuẩn/biểu mẫu nêu ưu–nhược điểm kiến trúc & phương án thay thế; Checklist kiểm tra tính đầy đủ, chính xác.",
            ],
            [
              "Thiết kế chi tiết",
              "Đặc tả chi tiết từng đơn vị chương trình, màn hình giao diện, báo cáo, bảng dữ liệu để lập trình viên code trực tiếp.",
              "Rà soát sự nhất quán với thiết kế mức cao và bản đặc tả yêu cầu.",
            ],
            [
              "Pha Lập trình (Phát triển)",
              "Tạo CSDL/bảng, thư viện liên kết động, giao diện, báo cáo, kế hoạch Unit Test, các thành phần bảo mật/hiệu quả/chịu lỗi.",
              "Chuẩn nội bộ & hướng dẫn lập trình (đặt tên, cấu trúc code, phòng ngừa lỗi); đặc biệt chú trọng Quản lý thay đổi (Change Mgmt) và Quản lý cấu hình (Config Mgmt) để tránh thay đổi không kiểm soát.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-2-3-1",
          question: "Trong mục 2.2.2, 5 nhóm yêu cầu PHI CHỨC NĂNG của bản đặc tả bao gồm những gì?",
          options: [
            "Khả năng chịu tải, Intended use, Tính tin cậy, Tính an toàn, Tính bảo mật",
            "Giao diện, Báo cáo, Cơ sở dữ liệu, Mạng, Phần cứng",
            "Ngân sách, Tiến độ, Nhân sự, Hợp đồng, Bảo hành",
            "Unit test, Integration test, System test, UAT, Regression test",
          ],
          correctIndex: 0,
          explanation:
            "Slide 98 liệt kê rõ 6 nội dung của đặc tả: Chức năng + 5 nhóm Phi chức năng: (a) Khả năng chịu tải, (b) Intended use, (c) Tính tin cậy, (d) Tính an toàn, (e) Tính bảo mật.",
        },
        {
          id: "q-2-3-2",
          question: "Hai giai đoạn của hoạt động 'Đảm bảo chất lượng hợp đồng' theo đúng thứ tự là gì?",
          options: [
            "Ký hợp đồng → Rà soát mã nguồn",
            "Rà soát bản dự thảo đề xuất → Rà soát bản dự thảo hợp đồng trước khi ký",
            "Rà soát đặc tả chi tiết → Rà soát biên bản nghiệm thu",
            "Rà soát kế hoạch test → Rà soát chi phí bảo trì",
          ],
          correctIndex: 1,
          explanation:
            "Slide 97: Giai đoạn 1 là rà soát bản dự thảo đề xuất trước khi giao khách hàng; Giai đoạn 2 là rà soát bản dự thảo hợp đồng trước khi ký.",
        },
        {
          id: "q-2-3-3",
          question: "Ngoài chuẩn coding và hướng dẫn lập trình, hai hoạt động quản trị nào được nhấn mạnh là rất quan trọng để đảm bảo chất lượng code ở pha lập trình?",
          options: [
            "Quản lý marketing và Quản lý bán hàng",
            "Quản lý thay đổi và Quản lý cấu hình",
            "Quản lý thiết bị phần cứng và Quản lý văn phòng",
            "Quản lý đào tạo người dùng cuối và Quản lý thanh toán",
          ],
          correctIndex: 1,
          explanation:
            "Slide 105: Những thay đổi không được kiểm soát có thể dẫn tới lỗi. Vì vậy, quản lý thay đổi và quản lý cấu hình rất quan trọng trong đảm bảo chất lượng code.",
        },
      ],
      essay: {
        id: "e-2-3",
        question:
          "Tại sao chuyên viên phân tích nghiệp vụ khi lấy đặc tả người dùng không nên chỉ phỏng vấn ban giám đốc mà phải gặp cả người dùng cuối và trưởng các bộ phận? Nêu 3 công cụ SQA dùng để đảm bảo chất lượng đặc tả.",
        hint: "Liên hệ sự khác biệt góc nhìn giữa lãnh đạo (mục tiêu tổng thể) và người dùng cuối (thao tác thực tế hàng ngày), đồng thời nhắc lại 3 công cụ ở Slide 100.",
        minChars: 70,
        modelAnswer:
          "Ban giám đốc nắm rõ mục tiêu chiến lược và ngân sách nhưng thường không trực tiếp thao tác nghiệp vụ chi tiết hàng ngày; ngược lại, người dùng cuối và trưởng bộ phận hiểu rõ các quy trình thực tế, ngoại lệ và khó khăn khi vận hành. Việc gặp đủ cả 3 nhóm và trình bày lại để lấy phản hồi giúp tránh bỏ sót hoặc hiểu sai yêu cầu. Ba công cụ đảm bảo chất lượng đặc tả gồm: (1) Tài liệu quy trình (phương pháp thu thập, phân tích, tổng hợp), (2) Chuẩn, hướng dẫn và biểu mẫu (standard, guideline, template), và (3) Danh sách kiểm tra (checklist) để đảm bảo tính đầy đủ.",
        rubricPoints: [
          {
            label: "Giải thích lý do cần gặp đủ 3 nhóm (người dùng cuối, trưởng bộ phận, quản lý)",
            keywords: ["người dùng cuối", "trưởng bộ phận", "nghiệp vụ", "phản hồi", "sót"],
          },
          {
            label: "Nêu đúng 3 công cụ SQA đặc tả (quy trình, chuẩn/biểu mẫu, checklist)",
            keywords: ["quy trình", "chuẩn", "biểu mẫu", "template", "checklist"],
          },
        ],
      },
    },
    {
      id: "2.4",
      chapterId: 2,
      code: "2.4",
      title: "Tổng quan kiểm thử, Tầm quan trọng, Nguyên tắc & Lỗi phổ biến",
      slideRange: "Slide 106–122",
      durationMin: 14,
      objectives: [
        "Phát biểu khái niệm kiểm thử theo Glenford Myers và IEEE, hiểu mối quan hệ Testing ⊂ Quality Assurance.",
        "Giải thích đường cong chi phí sửa lỗi theo giai đoạn (Capers Jones) và ví dụ rút tiền ATM 250$.",
        "Trình bày 3 nguyên tắc cốt lõi (truy xuất yêu cầu, lập kế hoạch sớm, ưu tiên theo rủi ro/Pareto 80-20) và 7 loại lỗi phổ biến.",
      ],
      blocks: [
        { type: "heading", text: "Khái niệm, Quan hệ với SQA & Mục tiêu kiểm thử" },
        {
          type: "bullets",
          items: [
            "Glenford Myers: Kiểm thử là quá trình vận hành chương trình để tìm ra lỗi.",
            "IEEE: (1) Vận hành hệ thống/thành phần dưới điều kiện xác định, quan sát/ghi nhận kết quả và đánh giá; (2) Phân tích phần mềm để tìm sự khác biệt giữa điều kiện thực tế và điều kiện yêu cầu.",
            "Testing vs SQA (Slide 107): Kiểm thử chỉ là MỘT phần nằm trong tập hợp rộng lớn của Đảm bảo chất lượng (SQA còn gồm tiêu chuẩn phát triển, kiểm soát phiên bản, quản lý thay đổi/cấu hình, quản lý phát hành, đo lường chất lượng, phân tích lỗi, đào tạo).",
            "4 Mục tiêu kiểm thử: Tìm càng nhiều lỗi càng tốt trong thời gian & nguồn lực giới hạn; chứng minh sản phẩm phù hợp đặc tả; xác thực chất lượng với chi phí/nỗ lực tối thiểu; thiết kế tài liệu test có hệ thống và hiệu quả.",
          ],
        },
        { type: "heading", text: "Tầm quan trọng của kiểm thử & Chi phí sửa lỗi" },
        {
          type: "diagram",
          diagramId: "cost-of-bugs",
          title: "Chi phí sửa lỗi tăng theo hàm mũ qua các giai đoạn (Capers Jones, 1996 — Slide 114–115)",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Ví dụ máy ATM giới hạn 250$/giao dịch (Slide 118)",
          text: "Tester 1 chỉ thử 50$, 150$, 250$ thấy nhả đúng tiền rồi kết luận 'đạt' — đây là tư duy sai (chỉ chứng minh chạy đúng). Tester 2 thử 300$ và phát hiện máy vẫn nhả 300$ thay vì báo vượt hạn mức → phát hiện lỗi nghiêm trọng! Kiểm thử phải nhằm TÌM RA LỖI chứ không chỉ chứng minh phần mềm hoạt động bình thường.",
        },
        { type: "heading", text: "7 nhóm lỗi phổ biến & Các nguyên tắc kiểm thử (Slide 109, 120–122)" },
        {
          type: "bullets",
          title: "7 loại lỗi phổ biến cần lưu ý",
          items: [
            "1. Liên quan đến biên (Boundary-Related): xử lý sai ranh giới miền dữ liệu, vượt kích thước mảng, tràn bộ nhớ đệm.",
            "2. Tính toán / Thuật toán • 3. Luồng điều khiển • 4. Xử lý / Diễn giải dữ liệu • 5. Giao diện người dùng.",
            "6. Lỗi xử lý ngoại lệ (chia cho 0, mất mạng, thiếu tệp tin mà không có mã đón nhận gây dừng đột ngột).",
            "7. Lỗi kiểm soát phiên bản.",
          ],
        },
        {
          type: "bullets",
          title: "3 Nguyên tắc kiểm thử & Đối tượng kiểm thử (Artifacts)",
          items: [
            "Truy xuất nguồn gốc: Mọi bài kiểm thử phải truy xuất được về yêu cầu khách hàng (lỗi nghiêm trọng nhất là không đáp ứng yêu cầu).",
            "Lập kế hoạch sớm: Bắt đầu ngay từ giai đoạn đầu; test case chi tiết có thể định nghĩa ngay sau khi hoàn tất thiết kế.",
            "Ưu tiên theo rủi ro & Nguyên lý Pareto (80/20): Không thể kiểm thử vét cạn mọi thứ; ~80% lỗi thường tập trung ở 20% module phức tạp nhất.",
            "Kiểm thử toàn bộ sản phẩm trung gian (Artifacts): Yêu cầu (đầy đủ? mâu thuẫn? kiểm thử được?), Thiết kế, Hệ thống triển khai và Tài liệu.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-2-4-1",
          question: "Theo số liệu của Capers Jones (Slide 114), phần lớn lỗi (khoảng 85%) được đưa vào ở giai đoạn nào và chi phí sửa một lỗi sau phát hành (Post Release) lên tới khoảng bao nhiêu so với lúc Coding ($25)?",
          options: [
            "Đưa vào ở giai đoạn Testing; chi phí sửa sau phát hành là $130",
            "Đưa vào ở giai đoạn Coding (85%); chi phí sửa sau phát hành lên tới $14,000",
            "Đưa vào ở giai đoạn Field Test; chi phí sửa giữ nguyên $25 ở mọi giai đoạn",
            "Đưa vào ở giai đoạn Post Release; chi phí sửa giảm dần theo thời gian",
          ],
          correctIndex: 1,
          explanation:
            "Biểu đồ Capers Jones (Slide 114): ~85% defects đưa vào ở pha Coding (sửa tốn $25), Unit Test ($130), Funct Test ($250), Field Test ($1,000), và Post Release vọt lên $14,000.",
        },
        {
          id: "q-2-4-2",
          question: "Nguyên lý Pareto áp dụng trong kiểm thử phần mềm (Slide 120) phát biểu điều gì?",
          options: [
            "80% thời gian dự án phải dành cho việc viết mã nguồn",
            "Khoảng 80% lỗi hệ thống thường xuất phát từ khoảng 20% các module hoặc thành phần phức tạp nhất",
            "Chỉ cần kiểm thử 20% yêu cầu của khách hàng là đủ",
            "80% lỗi do khách hàng gây ra và 20% do lập trình viên",
          ],
          correctIndex: 1,
          explanation:
            "Slide 120: Nguyên lý Pareto trong kiểm thử cho thấy ~80% lỗi tập trung ở 20% các module phức tạp nhất → cần ưu tiên kiểm thử dựa trên rủi ro.",
        },
        {
          id: "q-2-4-3",
          question: "Bài học rút ra từ ví dụ máy ATM rút tối đa 250$/giao dịch là gì?",
          options: [
            "Chỉ cần thử 3 giá trị hợp lệ (50$, 150$, 250$) là đủ chứng minh hệ thống không có lỗi",
            "Kiểm thử không chỉ để chứng minh chương trình chạy đúng dữ liệu hợp lệ, mà phải thiết kế tình huống bất hợp lệ/vượt biên (300$) để phát hiện lỗi",
            "Máy ATM không cần kiểm thử chức năng mà chỉ cần kiểm thử hiệu năng",
            "Người kiểm thử 1 làm tốt hơn vì không gây báo lỗi cho hệ thống",
          ],
          correctIndex: 1,
          explanation:
            "Slide 117–118 chỉ rõ: kiểm thử phải nhằm tìm ra lỗi (như thử 300$ vượt hạn mức 250$) nhằm tăng độ tin cậy, không chỉ thử các ca bình thường.",
        },
        {
          id: "q-2-4-4",
          question: "Phát biểu nào đúng về mối quan hệ giữa Testing và Quality Assurance (QA)?",
          options: [
            "Testing và QA là hai khái niệm hoàn toàn đồng nghĩa",
            "QA là một phần nhỏ nằm bên trong Testing",
            "Testing là một hoạt động nằm bên trong phạm vi rộng lớn hơn của Quality Assurance",
            "Testing và QA hoàn toàn độc lập, không liên quan nhau",
          ],
          correctIndex: 2,
          explanation:
            "Biểu đồ Venn Slide 107 thể hiện rõ vòng tròn Testing nằm bên trong vòng tròn lớn Quality Assurance.",
        },
      ],
      essay: {
        id: "e-2-4",
        question:
          "Giải thích vì sao một dự án phần mềm cần đầu tư kiểm thử và rà soát ngay từ pha yêu cầu/thiết kế thay vì đợi đến khi code xong mới kiểm thử. Sử dụng số liệu chi phí sửa lỗi và nguyên lý Pareto trong bài giảng để củng cố lập luận.",
        hint: "Nhắc đến chi phí sửa lỗi tăng gấp 5–20 lần (hoặc từ $25 lên $14,000 sau phát hành), lỗi yêu cầu dẫn đến làm sai toàn bộ sản phẩm, và ưu tiên rủi ro theo Pareto 80/20.",
        minChars: 80,
        modelAnswer:
          "Theo Capers Jones và mô hình bậc thang chi phí (Slide 114–115), sửa một lỗi ở giai đoạn yêu cầu/thiết kế tốn chi phí tối thiểu (chỉ khoảng $25 ở coding), nhưng nếu để lọt đến lúc kiểm thử chi phí tăng gấp 8 lần, triển khai gấp 10 lần và bảo trì/sau phát hành tăng gấp 20 lần (lên tới $14,000). Đặc biệt, sai sót ở đặc tả yêu cầu nếu không kiểm tra sớm sẽ khiến toàn bộ thiết kế và lập trình đi chệch hướng, bàn giao sai sản phẩm. Bên cạnh đó, vì không đủ tài nguyên để kiểm thử vét cạn mọi thứ, lập kế hoạch kiểm thử sớm kết hợp nguyên lý Pareto (80% lỗi nằm ở 20% module phức tạp) giúp tập trung nguồn lực vào vùng rủi ro cao nhất.",
        rubricPoints: [
          {
            label: "Nêu được quy luật chi phí sửa lỗi tăng mạnh theo thời gian (số liệu cụ thể)",
            keywords: ["chi phí", "20 lần", "14,000", "25", "tăng", "sớm"],
          },
          {
            label: "Chỉ ra hậu quả của lỗi ở pha yêu cầu/thiết kế lan truyền về sau",
            keywords: ["yêu cầu", "thiết kế", "lan truyền", "sai sản phẩm", "sửa"],
          },
          {
            label: "Vận dụng nguyên lý Pareto 80/20 hoặc ưu tiên theo rủi ro",
            keywords: ["pareto", "80", "20", "rủi ro", "ưu tiên"],
          },
        ],
      },
    },
    {
      id: "2.5",
      chapterId: 2,
      code: "2.5",
      title: "Phân loại kiểm thử, Khái niệm Test Case, Vai trò & Hạn chế",
      slideRange: "Slide 123–150",
      durationMin: 16,
      objectives: [
        "Phân loại kiểm thử theo 4 trục: Mục đích (12 loại), Chiến lược (Thủ công vs Tự động), Phương pháp (Tĩnh vs Động), Kỹ thuật (Hộp trắng vs Hộp đen).",
        "Nắm vững bộ 3 thành phần của Test Case và phân biệt Kiểm thử nối tầng với Kiểm thử độc lập.",
        "Hiểu sơ đồ tổ chức đội kiểm thử, sự khác biệt tư duy giữa Lập trình viên và Kiểm thử độc lập, 5 lưu ý và 6 hạn chế của kiểm thử.",
      ],
      blocks: [
        { type: "heading", text: "Phân loại kiểm thử theo 4 tiêu chí (Slide 123–140)" },
        {
          type: "bullets",
          title: "1. Theo Mục đích kiểm thử (12 loại — Slide 124)",
          items: [
            "Đơn vị/module • Cấu hình • Sơ lược (Smoke testing) • Chức năng • Tích hợp • Hồi quy (Regression) • Hệ thống • Tải dữ liệu (Load) • Tải trọng (Stress) • Hiệu suất (Performance) • Chấp nhận (UAT) • Bảo mật (Security).",
          ],
        },
        {
          type: "table",
          caption: "2. Theo Chiến lược: Kiểm thử Thủ công (Manual) vs Tự động (Automation) (Slide 125–131)",
          headers: ["Tiêu chí", "Kiểm thử thủ công (Manual)", "Kiểm thử tự động (Automation)"],
          rows: [
            ["Cách thực hiện", "Làm bằng tay từ viết test case đến thực thi (Jira, Trello, TestRail, Excel, Postman, SQL, Chrome DevTools).", "Viết automation scripts chạy qua công cụ (Selenium, Appium, JMeter, LoadRunner, TestComplete, UFT/QTP...)."],
            ["Ưu điểm", "Linh hoạt cho exploratory testing; tốt khi kiểm tra lần đầu, giao diện UI/UX; chi phí tool thấp; thay đổi nhỏ ít tốn công sửa script.", "Ổn định, tin cậy khi lặp đi lặp lại nhiều lần; giảm thao tác nhàm chán; giảm chi phí dài hạn; bắt buộc cho Load/Performance test."],
            ["Nhược điểm", "Tốn thời gian khi chạy lại mỗi lần release; dễ sai sót do yếu tố con người; khó làm performance/stress test.", "Chi phí đầu tư ban đầu lớn; KHÔNG THỂ thay thế hoàn toàn thủ công vì không thể tự động hóa mọi thứ."],
          ],
        },
        {
          type: "table",
          caption: "3. Theo Phương pháp: Kiểm thử Tĩnh (Static) vs Kiểm thử Động (Dynamic) (Slide 132–137)",
          headers: ["Khía cạnh", "Kiểm thử Tĩnh (Static Testing)", "Kiểm thử Động (Dynamic Testing)"],
          rows: [
            ["Thực thi mã nguồn?", "KHÔNG chạy chương trình; kiểm tra tài liệu, thuật toán, mã nguồn.", "CÓ chạy mã lập trình thực tế với các ca kiểm thử."],
            ["Thời điểm & Vai trò", "Giai đoạn đầu chu kỳ (trước triển khai code), thuộc bước Xác minh (Verification).", "Giai đoạn sau (sau triển khai code), thuộc giai đoạn Xác nhận (Validation)."],
            ["Kỹ thuật tiêu biểu", "Informal Review, Walkthrough, Technical Review, Inspection, Static Analysis (công cụ quét tĩnh).", "Unit Testing, Integration Testing, System Testing, Acceptance Testing (chức năng & phi chức năng)."],
            ["Hạn chế", "Tốn nhân lực họp nếu làm thủ công; không phát hiện được lỗi runtime.", "Phạm vi xác nhận hẹp hơn trong thời gian ngắn (chỉ các đường/dữ liệu được chạy)."],
          ],
        },
        {
          type: "bullets",
          title: "4. Theo Kỹ thuật: Hộp trắng vs Hộp đen & Phủ kiểm thử (Slide 138–140)",
          items: [
            "Kiểm thử hộp trắng (White-box): Góc nhìn thực hiện, biết rõ cấu trúc bên trong, kiểm thử phủ lệnh/nhánh/điều kiện con, xác minh luồng logic & loại bỏ code thừa.",
            "Kiểm thử hộp đen (Black-box): Góc nhìn sử dụng, dựa vào yêu cầu & đặc tả, không cần biết mã nguồn bên trong, xác minh chức năng & trải nghiệm người dùng.",
            "Phủ kiểm thử (Coverage): Tỷ lệ các thành phần thực sự được kiểm thử so với tổng thể (lệnh, điểm quyết định, điều kiện con, đường thi hành). Phủ càng lớn độ tin cậy càng cao.",
          ],
        },
        { type: "heading", text: "Test Case, Vai trò đội kiểm thử, 5 Lưu ý & 6 Hạn chế (Slide 141–150)" },
        {
          type: "callout",
          variant: "key",
          title: "Bộ 3 thông tin của một Ca kiểm thử (Test Case — Slide 142)",
          text: "Test Case = { Tập dữ liệu đầu vào (Input), Thứ tự thực hiện (Steps), Tập kết quả kỳ vọng (Expected Output) }. Khi thiết kế có 2 cách: Kiểm thử nối tầng (nhỏ gọn nhưng 1 ca sai kéo theo ca sau sai) vs Kiểm thử độc lập (chạy bất cứ lúc nào nhưng cồng kềnh, khó bảo trì).",
        },
        {
          type: "bullets",
          title: "5 điểm cần lưu ý & 6 hạn chế cố hữu của kiểm thử (Slide 149–150)",
          items: [
            "5 lưu ý: (1) Chất lượng phần mềm do khâu THIẾT KẾ quyết định, không phải khâu kiểm thử; (2) Tính dễ kiểm thử phụ thuộc cấu trúc chương trình; (3) Người kiểm thử nên độc lập với người phát triển ('How can I break it?' vs 'How can I make it?'); (4) Dữ liệu thử cho kết quả bình thường ít ý nghĩa, cần dữ liệu tìm ra lỗi; (5) Thêm ca thử mới cần thử lại ca cũ (hồi quy) tránh ảnh hưởng lan truyền.",
            "6 hạn chế: (1) Không chắc đặc tả đúng hoàn toàn; (2) Không chắc hệ thống/tool test là đúng; (3) Không có tool nào phù hợp mọi phần mềm; (4) Tester không chắc hiểu đầy đủ sản phẩm; (5) Không đủ tài nguyên test mọi thứ; (6) KHÔNG THỂ tìm ra tất cả các lỗi.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-2-5-1",
          question: "Một ca kiểm thử (Test Case) tiêu chuẩn theo bài giảng bao gồm bộ 3 thông tin nào?",
          options: [
            "Tên lập trình viên, ngày viết code và ngôn ngữ lập trình",
            "Tập dữ liệu đầu vào, thứ tự thực hiện và tập kết quả kỳ vọng",
            "Ngân sách dự án, công cụ kiểm thử và tên khách hàng",
            "Số dòng lệnh, độ phức tạp vòng lặp và số lỗi tìm được",
          ],
          correctIndex: 1,
          explanation:
            "Slide 142 định nghĩa: Test case gồm bộ 3 thông tin { tập dữ liệu đầu vào, thứ tự thực hiện, tập kết quả kỳ vọng }.",
        },
        {
          id: "q-2-5-2",
          question: "Kỹ thuật nào dưới đây thuộc về Kiểm thử Tĩnh (Static Testing)?",
          options: [
            "Unit Testing và Integration Testing",
            "Load Testing và Stress Testing",
            "Walkthrough, Inspection, Technical Review và Static Analysis",
            "User Acceptance Testing (UAT)",
          ],
          correctIndex: 2,
          explanation:
            "Slide 133–134: Các kỹ thuật kiểm thử tĩnh gồm Informal Review, Walkthrough, Technical Review, Inspection và Static Analysis (không thực thi mã nguồn).",
        },
        {
          id: "q-2-5-3",
          question: "Nhược điểm chính của cách thiết kế 'Kiểm thử nối tầng' so với 'Kiểm thử độc lập' là gì?",
          options: [
            "Mỗi ca kiểm thử quá cồng kềnh và phức tạp",
            "Nếu một ca kiểm thử trước bị sai sẽ dẫn tới các ca kiểm thử xây dựng dựa trên nó sai theo",
            "Không thể áp dụng cho kiểm thử chức năng",
            "Bắt buộc phải viết mã nguồn bằng ngôn ngữ C",
          ],
          correctIndex: 1,
          explanation:
            "Slide 143: Kiểm thử nối tầng giúp mỗi ca nhỏ và đơn giản hơn, nhưng nhược điểm là nếu một ca sai sẽ kéo theo ca phụ thuộc sai theo.",
        },
        {
          id: "q-2-5-4",
          question: "Theo Slide 149 (Các điểm cần lưu ý khi kiểm thử), yếu tố nào thực sự quyết định chất lượng phần mềm?",
          options: [
            "Khâu kiểm thử cuối cùng",
            "Khâu thiết kế phần mềm",
            "Số lượng công cụ tự động mua bản quyền",
            "Số lần phát hành phiên bản Beta",
          ],
          correctIndex: 1,
          explanation:
            "Slide 149 điểm 1: 'Chất lượng phần mềm không phải do khâu kiểm thử mà do khâu thiết kế quyết định.'",
        },
      ],
      essay: {
        id: "e-2-5",
        question:
          "Vì sao bài giảng khẳng định 'Người kiểm thử nên làm việc độc lập với người phát triển' và 'Kiểm thử tự động không thể thay thế hoàn toàn kiểm thử thủ công'? Phân tích ngắn gọn cả hai nhận định.",
        hint: "Nhắc tới thiên kiến tâm lý ('Chắc là đúng rồi' vs 'Thêm một lỗi nữa nè' / 'How can I make it?' vs 'How can I break it?') và thế mạnh của kiểm thử thủ công (exploratory, UI/UX, chi phí đầu tư, những thứ không tự động hóa được).",
        minChars: 80,
        modelAnswer:
          "1) Người kiểm thử cần độc lập vì lập trình viên thường có tâm lý chủ quan ('Chắc là đúng rồi', tư duy xây dựng 'How can I make it?') nên khó tự phát hiện sai sót trong chính giả định của mình; trong khi kiểm thử viên độc lập tiếp cận khách quan với tâm thế tìm lỗi ('How can I break it?') giúp phát hiện nhiều lỗi tiềm ẩn hơn. 2) Kiểm thử tự động rất mạnh cho test hồi quy lặp lại nhiều lần và kiểm thử hiệu năng/tải, nhưng chi phí đầu tư ban đầu cao và không thể tự động hóa mọi thứ — đặc biệt là kiểm thử khám phá (exploratory), cảm nhận trực quan về UI/UX và các tính năng mới thay đổi liên tục vốn cần tư duy linh hoạt của kiểm thử thủ công.",
        rubricPoints: [
          {
            label: "Giải thích thiên kiến tâm lý giữa Lập trình viên và Kiểm thử độc lập",
            keywords: ["chủ quan", "độc lập", "tìm lỗi", "lập trình viên", "khách quan"],
          },
          {
            label: "Nêu đúng thế mạnh không thể thay thế của kiểm thử thủ công (exploratory, UI/UX)",
            keywords: ["khám phá", "exploratory", "ui", "giao diện", "linh hoạt"],
          },
          {
            label: "Nêu được vai trò bổ trợ của tự động hóa (lặp lại, load/performance, chi phí ban đầu)",
            keywords: ["lặp lại", "hiệu năng", "load", "chi phí", "tự động"],
          },
        ],
      },
    },
  ],
}
