import type { Chapter } from "@/types/course"

export const chapter1: Chapter = {
  id: 1,
  code: "Chương 1",
  title: "Tổng quan về đảm bảo chất lượng phần mềm",
  summary:
    "Khái niệm và đặc trưng phần mềm, phân biệt Error – Fault – Failure, 9 nguyên nhân gây lỗi, bản chất SQA, Tester vs QA, V&V và mô hình 11 tiêu chí chất lượng McCall.",
  slideRange: "Slide 5–48",
  sections: [
    {
      id: "1.1",
      chapterId: 1,
      code: "1.1",
      title: "Khái niệm & Đặc trưng của phần mềm",
      slideRange: "Slide 6–10",
      durationMin: 10,
      objectives: [
        "Trình bày được định nghĩa phần mềm theo IEEE, ISO và Roger Pressman.",
        "Phân biệt 4 thành phần cơ bản và các loại tài liệu (phát triển, sử dụng, bảo trì).",
        "Giải thích các đặc trưng cố hữu của phần mềm khiến việc phát hiện lỗi nhanh chóng là bất khả thi.",
      ],
      blocks: [
        { type: "heading", text: "Định nghĩa phần mềm" },
        {
          type: "bullets",
          title: "Ba góc nhìn chuẩn trong bài giảng RIPT",
          items: [
            "Theo IEEE: Phần mềm bao gồm các chương trình máy tính, các thủ tục, các tài liệu có thể liên quan và các dữ liệu liên quan đến hoạt động của hệ thống máy tính.",
            "Theo ISO (4 thành phần cơ bản): (1) Chương trình máy tính (code), (2) Các thủ tục, (3) Tài liệu, và (4) Dữ liệu cần thiết để vận hành phần mềm.",
            "Theo Roger Pressman (Software Engineering, 8/e): Phần mềm gồm các lệnh (cung cấp chức năng & kết quả mong muốn), các cấu trúc dữ liệu (thao tác thông tin thích hợp), và các tài liệu mô tả thao tác và cách sử dụng chương trình.",
          ],
        },
        {
          type: "table",
          caption: "Phân rã chi tiết các cấu phần của phần mềm",
          headers: ["Thành phần", "Vai trò chính"],
          rows: [
            ["Chương trình máy tính", "Giúp máy tính vận hành, thực thi các yêu cầu ứng dụng."],
            [
              "Thủ tục (Procedures)",
              "Định nghĩa thứ tự và lịch biểu thực thi chương trình, phương thức triển khai và người chịu trách nhiệm tác động vào phần mềm.",
            ],
            [
              "Tài liệu phát triển",
              "Báo cáo yêu cầu, thiết kế, mô tả chương trình — giúp phối hợp đội ngũ và rà soát sản phẩm thiết kế/lập trình.",
            ],
            [
              "Tài liệu sử dụng",
              "Cung cấp miêu tả cho ứng dụng sẵn sàng và hướng dẫn phương pháp sử dụng thích hợp.",
            ],
            [
              "Tài liệu bảo trì",
              "Cung cấp cho đội bảo trì toàn bộ thông tin về mã nguồn, cấu trúc từng module để tìm bugs, thay đổi hoặc bổ sung tính năng.",
            ],
            [
              "Dữ liệu & Chuẩn dữ liệu test",
              "Tham số đầu vào, mã nguồn, danh sách tên để người dùng thao tác; chuẩn dữ liệu test xác định các thay đổi không mong muốn và lường trước sự cố.",
            ],
          ],
        },
        { type: "heading", text: "Các đặc trưng quan trọng của phần mềm" },
        {
          type: "bullets",
          items: [
            "Được thiết kế, chế tạo như sản phẩm công nghiệp nhưng không được định hình trước.",
            "Quá trình phát triển phần mềm quyết định giá thành và chất lượng của nó.",
            "Phần mềm chỉ thực sự được tìm ra lỗi trong pha phát triển; có tính phức tạp cao và luôn thay đổi (theo nhu cầu người dùng và môi trường vận hành).",
            "Là một hệ thống logic với nhiều khái niệm và mối liên hệ logic khác nhau → mỗi vòng lặp với một giá trị khác nhau là một cơ hội phát hiện lỗi.",
            "Phần mềm vô hình (không nhìn thấy được), chỉ nhận biết qua mô tả từ nhiều khía cạnh (sơ đồ điều khiển, mô hình luồng dữ liệu, mô hình tương tác) → khả năng tìm ra lỗi một cách nhanh chóng là không thể.",
          ],
        },
        {
          type: "callout",
          variant: "key",
          title: "Điểm cốt lõi cần nhớ",
          text: "Phần mềm không chỉ là mã nguồn (code). Thiếu tài liệu phát triển, tài liệu bảo trì, thủ tục vận hành hay chuẩn dữ liệu kiểm thử đều trực tiếp làm suy giảm chất lượng phần mềm.",
        },
      ],
      quizzes: [
        {
          id: "q-1-1-1",
          question: "Theo định nghĩa của ISO trong bài giảng, 4 thành phần cơ bản của phần mềm là gì?",
          options: [
            "Mã nguồn, giao diện người dùng, cơ sở dữ liệu và máy chủ",
            "Chương trình máy tính (code), các thủ tục, tài liệu và dữ liệu cần thiết để vận hành",
            "Bản đặc tả, mã nguồn, ca kiểm thử và báo cáo lỗi",
            "Lệnh máy tính, trình biên dịch, hệ điều hành và tài liệu hướng dẫn",
          ],
          correctIndex: 1,
          explanation:
            "Slide 7 nêu rõ 4 thành phần cơ bản của phần mềm theo ISO: Chương trình máy tính (code), Các thủ tục, Tài liệu và Dữ liệu cần thiết để vận hành phần mềm.",
        },
        {
          id: "q-1-1-2",
          question: "Loại tài liệu nào cung cấp thông tin về mã nguồn và cấu trúc từng module để tìm nguyên nhân lỗi (bugs) hoặc nâng cấp phần mềm có sẵn?",
          options: [
            "Tài liệu sử dụng",
            "Tài liệu đề xuất hợp đồng",
            "Tài liệu bảo trì",
            "Chuẩn dữ liệu test",
          ],
          correctIndex: 2,
          explanation:
            "Tài liệu bảo trì (dành cho người phát triển/đội bảo trì) cung cấp thông tin về mã nguồn, công việc và cấu trúc từng module để tìm nguyên nhân bugs hoặc thay đổi/bổ sung tính năng.",
        },
        {
          id: "q-1-1-3",
          question: "Vì sao việc tìm ra lỗi phần mềm một cách nhanh chóng là không thể?",
          options: [
            "Vì phần mềm bị hao mòn vật lý theo thời gian sử dụng",
            "Vì phần mềm vô hình (không nhìn thấy được), chỉ nhận biết gián tiếp qua các mô hình mô tả và có tính phức tạp logic cao",
            "Vì các công cụ kiểm thử hiện đại chưa hỗ trợ tự động hóa",
            "Vì giá thành phần mềm được quyết định ở pha triển khai",
          ],
          correctIndex: 1,
          explanation:
            "Slide 10 chỉ rõ: phần mềm không nhìn thấy được mà chỉ nhận biết qua các mô tả (sơ đồ điều khiển, luồng dữ liệu, tương tác...), do đặc trưng này nên khả năng tìm ra lỗi nhanh chóng là không thể.",
        },
      ],
      essay: {
        id: "e-1-1",
        question:
          "Tại sao nói 'Quá trình phát triển phần mềm quyết định giá thành và chất lượng của nó' và vì sao phần mềm không chỉ bao gồm mã nguồn (code)? Hãy trình bày ngắn gọn trong 4–6 câu.",
        hint: "Liên hệ 4 thành phần theo ISO (code, thủ tục, tài liệu, dữ liệu) và đặc trưng không định hình trước, vô hình, phức tạp logic.",
        minChars: 60,
        modelAnswer:
          "Khác với sản phẩm công nghiệp vật lý có dây chuyền sản xuất hàng loạt, phần mềm không được định hình trước và chi phí chủ yếu nằm ở quá trình phân tích, thiết kế, lập trình và kiểm thử — do đó chất lượng của quy trình phát triển trực tiếp quyết định chi phí và chất lượng sản phẩm cuối. Theo ISO, phần mềm gồm 4 thành phần: mã nguồn, thủ tục, tài liệu (phát triển, sử dụng, bảo trì) và dữ liệu vận hành. Nếu chỉ có code mà thiếu tài liệu và thủ tục, đội ngũ không thể rà soát, vận hành đúng hay bảo trì khi phát sinh lỗi.",
        rubricPoints: [
          {
            label: "Nêu được 4 thành phần phần mềm (code, thủ tục, tài liệu, dữ liệu)",
            keywords: ["thủ tục", "tài liệu", "dữ liệu", "mã nguồn", "code"],
          },
          {
            label: "Giải thích vai trò của quá trình phát triển đối với giá thành/chất lượng",
            keywords: ["quy trình", "quá trình", "phát triển", "định hình", "chất lượng"],
          },
          {
            label: "Nêu hệ quả nếu thiếu tài liệu/thủ tục (khó bảo trì, vận hành, rà soát)",
            keywords: ["bảo trì", "vận hành", "rà soát", "lỗi"],
          },
        ],
      },
    },
    {
      id: "1.2",
      chapterId: 1,
      code: "1.2",
      title: "Sự cố điển hình, Error – Fault – Failure & 9 Nguyên nhân gây lỗi",
      slideRange: "Slide 11–31",
      durationMin: 15,
      objectives: [
        "Nhận diện bài học kỹ thuật từ 10 sự cố phần mềm nổi tiếng (Ariane 5, Patriot, Y2K, Year 2038, Race Condition...).",
        "Phân biệt chính xác Lỗi (Error), Sai sót (Fault), Trạng thái lỗi và Hỏng hóc (Failure) qua ví dụ numZero.",
        "Liệt kê và phân tích 9 nhóm nguyên nhân gây ra lỗi phần mềm.",
      ],
      blocks: [
        { type: "heading", text: "10 sự cố phần mềm kinh điển trong lịch sử" },
        {
          type: "table",
          caption: "Tổng hợp 10 ví dụ điển hình về hậu quả của lỗi phần mềm (Slide 11–19)",
          headers: ["Sự cố", "Nguyên nhân kỹ thuật", "Hậu quả"],
          rows: [
            ["1. Ariane 5 (1996)", "Integer Overflow khi chuyển floating-point 64-bit sang integer 16-bit", "Phát nổ sau 40 giây phóng, thiệt hại 500 triệu USD."],
            ["2. Tên lửa Patriot (1991)", "Lỗi làm tròn số khiến hệ thống bị trễ thời gian thực", "Không đánh chặn được tên lửa Scud: 28 người chết, 100 người bị thương."],
            ["3. Lỗi Y2K", "Lưu năm bằng 2 chữ số (99 → 00 hiểu nhầm thành 1900)", "Đe dọa tính lãi ngân hàng (100 năm), nhà máy điện, hàng không."],
            ["4. PayPal (2013)", "Lỗi phần mềm ghi có nhầm tài khoản Chris Reynolds", "Số dư tăng vọt lên 92.233.720.368.547.800 USD."],
            ["5. YouTube Gangnam Style (2014)", "Bộ đếm lượt xem dùng số nguyên 32-bit có dấu (max 2.147.483.647)", "Phá vỡ bộ đếm khi vượt 2,15 tỷ lượt xem; phải nâng cấp lên 64-bit."],
            ["6. Windows Calculator (XP–8)", "Sai số dấu phẩy động khi tính sqrt(4)-2, sqrt(9)-3...", "Không trả về 0 mà ra -1.068e-19 (Standard) / -8.16e-39 (Scientific)."],
            ["7. Year 2038", "Thời gian Unix lưu số giây từ 1970 bằng số nguyên 32-bit có dấu", "Tràn số sau 03:14:07 UTC ngày 19/01/2038 (2^31 - 1 giây)."],
            ["8. Mất điện Bắc Mỹ (2003)", "Race Condition — 2 thread dùng chung tài nguyên không đồng bộ", "256 nhà máy điện ngừng hoạt động, ảnh hưởng 50 triệu người."],
            ["9. Mars Climate Orbiter (1998)", "Tính toán sai trong phần mềm mặt đất (lệch đơn vị đo)", "Nổ tung khi đi sai quỹ đạo vào khí quyển sao Hỏa (327,6 triệu USD)."],
            ["10. Nhà mạng AT&T (1990)", "Lỗi phần mềm cập nhật trên bộ chuyển tiếp đường dài", "Tê liệt mạng điện thoại đường dài Mỹ 9 giờ, tổn thất 60 triệu USD."],
          ],
        },
        { type: "heading", text: "Phân biệt Error, Fault và Failure" },
        {
          type: "diagram",
          diagramId: "error-fault-failure",
          title: "Chuỗi nhân quả Error → Fault → Failure và trạng thái lỗi trong hàm numZero",
        },
        {
          type: "bullets",
          items: [
            "Lỗi phần mềm (Software Error): Do con người gây ra (thường là lập trình viên), có thể là lỗi cú pháp hoặc lỗi logic.",
            "Sai sót phần mềm (Software Fault): Là các error tồn tại trong mã nguồn/thiết kế có khả năng gây hoạt động không chính xác (hoặc do dư thừa/bỏ sót yêu cầu).",
            "Hỏng hóc phần mềm (Software Failure): Fault chỉ trở thành failure khi được kích hoạt (activated) lúc thực thi và trạng thái lỗi lan truyền tới kết quả đầu ra. Nếu sai sót không bị phát hiện hoặc không ảnh hưởng đầu ra thì chưa coi là failure.",
          ],
        },
        {
          type: "code",
          language: "java",
          title: "Minh họa trạng thái lỗi trong hàm numZero (Slide 21)",
          code: `public static int numZero(int[] arr) {
  int count = 0;
  // FAULT: vòng lặp bắt đầu từ i = 1 thay vì i = 0
  for (int i = 1; i < arr.length; i++) {
    if (arr[i] == 0) count++;
  }
  return count;
}
// Test 1: numZero([2, 7, 0]) -> Trạng thái lỗi (i=1 thay vì 0) KHÔNG lan truyền -> Kết quả = 1 (Không Failure)
// Test 2: numZero([0, 7, 2]) -> Lỗi lan truyền tới count -> Trả về 0 thay vì 1 (Xảy ra FAILURE)`,
        },
        { type: "heading", text: "9 nguyên nhân gây ra lỗi phần mềm (Slide 24–31)" },
        {
          type: "bullets",
          items: [
            "1. Định nghĩa sai yêu cầu khách hàng (Gốc rễ lớn nhất: hiểu sai, không làm rõ, làm thiếu hoặc đưa vào yêu cầu không liên quan).",
            "2. Lỗi giao tiếp giữa khách hàng và nhà phát triển (không hiểu cấu trúc tài liệu yêu cầu, thay đổi không lưu văn bản, thiếu chú ý phản hồi).",
            "3. Sai lệch có chủ ý từ yêu cầu (tái sử dụng module cũ không sửa đổi cho phù hợp, bỏ qua yêu cầu vì gấp tiến độ/thiếu ngân sách).",
            "4. Các lỗi thiết kế logic (thuật toán sai, sai trình tự, sai định nghĩa biên, thiếu trạng thái hệ thống hoặc thiếu chặn thao tác trái phép).",
            "5. Lỗi coding (lỗi logic, lỗi cú pháp, lỗi thời gian chạy — runtime).",
            "6. Không tuân theo tài liệu và cấu trúc code (không theo template, chuẩn mã hóa).",
            "7. Thiếu sót trong quá trình kiểm thử (áp lực tiến độ, kế hoạch test thiếu, không báo cáo đủ hoặc báo cáo sai lỗi).",
            "8. Lỗi thủ tục (sai chỉ dẫn các bước xử lý trung gian trong hệ thống phức tạp).",
            "9. Lỗi tài liệu (sai hồ sơ thiết kế, sai HDSD, liệt kê chức năng không có trong phần mềm).",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-1-2-1",
          question: "Trong hàm numZero có fault là for (int i = 1; ...) thay vì i = 0, khi chạy numZero([2, 7, 0]) điều gì xảy ra?",
          options: [
            "Fault không được thực thi nên không có lỗi và không có failure",
            "Fault được thực thi, tạo ra trạng thái lỗi (error state), nhưng không lan truyền ra output nên không gây failure",
            "Fault gây ra failure ngay lập tức vì kết quả trả về bằng 0",
            "Chương trình phát sinh lỗi biên dịch cú pháp",
          ],
          correctIndex: 1,
          explanation:
            "Ở Test 1 ([2, 7, 0]), fault vẫn được thực thi và tạo trạng thái lỗi (i = 1 thay vì i = 0), nhưng vì arr[0] = 2 ≠ 0 nên trạng thái lỗi không lan truyền tới biến count → kết quả vẫn là 1 (không failure).",
        },
        {
          id: "q-1-2-2",
          question: "Nguyên nhân nào được bài giảng coi là 'gốc rễ' của việc gây ra lỗi phần mềm?",
          options: [
            "Lỗi cú pháp khi lập trình (coding)",
            "Định nghĩa sai yêu cầu của khách hàng",
            "Lỗi làm tròn số dấu phẩy động",
            "Thiếu công cụ kiểm thử tự động",
          ],
          correctIndex: 1,
          explanation:
            "Slide 25 nhấn mạnh: Định nghĩa sai yêu cầu của khách hàng được coi là gốc rễ của việc gây ra lỗi phần mềm.",
        },
        {
          id: "q-1-2-3",
          question: "Sự cố nổ tên lửa Ariane 5 (1996) và sự cố YouTube Gangnam Style (2014) đều xuất phát từ loại lỗi kỹ thuật nào?",
          options: [
            "Race Condition do tranh chấp đa luồng",
            "Tràn số nguyên (Integer Overflow / vượt giới hạn biểu diễn bit)",
            "Sai đơn vị đo lường hệ mét và hệ Anh",
            "Lỗi xử lý ngoại lệ chia cho 0",
          ],
          correctIndex: 1,
          explanation:
            "Ariane 5 tràn số khi ép float 64-bit sang int 16-bit; YouTube vượt giới hạn int 32-bit có dấu (2.147.483.647). Cả hai đều là lỗi tràn số nguyên.",
        },
        {
          id: "q-1-2-4",
          question: "Phát biểu nào mô tả đúng quan hệ giữa Error, Fault và Failure?",
          options: [
            "Mọi Fault trong phần mềm chắc chắn sẽ dẫn đến Failure khi chạy",
            "Con người tạo ra Error → đưa Fault vào phần mềm → khi Fault được kích hoạt và lan truyền ra ngoài sẽ gây ra Failure",
            "Failure là nguyên nhân trực tiếp gây ra Error của lập trình viên",
            "Fault chỉ xuất hiện ở pha kiểm thử chấp nhận",
          ],
          correctIndex: 1,
          explanation:
            "Theo sơ đồ Slide 22–23: Developer makes an ERROR → injects a FAULT into software → fault (khi được kích hoạt và lan truyền) causes software to FAIL.",
        },
      ],
      essay: {
        id: "e-1-2",
        question:
          "Phân biệt 3 khái niệm Software Error, Software Fault và Software Failure. Cho một ví dụ cụ thể (có thể dùng hàm numZero hoặc tự đặt tình huống) chứng minh rằng có thể tồn tại Fault được thực thi nhưng KHÔNG gây ra Failure.",
        hint: "Định nghĩa lần lượt Error (con người), Fault (sai sót trong code/thiết kế), Failure (hỏng hóc quan sát được ở đầu ra), sau đó nêu rõ điều kiện kích hoạt và lan truyền trạng thái lỗi.",
        minChars: 80,
        modelAnswer:
          "Software Error là sai lầm do con người (lập trình viên, phân tích viên) gây ra. Error đưa Software Fault (khiếm khuyết/sai sót) vào trong mã nguồn hoặc thiết kế. Software Failure chỉ xảy ra khi Fault được kích hoạt trong quá trình chạy và trạng thái lỗi lan truyền đến kết quả đầu ra. Ví dụ hàm numZero duyệt từ i = 1 thay vì i = 0 (Fault): với mảng [2, 7, 0], vòng lặp vẫn chạy qua đoạn code lỗi nhưng phần tử bị bỏ sót có giá trị 2 (không phải 0), nên trạng thái lỗi không ảnh hưởng tới giá trị trả về (vẫn bằng 1) → không gây ra Failure.",
        rubricPoints: [
          {
            label: "Định nghĩa đúng Error (lỗi do con người tạo ra)",
            keywords: ["con người", "lập trình viên", "error", "sai lầm"],
          },
          {
            label: "Định nghĩa đúng Fault (sai sót nằm trong mã nguồn/thiết kế)",
            keywords: ["fault", "sai sót", "mã nguồn", "thiết kế", "khiếm khuyết"],
          },
          {
            label: "Định nghĩa đúng Failure (kích hoạt & lan truyền ra đầu ra)",
            keywords: ["failure", "hỏng hóc", "kích hoạt", "lan truyền", "đầu ra", "output"],
          },
          {
            label: "Có ví dụ cụ thể chứng minh Fault chạy nhưng không gây Failure",
            keywords: ["ví dụ", "numzero", "2, 7, 0", "không", "i = 1"],
          },
        ],
      },
    },
    {
      id: "1.3",
      chapterId: 1,
      code: "1.3",
      title: "Chất lượng phần mềm, SQA, Tester vs QA và V&V",
      slideRange: "Slide 32–39",
      durationMin: 12,
      objectives: [
        "So sánh 3 quan điểm chất lượng (Người dùng, Nhà cung cấp, Nhà sản xuất) và định nghĩa theo IEEE, ISO.",
        "Phân biệt vai trò giữa Kỹ sư kiểm định (Tester — hướng sản phẩm) và Kỹ sư chất lượng (QA — hướng quy trình).",
        "Phân biệt chính xác Verification (Xác minh), Validation (Thẩm định) và Qualification (Đánh giá chất lượng).",
      ],
      blocks: [
        { type: "heading", text: "Quan điểm & Định nghĩa chất lượng phần mềm" },
        {
          type: "bullets",
          title: "Ba góc nhìn về chất lượng (Slide 32)",
          items: [
            "Quan điểm người dùng: Sản phẩm phù hợp với mục đích sử dụng của người dùng.",
            "Quan điểm nhà cung cấp sản phẩm: Sản phẩm đạt được các tiêu chí đánh giá do nhà cung cấp đề ra.",
            "Quan điểm nhà sản xuất phần mềm: Sản phẩm đáp ứng đầy đủ các tiêu chí đề ra trong bản đặc tả.",
          ],
        },
        {
          type: "bullets",
          title: "Định nghĩa theo chuẩn IEEE và cách tiếp cận ISO (Slide 33)",
          items: [
            "IEEE: Mức độ mà một hệ thống, thành phần hoặc quá trình đáp ứng (1) yêu cầu quy định và (2) nhu cầu người sử dụng hoặc mong đợi của khách hàng.",
            "ISO (4 lớp chất lượng toàn diện): Chất lượng quy trình → Chất lượng phần mềm nội bộ (chất lượng trong) → Chất lượng đối chiếu với yêu cầu người dùng (chất lượng ngoài) → Chất lượng trong sử dụng.",
          ],
        },
        { type: "heading", text: "Đảm bảo chất lượng phần mềm (SQA) & Tester vs QA" },
        {
          type: "callout",
          variant: "key",
          title: "Bản chất của SQA (Slide 34)",
          text: "SQA là tập hợp các hoạt động có chủ đích và có hệ thống nhằm mang lại sự tin tưởng rằng sản phẩm đạt chất lượng yêu cầu. SQA điều khiển và cải tiến tiến trình ngay từ khi dự án bắt đầu, mang tính 'phòng ngừa' cái kém chất lượng. Mục tiêu tối thượng: Thỏa mãn khách hàng (Thời gian + Ngân sách + Chất lượng).",
        },
        {
          type: "table",
          caption: "So sánh Kỹ sư kiểm định (Tester) và Kỹ sư chất lượng (QA)",
          headers: ["Tiêu chí", "Tester (KS kiểm định)", "QA (KS chất lượng)"],
          rows: [
            ["Trọng tâm", "Hướng sản phẩm (Product)", "Hướng quy trình (Process)"],
            [
              "Nhiệm vụ chính",
              "Khảo sát, chạy thử phần mềm để đảm bảo thỏa mãn yêu cầu chức năng & vận hành; báo cáo lỗi để sửa.",
              "Giám sát việc định nghĩa và tuân thủ nghiêm túc các tiêu chuẩn, quy trình sản xuất cho cả sản phẩm trung gian và sản phẩm cuối.",
            ],
            [
              "Ví dụ thực tế",
              "Chạy test case tìm bug trên màn hình đăng nhập, thanh toán.",
              "Kiểm tra đảm bảo code có chú thích rõ ràng, yêu cầu khách hàng được xem xét thống nhất, tài liệu đi kèm đầy đủ.",
            ],
          ],
        },
        { type: "heading", text: "Xác minh (Verification), Thẩm định (Validation) & Đánh giá (Qualification)" },
        {
          type: "table",
          caption: "Phân biệt bộ ba Verification – Validation – Qualification (Slide 37–39)",
          headers: ["Khái niệm", "Câu hỏi cốt lõi", "Đặc điểm & Hoạt động"],
          rows: [
            [
              "Xác minh (Verification)",
              "Ta có đang xây dựng đúng sản phẩm theo đặc tả không? (Building the product right)",
              "Kiểm tra sản phẩm một công đoạn có thỏa mãn yêu cầu công đoạn trước không; ngăn chặn lỗi giữa các công đoạn. Thực hiện in-house bởi Dev & Tester (Review, Unit/Integration/System Test).",
            ],
            [
              "Thẩm định (Validation)",
              "Ta có xây dựng đúng sản phẩm khách hàng cần không? (Building the right product)",
              "Chứng minh toàn bộ hệ thống hoàn chỉnh phù hợp yêu cầu thực tế khách hàng; quan tâm sản phẩm cuối không còn lỗi. Thực hiện bởi khách hàng, owners, ops (Installation, UAT, vận hành).",
            ],
            [
              "Đánh giá chất lượng (Qualification)",
              "Hệ thống hoặc thành phần có phù hợp với việc sử dụng & bảo trì lâu dài không?",
              "Tập trung vào khía cạnh vận hành, đặc biệt là bảo trì: thành phần được tài liệu hóa theo chuẩn, cấu trúc chuyên nghiệp sẽ dễ bảo trì hơn code lạ.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-1-3-1",
          question: "Sự khác biệt cốt lõi giữa công việc của Tester và QA theo bài giảng RIPT là gì?",
          options: [
            "Tester chỉ làm việc ở pha bảo trì, còn QA chỉ làm ở pha lấy yêu cầu",
            "Công việc của Tester liên quan đến sản phẩm (product), còn QA liên quan đến quy trình (process)",
            "Tester chịu trách nhiệm sửa mã nguồn, còn QA chịu trách nhiệm viết mã nguồn",
            "Tester chỉ làm kiểm thử tĩnh, còn QA chỉ làm kiểm thử động",
          ],
          correctIndex: 1,
          explanation:
            "Slide 35 nêu rõ: Công việc của KS kiểm định (Tester) liên quan đến sản phẩm (product), trong khi công việc của KS chất lượng (QA) liên quan đến quy trình (process).",
        },
        {
          id: "q-1-3-2",
          question: "Câu hỏi 'Ta có đang xây dựng đúng sản phẩm theo đặc tả của công đoạn trước không?' thuộc về hoạt động nào?",
          options: [
            "Thẩm định (Validation)",
            "Xác minh (Verification)",
            "Đánh giá chất lượng (Qualification)",
            "Kiểm thử chấp nhận (UAT)",
          ],
          correctIndex: 1,
          explanation:
            "Xác minh (Verification) kiểm tra xem sản phẩm của một công đoạn có thỏa mãn yêu cầu đặt ra ở công đoạn trước hay không, gồm Review và Testing.",
        },
        {
          id: "q-1-3-3",
          question: "Hoạt động Qualification (Đánh giá chất lượng) tập trung đặc biệt vào khía cạnh nào?",
          options: [
            "Tìm lỗi cú pháp trong trình biên dịch",
            "Khía cạnh hoạt động và đặc biệt là khả năng bảo trì (tuân thủ chuẩn, kiểu và cấu trúc tài liệu hóa)",
            "Thương thảo giá hợp đồng với khách hàng",
            "Đo tốc độ mạng của máy chủ",
          ],
          correctIndex: 1,
          explanation:
            "Slide 39: Qualification tập trung vào những khía cạnh hoạt động, ở đó việc bảo trì là vấn đề chính.",
        },
        {
          id: "q-1-3-4",
          question: "Mục tiêu SQA cho cả Phát triển phần mềm (hướng tiến trình) và Bảo trì phần mềm (hướng sản phẩm) đều xoay quanh 3 trụ cột nào?",
          options: [
            "Yêu cầu chức năng, Lịch biểu & Ngân sách, và Cải tiến nâng cao hiệu quả",
            "Tốc độ CPU, Dung lượng RAM, và Băng thông mạng",
            "Số dòng code, Số lượng developer, và Số lượng tài liệu",
            "Kiểm thử đơn vị, Kiểm thử tích hợp, và Kiểm thử bảo mật",
          ],
          correctIndex: 0,
          explanation:
            "Slide 36 liệt kê 3 mục tiêu cho cả phát triển và bảo trì: (1) Đáp ứng yêu cầu chức năng ở mức chấp nhận được, (2) Đáp ứng lịch biểu & ngân sách, (3) Thiết lập hoạt động cải thiện và nâng cao hiệu quả.",
        },
      ],
      essay: {
        id: "e-1-3",
        question:
          "Phân biệt Verification (Xác minh) và Validation (Thẩm định). Trong thực tế dự án, một phần mềm vượt qua Verification nhưng thất bại ở Validation có thể xảy ra không? Giải thích bằng ví dụ ngắn.",
        hint: "So sánh đối tượng kiểm tra (đặc tả giữa các công đoạn vs nhu cầu thực tế khách hàng), ai thực hiện, và đưa ví dụ khi đặc tả ban đầu hiểu sai ý khách hàng.",
        minChars: 80,
        modelAnswer:
          "Verification là quá trình kiểm tra trong nội bộ (Dev, Tester) xem sản phẩm từng giai đoạn có xây dựng đúng theo bản đặc tả/giai đoạn trước không (Review, Unit/System Test). Validation là quá trình kiểm chứng sản phẩm cuối cùng có đáp ứng đúng nhu cầu thực tế của khách hàng không (thường do khách hàng/Ops nghiệm thu). Hoàn toàn có thể xảy ra trường hợp đạt Verification nhưng trượt Validation: ví dụ đội phát triển lập trình chính xác 100% theo tài liệu đặc tả đặt hàng, nhưng tài liệu đặc tả đó ghi nhầm quy trình chiết khấu so với nghiệp vụ thực tế của khách hàng, khiến khi bàn giao khách hàng từ chối nghiệm thu.",
        rubricPoints: [
          {
            label: "Nêu đúng bản chất Verification (đúng đặc tả/công đoạn trước, in-house)",
            keywords: ["xác minh", "verification", "đặc tả", "công đoạn"],
          },
          {
            label: "Nêu đúng bản chất Validation (đúng nhu cầu thực tế khách hàng, sản phẩm cuối)",
            keywords: ["thẩm định", "validation", "khách hàng", "sản phẩm cuối", "nhu cầu"],
          },
          {
            label: "Khẳng định có thể xảy ra và giải thích ví dụ hợp lý",
            keywords: ["có thể", "ví dụ", "hiểu sai", "đặc tả", "nghiệm thu"],
          },
        ],
      },
    },
    {
      id: "1.4",
      chapterId: 1,
      code: "1.4",
      title: "Mô hình chất lượng McCall & Các yếu tố ảnh hưởng SQA",
      slideRange: "Slide 40–48",
      durationMin: 12,
      objectives: [
        "Ghi nhớ cấu trúc 3 nhóm và 11 yếu tố chất lượng trong mô hình McCall.",
        "Phân biệt ý nghĩa từng yếu tố (đặc biệt Integrity vs Reliability, Maintainability vs Flexibility, Portability vs Interoperability).",
        "Xác định 4 yếu tố dự án và 4 yếu tố nhóm ảnh hưởng đến việc lập kế hoạch SQA.",
      ],
      blocks: [
        { type: "heading", text: "Mô hình các yếu tố chất lượng phần mềm của McCall" },
        {
          type: "diagram",
          diagramId: "mccall-tree",
          title: "Cây chất lượng phần mềm McCall — 3 nhóm lớn, 11 yếu tố cốt lõi",
        },
        {
          type: "table",
          caption: "Chi tiết 11 yếu tố chất lượng McCall (Slide 40–47)",
          headers: ["Nhóm", "Yếu tố (VN / EN)", "Nội dung cốt lõi"],
          rows: [
            ["1. Vận hành sản phẩm (Product Operation)", "Sự chính xác (Correctness)", "Đáp ứng danh sách đầu ra, độ chính xác tính toán, tính đầy đủ, tính cập nhật (up-to-dateness), thời gian đáp ứng, chuẩn code/tài liệu."],
            ["1. Vận hành sản phẩm", "Độ tin cậy (Reliability)", "Tỷ lệ lỗi tối đa cho phép trong toàn hệ thống hoặc từng chức năng riêng biệt khi cung cấp dịch vụ."],
            ["1. Vận hành sản phẩm", "Tính hiệu quả (Efficiency)", "Tài nguyên phần cứng cần thiết (CPU MIPS/MHz, RAM/đĩa MB–TB, băng thông MBPS/GBPS, thời lượng pin thiết bị di động)."],
            ["1. Vận hành sản phẩm", "Tính toàn vẹn (Integrity)", "Bảo mật hệ thống, ngăn truy cập trái phép, phân quyền rõ người chỉ được xem và người được thêm/sửa dữ liệu."],
            ["1. Vận hành sản phẩm", "Khả năng sử dụng (Usability)", "Phạm vi nguồn nhân lực cần thiết để đào tạo nhân viên mới và vận hành hệ thống."],
            ["2. Rà soát sản phẩm (Product Revision)", "Khả năng bảo trì (Maintainability)", "Nỗ lực xác định nguyên nhân lỗi, sửa lỗi và xác nhận sửa thành công (gắn với cấu trúc module, tài liệu nội bộ)."],
            ["2. Rà soát sản phẩm", "Tính linh động (Flexibility)", "Nguồn lực (man-day) để thích nghi gói phần mềm với khách hàng khác nhau hoặc thay đổi môi trường thương mại/kỹ thuật."],
            ["2. Rà soát sản phẩm", "Khả năng kiểm thử (Testability)", "Tính năng hỗ trợ tester kiểm tra (xuất kết quả trung gian, chẩn đoán tự động trước khi khởi động, báo cáo lỗi)."],
            ["3. Chuyển giao sản phẩm (Product Transition)", "Tính lưu động / Khả chuyển (Portability)", "Khả năng thích nghi với môi trường phần cứng, hệ điều hành khác nhau."],
            ["3. Chuyển giao sản phẩm", "Khả năng tái sử dụng (Reusability)", "Sử dụng lại các module đã thiết kế cho dự án này trong các dự án mới để tiết kiệm tài nguyên & thời gian."],
            ["3. Chuyển giao sản phẩm", "Khả năng cộng tác / Tương tác (Interoperability)", "Tạo giao diện kết nối với hệ thống phần mềm khác, tuân thủ cấu trúc đầu ra chuẩn ngành."],
          ],
        },
        { type: "heading", text: "Các yếu tố ảnh hưởng đến lập kế hoạch SQA (Slide 48)" },
        {
          type: "bullets",
          title: "Người lập kế hoạch SQA cần xác định cho mỗi hoạt động: Thời gian, Loại hoạt động SQA, Người thực hiện & tài nguyên, Tài nguyên khắc phục sai sót/thay đổi — chịu tác động bởi:",
          items: [
            "4 Yếu tố dự án: (1) Độ lớn của dự án, (2) Sự phức tạp và khó của kỹ thuật, (3) Phạm vi các thành phần sử dụng lại, (4) Hậu quả nếu dự án bị lỗi.",
            "4 Yếu tố nhóm: (1) Trình độ chuyên môn thành viên, (2) Sự quen thuộc với dự án và kinh nghiệm lĩnh vực, (3) Tính sẵn sàng của thành viên trợ giúp, (4) Sự hiểu biết giữa các thành viên (tỷ lệ thành viên mới).",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-1-4-1",
          question: "Trong mô hình McCall, yếu tố 'Tính toàn vẹn (Integrity)' giải quyết vấn đề gì?",
          options: [
            "Khả năng chạy phần mềm trên nhiều hệ điều hành khác nhau",
            "Bảo mật hệ thống, ngăn chặn truy cập trái phép và phân quyền xem/sửa dữ liệu",
            "Tỷ lệ lỗi tối đa cho phép trên một giờ vận hành",
            "Mức tiêu thụ CPU và dung lượng bộ nhớ của phần mềm",
          ],
          correctIndex: 1,
          explanation:
            "Slide 44: Tính toàn vẹn (Integrity) giải quyết các vấn đề bảo mật hệ thống, ngăn truy cập trái phép và phân biệt quyền xem với quyền thêm/thay đổi dữ liệu.",
        },
        {
          id: "q-1-4-2",
          question: "Nhóm 'Các yếu tố rà soát sản phẩm (Product Revision)' trong mô hình McCall bao gồm những yếu tố nào?",
          options: [
            "Portability, Reusability, Interoperability",
            "Correctness, Reliability, Efficiency, Integrity, Usability",
            "Maintainability, Flexibility, Testability",
            "Verification, Validation, Qualification",
          ],
          correctIndex: 2,
          explanation:
            "Slide 40–41: Product Revision gồm 3 yếu tố: Maintainability (khả năng bảo trì), Flexibility (tính linh động), và Testability (khả năng kiểm thử).",
        },
        {
          id: "q-1-4-3",
          question: "Yêu cầu về 'thời gian giữa các lần sạc pin cho ứng dụng chạy trên thiết bị di động' thuộc yếu tố chất lượng nào của McCall?",
          options: [
            "Độ tin cậy (Reliability)",
            "Tính hiệu quả (Efficiency)",
            "Tính khả chuyển (Portability)",
            "Khả năng sử dụng (Usability)",
          ],
          correctIndex: 1,
          explanation:
            "Slide 43 nêu rõ: Một yêu cầu khác về Tính hiệu quả (Efficiency) là thời gian giữa các lần phải sạc điện đối với hệ thống trên máy tính xách tay hoặc thiết bị di động.",
        },
        {
          id: "q-1-4-4",
          question: "Yếu tố nào sau đây thuộc nhóm 'Yếu tố nhóm' (không phải 'Yếu tố dự án') ảnh hưởng tới hoạt động SQA?",
          options: [
            "Độ lớn của dự án",
            "Hậu quả nếu dự án bị lỗi",
            "Phạm vi của những thành phần sử dụng lại",
            "Số lượng thành viên mới trong nhóm và kinh nghiệm lĩnh vực của nhóm",
          ],
          correctIndex: 3,
          explanation:
            "Slide 48 chia rõ: Độ lớn, phức tạp kỹ thuật, tái sử dụng, hậu quả lỗi là Yếu tố dự án; trình độ chuyên môn, kinh nghiệm, tính sẵn sàng trợ giúp và số thành viên mới là Yếu tố nhóm.",
        },
      ],
      essay: {
        id: "e-1-4",
        question:
          "Một ngân hàng phát triển ứng dụng Mobile Banking mới với đội ngũ có 50% lập trình viên mới tuyển. Dựa vào mô hình McCall và các yếu tố ảnh hưởng SQA (Mục 1.4 – 1.5), bạn sẽ ưu tiên 3 tiêu chí chất lượng nào và cần điều chỉnh kế hoạch SQA ra sao?",
        hint: "Chọn 3 tiêu chí McCall sát với ngân hàng di động (ví dụ: Integrity, Reliability, Correctness/Efficiency) và liên hệ yếu tố dự án (hậu quả lỗi nghiêm trọng) + yếu tố nhóm (50% nhân sự mới).",
        minChars: 80,
        modelAnswer:
          "Với Mobile Banking, 3 tiêu chí McCall ưu tiên hàng đầu là: (1) Tính toàn vẹn (Integrity) để bảo mật giao dịch và chống truy cập trái phép; (2) Sự chính xác (Correctness) để tính toán số dư/lãi suất tuyệt đối đúng; và (3) Độ tin cậy (Reliability) cùng Tính hiệu quả (Efficiency) đảm bảo ứng dụng ổn định, tiết kiệm pin. Về lập kế hoạch SQA: do hậu quả nếu dự án bị lỗi rất lớn (yếu tố dự án) và tỷ lệ thành viên mới lên tới 50% (yếu tố nhóm), kế hoạch SQA cần tăng cường hoạt động rà soát (code review/inspection), áp dụng chuẩn coding nghiêm ngặt, bố trí chuyên gia sẵn sàng hỗ trợ và dành thêm tài nguyên cho kiểm thử bảo mật và hồi quy.",
        rubricPoints: [
          {
            label: "Chọn đúng và giải thích ít nhất 3 tiêu chí McCall phù hợp",
            keywords: ["toàn vẹn", "integrity", "chính xác", "tin cậy", "hiệu quả"],
          },
          {
            label: "Nhận diện tác động từ yếu tố dự án (hậu quả lỗi/độ phức tạp)",
            keywords: ["hậu quả", "dự án", "nghiêm trọng", "rủi ro", "phức tạp"],
          },
          {
            label: "Nhận diện tác động từ yếu tố nhóm (50% thành viên mới) và đề xuất biện pháp SQA",
            keywords: ["thành viên mới", "nhóm", "rà soát", "review", "đào tạo", "hỗ trợ"],
          },
        ],
      },
    },
  ],
}
