import type { Chapter } from "@/types/course"

export const chapter3: Chapter = {
  id: 3,
  code: "Chương 3",
  title: "Hoạt động rà soát",
  summary:
    "Định nghĩa IEEE và mục tiêu trực tiếp/gián tiếp của rà soát, Formal Design Reviews (DRs), Peer Reviews (Inspection vs Walkthrough), Ý kiến chuyên gia và hệ thống Checklist rà soát dự án.",
  slideRange: "Slide 151–191",
  sections: [
    {
      id: "3.1",
      chapterId: 3,
      code: "3.1",
      title: "Tổng quan, Định nghĩa IEEE & Mục tiêu của rà soát",
      slideRange: "Slide 152–154",
      durationMin: 8,
      objectives: [
        "Hiểu vai trò then chốt của việc rà soát liên tục các tài liệu thiết kế và sản phẩm công việc.",
        "Trình bày định nghĩa quá trình rà soát theo chuẩn IEEE (1990) và 3 phương pháp chính.",
        "Phân biệt mục đích trực tiếp và mục đích gián tiếp của hoạt động rà soát.",
      ],
      blocks: [
        { type: "heading", text: "Vì sao phải rà soát? & Định nghĩa IEEE (1990)" },
        {
          type: "callout",
          variant: "key",
          title: "Định nghĩa của IEEE (1990) — Slide 153",
          text: "Quá trình rà soát là: 'Một quá trình hoặc một cuộc họp mà trong đó một sản phẩm công việc hoặc một tập các sản phẩm công việc được đưa ra tới toàn thể cá nhân tham gia vào dự án, các giám đốc, người dùng, khách hàng và các bên quan tâm đến dự án nhằm lấy ý kiến phê bình và phê chuẩn.'",
        },
        {
          type: "bullets",
          title: "Tổng quan & 3 phương pháp xem xét lại tài liệu",
          items: [
            "Tài liệu thiết kế đóng vai trò then chốt, được kiểm tra liên tục và trải qua nhiều lần rà soát trước khi phê duyệt triển khai.",
            "Con người thường rất khó tự phát hiện lỗi của chính mình → cần nhiều bên liên quan với góc nhìn khác nhau cùng rà soát.",
            "3 phương pháp xem xét lại tài liệu: (1) Xem xét lại thiết kế chính thức (Formal Design Reviews — DRs), (2) Xem xét lại ngang hàng (Peer Reviews), và (3) Ý kiến chuyên gia (Expert Opinions).",
          ],
        },
        { type: "heading", text: "Mục đích trực tiếp và gián tiếp của rà soát (Slide 154)" },
        {
          type: "table",
          caption: "Phân loại hai nhóm mục đích của hoạt động rà soát",
          headers: ["Nhóm mục đích", "Các nội dung cụ thể"],
          rows: [
            [
              "Mục đích trực tiếp",
              "1) Phát hiện lỗi phân tích và thiết kế • 2) Xác định các rủi ro mới • 3) Xác định sự sai lệch so với mẫu, thủ tục và quy ước • 4) Phê chuẩn sản phẩm của phân tích hoặc thiết kế.",
            ],
            [
              "Mục đích gián tiếp",
              "1) Là nơi họp mặt không chính thức để trao đổi kiến thức chuyên môn giữa các thành viên • 2) Ghi lại các lỗi phân tích và thiết kế làm cơ sở dữ liệu hỗ trợ sửa chữa lỗi và cải tiến trong tương lai.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-3-1-1",
          question: "Theo IEEE (1990), mục tiêu cuối cùng khi đưa sản phẩm công việc ra các bên liên quan trong cuộc họp rà soát là gì?",
          options: [
            "Đánh giá xếp loại lương thưởng cuối năm của lập trình viên",
            "Lấy ý kiến phê bình và phê chuẩn sản phẩm công việc",
            "Chạy kiểm thử hiệu năng tự động trên máy chủ",
            "Thay thế hoàn toàn bước lập trình và kiểm thử hệ thống",
          ],
          correctIndex: 1,
          explanation:
            "Slide 153: Định nghĩa IEEE (1990) nhấn mạnh đưa sản phẩm công việc ra các bên quan tâm nhằm lấy ý kiến phê bình và phê chuẩn.",
        },
        {
          id: "q-3-1-2",
          question: "Nội dung nào sau đây là MỤC ĐÍCH GIÁN TIẾP của hoạt động rà soát?",
          options: [
            "Phê chuẩn sản phẩm của phân tích hoặc thiết kế",
            "Xác định các rủi ro mới trong thiết kế",
            "Trao đổi kiến thức chuyên môn và ghi nhận dữ liệu lỗi hỗ trợ hoạt động sửa chữa trong tương lai",
            "Phát hiện sai lệch so với mẫu và quy ước",
          ],
          correctIndex: 2,
          explanation:
            "Slide 154: Trao đổi kiến thức chuyên môn và ghi lại lỗi làm cơ sở sửa chữa tương lai là 2 mục đích gián tiếp.",
        },
        {
          id: "q-3-1-3",
          question: "Ba phương pháp chính dùng để xem xét lại tài liệu trong bài giảng gồm những phương pháp nào?",
          options: [
            "Unit Test, Integration Test, System Test",
            "Formal Design Reviews, Peer Reviews, và Ý kiến chuyên gia",
            "Waterfall, Prototyping, và Spiral",
            "Black-box, White-box, và Grey-box",
          ],
          correctIndex: 1,
          explanation:
            "Slide 153 liệt kê 3 phương pháp xem xét lại tài liệu: Formal design reviews, Peer reviews, và Ý kiến chuyên gia.",
        },
      ],
      essay: {
        id: "e-3-1",
        question:
          "Tại sao một kỹ sư giỏi vẫn cần đồng nghiệp và các bên liên quan rà soát tài liệu thiết kế của mình? Nêu ít nhất 2 lợi ích trực tiếp và 1 lợi ích gián tiếp mà hoạt động rà soát mang lại cho đội dự án.",
        hint: "Liên hệ 'không tự phát hiện lỗi của chính mình', góc nhìn đa chiều và bảng mục đích trực tiếp/gián tiếp (Slide 152, 154).",
        minChars: 60,
        modelAnswer:
          "Ngay cả kỹ sư giỏi vẫn bị thiên kiến nhận thức theo lối suy nghĩ quen thuộc nên khó tự nhận ra lỗ hổng logic, thiếu sót hay giả định sai trong chính tài liệu mình viết. Sự tham gia của các bên liên quan mang lại nhiều góc nhìn (nghiệp vụ, kiểm thử, vận hành, bảo trì). Lợi ích trực tiếp gồm: phát hiện sớm lỗi phân tích/thiết kế, nhận diện rủi ro mới, phát hiện sai lệch chuẩn và phê chuẩn tài liệu. Lợi ích gián tiếp là giúp đội ngũ trao đổi kiến thức chuyên môn và lưu trữ lịch sử lỗi làm cơ sở cải tiến cho các dự án sau.",
        rubricPoints: [
          {
            label: "Giải thích lý do không tự thấy lỗi của mình & giá trị của góc nhìn đa chiều",
            keywords: ["tự phát hiện", "góc nhìn", "thiên kiến", "bên liên quan"],
          },
          {
            label: "Nêu ít nhất 2 mục đích trực tiếp (phát hiện lỗi, rủi ro mới, sai lệch, phê chuẩn)",
            keywords: ["phát hiện lỗi", "rủi ro", "sai lệch", "phê chuẩn"],
          },
          {
            label: "Nêu ít nhất 1 mục đích gián tiếp (trao đổi kiến thức hoặc cơ sở dữ liệu sửa lỗi)",
            keywords: ["kiến thức", "chuyên môn", "lưu", "tương lai", "gián tiếp"],
          },
        ],
      },
    },
    {
      id: "3.2",
      chapterId: 3,
      code: "3.2",
      title: "Rà soát thiết kế chính thức (Formal Design Reviews — DRs)",
      slideRange: "Slide 155–160",
      durationMin: 11,
      objectives: [
        "Nhận diện 12 loại mốc review chính thức phổ biến (DPR, SRSR, PDR, DBDR, TPR, TRR, PRR...).",
        "Trình bày yêu cầu đối với Review Leader và Review Team (quy mô 3–5 người, độc lập ngoài dự án).",
        "Mô tả đầy đủ 3 giai đoạn: Chuẩn bị, Phiên DR (3 loại quyết định), và Hoạt động hậu review.",
      ],
      blocks: [
        { type: "heading", text: "Vai trò của DRs & 12 mốc rà soát phổ biến (Slide 155)" },
        {
          type: "callout",
          variant: "info",
          title: "Đặc thù duy nhất của Formal Design Reviews (DRs)",
          text: "Rà soát thiết kế chính thức (DRs) là hình thức rà soát DUY NHẤT có thẩm quyền phê duyệt sản phẩm thiết kế để dự án được phép bước sang công đoạn tiếp theo.",
        },
        {
          type: "table",
          caption: "12 mốc rà soát chính thức trong vòng đời dự án phần mềm",
          headers: ["Mã", "Tên đầy đủ", "Ý nghĩa"],
          rows: [
            ["DPR", "Development Plan Review", "Review kế hoạch phát triển"],
            ["SRSR", "Software Requirement Specification Review", "Review đặc tả yêu cầu phần mềm"],
            ["PDR", "Preliminary Design Review", "Review thiết kế sơ bộ"],
            ["DBDR", "Detailed Design Review", "Review thiết kế chi tiết"],
            ["TPR", "Test Plan Review", "Review kế hoạch kiểm thử"],
            ["STPR", "Software Test Procedure Review", "Review thủ tục kiểm thử phần mềm"],
            ["VDR", "Version Description Review", "Review mô tả phiên bản"],
            ["OMR / SMR", "Operator / Support Manual Review", "Review tài liệu vận hành & trợ giúp thủ công"],
            ["TRR", "Test Readiness Review", "Review sự sẵn sàng kiểm thử"],
            ["PRR / IPR", "Product Release / Installation Plan Review", "Review bản phát hành sản phẩm & kế hoạch cài đặt"],
          ],
        },
        { type: "heading", text: "4 nhân tố ảnh hưởng & Quy trình vận hành phiên DR (Slide 156–160)" },
        {
          type: "bullets",
          title: "1. Những người tham gia",
          items: [
            "Review Leader: Am hiểu kiểu dự án được review, có thâm niên bằng hoặc cao hơn Project Leader, có mối quan hệ tốt với đội dự án và phải đứng BÊN NGOÀI đội dự án.",
            "Review Team: Phần lớn không thuộc đội dự án, kích cỡ tối ưu 3–5 người, đa dạng về kinh nghiệm và phương pháp.",
          ],
        },
        {
          type: "bullets",
          title: "2. Chuẩn bị trước phiên DR",
          items: [
            "Review Leader: Bổ nhiệm thành viên, lập lịch phiên review, phân chia tài liệu thiết kế.",
            "Review Team: Đọc kỹ tài liệu thiết kế và lập danh sách bình luận.",
            "Development Team: Chuẩn bị phần trình diễn ngắn gọn tài liệu thiết kế và checklist các công việc review.",
          ],
        },
        {
          type: "bullets",
          title: "3. Phiên DR & 4. Hậu review",
          items: [
            "Trong phiên DR: Trình diễn ngắn thiết kế → nghe bình luận của Review Team → kiểm tra/xác nhận thảo luận từng bình luận → đưa ra 1 trong 3 QUYẾT ĐỊNH: (1) Phê duyệt đầy đủ, (2) Phê duyệt từng phần, (3) Từ chối phê duyệt.",
            "Hậu review: Review Leader lập Báo cáo Review (tổng kết thảo luận, quyết định tiếp tục dự án, danh sách hành động cần làm, người chịu trách nhiệm theo sát hiệu chỉnh) và thực hiện tiến trình theo dõi, ghi nhận đảm bảo hiệu chỉnh đúng đắn.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-3-2-1",
          question: "Trong các hình thức rà soát, hình thức nào là duy nhất cần thiết cho việc PHÊ DUYỆT sản phẩm thiết kế?",
          options: [
            "Walkthrough (Kiểm tra từng bước)",
            "Formal Design Reviews (Rà soát thiết kế chính thức — DRs)",
            "Informal Review (Rà soát không chính thức)",
            "Pair Programming",
          ],
          correctIndex: 1,
          explanation:
            "Slide 155: Rà soát thiết kế chính thức (DRs) là rà soát duy nhất cần thiết cho việc phê duyệt sản phẩm thiết kế.",
        },
        {
          id: "q-3-2-2",
          question: "Tiêu chuẩn nào sau đây là ĐÚNG đối với Review Leader trong phiên DR?",
          options: [
            "Phải là lập trình viên mới nhất trong đội dự án",
            "Có thâm niên bằng hoặc cao hơn Project Leader và có vị trí bên ngoài đội dự án",
            "Phải là chính tác giả viết ra tài liệu thiết kế",
            "Không cần kiến thức về loại dự án đang được review",
          ],
          correctIndex: 1,
          explanation:
            "Slide 157: Review Leader cần có kinh nghiệm kiểu dự án đó, thâm niên >= Project Leader, quan hệ tốt và đứng bên ngoài đội dự án.",
        },
        {
          id: "q-3-2-3",
          question: "Ba loại quyết định có thể được đưa ra ở cuối một phiên DR là gì?",
          options: [
            "Chấp nhận tạm thời, Hủy hợp đồng, Phạt hành chính",
            "Phê duyệt đầy đủ, Phê duyệt từng phần, Từ chối phê duyệt",
            "Pass, Fail, Blocked",
            "Mở lỗi mới, Trì hoãn, Trùng lặp",
          ],
          correctIndex: 1,
          explanation:
            "Slide 159: 3 quyết định về tài liệu thiết kế gồm: Phê duyệt đầy đủ, Phê duyệt từng phần, và Từ chối phê duyệt.",
        },
        {
          id: "q-3-2-4",
          question: "Các ký hiệu viết tắt SRSR, PDR và TRR lần lượt là review cho tài liệu/mốc nào?",
          options: [
            "Đặc tả yêu cầu phần mềm — Thiết kế sơ bộ — Sự sẵn sàng kiểm thử",
            "Kế hoạch phát triển — Thiết kế chi tiết — Phát hành sản phẩm",
            "Thủ tục kiểm thử — Mô tả phiên bản — Kế hoạch cài đặt",
            "Tài liệu vận hành — Tài liệu trợ giúp — Kế hoạch kiểm thử",
          ],
          correctIndex: 0,
          explanation:
            "Slide 155: SRSR = Software Requirement Specification Review; PDR = Preliminary Design Review; TRR = Test Readiness Review.",
        },
      ],
      essay: {
        id: "e-3-2",
        question:
          "Tại sao Review Leader và phần lớn thành viên Review Team trong phiên Formal Design Review phải đứng bên ngoài đội dự án, và vì sao hoạt động 'hậu review' (theo dõi hiệu chỉnh) lại tối quan trọng?",
        hint: "Phân tích tính khách quan/độc lập quyền lực (thâm niên >= Project Leader) và rủi ro nếu chỉ phát hiện lỗi trong cuộc họp mà không theo sát việc sửa lỗi.",
        minChars: 70,
        modelAnswer:
          "Review Leader (thâm niên ngang bằng hoặc cao hơn Project Leader) và đa số thành viên Review Team phải đứng ngoài đội dự án để đảm bảo tính khách quan tuyệt đối, tránh áp lực tiến độ nội bộ hay sự nể nang làm che giấu lỗi thiết kế. Hoạt động hậu review do Review Leader phụ trách (lập báo cáo, chỉ định người chịu trách nhiệm và theo dõi quá trình hiệu chỉnh) là tối quan trọng vì nếu chỉ nêu lỗi trong phiên họp mà không kiểm chứng việc sửa chữa, các lỗi thiết kế nghiêm trọng vẫn tồn tại và đi thẳng vào pha lập trình.",
        rubricPoints: [
          {
            label: "Giải thích lý do tính độc lập/khách quan khi ở ngoài đội dự án",
            keywords: ["khách quan", "độc lập", "ngoài", "áp lực", "nể nang", "thâm niên"],
          },
          {
            label: "Nêu vai trò báo cáo review và phân công trách nhiệm hậu review",
            keywords: ["báo cáo", "trách nhiệm", "theo dõi", "hiệu chỉnh"],
          },
          {
            label: "Chỉ ra hậu quả nếu bỏ qua bước theo dõi sau phiên DR",
            keywords: ["không sửa", "tồn tại", "lập trình", "lỗi"],
          },
        ],
      },
    },
    {
      id: "3.3",
      chapterId: 3,
      code: "3.3",
      title: "Rà soát ngang hàng (Inspection vs Walkthrough), Ý kiến chuyên gia & So sánh",
      slideRange: "Slide 161–173",
      durationMin: 14,
      objectives: [
        "Phân biệt sâu sắc Xét duyệt (Inspection) và Kiểm tra từng bước (Walkthrough) về vai trò, người trình bày, checklist và báo cáo.",
        "Nắm vững quy tắc thời gian phiên peer review (≤ 2 giờ) và 4 độ đo hiệu quả peer review.",
        "Biết 4 trường hợp nên dùng Ý kiến chuyên gia và đối chiếu toàn diện DR vs Inspection vs Walkthrough.",
      ],
      blocks: [
        { type: "heading", text: "Rà soát ngang hàng (Peer Reviews): Inspection vs Walkthrough" },
        {
          type: "bullets",
          items: [
            "Mục đích chính của Peer Review: Xác định lỗi và độ lệch dựa vào các chuẩn. Quy mô đội tối ưu: 3–5 người cùng địa vị ngang hàng.",
            "Walkthrough (Kiểm tra từng bước): Ít hình thức hơn; phát hiện sai sót và ghi chú lên tài liệu. Tác giả (Author) thường là người trình bày (Presenter).",
            "Inspection (Xét duyệt / Thanh tra): Chặt chẽ, bài bản; phát hiện sai sót kết hợp nỗ lực cải tiến; bắt buộc đào tạo điều phối viên (Moderator) và dùng checklist. ĐẶC BIỆT: Người trình bày (Presenter) KHÔNG NÊN là tác giả tài liệu!",
            "Quy tắc thời gian (Slide 168): Một phiên peer review không nên vượt quá 2 giờ, hoặc lập lịch không kéo dài quá 2 ngày.",
          ],
        },
        {
          type: "table",
          caption: "Bảng so sánh đầy đủ Formal Design Reviews, Inspections và Walkthroughs (Slide 170–173)",
          headers: ["Thuộc tính", "Formal Design Reviews (DRs)", "Inspections (Xét duyệt)", "Walkthroughs (Kiểm tra từng bước)"],
          rows: [
            ["Mục đích trực tiếp", "Phát hiện lỗi, xác định rủi ro mới, phê chuẩn tài liệu thiết kế", "Phát hiện lỗi, xác định sai lệch so với tiêu chuẩn", "Phát hiện lỗi"],
            ["Mục đích gián tiếp", "Trao đổi kiến thức", "Trao đổi kiến thức, hỗ trợ hoạt động sửa chữa (gửi CAB phân tích)", "Trao đổi kiến thức"],
            ["Lãnh đạo & Tham gia", "Người đứng đầu kỹ nghệ/cấp cao + đại diện khách hàng", "Moderator (điều phối ngang hàng, bắt buộc đào tạo bài bản)", "Coordinator (người tổ chức ngang hàng)"],
            ["Người trình bày (Presenter)", "Đại diện đội phát triển", "KHÔNG phải tác giả (thường là lập trình viên/triển khai)", "Chính là Tác giả (Author)"],
            ["Chuyên gia chuyên trách", "Đội đa dạng kinh nghiệm ngoài dự án", "Nhà thiết kế, Lập trình viên, Người kiểm thử", "Người giám sát tiêu chuẩn, Chuyên gia bảo trì, Đại diện người dùng"],
            ["Họp tổng quan & Chuẩn bị", "Không họp tổng quan; chuẩn bị kỹ lưỡng", "Có họp tổng quan; chuẩn bị tỉ mỉ (đọc & liệt kê chú thích)", "Có họp tổng quan; chuẩn bị tóm lược"],
            ["Đào tạo & Checklist", "Không bắt buộc đào tạo; không bắt buộc checklist", "CÓ đào tạo chính thức; CÓ sử dụng checklist; thu thập dữ liệu lỗi hình thức", "Không bắt buộc đào tạo; không dùng checklist hình thức"],
            ["Tài liệu đầu ra", "Báo cáo xem xét lại thiết kế chính thức", "Báo cáo phát hiện phiên + Báo cáo tổng kết phiên inspection", "Báo cáo đánh giá phiên walkthrough"],
          ],
        },
        { type: "heading", text: "Độ đo hiệu quả Peer Review & Ý kiến chuyên gia (Slide 169, 171)" },
        {
          type: "bullets",
          title: "4 độ đo ước lượng hiệu suất Peer Review",
          items: [
            "Số giờ trung bình trên một lỗi phát hiện được.",
            "Mật độ phát hiện thiếu sót (số thiếu sót trung bình trên một trang tài liệu thiết kế).",
            "Hiệu năng peer review bên trong.",
            "Peer review coverage (tỷ lệ tài liệu và toàn bộ code đã từng trải qua peer review).",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "4 trường hợp nên mời Ý kiến chuyên gia (Slide 171)",
          text: "(1) Thiếu hiểu biết đầy đủ về một lĩnh vực chuyên sâu; (2) Tạm thời thiếu nhân sự chuyên nghiệp cho đội rà soát; (3) Các chuyên gia cao cấp nội bộ không thống nhất được với nhau; (4) Tổ chức quá nhỏ không đủ ứng viên phù hợp cho đội xem xét lại.",
        },
      ],
      quizzes: [
        {
          id: "q-3-3-1",
          question: "Điểm khác biệt rất quan trọng về vai trò 'Người trình bày (Presenter)' giữa Inspection và Walkthrough là gì?",
          options: [
            "Trong Inspection, tác giả bắt buộc phải trình bày; trong Walkthrough, khách hàng trình bày",
            "Trong Inspection, người trình bày KHÔNG NÊN là tác giả tài liệu; trong Walkthrough, tác giả là người trình bày",
            "Cả hai hình thức đều không có người trình bày",
            "Trong Inspection, chỉ giám đốc dự án mới được trình bày",
          ],
          correctIndex: 1,
          explanation:
            "Slide 166 và sơ đồ Slide 170 nhấn mạnh rất rõ: Inspection → Note: author is NOT the presenter; Walkthrough → Author IS the presenter.",
        },
        {
          id: "q-3-3-2",
          question: "Ba vai trò chuyên gia đặc biệt (Specialized Professionals) đề cử trong đội Walkthrough là ai?",
          options: [
            "Nhà thiết kế, Lập trình viên, Người kiểm thử",
            "Người giám sát tuân thủ tiêu chuẩn, Chuyên gia bảo trì, Đại diện người dùng",
            "Product Owner, Scrum Master, Business Analyst",
            "Giám đốc tài chính, Luật sư hợp đồng, Quản trị mạng",
          ],
          correctIndex: 1,
          explanation:
            "Slide 162 & 165: Inspection gồm Thiết kế – Lập trình – Kiểm thử; Walkthrough gồm Giám sát tiêu chuẩn – Chuyên gia bảo trì – Đại diện người dùng.",
        },
        {
          id: "q-3-3-3",
          question: "Theo quy tắc thời gian cho phiên Peer Review (Slide 168), mỗi phiên không nên kéo dài quá bao lâu?",
          options: [
            "Không vượt quá 30 phút",
            "Không vượt quá 2 giờ (hoặc lập lịch không nhiều hơn 2 ngày)",
            "Ít nhất 8 giờ liên tục trong một ngày",
            "Không giới hạn thời gian cho đến khi hết tài liệu",
          ],
          correctIndex: 1,
          explanation:
            "Slide 168: Quy tắc thời gian — phiên không nên vượt quá 2 giờ, hoặc lập lịch không nhiều hơn 2 ngày (để tránh mệt mỏi giảm hiệu quả phát hiện lỗi).",
        },
        {
          id: "q-3-3-4",
          question: "Hình thức rà soát nào yêu cầu đào tạo chính thức cho người tham gia (Moderator) và sử dụng Checklist chặt chẽ?",
          options: [
            "Walkthrough",
            "Inspection (Xét duyệt)",
            "Informal Review",
            "Ý kiến chuyên gia",
          ],
          correctIndex: 1,
          explanation:
            "Bảng so sánh Slide 173: Chỉ có Inspections yêu cầu Có đào tạo chính thức, Có sử dụng checklist và Yêu cầu thu thập dữ liệu lỗi hình thức.",
        },
      ],
      essay: {
        id: "e-3-3",
        question:
          "Tại sao trong phiên Inspection (Xét duyệt), người trình bày (Presenter) lại KHÔNG NÊN là tác giả của tài liệu/mã nguồn, trong khi ở Walkthrough tác giả lại là người trình bày? Phân tích ý nghĩa của quy tắc này.",
        hint: "So sánh mục tiêu chặt chẽ của Inspection (đọc diễn giải khách quan để lộ lỗi diễn đạt/thiếu rõ ràng mà tác giả hay ngầm hiểu) với Walkthrough (ít hình thức hơn, tác giả dẫn dắt nhanh để chia sẻ và lấy góp ý).",
        minChars: 75,
        modelAnswer:
          "Trong Inspection, mục tiêu là phát hiện triệt để lỗi và độ lệch theo chuẩn với quy trình nghiêm ngặt. Nếu tác giả tự đọc tài liệu của mình, họ thường đọc theo những gì họ 'nghĩ' trong đầu thay vì những gì thực sự viết trên giấy, dễ lướt qua chỗ mơ hồ. Khi một người khác (thường là lập trình viên/người triển khai) đóng vai Presenter diễn giải tài liệu, mọi điểm thiếu rõ ràng hoặc sai logic sẽ lập tức bộc lộ. Ngược lại, Walkthrough ít hình thức hơn và chuẩn bị tóm lược hơn, nên tác giả trực tiếp trình bày giúp tiết kiệm thời gian giải thích bối cảnh và nhanh chóng thu thập góp ý từ đại diện người dùng, chuyên gia bảo trì và giám sát tiêu chuẩn.",
        rubricPoints: [
          {
            label: "Giải thích được lý do Inspection không để tác giả trình bày (tránh ngầm hiểu, làm lộ điểm mơ hồ)",
            keywords: ["mơ hồ", "ngầm hiểu", "khách quan", "người khác", "lộ lỗi", "lập trình viên"],
          },
          {
            label: "Giải thích được vai trò tác giả trình bày trong Walkthrough (ít hình thức, nhanh, nắm rõ tài liệu)",
            keywords: ["walkthrough", "ít hình thức", "tác giả", "nhanh", "góp ý"],
          },
          {
            label: "Nêu đúng sự khác biệt mức độ chặt chẽ (checklist/đào tạo) giữa hai hình thức",
            keywords: ["checklist", "chặt chẽ", "tiêu chuẩn", "đào tạo"],
          },
        ],
      },
    },
    {
      id: "3.4",
      chapterId: 3,
      code: "3.4",
      title: "Thực hiện rà soát & Danh mục kiểm tra (Checklist) trong dự án",
      slideRange: "Slide 174–191",
      durationMin: 13,
      objectives: [
        "Ghi nhớ 9 mục tiêu rà soát bản dự thảo đề xuất và 3 mục tiêu rà soát dự thảo hợp đồng.",
        "Vận dụng được các danh mục rà soát (Checklist) cho lập kế hoạch, phân tích yêu cầu, thiết kế, code, CSDL, kế hoạch kiểm thử, UI và bảo trì.",
        "Thực hành tự đánh giá sản phẩm phần mềm bằng Checklist tương tác.",
      ],
      blocks: [
        { type: "heading", text: "Rà soát hợp đồng: 9 mục tiêu Đề xuất & 3 mục tiêu Hợp đồng (Slide 174–175)" },
        {
          type: "bullets",
          title: "9 mục tiêu rà soát bản dự thảo đề xuất",
          items: [
            "1) Yêu cầu khách hàng được giải thích chi tiết, có chú giải • 2) Kiểm tra phương pháp thực hiện dự án • 3) Ghi rõ khía cạnh hình thức quan hệ khách hàng – công ty phần mềm.",
            "4) Xác định rủi ro phát triển • 5) Ước lượng đầy đủ tài nguyên và thời gian biểu (lưu ý: nếu chủ động chào giá thấp vì mục tiêu bán hàng trên cơ sở ước lượng thực tế thì tổn thất dự tính không bị coi là hợp đồng thất bại).",
            "6) Kiểm tra năng lực công ty • 7) Kiểm tra năng lực đáp ứng của khách hàng • 8) Định nghĩa đối tác & nhà thầu phụ • 9) Định nghĩa và bảo vệ quyền sở hữu.",
          ],
        },
        {
          type: "callout",
          variant: "key",
          title: "3 mục tiêu rà soát bản dự thảo hợp đồng trước khi ký",
          text: "(1) Không còn vấn đề chưa rõ ràng; (2) Mọi thỏa thuận đạt được sau khi xem xét đề xuất đều được chú giải chính xác; (3) Không có sự thay đổi, bổ sung hoặc thiếu sót bất ngờ đưa vào dự thảo.",
        },
        { type: "heading", text: "Hệ thống Danh mục rà soát (Checklist) xuyên suốt dự án (Slide 176–191)" },
        {
          type: "table",
          caption: "Tổng hợp 7 bộ danh mục rà soát trọng tâm trong bài giảng RIPT",
          headers: ["Hạng mục rà soát", "Trọng tâm kiểm tra chính"],
          rows: [
            ["Lập kế hoạch dự án", "Phạm vi rõ ràng, thuật ngữ thống nhất, nguồn lực đủ & sẵn sàng, ước tính chi phí dựa trên ≥ 2 nguồn và dữ liệu lịch sử, ngân sách/thời hạn khả thi."],
            ["Phân tích yêu cầu", "Miền thông tin đầy đủ/nhất quán, phân chia bài toán xong, giao diện trong/ngoài rõ, truy xuất ngược về cấp hệ thống, tiêu chuẩn kiểm chứng (validation criteria) đầy đủ."],
            ["Phân tích thiết kế", "Kiểm soát tài liệu (tiêu đề, phiên bản, lịch sử), kiến trúc phân lớp & xử lý lỗi, thiết kế mức cao (luồng dữ liệu, bộ nhớ, khôi phục lỗi), thiết kế chi tiết (định danh duy nhất, miền giá trị hợp lệ)."],
            ["Rà soát Code", "Tuân thủ coding convention, comment giải thích TẠI SAO thay vì chỉ NHƯ THẾ NÀO, tách hàm quá dài, giảm nhánh rẽ & vòng lặp lồng, tránh giải pháp 'thông minh' khó hiểu, đặt tên có ý nghĩa."],
            ["Thiết kế CSDL", "Mức logic (chuẩn hóa thích hợp, khóa chính, quan hệ thực thể); Mức vật lý (tương thích logic, kiểu/kích thước trường, đánh chỉ số index, linh hoạt mở rộng)."],
            ["Kế hoạch, Thủ tục & Ca kiểm thử", "Phạm vi đủ 4 mức (Đơn vị, Tích hợp, Hệ thống, Chấp nhận), điều kiện dừng kiểm thử, tiêu chí Pass/Fail, định danh test case, có đủ điều kiện hợp lệ / không hợp lệ / biên & tiền điều kiện."],
            ["Giao diện UI & Bảo trì", "UI: căn lề, chính tả, thứ tự Tab, co giãn cửa sổ, thông báo lỗi dễ hiểu, hỏi xác nhận trước hành động xóa, nhất quán định dạng ngày/số. Bảo trì: xem xét tác động phụ, phê duyệt thay đổi, FTR và nghiệm thu cuối."],
          ],
        },
        {
          type: "checklist",
          title: "Thực hành nhanh: Checklist Rà soát Code & UI chuẩn RIPT (Slide 181–188)",
          description:
            "Đánh dấu các tiêu chí bạn đã kiểm tra khi rà soát một màn hình/module thực tế (giúp ghi nhớ cấu trúc bảng Yes/No/N/A trong bài giảng):",
          items: [
            "Code tuân thủ quy ước lập trình (Coding convention) và đặt tên biến/hàm có ý nghĩa?",
            "Chú thích (comment) tập trung giải thích TẠI SAO (why) thay vì chỉ giải thích NHƯ THẾ NÀO (how)?",
            "Đã tránh các giải pháp 'thông minh' khó hiểu và tối thiểu hóa các vòng lặp lồng nhau?",
            "Trên giao diện người dùng (UI), trình tự phím Tab có chính xác và đồng nhất định dạng ngày/số không?",
            "Thông báo lỗi hiển thị bằng ngôn ngữ dễ hiểu (không dùng thuật ngữ kỹ thuật) và có hộp thoại xác nhận trước hành động xóa không?",
            "Các ca kiểm thử đã bao phủ đủ 3 nhóm: điều kiện hợp lệ, không hợp lệ và giá trị biên chưa?",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-3-4-1",
          question: "Trong Danh mục rà soát Code (Slide 181–182), nguyên tắc viết chú thích (comment) đúng là gì?",
          options: [
            "Chỉ viết chú thích cho các lệnh khai báo biến đơn giản",
            "Tập trung giải thích TẠI SAO (why) làm như vậy thay vì chỉ giải thích NHƯ THẾ NÀO (how), và cập nhật khi code thay đổi",
            "Khuyến khích dùng các mẹo lập trình 'thông minh' khó hiểu để tiết kiệm dòng",
            "Không cần chú thích các trường hợp ngoại lệ hay lỗi đã khắc phục",
          ],
          correctIndex: 1,
          explanation:
            "Slide 181 nêu câu hỏi chuẩn trong checklist code: 'Chú thích (comment) có tập trung vào việc giải thích tại sao thay vì giải thích như thế nào không?' và tránh giải pháp 'thông minh' khó hiểu.",
        },
        {
          id: "q-3-4-2",
          question: "Khi rà soát Kế hoạch dự án (Slide 176), cơ sở ước tính chi phí được kiểm tra theo tiêu chí nào?",
          options: [
            "Chỉ cần một lập trình viên ước lượng theo cảm tính",
            "Phải hợp lý, được xây dựng dựa trên hai nguồn thông tin khác nhau và có sử dụng dữ liệu lịch sử về năng suất/chất lượng",
            "Luôn đặt chi phí thấp hơn 50% so với đối thủ cạnh tranh",
            "Không cần đối chiếu sự khác biệt giữa các ước tính",
          ],
          correctIndex: 1,
          explanation:
            "Slide 176: Kiểm tra cơ sở ước tính chi phí có hợp lý không, đã dựa trên hai nguồn thông tin khác nhau chưa và đã dùng dữ liệu lịch sử năng suất/chất lượng chưa.",
        },
        {
          id: "q-3-4-3",
          question: "Trong Danh mục rà soát Giao diện người dùng (Slide 187–188), yêu cầu nào sau đây là bắt buộc trước khi thực hiện hành động ảnh hưởng mạnh đến hệ thống (như hành động xóa)?",
          options: [
            "Tự động xóa ngay lập tức để tiết kiệm thời gian người dùng",
            "Hiển thị mã lỗi kỹ thuật hệ thống bằng tiếng Anh",
            "Người dùng phải được hỏi xác nhận trước khi hành động được thực hiện",
            "Vô hiệu hóa hoàn toàn phím bấm và chỉ cho dùng chuột",
          ],
          correctIndex: 2,
          explanation:
            "Slide 188: 'Trước khi một hành động làm ảnh hưởng đến hệ thống (ví dụ là hành động xóa) được thực hiện, người dùng có được hỏi xác nhận không?'",
        },
      ],
      essay: {
        id: "e-3-4",
        question:
          "Bạn được giao rà soát một bản thiết kế cơ sở dữ liệu và một chức năng 'Xóa tài khoản khách hàng' trên giao diện web. Hãy liệt kê ít nhất 3 câu hỏi kiểm tra (checklist) cho CSDL và 3 câu hỏi cho Giao diện người dùng dựa theo Mục 3.3.5.",
        hint: "CSDL chia 2 mức (logic: chuẩn hóa, khóa chính, quan hệ; vật lý: kiểu/kích thước trường, index, mở rộng). UI chú ý xác nhận xóa, thông báo lỗi dễ hiểu, thứ tự Tab, căn lề, độ dài trường nhập.",
        minChars: 80,
        modelAnswer:
          "Đối với Thiết kế CSDL (Slide 183): (1) Cơ sở dữ liệu đã được chuẩn hóa thích hợp và khóa chính mỗi thực thể có chính xác chưa? (2) Quan hệ giữa các thực thể có chính xác không? (3) Ở mức vật lý, kiểu/kích thước trường và các chỉ số (index) cần thiết đã được đánh đầy đủ, có tương thích mức logic và dễ mở rộng về sau không? Đối với Giao diện chức năng Xóa tài khoản (Slide 187–188): (1) Trước khi thực hiện hành động xóa, hệ thống có hiển thị hộp thoại hỏi xác nhận người dùng không? (2) Thông báo lỗi (nếu xóa thất bại) có hiển thị bằng ngôn ngữ thông thường dễ hiểu, không dùng thuật ngữ kỹ thuật khó hiểu không? (3) Căn lề nhãn/nút bấm, thứ tự Tab, màu sắc cảnh báo và phản hồi con trỏ khi xử lý ngầm có nhất quán không?",
        rubricPoints: [
          {
            label: "Nêu ít nhất 3 câu hỏi đúng cho Checklist CSDL (chuẩn hóa, khóa chính, index, kiểu dữ liệu...)",
            keywords: ["chuẩn hóa", "khóa chính", "index", "chỉ số", "kiểu", "quan hệ"],
          },
          {
            label: "Nêu câu hỏi xác nhận trước hành động xóa trên UI",
            keywords: ["xác nhận", "xóa", "hỏi"],
          },
          {
            label: "Nêu thêm ít nhất 2 tiêu chí UI khác (thông báo lỗi dễ hiểu, thứ tự tab, căn lề, định dạng...)",
            keywords: ["thông báo", "tab", "căn lề", "nhất quán", "thuật ngữ"],
          },
        ],
      },
    },
  ],
}
