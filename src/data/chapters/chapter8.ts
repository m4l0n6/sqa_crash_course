import type { Chapter } from "@/types/course"

export const chapter8: Chapter = {
  id: 8,
  code: "Chương 8",
  title: "Chuẩn, chứng chỉ và đánh giá chất lượng phần mềm",
  summary:
    "Hệ thống tiêu chuẩn chất lượng quốc tế (ISO 9001, ISO/IEC 9126 & ISO/IEC 25010, IEEE), mô hình trưởng thành năng lực CMMI 5 mức và các chứng chỉ nghề nghiệp kiểm thử (ISTQB).",
  slideRange: "Ôn thi Ch.8 (Đề CK)",
  sections: [
    {
      id: "8.1",
      chapterId: 8,
      code: "8.1",
      title: "Tiêu chuẩn ISO 9001, ISO/IEC 25010 (9126) & Chuẩn IEEE",
      slideRange: "Mục V.1 — Ch.8",
      durationMin: 12,
      objectives: [
        "Phân biệt chuẩn hướng quy trình (ISO 9001) với chuẩn đánh giá chất lượng sản phẩm phần mềm (ISO/IEC 9126 → ISO/IEC 25010).",
        "Ghi nhớ 8 đặc tính chất lượng sản phẩm của ISO/IEC 25010 và điểm nâng cấp so với ISO/IEC 9126.",
        "Nhận diện vai trò các chuẩn IEEE phổ biến trong ĐBCLPM (IEEE 730, IEEE 829, IEEE 1028).",
      ],
      blocks: [
        { type: "heading", text: "Chuẩn hướng quy trình (ISO 9001) vs Chuẩn sản phẩm (ISO/IEC 25010)" },
        {
          type: "callout",
          variant: "key",
          title: "Phân biệt cốt lõi hay ra thi Câu 1",
          text: "ISO 9001 (và ISO 9000-3 / ISO/IEC 90003 hướng dẫn áp dụng ISO 9001 cho phần mềm) đánh giá HỆ THỐNG QUẢN LÝ CHẤT LƯỢNG (hướng quy trình — đảm bảo tổ chức làm việc theo quy trình chuẩn và cải tiến liên tục). Ngược lại, ISO/IEC 25010 (thay thế ISO/IEC 9126) đánh giá CHẤT LƯỢNG SẢN PHẨM PHẦN MỀM với 8 đặc tính chất lượng cụ thể.",
        },
        {
          type: "table",
          caption: "8 đặc tính chất lượng sản phẩm theo ISO/IEC 25010 (nâng cấp từ 6 đặc tính của ISO/IEC 9126)",
          headers: ["STT", "Đặc tính (ISO/IEC 25010)", "Nội dung trọng tâm & Ví dụ S-School"],
          rows: [
            ["1", "Tính phù hợp chức năng (Functional Suitability)", "Đầy đủ, chính xác, phù hợp mục tiêu (VD: tính đúng công thức thu học phí & khấu trừ bán trú)."],
            ["2", "Hiệu năng (Performance Efficiency)", "Thời gian phản hồi, tài nguyên, sức tải (VD: API < 2s, cảnh báo bỏ quên ≤ 30s)."],
            ["3", "Tính tương thích (Compatibility)", "Đồng tồn tại & tương tác hệ thống ngoài (VD: kết nối VietQR, AWS KMS, XML Bộ GDĐT)."],
            ["4", "Khả năng sử dụng (Usability)", "Dễ học, dễ thao tác, chống lỗi người dùng, giao diện rõ ràng theo vai trò."],
            ["5", "Độ tin cậy (Reliability)", "Hoạt động ổn định, sẵn sàng (Availability ≥ 99,5%), chịu lỗi & khôi phục sau sự cố."],
            ["6", "Tính bảo mật (Security)", "Bảo mật, toàn vẹn, chống chối bỏ, xác thực & phân quyền RBAC/JWT (tách riêng từ ISO 9126)."],
            ["7", "Khả năng bảo trì (Maintainability)", "Tính module hóa, dễ phân tích, dễ sửa đổi, dễ kiểm thử (Testability)."],
            ["8", "Tính khả chuyển (Portability)", "Khả năng thích nghi, dễ cài đặt, thay thế trên môi trường phần cứng/đám mây khác nhau."],
          ],
        },
        { type: "heading", text: "Các chuẩn IEEE tiêu biểu trong ĐBCLPM" },
        {
          type: "bullets",
          items: [
            "IEEE 730: Chuẩn lập Kế hoạch Đảm bảo chất lượng phần mềm (SQAP — Software Quality Assurance Plans).",
            "IEEE 829 (nay kế thừa bởi ISO/IEC/IEEE 29119): Chuẩn tài liệu kiểm thử phần mềm (Test Plan, Test Design, Test Case, Test Log, Test Incident Report, Test Summary Report).",
            "IEEE 1028: Chuẩn về các hoạt động rà soát và đánh giá phần mềm (Management Review, Technical Review, Inspection, Walkthrough, Audit).",
            "IEEE 830 / ISO 29148: Chuẩn đặc tả yêu cầu phần mềm (SRS).",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-8-1-1",
          question: "Sự khác biệt cốt lõi giữa tiêu chuẩn ISO 9001 và tiêu chuẩn ISO/IEC 25010 là gì?",
          options: [
            "ISO 9001 chỉ dùng cho mã nguồn Java, còn ISO/IEC 25010 chỉ dùng cho C++",
            "ISO 9001 tập trung vào hệ thống quản lý chất lượng (hướng quy trình), còn ISO/IEC 25010 mô hình hóa 8 đặc tính chất lượng của sản phẩm phần mềm",
            "ISO 9001 đánh giá tốc độ CPU, còn ISO/IEC 25010 đánh giá giá hợp đồng",
            "Hai tiêu chuẩn này hoàn toàn đồng nghĩa và thay thế lẫn nhau",
          ],
          correctIndex: 1,
          explanation:
            "ISO 9001 đánh giá hệ thống quản lý chất lượng/quy trình của tổ chức; ISO/IEC 25010 (kế thừa ISO/IEC 9126) đánh giá chất lượng sản phẩm phần mềm qua 8 đặc tính.",
        },
        {
          id: "q-8-1-2",
          question: "So với ISO/IEC 9126 (6 đặc tính), mô hình chất lượng sản phẩm ISO/IEC 25010 nâng lên 8 đặc tính bằng cách bổ sung/tách riêng 2 đặc tính lớn nào?",
          options: [
            "Giá thành và Thời gian bảo hành",
            "Tính bảo mật (Security) và Tính tương thích (Compatibility)",
            "Kiểm thử đơn vị và Kiểm thử tích hợp",
            "Số lượng lập trình viên và Số dòng mã nguồn",
          ],
          correctIndex: 1,
          explanation:
            "ISO/IEC 25010 tách Security (Bảo mật) và Compatibility (Tương thích) thành 2 đặc tính chính độc lập bên cạnh 6 nhóm kế thừa từ ISO/IEC 9126.",
        },
        {
          id: "q-8-1-3",
          question: "Chuẩn IEEE nào quy định cấu trúc các tài liệu kiểm thử phần mềm (Test Plan, Test Case, Test Incident Report, Test Summary Report)?",
          options: ["IEEE 730", "IEEE 829", "IEEE 1028", "IEEE 830"],
          correctIndex: 1,
          explanation:
            "IEEE 829 là chuẩn kinh điển về tài liệu kiểm thử phần mềm (nay phát triển tiếp thành bộ ISO/IEC/IEEE 29119); IEEE 730 là SQAP; IEEE 1028 là Review & Audit; IEEE 830 là SRS.",
        },
        {
          id: "q-8-1-4",
          question: "Trong ISO/IEC 25010, yêu cầu 'Hệ thống S-School đạt độ sẵn sàng Availability ≥ 99,5% và không mất dữ liệu giao dịch khi thanh toán lỗi' thuộc đặc tính chất lượng nào?",
          options: [
            "Khả năng sử dụng (Usability)",
            "Độ tin cậy (Reliability)",
            "Tính khả chuyển (Portability)",
            "Khả năng bảo trì (Maintainability)",
          ],
          correctIndex: 1,
          explanation:
            "Availability (sẵn sàng), Fault Tolerance (chịu lỗi) và Recoverability (khôi phục) là các đặc tính con của Độ tin cậy (Reliability).",
        },
        {
          id: "q-8-1-5",
          question: "Chuẩn IEEE 1028 tập trung quy định về hoạt động nào trong Đảm bảo chất lượng phần mềm?",
          options: [
            "Các hình thức rà soát và đánh giá phần mềm (Inspection, Walkthrough, Technical Review, Audit)",
            "Thiết kế cơ sở dữ liệu quan hệ",
            "Tính chi phí phần mềm theo EVM",
            "Mã hóa mật khẩu bằng RSA-3072",
          ],
          correctIndex: 0,
          explanation:
            "IEEE 1028 là chuẩn quốc tế quy định về các hoạt động rà soát và kiểm toán phần mềm (Software Reviews and Audits).",
        },
      ],
      essay: {
        id: "e-8-1",
        topic: "Ý chính 1: Phân biệt ISO 9001 vs ISO/IEC 25010 & áp dụng thực tế",
        question:
          "Phân biệt mục tiêu đánh giá của ISO 9001 và ISO/IEC 25010. Lấy ví dụ một hệ thống thực tế (như S-School) và chỉ ra 3 đặc tính chất lượng trong ISO/IEC 25010 quan trọng nhất đối với hệ thống đó kèm lý do.",
        hint: "ISO 9001 = chất lượng quy trình/hệ thống quản lý; ISO/IEC 25010 = chất lượng sản phẩm (8 đặc tính). Chọn 3 đặc tính sát S-School (VD: Security, Functional Suitability, Reliability/Performance).",
        minChars: 75,
        modelAnswer:
          "ISO 9001 là tiêu chuẩn hướng quy trình, đánh giá khả năng tổ chức xây dựng, duy trì và cải tiến hệ thống quản lý chất lượng nhất quán; còn ISO/IEC 25010 là tiêu chuẩn hướng sản phẩm, đo lường chất lượng phần mềm thông qua 8 đặc tính (Phù hợp chức năng, Hiệu năng, Tương thích, Khả năng sử dụng, Độ tin cậy, Bảo mật, Bảo trì, Khả chuyển). Với hệ thống S-School, 3 đặc tính quan trọng nhất gồm: (1) Tính bảo mật (Security) vì lưu dữ liệu cá nhân trẻ em và ký số học bạ; (2) Tính phù hợp chức năng (Functional Suitability) để tính đúng học phí, miễn giảm và đánh giá Thông tư 27; (3) Độ tin cậy & Hiệu năng (Reliability/Performance) để cảnh báo bỏ quên trên xe ≤ 30 giây và không mất giao dịch thanh toán.",
        rubricPoints: [
          {
            label: "Phân biệt đúng ISO 9001 (hướng quy trình) và ISO/IEC 25010 (hướng sản phẩm, 8 đặc tính)",
            keywords: ["iso 9001", "quy trình", "25010", "sản phẩm", "8"],
          },
          {
            label: "Nêu đúng 3 đặc tính ISO/IEC 25010 gắn ví dụ thực tế hợp lý",
            keywords: ["bảo mật", "chức năng", "tin cậy", "hiệu năng", "sử dụng", "tương thích"],
          },
        ],
      },
      essays: [
        {
          id: "e-8-1-2",
          topic: "Ý chính 2: Vai trò các chuẩn IEEE (730, 829, 1028) trong dự án",
          question:
            "Trình bày ngắn gọn phạm vi áp dụng của 3 chuẩn IEEE quan trọng trong ĐBCLPM: IEEE 730, IEEE 829 và IEEE 1028, và giải thích vì sao việc áp dụng chuẩn lại giúp giảm phụ thuộc vào cá nhân trong dự án phần mềm.",
          hint: "IEEE 730 (Kế hoạch SQA), IEEE 829 (Tài liệu kiểm thử: Test Plan, Test Case, Test Report), IEEE 1028 (Rà soát & kiểm toán: Inspection, Walkthrough). Chuẩn giúp thống nhất thuật ngữ, biểu mẫu, dễ chuyển giao và kiểm chứng khách quan.",
          minChars: 70,
          modelAnswer:
            "Ba chuẩn IEEE cốt lõi gồm: (1) IEEE 730 quy định cấu trúc và nội dung Kế hoạch Đảm bảo chất lượng phần mềm (SQAP); (2) IEEE 829 quy định hệ thống biểu mẫu tài liệu kiểm thử từ Test Plan, Test Case đến Test Summary Report; (3) IEEE 1028 chuẩn hóa các loại hình rà soát phần mềm như Inspection, Walkthrough, Technical Review và Audit. Việc áp dụng các chuẩn này giúp đội dự án dùng chung ngôn ngữ, quy trình và biểu mẫu rõ ràng, nhờ đó chất lượng công việc được kiểm chứng khách quan và không bị phụ thuộc hay đứt gãy khi nhân sự thay đổi.",
          rubricPoints: [
            {
              label: "Nêu đúng phạm vi của IEEE 730 (SQAP), IEEE 829 (tài liệu kiểm thử) và IEEE 1028 (rà soát)",
              keywords: ["730", "829", "1028", "kế hoạch", "tài liệu kiểm thử", "rà soát"],
            },
            {
              label: "Giải thích được lợi ích giảm phụ thuộc cá nhân (thống nhất biểu mẫu, dễ bàn giao, khách quan)",
              keywords: ["thống nhất", "biểu mẫu", "khách quan", "chuyển giao", "phụ thuộc"],
            },
          ],
        },
      ],
    },
    {
      id: "8.2",
      chapterId: 8,
      code: "8.2",
      title: "Mô hình trưởng thành CMMI (5 mức) & Chứng chỉ kiểm thử ISTQB",
      slideRange: "Mục V.1 — Ch.8",
      durationMin: 12,
      objectives: [
        "Ghi nhớ chính xác tên và đặc trưng của 5 mức trưởng thành trong mô hình CMMI.",
        "So sánh CMMI với ISO 9001 trong đánh giá năng lực quy trình tổ chức phần mềm.",
        "Hiểu hệ thống chứng chỉ kiểm thử quốc tế ISTQB và vai trò đánh giá chất lượng phần mềm.",
      ],
      blocks: [
        { type: "heading", text: "Mô hình trưởng thành năng lực CMM / CMMI (5 mức độ & 18 KPA)" },
        {
          type: "callout",
          variant: "key",
          title: "Lưu ý từ khóa chấm thi (SW-CMM 18 KPA vs CMMI hiện đại)",
          text: "Đề thi truyền thống PTIT/RIPT hay hỏi theo tên 5 mức & 18 vùng quá trình khóa (KPA) của SW-CMM: Khởi đầu (0) → Lặp (6) → Xác lập (7) → Kiểm soát (2) → Tối ưu (3) (tổng 0+6+7+2+3 = 18 KPA). Trong CMMI hiện đại, Mức 2 đổi tên thành Managed và Mức 4 thành Quantitatively Managed — nên ghi song song cả 2 cách gọi để ăn trọn điểm!",
        },
        {
          type: "table",
          caption: "5 mức trưởng thành quy trình trong CMM (18 KPA) và CMMI",
          headers: ["Mức", "Tên gọi (CMMI / SW-CMM · Số KPA)", "Đặc trưng quy trình của tổ chức"],
          rows: [
            ["Mức 1", "Initial — Khởi đầu / Tự phát (0 KPA)", "Quy trình không dự đoán được, tự phát (ad-hoc), phản ứng thụ động; thành công phụ thuộc nỗ lực cá nhân anh hùng."],
            ["Mức 2", "Managed / Repeatable — Lặp (6 KPA)", "Quy trình được lập kế hoạch, theo dõi và kiểm soát ở CẤP DỰ ÁN (Project level); có thể lặp lại thành công dự án tương tự."],
            ["Mức 3", "Defined — Xác lập / Định nghĩa (7 KPA)", "Quy trình được chuẩn hóa, tài liệu hóa thống nhất ở CẤP TỔ CHỨC (Organization level); các dự án tùy biến từ chuẩn chung."],
            ["Mức 4", "Quantitatively Managed — Kiểm soát định lượng (2 KPA)", "Quy trình được đo lường và kiểm soát bằng các KỸ THUẬT THỐNG KÊ và chỉ số định lượng chất lượng/hiệu suất."],
            ["Mức 5", "Optimizing — Tối ưu hóa (3 KPA)", "Tập trung CẢI TIẾN LIÊN TỤC dựa trên phân tích dữ liệu định lượng, phòng ngừa nguyên nhân gốc rễ và đổi mới công nghệ."],
          ],
        },
        { type: "heading", text: "Chứng chỉ kiểm thử quốc tế ISTQB & Đánh giá chất lượng" },
        {
          type: "bullets",
          items: [
            "ISTQB (International Software Testing Qualifications Board): Hệ thống chứng chỉ kiểm thử phần mềm phổ biến nhất toàn cầu, chuẩn hóa thuật ngữ và kỹ thuật kiểm thử.",
            "Các cấp độ ISTQB: Foundation Level (CTFL — nền tảng bắt buộc) → Advanced Level (CTAL: Test Manager, Test Analyst, Technical Test Analyst) → Expert Level (CTEL) và các nhánh Specialist (Agile, Automation, Performance, Security...).",
            "Đánh giá chất lượng phần mềm kết hợp 2 góc nhìn: Đánh giá nội bộ (Internal Assessment / Audit / Độ đo Defect Density, Coverage, Cyclomatic V(G)) và Đánh giá/Chứng nhận độc lập từ bên thứ ba (ISO 9001, CMMI Appraisal, kiểm định an toàn thông tin).",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-8-2-1",
          question: "Thứ tự ĐÚNG của 5 mức trưởng thành trong mô hình CMMI từ mức 1 đến mức 5 là gì?",
          options: [
            "Initial → Defined → Managed → Optimizing → Quantitatively Managed",
            "Initial → Managed → Defined → Quantitatively Managed → Optimizing",
            "Managed → Initial → Defined → Quantitatively Managed → Optimizing",
            "Planning → Design → Execution → Evaluation → Closure",
          ],
          correctIndex: 1,
          explanation:
            "5 mức chuẩn của CMMI: 1. Initial (Tự phát) → 2. Managed (Quản lý cấp dự án) → 3. Defined (Chuẩn hóa cấp tổ chức) → 4. Quantitatively Managed (Quản lý định lượng) → 5. Optimizing (Tối ưu hóa liên tục).",
        },
        {
          id: "q-8-2-2",
          question: "Điểm khác biệt quan trọng nhất giữa CMMI Mức 2 (Managed) và CMMI Mức 3 (Defined) là gì?",
          options: [
            "Mức 2 quản lý quy trình ở cấp từng dự án; Mức 3 chuẩn hóa quy trình thống nhất ở cấp toàn tổ chức",
            "Mức 2 dùng kiểm thử hộp đen; Mức 3 dùng kiểm thử hộp trắng",
            "Mức 2 đã tối ưu hóa liên tục bằng thống kê; Mức 3 mới bắt đầu tự phát",
            "Mức 2 dành cho công ty lớn; Mức 3 chỉ dành cho cá nhân làm tự do",
          ],
          correctIndex: 0,
          explanation:
            "Mức 2 (Managed) kiểm soát ở cấp từng dự án (project-specific), trong khi Mức 3 (Defined) thiết lập bộ quy trình chuẩn dùng chung toàn tổ chức (organization-wide).",
        },
        {
          id: "q-8-2-3",
          question: "Một doanh nghiệp phần mềm áp dụng các chỉ số thống kê định lượng để kiểm soát biến động chất lượng và dự báo mật độ lỗi thuộc mức CMMI nào?",
          options: [
            "Mức 1 — Initial",
            "Mức 2 — Managed",
            "Mức 4 — Quantitatively Managed",
            "Mức 3 — Defined",
          ],
          correctIndex: 2,
          explanation:
            "Mức 4 (Quantitatively Managed) đặc trưng bởi việc đo lường và kiểm soát quy trình dựa trên dữ liệu định lượng và kỹ thuật thống kê.",
        },
        {
          id: "q-8-2-4",
          question: "Trong hệ thống chứng chỉ kiểm thử quốc tế ISTQB, chứng chỉ nền tảng (điều kiện tiên quyết để thi các cấp nâng cao) là gì?",
          options: [
            "CTEL (Expert Level)",
            "CTFL (Certified Tester Foundation Level)",
            "PMP (Project Management Professional)",
            "ISO 9001 Lead Auditor",
          ],
          correctIndex: 1,
          explanation:
            "ISTQB Foundation Level (CTFL) là chứng chỉ nền tảng chuẩn hóa kiến thức cơ bản về kiểm thử phần mềm trước khi học lên Advanced (CTAL) và Expert (CTEL).",
        },
        {
          id: "q-8-2-5",
          question: "Đặc trưng nào mô tả đúng một tổ chức đang ở CMMI Mức 1 (Initial)?",
          options: [
            "Quy trình tự phát, khó dự đoán, thành công phụ thuộc vào nỗ lực cá nhân thay vì quy trình chuẩn",
            "Có hệ thống cải tiến quy trình liên tục toàn công ty",
            "Toàn bộ dự án đều đo đạc chất lượng bằng mô hình thống kê",
            "Có bộ quy trình chuẩn dùng chung cấp tổ chức",
          ],
          correctIndex: 0,
          explanation:
            "CMMI Mức 1 (Initial) là trạng thái tự phát (ad-hoc), hay trễ hạn/vượt ngân sách, thành công phụ thuộc vào các cá nhân xuất sắc.",
        },
        {
          id: "q-8-2-6",
          question: "Theo phân bổ 18 KPA của mô hình SW-CMM qua 5 mức (Khởi đầu – Lặp – Xác lập – Kiểm soát – Tối ưu), số lượng KPA ở từng mức lần lượt là bao nhiêu?",
          options: [
            "0 – 6 – 7 – 2 – 3 (tổng 18 KPA)",
            "1 – 5 – 5 – 4 – 3 (tổng 18 KPA)",
            "2 – 4 – 6 – 4 – 2 (tổng 18 KPA)",
            "0 – 3 – 6 – 6 – 3 (tổng 18 KPA)",
          ],
          correctIndex: 0,
          explanation:
            "Phân bổ 18 KPA kinh điển của SW-CMM: Mức 1 Khởi đầu (0), Mức 2 Lặp (6), Mức 3 Xác lập (7), Mức 4 Kiểm soát (2), Mức 5 Tối ưu (3).",
        },
      ],
      essay: {
        id: "e-8-2",
        topic: "Ý chính 1: Trình bày 5 mức CMMI & lộ trình nâng cấp doanh nghiệp",
        question:
          "Trình bày ngắn gọn 5 mức trưởng thành của mô hình CMMI và phân biệt rõ bước chuyển từ Mức 2 (Managed) lên Mức 3 (Defined) và Mức 4 (Quantitatively Managed).",
        hint: "Liệt kê đủ 5 mức (Initial, Managed, Defined, Quantitatively Managed, Optimizing). Mức 2 = cấp dự án; Mức 3 = chuẩn hóa cấp tổ chức; Mức 4 = kiểm soát định lượng bằng thống kê.",
        minChars: 80,
        modelAnswer:
          "Mô hình CMMI gồm 5 mức trưởng thành: (1) Initial — quy trình tự phát, thành công nhờ nỗ lực cá nhân; (2) Managed — quy trình được lập kế hoạch và kiểm soát ở cấp từng dự án; (3) Defined — quy trình được chuẩn hóa thống nhất ở cấp toàn tổ chức; (4) Quantitatively Managed — quy trình được kiểm soát bằng đo lường định lượng và kỹ thuật thống kê; (5) Optimizing — cải tiến liên tục và phòng ngừa nguyên nhân gốc rễ. Bước nhảy từ Mức 2 lên Mức 3 là chuyển từ quản lý cục bộ từng dự án sang bộ quy trình chuẩn toàn công ty; còn bước lên Mức 4 là từ tuân thủ định tính sang điều khiển dựa trên số liệu thống kê định lượng.",
        rubricPoints: [
          {
            label: "Nêu đúng đủ 5 mức CMMI theo đúng thứ tự",
            keywords: ["initial", "managed", "defined", "quantitatively", "optimizing", "tự phát", "định lượng", "tối ưu"],
          },
          {
            label: "Phân biệt đúng Mức 2 (cấp dự án) vs Mức 3 (cấp tổ chức) vs Mức 4 (định lượng thống kê)",
            keywords: ["dự án", "tổ chức", "thống kê", "định lượng"],
          },
        ],
      },
      essays: [
        {
          id: "e-8-2-2",
          topic: "Ý chính 2: Vai trò chứng chỉ ISTQB & đánh giá chất lượng phần mềm",
          question:
            "Giải thích vai trò của chứng chỉ kiểm thử quốc tế ISTQB đối với kỹ sư QA/Tester và tổ chức phần mềm. Vì sao đánh giá chất lượng phần mềm cần kết hợp cả chỉ số nội bộ (độ phủ, mật độ lỗi) lẫn tiêu chuẩn/đánh giá độc lập?",
          hint: "ISTQB chuẩn hóa thuật ngữ, tư duy & kỹ thuật kiểm thử theo lộ trình Foundation → Advanced → Expert. Kết hợp nội bộ (phản hồi nhanh trong quá trình làm) và bên ngoài (khách quan, tạo niềm tin khách hàng/đối tác).",
          minChars: 70,
          modelAnswer:
            "Hệ thống chứng chỉ ISTQB (từ Foundation CTFL đến Advanced và Expert) giúp chuẩn hóa thuật ngữ, quy trình và kỹ thuật thiết kế kiểm thử giữa các kỹ sư QA/Tester trên toàn cầu, đồng thời giúp doanh nghiệp chứng minh năng lực đội ngũ với khách hàng. Khi đánh giá chất lượng phần mềm, các chỉ số nội bộ (độ phủ kiểm thử, mật độ lỗi, Cyclomatic V(G)) giúp phát hiện và sửa vấn đề kịp thời trong quá trình phát triển, nhưng dễ bị thiên kiến chủ quan; do đó cần kết hợp với đánh giá/chứng nhận độc lập (như ISO 9001, CMMI Appraisal) để bảo đảm tính khách quan và uy tín của sản phẩm.",
          rubricPoints: [
            {
              label: "Nêu đúng vai trò và các cấp độ cơ bản của chứng chỉ ISTQB",
              keywords: ["istqb", "foundation", "advanced", "chuẩn hóa", "thuật ngữ"],
            },
            {
              label: "Giải thích lý do kết hợp đánh giá nội bộ và đánh giá độc lập bên ngoài",
              keywords: ["nội bộ", "độc lập", "khách quan", "độ phủ", "mật độ lỗi", "iso", "cmmi"],
            },
          ],
        },
      ],
    },
  ],
}
