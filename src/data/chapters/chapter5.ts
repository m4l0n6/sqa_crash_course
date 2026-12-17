import type { Chapter } from "@/types/course"

export const chapter5: Chapter = {
  id: 5,
  code: "Chương 5",
  title: "Kiểm thử hộp đen",
  summary:
    "Tổng quan kiểm thử hộp đen và thực chiến 5 kỹ thuật cốt lõi: Phân lớp tương đương (EP), Phân tích giá trị biên (BVA — 4 dạng), Bảng quyết định, Chuyển dịch trạng thái (4 cấp phủ) và Kiểm thử theo cặp (Pairwise).",
  slideRange: "Slide 271–320",
  sections: [
    {
      id: "5.1",
      chapterId: 5,
      code: "5.1",
      title: "Tổng quan kiểm thử hộp đen & Kỹ thuật phân lớp tương đương (EP)",
      slideRange: "Slide 272–289",
      durationMin: 15,
      objectives: [
        "Phân biệt 3 hướng tiếp cận (Functional/Black-box, Structural/White-box, Experience Testing) và 5 loại lỗi hộp đen tìm được.",
        "Áp dụng 2 bước và 4 nguyên tắc xác định lớp tương đương (vùng giá trị, một số giá trị, tập hợp giá trị, điều kiện đặc biệt).",
        "Thiết kế thành thạo bảng phân vùng và bộ ca kiểm thử ví dụ trường Password (8–30 ký tự).",
      ],
      blocks: [
        { type: "heading", text: "Tổng quan kiểm thử hộp đen (Black-Box Testing — Slide 272–280)" },
        {
          type: "bullets",
          items: [
            "3 nhóm phương pháp kiểm thử: Functional (Hộp đen — tập trung phần mềm LÀM GÌ, không cần biết cấu trúc bên trong), Structural (Hộp trắng — phần mềm LÀM NHƯ THẾ NÀO), và Experience Testing (dựa trên kinh nghiệm tester).",
            "Ưu điểm lớn của Hộp đen: Không phụ thuộc vào mã nguồn, cho phép thiết kế test case SONG SONG với quá trình lập trình → rút ngắn tiến độ dự án; áp dụng được cho cả kiểm thử chức năng lẫn phi chức năng.",
            "5 loại sai hộp đen phát hiện được: (1) Chức năng thiếu hoặc không đúng đắn; (2) Sai về giao diện; (3) Sai trong cấu trúc hoặc truy cập dữ liệu ngoài; (4) Sai thực thi chức năng; (5) Sai khởi đầu hoặc kết thúc module.",
            "5 kỹ thuật hộp đen kinh điển: Phân lớp tương đương • Giá trị biên • Bảng quyết định • Chuyển dịch trạng thái • Kiểm thử theo cặp (Pairwise).",
          ],
        },
        { type: "heading", text: "Kỹ thuật Phân lớp tương đương (Equivalence Class Testing — Slide 281–289)" },
        {
          type: "bullets",
          title: "2 bước thiết kế & 4 nguyên tắc phân lớp (Slide 282–286)",
          items: [
            "Ý tưởng: Chia miền đầu vào thành các lớp dữ liệu hợp lệ và không hợp lệ; thay vì test mọi giá trị, chỉ cần chọn đại diện cho từng lớp.",
            "Nguyên tắc 1 — Một vùng giá trị: VD '0 ≤ x ≤ 100' → 1 lớp hợp lệ [0, 100] và 2 lớp không hợp lệ (x < 0, x > 100).",
            "Nguyên tắc 2 — Một số giá trị (số lượng): VD '1 đến 6 người đăng ký' → 1 lớp hợp lệ (1..6) và 2 lớp không hợp lệ (0 người, > 6 người).",
            "Nguyên tắc 3 — Một tập hợp các giá trị rời rạc: VD {bus, khách, tải, taxi, máy} → mỗi phần tử là 1 lớp hợp lệ (5 lớp) + 1 lớp không hợp lệ (VD: 'xe đạp').",
            "Nguyên tắc 4 — Điều kiện đặc biệt: VD 'Ký tự đầu phải là chữ' → 1 lớp hợp lệ (là chữ) và 1 lớp không hợp lệ (số hoặc ký tự đặc biệt).",
          ],
        },
        {
          type: "table",
          caption: "Ví dụ chuẩn trong bài giảng: Kiểm thử độ dài Password (8–30 ký tự, 4 mức bảo mật — Slide 287–289)",
          headers: ["STT", "Phân loại vùng", "Điều kiện độ dài x", "Dữ liệu kiểm thử mẫu", "Đầu ra mong muốn"],
          rows: [
            ["1", "Không hợp lệ", "x = 0 (để trống)", "(trống)", "Hiện 'Mật khẩu không được để trống'"],
            ["2", "Không hợp lệ", "1 ≤ x ≤ 7", "Sqa", "Hiện 'Mật khẩu dưới 8 ký tự, mời nhập lại'"],
            ["3", "Hợp lệ — Yếu", "8 ≤ x ≤ 12", "Sqa12345", "Hiện 'Mức độ bảo mật: yếu'"],
            ["4", "Hợp lệ — Trung bình", "13 ≤ x ≤ 18", "SQA12345789012", "Hiện 'Mức độ bảo mật: trung bình'"],
            ["5", "Hợp lệ — Khá", "19 ≤ x ≤ 24", "Sqa12345678987654321", "Hiện 'Mức độ bảo mật: khá'"],
            ["6", "Hợp lệ — Tốt", "25 ≤ x ≤ 30", "Sqa01234567899876543210sqA", "Hiện 'Mức độ bảo mật: tốt'"],
            ["7", "Không hợp lệ", "x > 30", "Sqa012345678998765432100123456789", "Hiện 'Mật khẩu trên 30 ký tự, mời nhập lại'"],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-5-1-1",
          question: "Ưu điểm nổi bật về tiến độ của Kiểm thử hộp đen (Slide 274) là gì?",
          options: [
            "Phát hiện được mọi dòng mã nguồn thừa bên trong module",
            "Không phụ thuộc vào việc cài đặt phần mềm, nên việc phát triển test case có thể diễn ra song song với quá trình lập trình",
            "Không cần tài liệu đặc tả yêu cầu cũng có thể kiểm thử chính xác",
            "Tự động loại bỏ mọi vòng lặp vô hạn trong mã nguồn",
          ],
          correctIndex: 1,
          explanation:
            "Slide 274: Hộp đen không phụ thuộc vào việc thực hiện phần mềm, giúp phát triển test case song song với lập trình → rút ngắn thời gian dự án.",
        },
        {
          id: "q-5-1-2",
          question: "Áp dụng nguyên tắc 'Một tập hợp các giá trị' (Slide 286) cho đặc tả 'Các loại xe được đăng ký là: xe bus, xe khách, xe tải, xe taxi và xe máy', ta xác định được bao nhiêu lớp tương đương hợp lệ và không hợp lệ?",
          options: [
            "1 lớp hợp lệ và 1 lớp không hợp lệ",
            "5 lớp hợp lệ (mỗi loại xe là 1 lớp) và 1 lớp không hợp lệ (ví dụ: xe đạp)",
            "5 lớp hợp lệ và 5 lớp không hợp lệ",
            "2 lớp hợp lệ và 2 lớp không hợp lệ",
          ],
          correctIndex: 1,
          explanation:
            "Slide 286 nêu chính xác: mỗi giá trị trong tập hợp là 1 lớp tương đương hợp lệ (5 lớp) + 1 lớp không hợp lệ cho loại xe ngoài danh sách.",
        },
        {
          id: "q-5-1-3",
          question: "Trong ví dụ trường Password (8–30 ký tự chia 4 mức bảo mật: 8–12, 13–18, 19–24, 25–30), tổng cộng có bao nhiêu lớp tương đương (hợp lệ + không hợp lệ)?",
          options: [
            "4 lớp hợp lệ + 1 lớp không hợp lệ = 5 lớp",
            "4 lớp hợp lệ + 3 lớp không hợp lệ (trống, 1–7, >30) = 7 lớp",
            "1 lớp hợp lệ + 2 lớp không hợp lệ = 3 lớp",
            "6 lớp hợp lệ + 2 lớp không hợp lệ = 8 lớp",
          ],
          correctIndex: 1,
          explanation:
            "Slide 288–289: Có 4 vùng hợp lệ tương ứng 4 mức bảo mật và 3 vùng không hợp lệ (để trống x=0, 1≤x≤7, và x>30) → sinh ra 7 ca kiểm thử.",
        },
        {
          id: "q-5-1-4",
          question: "Phương pháp kiểm thử nào sau đây KHÔNG nằm trong 5 kỹ thuật kiểm thử hộp đen chính ở Slide 280?",
          options: [
            "Phân lớp tương đương (Equivalence Class)",
            "Bảng quyết định (Decision Table)",
            "Kiểm thử theo cặp (Pairwise)",
            "Độ phức tạp Cyclomatic & Đường thi hành cơ sở (Basis Path)",
          ],
          correctIndex: 3,
          explanation:
            "Basis Path & Cyclomatic Complexity là kỹ thuật Kiểm thử hộp trắng (Chương 6), không phải kiểm thử hộp đen.",
        },
      ],
      essay: {
        id: "e-5-1",
        question:
          "Một hệ thống thương mại điện tử quy định: 'Mã giảm giá áp dụng cho đơn hàng có giá trị từ 100.000đ đến 5.000.000đ (mức 100k–999k giảm 5%, mức 1tr–5tr giảm 10%)'. Hãy áp dụng kỹ thuật Phân lớp tương đương xác định toàn bộ các lớp hợp lệ/không hợp lệ và viết 1 giá trị kiểm thử đại diện cho mỗi lớp.",
        hint: "Chú ý tách 2 lớp hợp lệ theo mức chiết khấu khác nhau (100k–999k và 1tr–5tr) và các lớp không hợp lệ (âm/bằng 0, 1đ–99.999đ, > 5.000.000đ, hoặc không phải số).",
        minChars: 80,
        modelAnswer:
          "Ta phân chia miền giá trị đơn hàng x thành các lớp tương đương: (1) Lớp hợp lệ 1 (giảm 5%): 100.000 ≤ x < 1.000.000 → đại diện x = 500.000đ (kỳ vọng giảm 5%); (2) Lớp hợp lệ 2 (giảm 10%): 1.000.000 ≤ x ≤ 5.000.000 → đại diện x = 2.500.000đ (kỳ vọng giảm 10%); (3) Lớp không hợp lệ 1: x ≤ 0 (VD x = -50.000đ hoặc 0đ → báo lỗi giá trị không hợp lệ); (4) Lớp không hợp lệ 2: 0 < x < 100.000 (VD x = 50.000đ → không đủ điều kiện áp mã); (5) Lớp không hợp lệ 3: x > 5.000.000 (VD x = 6.000.000đ → vượt mức tối đa áp mã).",
        rubricPoints: [
          {
            label: "Tách đúng 2 lớp hợp lệ tương ứng 2 mức giảm giá (5% và 10%)",
            keywords: ["5%", "10%", "100", "1.000", "5.000", "hợp lệ"],
          },
          {
            label: "Xác định đúng ít nhất 2 lớp không hợp lệ (< 100k và > 5tr, hoặc ≤ 0)",
            keywords: ["không hợp lệ", "< 100", "> 5", "âm", "nhỏ hơn", "lớn hơn"],
          },
          {
            label: "Có giá trị kiểm thử đại diện và đầu ra mong đợi rõ ràng cho mỗi lớp",
            keywords: ["đại diện", "kỳ vọng", "giảm", "lỗi", "không"],
          },
        ],
      },
    },
    {
      id: "5.2",
      chapterId: 5,
      code: "5.2",
      title: "Kỹ thuật phân tích giá trị biên (BVA, Robustness, Worst-case & Tam giác)",
      slideRange: "Slide 290–302",
      durationMin: 15,
      objectives: [
        "Hiểu lý do lỗi tập trung tại biên (Beizer) và điều kiện áp dụng BVA hiệu quả (các biến đầu vào độc lập, miền hữu hạn).",
        "Thuộc lòng 4 công thức tính số ca kiểm thử: Standard BVA (4n+1), Robustness (6n+1), Worst-case (5^n), Robust worst-case (7^n).",
        "Giải thành thạo bài toán kinh điển Hàm kiểm tra tam giác (1 ≤ a, b, c ≤ 200) bằng Standard BVA (13 test cases).",
      ],
      blocks: [
        { type: "heading", text: "4 dạng Phân tích giá trị biên (BVA — Slide 290–298)" },
        {
          type: "diagram",
          diagramId: "bva-domain",
          title: "Trực quan hóa phân bố điểm kiểm thử của 4 dạng BVA trên hàm 2 biến (X1, X2)",
        },
        {
          type: "table",
          caption: "Bảng tổng hợp 4 biến thể của Phân tích giá trị biên (n là số biến đầu vào)",
          headers: ["Biến thể BVA", "Tập giá trị chọn trên mỗi biến", "Công thức số Test Case", "Với n = 3 biến (Tam giác)"],
          rows: [
            ["1. Standard BVA", "5 giá trị hợp lệ: Min, Min+, Nom, Max-, Max (giữ n-1 biến ở Nom)", "4n + 1", "4(3) + 1 = 13"],
            ["2. Robustness Testing", "Thêm 2 giá trị không hợp lệ (dirty): Min-, Max+ (tổng 7 giá trị/biến)", "6n + 1", "6(3) + 1 = 19"],
            ["3. Worst-case Testing", "Tổ hợp Descartes toàn bộ 5 giá trị hợp lệ giữa các biến", "5ⁿ", "5³ = 125"],
            ["4. Robust Worst-case", "Tổ hợp Descartes toàn bộ 7 giá trị (cả Min-, Max+) giữa các biến", "7ⁿ", "7³ = 343"],
          ],
        },
        { type: "heading", text: "Các quy tắc phân tích biên & Ví dụ Hàm kiểm tra tam giác (Slide 299–302)" },
        {
          type: "bullets",
          items: [
            "Một vùng giá trị / Một số giá trị: Test điểm đầu, điểm cuối (hợp lệ) và 2 điểm sát ngoài (không hợp lệ). VD: '1 đến 6 người' → test 1, 6 (hợp lệ) và 0, 7 (không hợp lệ).",
            "Quan tâm điều kiện xuất (Output): VD 'Hiển thị nhiều nhất 4 tin' → test xuất 0, 1, 4 tin (hợp lệ) và 5 tin (không hợp lệ).",
            "Danh sách có thứ tự: Tập trung phần tử đầu tiên và cuối cùng của tập hợp.",
          ],
        },
        {
          type: "table",
          caption: "13 Test Cases Standard BVA cho Hàm kiểm tra tam giác (1 ≤ a, b, c ≤ 200; Min=1, Min+=2, Nom=100, Max-=199, Max=200 — Slide 301)",
          headers: ["Case", "a", "b", "c", "Expected Output"],
          rows: [
            ["1", "100", "100", "1", "Isosceles (Tam giác cân)"],
            ["2", "100", "100", "2", "Isosceles (Tam giác cân)"],
            ["3", "100", "100", "100", "Equilateral (Tam giác đều)"],
            ["4", "100", "100", "199", "Isosceles (Tam giác cân)"],
            ["5", "100", "100", "200", "Not a Triangle (100+100 = 200)"],
            ["6–9", "100", "1 / 2 / 199 / 200", "100", "Isosceles / Isosceles / Isosceles / Not a Triangle"],
            ["10–13", "1 / 2 / 199 / 200", "100", "100", "Isosceles / Isosceles / Isosceles / Not a Triangle"],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-5-2-1",
          question: "Một hàm có n = 4 biến đầu vào độc lập, mỗi biến có miền giá trị hữu hạn. Số lượng test case theo Standard BVA và Robustness Testing lần lượt là bao nhiêu?",
          options: [
            "16 và 24",
            "17 và 25",
            "20 và 28",
            "625 và 2401",
          ],
          correctIndex: 1,
          explanation:
            "Standard BVA = 4n + 1 = 4(4) + 1 = 17; Robustness Testing = 6n + 1 = 6(4) + 1 = 25.",
        },
        {
          id: "q-5-2-2",
          question: "Với bài toán Hàm kiểm tra tam giác có 3 cạnh (1 ≤ a, b, c ≤ 200), nếu áp dụng Worst-case Testing và Robust Worst-case Testing thì số test case lần lượt là bao nhiêu?",
          options: [
            "13 và 19",
            "15 và 21",
            "125 và 343",
            "25 và 49",
          ],
          correctIndex: 2,
          explanation:
            "Worst-case = 5^n = 5^3 = 125 test cases; Robust worst-case = 7^n = 7^3 = 343 test cases.",
        },
        {
          id: "q-5-2-3",
          question: "Robustness Testing bổ sung 2 giá trị nào so với Standard BVA và tập trung kiểm tra khả năng nào của phần mềm?",
          options: [
            "Bổ sung Min- và Max+ (dirty test cases); đòi hỏi ứng dụng xử lý ngoại lệ đầy đủ",
            "Bổ sung Nom- và Nom+; kiểm tra tốc độ CPU",
            "Chỉ lấy giá trị âm; kiểm tra lỗi cú pháp",
            "Bổ sung giá trị trung vị; kiểm tra giao diện",
          ],
          correctIndex: 0,
          explanation:
            "Slide 295–296: Robustness Testing thêm 2 giá trị không hợp lệ Min- và Max+ (dirty test cases) để kiểm tra khả năng xử lý ngoại lệ.",
        },
        {
          id: "q-5-2-4",
          question: "Trong 13 test case Standard BVA của bài toán tam giác (1 ≤ a, b, c ≤ 200), bộ giá trị (100, 100, 200) cho kết quả mong đợi là gì?",
          options: [
            "Equilateral (Tam giác đều)",
            "Isosceles (Tam giác cân)",
            "Scalene (Tam giác thường)",
            "Not a Triangle (Không phải tam giác)",
          ],
          correctIndex: 3,
          explanation:
            "Vì 100 + 100 = 200 (không thỏa bất đẳng thức tam giác a + b > c), nên (100, 100, 200) là Not a Triangle (Slide 301).",
        },
      ],
      essay: {
        id: "e-5-2",
        question:
          "Cho hàm `tinhDiemTrungBinh(toan, van)` nhận 2 biến điểm nguyên độc lập trong miền [0, 10]. Hãy tính số ca kiểm thử và liệt kê toàn bộ các cặp (toan, van) theo kỹ thuật Standard BVA (4n+1). Nếu muốn kiểm tra cả xử lý ngoại lệ bằng Robustness Testing thì cần bổ sung thêm các cặp nào?",
        hint: "Với [0, 10]: Min=0, Min+=1, Nom=5, Max-=9, Max=10; Standard BVA có 4(2)+1 = 9 test cases. Robustness thêm Min- = -1 và Max+ = 11 (tổng 6(2)+1 = 13 test cases, tức thêm 4 cặp).",
        minChars: 90,
        modelAnswer:
          "Với mỗi biến trong [0, 10], ta có 5 giá trị chuẩn: Min=0, Min+=1, Nom=5, Max-=9, Max=10. Theo Standard BVA (4n+1 với n=2), số test case là 4(2)+1 = 9 cặp: (5,0), (5,1), (5,5), (5,9), (5,10), (0,5), (1,5), (9,5), (10,5). Để kiểm tra xử lý ngoại lệ bằng Robustness Testing (6n+1 = 13 test cases), ta bổ sung thêm 2 giá trị ngoài biên Min- = -1 và Max+ = 11 cho từng biến khi biến kia giữ ở Nom=5, tức thêm 4 cặp: (5,-1), (5,11), (-1,5), (11,5).",
        rubricPoints: [
          {
            label: "Tính đúng số lượng Standard BVA = 9 (4*2+1) và xác định đúng Min/Min+/Nom/Max-/Max",
            keywords: ["9", "0", "1", "5", "9", "10"],
          },
          {
            label: "Liệt kê đủ 9 cặp hợp lệ giữ một biến ở giá trị danh nghĩa (5)",
            keywords: ["(5,0)", "(5,10)", "(0,5)", "(10,5)", "(5,5)"],
          },
          {
            label: "Tính đúng Robustness (13 test cases) và liệt kê đúng 4 cặp ngoại lệ với -1 và 11",
            keywords: ["-1", "11", "13", "ngoại lệ", "robustness"],
          },
        ],
      },
    },
    {
      id: "5.3",
      chapterId: 5,
      code: "5.3",
      title: "Kỹ thuật dựa trên bảng quyết định (Decision Table Testing)",
      slideRange: "Slide 303–311",
      durationMin: 12,
      objectives: [
        "Hiểu cấu trúc ma trận Nguyên nhân (Cause/Condition) – Kết quả (Effect/Action) và lý do bảng quyết định giúp giảm test case thừa.",
        "Áp dụng 6 bước xây dựng Bảng quyết định.",
        "Thiết kế hoàn chỉnh Bảng quyết định cho 2 ví dụ chuẩn: Học bổng Honda (4 luật) và Vé bảo tàng + Tặng mũ (6 luật).",
      ],
      blocks: [
        { type: "heading", text: "Cấu trúc & 6 bước tạo Bảng quyết định (Slide 303–306)" },
        {
          type: "bullets",
          items: [
            "Ưu điểm: Giảm số lượng test case không cần thiết so với EP và BVA vì loại trừ được các phép kết hợp phi logic/không cần thiết giữa các biến đầu vào.",
            "Cấu trúc ma trận: Phần trên là các Nguyên nhân / Điều kiện (Causes = Conditions), phần dưới là các Hành động / Kết quả kỳ vọng (Effects = Actions = Expected Results). Mỗi cột (Luật / Rule) là 1 tổ hợp tạo ra 1 ca kiểm thử.",
            "6 bước lập bảng: (1) Liệt kê tất cả nguyên nhân; (2) Tính tổng số kết hợp có thể; (3) Điền tất cả các cột kết hợp; (4) Rút bớt các phép kết hợp dư thừa/vô lý; (5) Kiểm tra độ bao phủ mọi trường hợp; (6) Bổ sung kết quả (effects) tương ứng.",
          ],
        },
        { type: "heading", text: "Ví dụ 1: Học bổng Honda (Slide 307–308)" },
        {
          type: "table",
          caption: "Đề bài: Cả 2 điều kiện → 600$; Chỉ SV giỏi → 400$; Chỉ Cán bộ lớp → 300$; Không đạt → 0$",
          headers: ["Điều kiện / Hành động", "Luật 1 (TC1)", "Luật 2 (TC2)", "Luật 3 (TC3)", "Luật 4 (TC4)"],
          rows: [
            ["Là cán bộ lớp", "Y", "Y", "N", "N"],
            ["Là sinh viên giỏi", "Y", "N", "Y", "N"],
            ["Học bổng (Expected Output)", "600$", "300$", "400$", "0$"],
          ],
        },
        { type: "heading", text: "Ví dụ 2: Vé tham quan bảo tàng & Tặng mũ (Slide 309–311)" },
        {
          type: "table",
          caption: "Tuổi (<5 miễn phí, 5–65 giá 20$, >65 giá 10$) × Giới tính (Nam: mũ xanh, Nữ: mũ hồng)",
          headers: ["Điều kiện / Hành động", "Luật 1", "Luật 2", "Luật 3", "Luật 4", "Luật 5", "Luật 6"],
          rows: [
            ["Tuổi < 5", "Y", "Y", "—", "—", "—", "—"],
            ["5 ≤ Tuổi ≤ 65", "—", "—", "Y", "Y", "—", "—"],
            ["Tuổi > 65", "—", "—", "—", "—", "Y", "Y"],
            ["Giới tính (Y = Nam, N = Nữ)", "Y", "N", "Y", "N", "Y", "N"],
            ["Giá vé", "Miễn phí", "Miễn phí", "20$", "20$", "10$", "10$"],
            ["Quà tặng mũ", "Mũ xanh", "Mũ hồng", "Mũ xanh", "Mũ hồng", "Mũ xanh", "Mũ hồng"],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-5-3-1",
          question: "Trong bảng quyết định, với 3 điều kiện nhị phân (Y/N) độc lập nhau, tổng số tổ hợp cột tối đa trước khi rút gọn là bao nhiêu?",
          options: ["3", "6", "8", "9"],
          correctIndex: 2,
          explanation:
            "Slide 305 minh họa ma trận 3 Cause (Y, N) tạo ra 2³ = 8 cột tổ hợp (Combinations 1..8).",
        },
        {
          id: "q-5-3-2",
          question: "Trong ví dụ Vé bảo tàng (3 nhóm tuổi loại trừ lẫn nhau × 2 giới tính), tại sao số luật sau khi rút gọn chỉ là 6 thay vì 2⁴ = 16?",
          options: [
            "Vì bỏ qua không kiểm thử khách hàng nữ",
            "Vì 3 điều kiện tuổi (<5, 5–65, >65) loại trừ lẫn nhau nên loại trừ các tổ hợp vô lý (không thể vừa <5 vừa >65)",
            "Vì mỗi khách hàng chỉ được chọn tối đa 1 hành động",
            "Vì kỹ thuật bảng quyết định chỉ cho phép tối đa 6 cột",
          ],
          correctIndex: 1,
          explanation:
            "Một người chỉ thuộc đúng 1 trong 3 khoảng tuổi, nên 3 × 2 = 6 luật hợp lệ; bảng quyết định loại bỏ toàn bộ các tổ hợp xung đột vô nghĩa.",
        },
        {
          id: "q-5-3-3",
          question: "Lợi ích lớn nhất của Kỹ thuật Bảng quyết định so với EP và BVA khi kiểm thử nghiệp vụ phức tạp là gì?",
          options: [
            "Kiểm tra được độ phức tạp mã nguồn bên trong hàm",
            "Thể hiện rõ sự kết hợp giữa nhiều điều kiện nghiệp vụ để tạo ra hành động tương ứng và loại trừ các tổ hợp không cần thiết",
            "Chỉ cần 1 test case duy nhất cho mọi hệ thống",
            "Thay thế hoàn toàn việc kiểm thử giá trị biên",
          ],
          correctIndex: 1,
          explanation:
            "Slide 303: Bảng quyết định phù hợp phân tích logic nghiệp vụ nhiều điều kiện và làm giảm số lượng test case không cần thiết.",
        },
      ],
      essay: {
        id: "e-5-3",
        question:
          "Một thư viện quy định mượn sách: Sinh viên được mượn sách nếu (C1) Thẻ còn hạn VÀ (C2) Không có sách quá hạn. Nếu sinh viên là 'Thành viên VIP' (C3) thì được mượn tối đa 10 cuốn, còn thường chỉ 5 cuốn; nếu vi phạm C1 hoặc C2 thì từ chối cho mượn. Hãy lập các luật (Rules) rút gọn và danh sách Test Cases tương ứng.",
        hint: "Khi C1=N hoặc C2=N thì bất kể C3 (Y/N) đều bị từ chối ('—' don't care). Khi C1=Y và C2=Y thì tách 2 luật theo C3=Y (10 cuốn) và C3=N (5 cuốn).",
        minChars: 80,
        modelAnswer:
          "Rút gọn bảng quyết định thành 4 luật (hoặc 5 luật nếu tách rõ từng trường hợp vi phạm): Luật 1: C1=Y, C2=Y, C3=Y → Cho mượn tối đa 10 cuốn; Luật 2: C1=Y, C2=Y, C3=N → Cho mượn tối đa 5 cuốn; Luật 3: C1=N, C2=Y/N (hoặc Y), C3=— → Từ chối (thẻ hết hạn); Luật 4: C1=Y, C2=N, C3=— → Từ chối (có sách quá hạn). Nếu giữ đủ 8 tổ hợp chưa rút gọn thì rút gọn điều kiện C3 (không ảnh hưởng khi bị từ chối) giúp giảm từ 8 xuống còn 4–5 test case bao phủ 100% logic.",
        rubricPoints: [
          {
            label: "Xác định đủ 3 điều kiện C1 (thẻ còn hạn), C2 (không quá hạn), C3 (VIP)",
            keywords: ["c1", "c2", "c3", "thẻ", "quá hạn", "vip"],
          },
          {
            label: "Nêu đúng 2 luật cho mượn (VIP = 10 cuốn, Thường = 5 cuốn khi C1=Y & C2=Y)",
            keywords: ["10", "5", "cho mượn"],
          },
          {
            label: "Nêu đúng các luật từ chối và biết rút gọn điều kiện không ảnh hưởng (C3)",
            keywords: ["từ chối", "rút gọn", "không ảnh hưởng", "hết hạn"],
          },
        ],
      },
    },
    {
      id: "5.4",
      chapterId: 5,
      code: "5.4",
      title: "Kỹ thuật chuyển dịch trạng thái (State Transition Testing)",
      slideRange: "Slide 312–316",
      durationMin: 11,
      objectives: [
        "Nhận biết khi nào cần dùng lược đồ chuyển dịch trạng thái (hệ thống có 'trí nhớ' trạng thái trước đó).",
        "Đọc hiểu mô hình 6 trạng thái của Module đặt mua vé máy bay.",
        "Phân biệt 4 cấp độ phủ (Phủ cấp 1, 2, 3, 4) trên lược đồ chuyển trạng thái.",
      ],
      blocks: [
        { type: "heading", text: "Bản chất & Ví dụ Module Đặt mua vé máy bay (Slide 312–313)" },
        {
          type: "paragraph",
          text: "Khi hệ thống phải nhớ trạng thái trước đó của mình, hoặc phải kiểm soát trình tự hoạt động nào hợp lệ / không hợp lệ, Lược đồ chuyển dịch trạng thái (State Transition Diagram) là công cụ thiết kế kiểm thử cực kỳ hiệu quả.",
        },
        {
          type: "diagram",
          diagramId: "state-flight",
          title: "Lược đồ 6 trạng thái của Module đặt mua vé máy bay (Slide 313)",
        },
        {
          type: "table",
          caption: "Bảng 6 trạng thái của hệ thống đặt vé máy bay",
          headers: ["Trạng thái", "Điều kiện chuyển đến", "Hành động tiếp theo"],
          rows: [
            ["1. Made", "Sau khi người dùng nhập thông tin khách hàng (`giveInfo`)", "Khởi động timer T0 đếm thời gian giữ chỗ (`startPayTimer`)"],
            ["2. Cancelled (NonPay)", "Sau khi timer T0 hết hạn mà chưa thanh toán (`PayTimerExpires`)", "null (kết thúc)"],
            ["3. Paid", "Sau khi người dùng thanh toán tiền (`payMoney`)", "null"],
            ["4. Cancelled (ByCust)", "Khách hàng hủy từ Made (`cancel`), từ Paid (`cancel/Refund`) hoặc từ Ticketed (`cancel [return Ticket]/Refund`)", "null (kết thúc)"],
            ["5. Ticketed", "Sau khi in vé xong (`print/Ticket`)", "null"],
            ["6. Used", "Sau khi khách sử dụng vé (`giveTicket`)", "null (kết thúc)"],
          ],
        },
        { type: "heading", text: "4 cấp độ phủ trong kiểm thử chuyển dịch trạng thái (Slide 314–316)" },
        {
          type: "bullets",
          items: [
            "Phủ cấp 1 (Phủ trạng thái): Tạo các test case sao cho MỖI TRẠNG THÁI đều xảy ra ít nhất 1 lần (ví dụ vé máy bay cần 3 đường chạy: Made→Paid→Ticketed→Used; Made→CancelledByCust; Made→CancelledNonPay).",
            "Phủ cấp 2 (Phủ sự kiện / chuyển tiếp): Tạo các test case sao cho MỖI SỰ KIỆN đều xảy ra ít nhất 1 lần.",
            "Phủ cấp 3 (Phủ mọi path chuyển): Kiểm thử TẤT CẢ các đường chuyển trạng thái từ nhập đến kết thúc (ví dụ vé máy bay có 5 path: hủy từ Made, hủy từ Paid, hủy từ Ticketed, hết hạn NonPay, và đi tới Used). Đây là phủ tốt nhất vì vét cạn mọi khả năng, nhưng KHÔNG khả thi nếu có vòng lặp.",
            "Phủ cấp 4 (Phủ path tuyến tính): Tạo các đường chạy sao cho mỗi path chuyển TUYẾN TÍNH đều xảy ra ít nhất 1 lần.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-5-4-1",
          question: "Trong hệ thống đặt mua vé máy bay (Slide 313), khi đang ở trạng thái 'Made', sự kiện nào dẫn hệ thống sang trạng thái 'Cancelled (NonPay)'?",
          options: [
            "Khách hàng nhấn nút Cancel",
            "Timer T0 đếm thời gian giữ chỗ bị hết hạn (PayTimerExpires)",
            "Khách hàng hoàn tất thanh toán (payMoney)",
            "Hệ thống in vé xong (print/Ticket)",
          ],
          correctIndex: 1,
          explanation:
            "Slide 313: Trạng thái Cancelled (NonPay) xảy ra sau khi timer T0 đã hết (PayTimerExpires).",
        },
        {
          id: "q-5-4-2",
          question: "Trong kiểm thử chuyển dịch trạng thái, 'Phủ cấp 1' yêu cầu điều gì?",
          options: [
            "Mọi đường chạy (path) từ đầu đến cuối đều phải được thử",
            "Mỗi trạng thái đều xảy ra ít nhất 1 lần",
            "Mỗi sự kiện đều phải xảy ra ít nhất 2 lần",
            "Chỉ kiểm thử trạng thái kết thúc",
          ],
          correctIndex: 1,
          explanation:
            "Slide 314: Phủ cấp 1 tạo các test case sao cho mỗi trạng thái đều xảy ra ít nhất 1 lần (trong ví dụ vé máy bay cần 3 đường chạy).",
        },
        {
          id: "q-5-4-3",
          question: "Hạn chế chính của 'Phủ cấp 3' (kiểm thử tất cả các path chuyển từ đầu đến cuối) là gì?",
          options: [
            "Không phủ được tất cả các trạng thái",
            "Không khả thi khi lược đồ có path chuyển chứa vòng lặp (số đường chạy vô hạn)",
            "Chỉ kiểm thử được các sự kiện hợp lệ đầu tiên",
            "Không thể áp dụng cho hệ thống đặt vé",
          ],
          correctIndex: 1,
          explanation:
            "Slide 316: Phủ cấp 3 là phủ tốt nhất vì vét cạn mọi khả năng hoạt động, tuy nhiên không khả thi khi path chuyển có vòng lặp.",
        },
      ],
      essay: {
        id: "e-5-4",
        question:
          "Trong ví dụ Đặt mua vé máy bay (Slide 314–316), tại sao 3 đường chạy ở Phủ cấp 1 vẫn chưa đạt Phủ cấp 3? Hãy liệt kê đầy đủ 5 đường chạy (path) cần thiết để đạt Phủ cấp 3.",
        hint: "Phủ cấp 1 mới chỉ thử 1 nhánh đi vào `Cancelled ByCust` (ví dụ từ `Made`), bỏ sót 2 nhánh hủy có hoàn tiền (`Paid → CancelledByCust` và `Ticketed → CancelledByCust`).",
        minChars: 80,
        modelAnswer:
          "Ở Phủ cấp 1, ta chỉ cần đi qua mỗi trạng thái ít nhất 1 lần (3 đường), nên trạng thái `Cancelled ByCust` chỉ được kiểm thử qua 1 đường hủy duy nhất (từ `Made`) và bỏ sót 2 nhánh hủy kèm hoàn tiền (`Refund`) từ `Paid` và từ `Ticketed`. Để đạt Phủ cấp 3 (mọi path chuyển từ đầu đến kết thúc), cần đủ 5 đường chạy: (1) Made → Paid → Ticketed → Used; (2) Made → Paid → Ticketed → CancelledByCust (trả vé & hoàn tiền); (3) Made → Paid → CancelledByCust (hoàn tiền); (4) Made → CancelledByCust (hủy trước khi thanh toán); (5) Made → CancelledNonPay (hết hạn timer T0).",
        rubricPoints: [
          {
            label: "Giải thích được lý do Phủ cấp 1 bỏ sót các nhánh chuyển sang CancelledByCust từ Paid/Ticketed",
            keywords: ["phủ cấp 1", "bỏ sót", "refund", "hoàn tiền", "paid", "ticketed"],
          },
          {
            label: "Liệt kê đủ 5 đường chạy của Phủ cấp 3",
            keywords: ["used", "nonpay", "cancelled", "paid", "ticketed", "5"],
          },
        ],
      },
    },
    {
      id: "5.5",
      chapterId: 5,
      code: "5.5",
      title: "Kỹ thuật kiểm thử theo cặp (Pairwise Testing)",
      slideRange: "Slide 317–320",
      durationMin: 10,
      objectives: [
        "Hiểu giả thuyết thực nghiệm đằng sau Kiểm thử theo cặp (hầu hết lỗi sinh ra từ sự kết hợp giữa 2 tham số đầu vào).",
        "Nắm vững 3 bước xây dựng bộ test Pairwise.",
        "Phân tích ví dụ PowerPoint View Preferences: rút gọn từ 384 tổ hợp toàn phần xuống chỉ còn 13 test cases phủ 100% các cặp.",
      ],
      blocks: [
        { type: "heading", text: "Ý tưởng & Phương pháp Kiểm thử theo cặp (Slide 317)" },
        {
          type: "callout",
          variant: "key",
          title: "Cơ sở thực tế của Pairwise Testing",
          text: "Thực tế chứng minh hầu hết các lỗi phần mềm được sinh ra từ sự tương tác giữa 1 tham số hoặc CẶP 2 tham số đầu vào. Khi số yếu tố tăng lên, số tổ hợp toàn phần bùng nổ theo hàm mũ, trong khi số test case Pairwise chỉ tăng rất chậm.",
        },
        {
          type: "bullets",
          title: "3 bước thực hiện",
          items: [
            "Bước 1: Lựa chọn các tham số đầu vào và tập các giá trị tương ứng của từng tham số.",
            "Bước 2: Lấy tất cả tổ hợp từng cặp (pairwise) giữa 2 tham số bất kỳ.",
            "Bước 3: Xây dựng bộ test case tối giản sao cho bao phủ được 100% các cặp giá trị đã xác định.",
          ],
        },
        { type: "heading", text: "Ví dụ chuẩn: Tab View Preferences của Microsoft PowerPoint (Slide 318–320)" },
        {
          type: "paragraph",
          text: "Tab View có 7 thuộc tính với số giá trị lần lượt là: Vertical_Ruler (2: Visible, InVisible) × Ruler_Units (4: Inches, Centimeters, Points, Picas) × Default_View (3: Normal, Slide, Outline) × Ss_Navigator (2: Popup, None) × End_With_Black (2) × Always_Mirror (2) × Warn_Before (2). Tổ hợp vét cạn cần 2 × 4 × 3 × 2 × 2 × 2 × 2 = 384 test cases! Tuy nhiên mỗi test case đơn lẻ đã phủ cùng lúc C(7, 2) = 21 cặp giá trị → chỉ cần đúng 13 test cases là phủ trọn vẹn 100% mọi cặp!",
        },
        {
          type: "table",
          caption: "Trích minh họa bộ test Pairwise rút gọn 384 → 13 test cases (Slide 320)",
          headers: ["TC", "Vertical Ruler", "Ruler Units", "Default View", "SS Navigator", "End Black", "Always Mirror", "Warn Before"],
          rows: [
            ["1", "Visible", "Centimeters", "Normal", "None", "No1", "Yes2", "Yes3"],
            ["2", "InVisible", "Picas", "Normal", "Popup", "Yes1", "No2", "No3"],
            ["3", "Visible", "Picas", "Slide", "Popup", "No1", "No2", "Yes3"],
            ["4", "InVisible", "Inches", "Normal", "None", "Yes1", "Yes2", "No3"],
            ["5", "InVisible", "Points", "Outline", "None", "No1", "No2", "No3"],
            ["6", "Visible", "Centimeters", "Slide", "Popup", "Yes1", "Yes2", "No3"],
            ["7–13", "(7 test cases còn lại phủ hết các cặp còn thiếu của 4 đơn vị × 3 chế độ xem × các cờ Yes/No)", "…", "…", "…", "…", "…", "…"],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-5-5-1",
          question: "Trong ví dụ Tab View Preferences của PowerPoint (7 thuộc tính với số lựa chọn 2, 4, 3, 2, 2, 2, 2), tổng số test case nếu tổ hợp vét cạn là bao nhiêu và mỗi 1 test case phủ được bao nhiêu cặp tham số?",
          options: [
            "17 test case; mỗi test case phủ 7 cặp",
            "384 test case; mỗi test case phủ 21 cặp (C(7,2))",
            "128 test case; mỗi test case phủ 14 cặp",
            "384 test case; mỗi test case phủ 49 cặp",
          ],
          correctIndex: 1,
          explanation:
            "Slide 319: Tổng tổ hợp = 2×4×3×2×2×2×2 = 384; mỗi test case gồm 7 thuộc tính nên chứa C(7,2) = 7×6/2 = 21 cặp.",
        },
        {
          id: "q-5-5-2",
          question: "Giả thuyết cốt lõi giúp Pairwise Testing cắt giảm mạnh số lượng ca kiểm thử mà vẫn giữ hiệu quả phát hiện lỗi cao là gì?",
          options: [
            "Lỗi phần mềm chỉ xảy ra khi tất cả các tham số cùng mang giá trị cực đại",
            "Hầu hết các lỗi thực tế sinh ra từ sự kết hợp giá trị của các cặp (2) tham số đầu vào",
            "Mỗi tham số chỉ có tối đa 2 giá trị",
            "Không cần kiểm tra giá trị của các tham số từ thứ 3 trở đi",
          ],
          correctIndex: 1,
          explanation:
            "Slide 317: Thực tế cho thấy hầu hết các lỗi đều được sinh ra từ sự kết hợp giá trị của các cặp tham số đầu vào.",
        },
        {
          id: "q-5-5-3",
          question: "Cho một form cấu hình có 3 tham số: Hệ điều hành (Windows, macOS, Linux), Trình duyệt (Chrome, Firefox, Edge), Ngôn ngữ (VI, EN). Số test case tối thiểu theo cận dưới của Pairwise là ít nhất bao nhiêu (so với 18 tổ hợp vét cạn)?",
          options: [
            "Ít nhất 3 × 3 = 9 test cases (bằng tích 2 miền lớn nhất)",
            "Ít nhất 3 + 3 + 2 = 8 test cases",
            "Chỉ cần 3 test cases",
            "Bắt buộc đủ 18 test cases",
          ],
          correctIndex: 0,
          explanation:
            "Vì có 3 HĐH × 3 Trình duyệt = 9 cặp (HĐH, Trình duyệt) phân biệt, nên cần tối thiểu 9 test cases (giảm một nửa so với 3×3×2 = 18).",
        },
      ],
      essay: {
        id: "e-5-5",
        question:
          "Một ứng dụng web cần kiểm thử tương thích trên: 3 Hệ điều hành (Windows, macOS, Linux), 2 Trình duyệt (Chrome, Safari), và 2 Chế độ giao diện (Sáng, Tối). Hãy tính tổng số tổ hợp vét cạn, nêu rõ Pairwise giúp giảm còn tối thiểu bao nhiêu test cases, và thiết kế một bộ test Pairwise phủ đủ 100% mọi cặp.",
        hint: "Vét cạn = 3×2×2 = 12. Cận dưới Pairwise = 3×2 = 6 test cases. Đảm bảo đủ 6 cặp (HĐH, Trình duyệt), 6 cặp (HĐH, Chế độ) và 4 cặp (Trình duyệt, Chế độ).",
        minChars: 80,
        modelAnswer:
          "Tổng số tổ hợp vét cạn = 3 × 2 × 2 = 12 test cases. Áp dụng Pairwise Testing, vì tích 2 miền lớn nhất là 3 × 2 = 6 nên chỉ cần 6 test cases (giảm 50%) để phủ đủ 100% các cặp (6 cặp HĐH–Trình duyệt, 6 cặp HĐH–Chế độ, 4 cặp Trình duyệt–Chế độ): (1) Windows – Chrome – Sáng; (2) Windows – Safari – Tối; (3) macOS – Chrome – Tối; (4) macOS – Safari – Sáng; (5) Linux – Chrome – Sáng; (6) Linux – Safari – Tối.",
        rubricPoints: [
          {
            label: "Tính đúng số tổ hợp vét cạn = 12 và số test case Pairwise tối thiểu = 6",
            keywords: ["12", "6"],
          },
          {
            label: "Thiết kế được 6 dòng test phủ đủ 6 cặp (HĐH, Trình duyệt)",
            keywords: ["windows", "macos", "linux", "chrome", "safari"],
          },
          {
            label: "Phủ đủ 4 cặp (Trình duyệt, Chế độ) và 6 cặp (HĐH, Chế độ)",
            keywords: ["sáng", "tối"],
          },
        ],
      },
    },
  ],
}
