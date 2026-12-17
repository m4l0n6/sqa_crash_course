import type { Chapter } from "@/types/course"

export const chapter7: Chapter = {
  id: 7,
  code: "Chương 7",
  title: "Các công cụ SQA",
  summary:
    "Hệ sinh thái công cụ đảm bảo chất lượng phần mềm: Quản lý QA & Bug Life Cycle (Bugzilla, Redmine, JIRA), Unit Test (JUnit, Jtest, Sonar), Tự động hóa UI & API (Selenium, Appium, UFT, Postman, Apigee, Tosca), Hiệu năng (JMeter, LoadRunner), Bảo mật (OWASP ZAP) và Tháp kiểm thử.",
  slideRange: "Slide 368–393",
  sections: [
    {
      id: "7.1",
      chapterId: 7,
      code: "7.1",
      title: "Công cụ quản lý QA, Vòng đời lỗi (Bugzilla, Redmine, JIRA) & Unit Test",
      slideRange: "Slide 369–377",
      durationMin: 12,
      objectives: [
        "Liệt kê 6 nhiệm vụ chính của công cụ quản lý QA và các công cụ viết tài liệu.",
        "Trình bày sơ đồ Vòng đời lỗi (Bug Life Cycle) và so sánh Bugzilla, Redmine, Atlassian JIRA.",
        "Nhận diện nhóm công cụ kiểm thử đơn vị (JUnit, NUnit, PHPUnit, CppUnit, Parasoft Jtest, Sonar).",
      ],
      blocks: [
        { type: "heading", text: "6 nhiệm vụ của công cụ quản lý QA & Vòng đời lỗi (Slide 369–375)" },
        {
          type: "bullets",
          items: [
            "6 nhiệm vụ của công cụ quản lý QA: (1) Quản lý bản phát hành/chu kỳ dự án; (2) Quản lý tài liệu kiểm thử (test artifacts); (3) Thiết lập truy xuất nguồn gốc (traceability) & độ phủ (coverage); (4) Hỗ trợ thực thi (test suite, trạng thái); (5) Thu thập số liệu/báo cáo/biểu đồ; (6) Theo dõi lỗi & quản lý khiếm khuyết (defect management).",
            "Công cụ hỗ trợ viết tài liệu phổ biến: Microsoft Office Word, Excel, Project, PowerPoint.",
          ],
        },
        {
          type: "diagram",
          diagramId: "bug-lifecycle-tool",
          title: "Vòng đời lỗi tiêu chuẩn (Bug Life Cycle — Slide 371)",
        },
        {
          type: "table",
          caption: "So sánh 3 công cụ quản lý lỗi & dự án tiêu biểu (Slide 372–375)",
          headers: ["Công cụ", "Bản chất", "Tính năng / Trường hợp sử dụng nổi bật"],
          rows: [
            [
              "Bugzilla",
              "Phần mềm máy chủ quản lý lỗi mã nguồn mở",
              "Tìm kiếm nâng cao, thông báo & gửi/sửa bug qua email, theo dõi thời gian, bảo mật mạnh, tùy chỉnh và bản địa hóa.",
            ],
            [
              "Redmine",
              "Phần mềm quản trị dự án mã nguồn mở",
              "Đa dự án, phân quyền theo vai trò, biểu đồ Gantt & lịch, Wiki & diễn đàn riêng, tích hợp SCM (Git, SVN, CVS, Mercurial), tạo vấn đề qua email.",
            ],
            [
              "Atlassian JIRA",
              "Nền tảng quản lý Agile & Issue Tracking thương mại hàng đầu",
              "Xây dựng cho nhóm Agile (Scrum/Kanban): theo dõi bug, quản lý dự án, sản phẩm, quy trình, tác vụ, yêu cầu và test cases.",
            ],
          ],
        },
        { type: "heading", text: "Công cụ kiểm thử đơn vị & phân tích chất lượng mã nguồn (Slide 376–377)" },
        {
          type: "bullets",
          items: [
            "Họ xUnit đa ngôn ngữ: JUnit (Java), NUnit (.NET), PHPUnit (PHP), CppUnit (C++), TestDriven.NET, SQL Test (tSQLt).",
            "JUnit: Framework mã nguồn mở cho Java giúp lập trình viên viết và thực thi các bài kiểm thử đơn vị có thể lặp lại.",
            "Parasoft Jtest: Công cụ kiểm thử Java tự động & phân tích mã tĩnh (unit test, static analysis, hồi quy, phát hiện lỗi runtime, review code).",
            "Sonar (SonarQube): Nền tảng quản lý chất lượng mã nguồn mở Java chuyên phân tích liên tục và đo lường chất lượng mã nguồn dự án.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-7-1-1",
          question: "Trong sơ đồ Bug Life Cycle (Slide 371), từ trạng thái `Assigned`, ngoài nhánh đi tiếp sang `Fixed`, một báo cáo lỗi có thể bị rẽ sang 3 trạng thái ngoại lệ nào?",
          options: [
            "New, Verified, Closed",
            "Rejected (Từ chối), Deferred (Trì hoãn), Duplicate (Trùng lặp)",
            "Alpha, Beta, Production",
            "Pass, Fail, Untested",
          ],
          correctIndex: 1,
          explanation:
            "Sơ đồ Slide 371 chỉ rõ từ Assigned có thể rẽ sang 3 nhánh: Rejected, Deferred, Duplicate; hoặc được sửa → Fixed → Retested → Verified → Closed (hoặc Re-Opened).",
        },
        {
          id: "q-7-1-2",
          question: "Công cụ quản lý dự án & theo dõi vấn đề mã nguồn mở nào hỗ trợ sẵn Biểu đồ Gantt, Wiki riêng, Diễn đàn riêng và tích hợp Git/SVN (Slide 374)?",
          options: ["Redmine", "Postman", "Apache JMeter", "Appium"],
          correctIndex: 0,
          explanation:
            "Slide 374 liệt kê đầy đủ các tính năng trên của phần mềm nguồn mở Redmine.",
        },
        {
          id: "q-7-1-3",
          question: "Công cụ nào dưới đây là nền tảng quản lý chất lượng mã nguồn mở chuyên phân tích liên tục và đo lường chất lượng mã nguồn (Slide 377)?",
          options: ["LoadRunner", "Sonar", "Selenium IDE", "Wapiti"],
          correctIndex: 1,
          explanation:
            "Slide 377: Sonar là nền tảng quản lý chất lượng nguồn mở dành riêng cho liên tục phân tích và đo lường chất lượng mã nguồn.",
        },
        {
          id: "q-7-1-4",
          question: "Trong Bug Life Cycle (Slide 371), khi Tester kiểm thử lại (Retested) một lỗi ở trạng thái `Fixed` và thấy lỗi VẪN CÒN TỒN TẠI, lỗi sẽ chuyển sang trạng thái nào?",
          options: ["Verified", "Closed", "Re-Opened (rồi quay lại Assigned)", "Duplicate"],
          correctIndex: 2,
          explanation:
            "Slide 371: Nếu Retested không đạt → chuyển sang Re-Opened → gán lại (Assigned) để lập trình viên tiếp tục khắc phục.",
        },
      ],
      essay: {
        id: "e-7-1",
        question:
          "Một công ty phần mềm 40 người đang áp dụng Scrum và phát triển ứng dụng Java Spring Boot nhưng hay gặp tình trạng: quên theo dõi lỗi cũ, code nhiều mùi xấu (code smell) và thiếu bài test hàm tự động. Bạn sẽ đề xuất bộ công cụ nào từ Mục 7.1–7.2 và giải thích vai trò từng công cụ?",
        hint: "Kết hợp JIRA (hoặc Redmine) quản lý Agile & Bug Life Cycle + JUnit cho Unit Test lặp lại + Sonar (hoặc Jtest) để phân tích tĩnh và đo lường chất lượng mã nguồn liên tục.",
        minChars: 75,
        modelAnswer:
          "Với đội ngũ 40 người dùng Scrum và Java, bộ 3 công cụ phù hợp nhất là: (1) Atlassian JIRA để quản lý Sprint/Backlog theo Agile và theo dõi toàn bộ vòng đời lỗi (từ New → Assigned → Fixed → Retested → Verified → Closed), chấm dứt tình trạng thất lạc bug; (2) JUnit để lập trình viên viết và chạy tự động các bài kiểm thử đơn vị (Unit Test) lặp lại sau mỗi lần thay đổi code; (3) Sonar (hoặc Parasoft Jtest) để phân tích mã tĩnh liên tục, phát hiện sớm code smell, vi phạm chuẩn và đo lường độ phủ chất lượng mã nguồn.",
        rubricPoints: [
          {
            label: "Đề xuất JIRA (hoặc Redmine/Bugzilla) cho quản lý Scrum & vòng đời lỗi",
            keywords: ["jira", "redmine", "scrum", "vòng đời", "lỗi", "bug"],
          },
          {
            label: "Đề xuất JUnit cho kiểm thử đơn vị tự động trong Java",
            keywords: ["junit", "đơn vị", "unit", "java"],
          },
          {
            label: "Đề xuất Sonar (hoặc Jtest) cho phân tích tĩnh và đo lường chất lượng code",
            keywords: ["sonar", "jtest", "phân tích tĩnh", "đo lường", "chất lượng"],
          },
        ],
      },
    },
    {
      id: "7.2",
      chapterId: 7,
      code: "7.2",
      title: "Công cụ kiểm thử chức năng tự động (Selenium, UFT, Appium) & API",
      slideRange: "Slide 378–382",
      durationMin: 11,
      objectives: [
        "Phân biệt phạm vi sử dụng của Selenium (web, miễn phí), UFT (web & desktop, có phí) và Appium (mobile, miễn phí).",
        "Ghi nhớ chính xác vai trò 4 thành phần của bộ công cụ Selenium: IDE, RC, WebDriver và Grid.",
        "So sánh 3 công cụ kiểm thử API trong bài giảng: Tricentis Tosca, Apigee và Postman.",
      ],
      blocks: [
        { type: "heading", text: "Công cụ kiểm thử chức năng tự động & Bộ 4 thành phần Selenium (Slide 378–379)" },
        {
          type: "bullets",
          items: [
            "Selenium: Công cụ mã nguồn mở miễn phí phổ biến nhất cho kiểm thử tự động website, cộng đồng hỗ trợ mạnh mẽ.",
            "UFT (Unified Functional Testing): Công cụ có phí, kiểm thử cả website lẫn phần mềm chạy trên máy tính (desktop).",
            "Appium: Công cụ miễn phí chuyên kiểm thử tự động ứng dụng di động (Android/iOS).",
          ],
        },
        {
          type: "table",
          caption: "4 thành phần trong bộ công cụ Selenium (Slide 379)",
          headers: ["Thành phần", "Chức năng cốt lõi"],
          rows: [
            ["Selenium IDE", "Tiện ích mở rộng (plugin) trình duyệt cho phép ghi lại (record) các thao tác kiểm thử của tester."],
            ["Selenium RC (Remote Control)", "Khung kiểm thử tiên phong, hỗ trợ các thao tác phức tạp hơn quy trình ghi phát tuần tự đơn thuần."],
            ["Selenium WebDriver", "Công cụ thay thế cho Selenium RC, có khả năng truyền lệnh trực tiếp đến trình duyệt và nhận kết quả trả về."],
            ["Selenium Grid", "Giúp rút ngắn thời gian thực thi bằng cách chạy SONG SONG các bài kiểm thử trên nhiều máy tính và trình duyệt cùng lúc."],
          ],
        },
        { type: "heading", text: "3 công cụ hỗ trợ kiểm thử API (Slide 380–382)" },
        {
          type: "table",
          caption: "So sánh Tricentis Tosca, Apigee và Postman",
          headers: ["Công cụ", "Đặc điểm nổi bật", "Chi phí / Triển khai"],
          rows: [
            [
              "Tricentis Tosca",
              "Kiểm thử liên tục cho Agile/DevOps dựa trên mô hình (model-based); hỗ trợ đa giao thức (HTTPS, REST, JMS, AMQP, RabbitMQ, IBM MQ, NET TCP); giảm thời gian test hồi quy.",
              "Mất phí (thương mại).",
            ],
            [
              "Apigee",
              "Kiểm thử & quản trị hiệu suất API trên đám mây (viết bằng JavaScript), hỗ trợ Swagger, tạo proxy từ đặc tả OpenAPI, theo dõi lưu lượng & thời gian phản hồi.",
              "Mất phí hàng tháng (có bản dùng thử miễn phí); chạy cloud/on-prem/hybrid.",
            ],
            [
              "Postman",
              "Nền tảng thiết kế, xây dựng & kiểm thử API cực kỳ dễ dùng; hỗ trợ đầy đủ HTTP (GET, POST, PUT, DELETE...), chỉnh sửa Header, nhận kết quả dạng Text/JSON/XML/Hình ảnh.",
              "Đa nền tảng (Windows, macOS, Linux); dễ tiếp cận.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-7-2-1",
          question: "Thành phần nào trong bộ Selenium giúp rút ngắn thời gian chạy bằng cách thực thi SONG SONG các bài kiểm thử trên nhiều máy tính và trình duyệt cùng lúc?",
          options: [
            "Selenium IDE",
            "Selenium RC",
            "Selenium WebDriver",
            "Selenium Grid",
          ],
          correctIndex: 3,
          explanation:
            "Slide 379: Selenium Grid giúp rút ngắn thời gian thực thi bằng cách chạy các bài kiểm thử song song trên nhiều máy tính và trình duyệt cùng lúc.",
        },
        {
          id: "q-7-2-2",
          question: "Trong bộ Selenium, công cụ nào ra đời để thay thế cho Selenium RC và có khả năng truyền lệnh TRỰC TIẾP đến trình duyệt?",
          options: [
            "Selenium IDE",
            "Selenium WebDriver",
            "Selenium Grid",
            "Appium",
          ],
          correctIndex: 1,
          explanation:
            "Slide 379: Selenium WebDriver là công cụ thay thế cho Selenium RC, truyền lệnh trực tiếp đến trình duyệt và trả về kết quả.",
        },
        {
          id: "q-7-2-3",
          question: "Công cụ miễn phí nào trong bài giảng chuyên dùng cho kiểm thử tự động ứng dụng di động (Mobile App)?",
          options: ["Appium", "UFT", "Bugzilla", "Sonar"],
          correctIndex: 0,
          explanation: "Slide 378: Appium là công cụ miễn phí dùng để kiểm thử ứng dụng di động.",
        },
        {
          id: "q-7-2-4",
          question: "Công cụ kiểm thử API nào được viết bằng JavaScript, chạy trên đám mây, hỗ trợ Swagger và tạo proxy API từ đặc tả API mở (Slide 381)?",
          options: ["Postman", "Apigee", "Selenium RC", "JUnit"],
          correctIndex: 1,
          explanation:
            "Slide 381 mô tả chi tiết Apigee với các đặc điểm: kiểm thử API trên đám mây, viết bằng JavaScript, hỗ trợ Swagger và tạo proxy từ đặc tả API mở.",
        },
      ],
      essay: {
        id: "e-7-2",
        question:
          "Một sản phẩm thương mại điện tử có 3 thành phần: Website bán hàng (cần chạy tự động trên Chrome, Firefox, Edge), App di động Android/iOS, và hệ thống REST API backend. Hãy đề xuất bộ công cụ tự động hóa miễn phí/dễ triển khai từ Mục 7.3–7.4 cho từng thành phần và giải thích cách tăng tốc chạy test trên nhiều trình duyệt.",
        hint: "Web → Selenium WebDriver + Selenium Grid (chạy song song đa trình duyệt); Mobile → Appium; REST API → Postman.",
        minChars: 75,
        modelAnswer:
          "Bộ công cụ tối ưu gồm: (1) Website: dùng Selenium WebDriver để viết kịch bản kiểm thử tự động gửi lệnh trực tiếp tới trình duyệt, kết hợp với Selenium Grid để chạy song song đồng thời trên nhiều máy và nhiều trình duyệt (Chrome, Firefox, Edge), giúp rút ngắn đáng kể thời gian kiểm thử hồi quy; (2) Ứng dụng di động Android/iOS: dùng Appium (miễn phí, tương thích mô hình WebDriver); (3) Hệ thống REST API backend: dùng Postman để thiết kế và kiểm thử các phương thức HTTP (GET, POST, PUT, DELETE), cấu hình header và kiểm chứng phản hồi JSON.",
        rubricPoints: [
          {
            label: "Chọn đúng Selenium WebDriver + Selenium Grid cho Web và giải thích chạy song song",
            keywords: ["selenium", "webdriver", "grid", "song song"],
          },
          {
            label: "Chọn đúng Appium cho ứng dụng di động",
            keywords: ["appium", "di động", "mobile"],
          },
          {
            label: "Chọn đúng Postman (hoặc Apigee/Tosca) cho kiểm thử REST API",
            keywords: ["postman", "api", "http", "json"],
          },
        ],
      },
    },
    {
      id: "7.3",
      chapterId: 7,
      code: "7.3",
      title: "Công cụ kiểm thử Hiệu năng, Bảo mật (OWASP ZAP) & Tháp kiểm thử",
      slideRange: "Slide 383–393",
      durationMin: 13,
      objectives: [
        "Phân biệt Load Testing, Volume Testing và Stress Testing; nắm vững ưu điểm của Apache JMeter, LoadRunner và Pylot.",
        "Trình bày các công cụ kiểm thử bảo mật (OWASP ZAP, Wapiti, W3af), 9 tiện ích của ZAP và nhóm lỗ hổng OWASP Top 10.",
        "Hiểu mô hình Tháp kiểm thử (Test Pyramid) và biết ánh xạ loại kiểm thử với công cụ QA chuẩn trong dự án.",
      ],
      blocks: [
        { type: "heading", text: "Kiểm thử Hiệu năng: Load, Volume, Stress & Công cụ (Slide 383–386)" },
        {
          type: "bullets",
          items: [
            "Load testing: Kiểm tra hệ thống có tiếp tục hoạt động tốt ở một mức tải cụ thể (lượng lớn dữ liệu hoặc người dùng đồng thời) hay không.",
            "Volume testing: Kiểm tra chức năng dưới khối lượng dữ liệu lớn • Stress testing: Kiểm tra tính tin cậy khi đẩy vượt ngưỡng tải.",
            "LoadRunner: Thương mại, hỗ trợ >50 công nghệ/giao thức, công cụ tương quan tự động, mở rộng trên public cloud, tích hợp CI/CD.",
            "Pylot: Mã nguồn mở chạy thử nghiệm tải HTTP đồng thời và xuất báo cáo số liệu.",
            "Apache JMeter: Mã nguồn mở viết hoàn toàn bằng Java, đa nền tảng (Windows/Linux/macOS), hỗ trợ HTTP/HTTPS, có Test IDE ghi kịch bản và chế độ dòng lệnh CLI (Non-GUI) nhẹ cho chạy tải lớn, đa luồng, báo cáo HTML động, trích xuất tương quan HTML/JSON/XML.",
          ],
        },
        { type: "heading", text: "Kiểm thử Bảo mật: OWASP ZAP, Wapiti, W3af (Slide 387–390)" },
        {
          type: "bullets",
          items: [
            "OWASP ZAP (Zed Attack Proxy): Mã nguồn mở đa nền tảng phát hiện lỗ hổng OWASP Top 10 (Injection, Broken Authentication, XSS, Broken Access Control, Security Misconfiguration, Sensitive Data Exposure, CSRF...).",
            "9 tiện ích nổi bật của ZAP: (1) Intercepting Proxy chặn giữa user và web; (2) Automated scanner (chủ động); (3) Passive scanner (thụ động); (4) Brute Force scanner (Dir Buster tìm cây thư mục); (5) Spider dò URL; (6) Fuzzer (JbroFuz); (7) Port scanner; (8) Dynamic SSL certificates (MiTM giải mã HTTPS); (9) Báo cáo HTML/XML.",
            "Wapiti: Mã nguồn mở chạy dòng lệnh (CLI) kiểm tra lỗ hổng web bằng phương pháp hộp đen.",
            "W3af: Khung kiểm thử bảo mật web xây dựng bằng Python, phát hiện hơn 200 loại lỗ hổng bảo mật web.",
          ],
        },
        { type: "heading", text: "Các công cụ khác & Áp dụng Tháp kiểm thử trong dự án (Slide 391–393)" },
        {
          type: "diagram",
          diagramId: "test-pyramid",
          title: "Tháp kiểm thử (Test Pyramid) & Bản đồ công cụ QA áp dụng trong dự án (Slide 392–393)",
        },
        {
          type: "bullets",
          title: "6 nhóm công cụ hỗ trợ kiểm thử bổ sung (Slide 391)",
          items: [
            "Incident Management Tools (quản lý sự cố) • Configuration Management Tools (quản lý cấu hình) • Coverage Measurement Tools (đo độ phủ kiểm thử) • Monitoring Tools (giám sát) • Database Testing Tools (kiểm thử CSDL) • Static Testing Tools (kiểm thử tĩnh).",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-7-3-1",
          question: "Trong các công cụ kiểm thử hiệu năng ở Slide 384–386, đặc điểm nào thuộc về Apache JMeter?",
          options: [
            "Chỉ chạy được duy nhất trên hệ điều hành Windows và bắt buộc dùng giao diện đồ họa",
            "Viết hoàn toàn bằng Java, hỗ trợ cả Test IDE lẫn chế độ dòng lệnh CLI (Non-GUI), đa luồng và xuất báo cáo HTML động",
            "Là công cụ kiểm thử bảo mật web viết bằng Python",
            "Chỉ dùng để vẽ biểu đồ Gantt quản lý tiến độ",
          ],
          correctIndex: 1,
          explanation:
            "Slide 386: Apache JMeter viết hoàn toàn bằng Java, đa nền tảng, có Test IDE và chế độ dòng lệnh CLI (Non-GUI/headless), đa luồng và báo cáo HTML động.",
        },
        {
          id: "q-7-3-2",
          question: "Bản chất cốt lõi của công cụ OWASP ZAP (Zed Attack Proxy — Slide 389) là gì?",
          options: [
            "Một trình biên dịch mã nguồn Java",
            "Một Intercepting Proxy chặn giữa người dùng và ứng dụng web, tích hợp quét tự động/thụ động, Spider, Fuzzer và phát hiện OWASP Top 10",
            "Một hệ quản trị cơ sở dữ liệu quan hệ",
            "Một tiện ích kiểm thử ứng dụng di động iOS",
          ],
          correctIndex: 1,
          explanation:
            "Slide 389: Bản chất ZAP là một Intercepting Proxy chặn giữa người dùng và ứng dụng web cùng 8 tiện ích bảo mật đi kèm.",
        },
        {
          id: "q-7-3-3",
          question: "Theo Tháp kiểm thử (Test Pyramid — Slide 392), tầng đáy có số lượng bài test NHIỀU NHẤT và tầng đỉnh có số lượng ÍT NHẤT lần lượt là gì?",
          options: [
            "Đáy: Manual Tests — Đỉnh: Unit Tests",
            "Đáy: Unit Tests / Component Tests — Đỉnh: GUI Tests & Manual Tests",
            "Đáy: GUI Tests — Đỉnh: API Tests",
            "Đáy: Acceptance Tests — Đỉnh: Component Tests",
          ],
          correctIndex: 1,
          explanation:
            "Slide 392: Tháp kiểm thử từ đáy lên đỉnh gồm: Unit Tests/Component Tests (rộng nhất) → Acceptance Tests (API Layer) → GUI Tests → Manual Tests (đỉnh đám mây).",
        },
        {
          id: "q-7-3-4",
          question: "Công cụ kiểm thử bảo mật nào được viết bằng ngôn ngữ Python và có khả năng phát hiện hơn 200 loại lỗ hổng ứng dụng web (Slide 388)?",
          options: ["W3af", "Pylot", "TestRail", "Apigee"],
          correctIndex: 0,
          explanation:
            "Slide 388: W3af là khung kiểm thử bảo mật web xây dựng bằng Python, phát hiện hơn 200 loại lỗ hổng.",
        },
      ],
      essay: {
        id: "e-7-3",
        question:
          "Giải thích ý nghĩa chiến lược của mô hình Tháp kiểm thử (Test Pyramid — Slide 392): tại sao một dự án phần mềm cần đầu tư nền tảng rộng lớn ở Unit/Component Tests và API Tests, thay vì dồn toàn bộ ngân sách vào GUI Tests và Manual Tests? Gợi ý 1 công cụ cụ thể cho mỗi tầng.",
        hint: "So sánh tốc độ chạy, độ ổn định, chi phí bảo trì và thời điểm phát hiện lỗi giữa Unit Test (JUnit), API Test (Postman), GUI Test (Selenium) và Hiệu năng/Bảo mật (JMeter, OWASP ZAP).",
        minChars: 85,
        modelAnswer:
          "Mô hình Tháp kiểm thử đặt Unit/Component Tests làm nền tảng rộng nhất vì chúng chạy rất nhanh, rẻ, ổn định, ít bị vỡ khi giao diện thay đổi và khoanh vùng lỗi chính xác ngay ở pha lập trình (công cụ: JUnit/NUnit). Tầng giữa là Acceptance/API Tests kiểm chứng tầng nghiệp vụ nhanh và tin cậy hơn UI (công cụ: Postman/Apigee). Tầng trên là GUI Tests (Selenium/Appium) và đỉnh là Manual Tests (khám phá UI/UX) nên giữ ở tỷ lệ tinh gọn vì test GUI chạy chậm, chi phí bảo trì script cao và dễ lỗi do thay đổi giao diện. Kết hợp thêm JMeter (hiệu năng) và OWASP ZAP (bảo mật) sẽ hoàn thiện hệ sinh thái QA toàn diện.",
        rubricPoints: [
          {
            label: "Giải thích ưu thế của tầng đáy Unit/API (nhanh, rẻ, phát hiện sớm, ít vỡ)",
            keywords: ["nhanh", "rẻ", "sớm", "unit", "api", "ổn định"],
          },
          {
            label: "Giải thích lý do không nên dồn toàn bộ vào GUI/Manual (chậm, tốn công bảo trì, dễ vỡ khi đổi UI)",
            keywords: ["gui", "manual", "chậm", "bảo trì", "giao diện"],
          },
          {
            label: "Đề xuất công cụ khớp từng tầng (JUnit, Postman, Selenium, và/hoặc JMeter, ZAP)",
            keywords: ["junit", "postman", "selenium", "jmeter", "zap"],
          },
        ],
      },
    },
  ],
}
