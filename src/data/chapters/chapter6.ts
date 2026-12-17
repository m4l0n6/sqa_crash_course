import type { Chapter } from "@/types/course"

export const chapter6: Chapter = {
  id: 6,
  code: "Chương 6",
  title: "Kiểm thử hộp trắng",
  summary:
    "Kiểm thử luồng điều khiển & 5 cấp độ phủ (0 → 4), Đường thi hành cơ sở & Độ phức tạp Cyclomatic V(G), Kiểm thử vòng lặp (Đơn, Lồng nhau, Ghép nối) và Kiểm thử luồng dữ liệu (d/r/u & 9 cặp đôi).",
  slideRange: "Slide 321–367",
  sections: [
    {
      id: "6.1",
      chapterId: 6,
      code: "6.1",
      title: "Tổng quan hộp trắng, Luồng điều khiển & 5 Cấp độ phủ kiểm thử",
      slideRange: "Slide 322–334",
      durationMin: 15,
      objectives: [
        "Trình bày 2 phương pháp hộp trắng (Control flow & Data flow), 4 yêu cầu và 3 lý do cần kiểm thử hộp trắng.",
        "Hiểu khái niệm Đường thi hành (Execution path), vấn đề bùng nổ đường đi (1000³; 2³²) và hạn chế của hộp trắng.",
        "Phân biệt chính xác 5 cấp độ phủ (Phủ cấp 0, 1, 2, 3, 4) thông qua hàm foo(a, b, c, d).",
      ],
      blocks: [
        { type: "heading", text: "Tổng quan, Yêu cầu & Trở ngại của Kiểm thử hộp trắng (Slide 322–329)" },
        {
          type: "bullets",
          items: [
            "Kiểm thử hộp trắng (WBT) dựa vào thuật toán cụ thể và cấu trúc dữ liệu nội bộ của module; đòi hỏi người test hiểu sâu mã nguồn, tiêu tốn nhiều công sức nên tập trung vào các module tính toán trọng yếu.",
            "Hai nhánh chính: (1) Kiểm thử luồng điều khiển (Control flow testing) và (2) Kiểm thử luồng dữ liệu (Data flow testing).",
            "4 yêu cầu: Mọi con đường độc lập chạy ≥ 1 lần • Mọi ràng buộc logic thử cả True & False • Mọi vòng lặp thử ở biên & biên vận hành • Mọi cấu trúc dữ liệu nội tại được kiểm tra hiệu lực.",
            "Trở ngại bùng nổ tổ hợp: 3 vòng lặp for 1000 lồng nhau tạo đường dài 1 tỷ lệnh; 32 lệnh if-else nối tiếp tạo 2³² ≈ 4 tỷ đường thi hành khác nhau! Đồng thời hộp trắng KHÔNG phát hiện được nhánh bị lập trình viên viết THIẾU (VD thiếu nhánh a < 0) hay lỗi chia cho 0 nếu test case vô tình chọn b ≠ 0.",
          ],
        },
        { type: "heading", text: "5 Cấp độ phủ kiểm thử trên hàm foo(a, b, c, d) (Slide 330–334)" },
        {
          type: "code",
          language: "c",
          title: "Hàm mẫu foo(a, b, c, d) trong bài giảng (Slide 331)",
          code: `1  float foo(int a, int b, int c, int d) {
2    float e;
3    if (a == 0)
4      return 0;
5    int x = 0;
6    if ((a == b) || ((c == d) && bug(a)))
7      x = 1;
8    e = 1 / x;   // Nguy cơ chia cho 0 nếu dòng 6 trả về FALSE!
9    return e;
10 }`,
        },
        {
          type: "table",
          caption: "Phân biệt 5 cấp độ phủ kiểm thử (Coverage Levels — Slide 331–334)",
          headers: ["Cấp độ phủ", "Định nghĩa", "Áp dụng trên hàm foo(a, b, c, d)"],
          rows: [
            ["Phủ cấp 0", "Test được gì thì test, phần còn lại để người dùng báo sau.", "Không có trách nhiệm, không đảm bảo chất lượng."],
            [
              "Phủ cấp 1 (Phủ lệnh — Statement)",
              "Mỗi câu lệnh được thực thi ít nhất 1 lần.",
              "Chỉ cần 2 TC: foo(0,0,0,0) → 0 và foo(1,1,1,1) → 1 là đạt 100% phủ lệnh, NHƯNG KHÔNG phát hiện lỗi chia 0 ở dòng 8!",
            ],
            [
              "Phủ cấp 2 (Phủ nhánh — Branch)",
              "Mỗi điểm quyết định đều chạy ít nhất 1 lần cho cả TRUE lẫn FALSE. (Phủ nhánh ĐẢM BẢO phủ lệnh).",
              "2 TC trên mới đạt 3/4 = 75% nhánh. Thêm TC3: foo(1,2,1,2) (làm dòng 6 thành FALSE) → đạt 100% phủ nhánh và phát hiện ngay lỗi chia 0!",
            ],
            [
              "Phủ cấp 3 (Phủ điều kiện con — Subcondition)",
              "Mỗi điều kiện con (a==0, a==b, c==d, bug(a)) đều nhận cả TRUE lẫn FALSE ít nhất 1 lần.",
              "LƯU Ý: Phủ điều kiện con CHƯA CHẮC đảm bảo phủ nhánh (vì tổ hợp ngắn mạch hoặc ghép điều kiện có thể chỉ đi 1 nhánh tổng).",
            ],
            [
              "Phủ cấp 4 (Branch & Subcondition)",
              "Mỗi điều kiện con đều chạy cả TRUE/FALSE VÀ điểm quyết định tổng cũng được test cả 2 nhánh TRUE/FALSE.",
              "Kết hợp chặt chẽ cả Phủ cấp 2 và Phủ cấp 3 — mức độ an toàn cao hơn hẳn.",
            ],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-6-1-1",
          question: "Trong hàm `foo(a, b, c, d)` ở Slide 331, hai test case `foo(0,0,0,0)` và `foo(1,1,1,1)` đạt được điều gì và bỏ sót lỗi nào?",
          options: [
            "Đạt 100% phủ nhánh và phát hiện được mọi lỗi",
            "Đạt 100% phủ cấp 1 (phủ lệnh), nhưng mới đạt 75% phủ nhánh và bỏ sót lỗi chia cho 0 tại dòng `e = 1/x`",
            "Chỉ đạt 50% phủ lệnh và phát hiện lỗi chia 0",
            "Đạt 100% phủ cấp 4",
          ],
          correctIndex: 1,
          explanation:
            "Slide 331–332: 2 test case này chạy qua mọi dòng lệnh (100% phủ cấp 1), nhưng nhánh FALSE của dòng 6 chưa được chạy (3/4 = 75% phủ nhánh) nên bỏ sót lỗi chia cho 0 khi x = 0.",
        },
        {
          id: "q-6-1-2",
          question: "Phát biểu nào sau đây là CHÍNH XÁC về mối quan hệ bao hàm giữa các cấp độ phủ?",
          options: [
            "Phủ cấp 1 (lệnh) đảm bảo Phủ cấp 2 (nhánh)",
            "Phủ cấp 2 (nhánh) đảm bảo Phủ cấp 1 (lệnh); còn Phủ cấp 3 (điều kiện con) chưa chắc đảm bảo Phủ cấp 2 (nhánh)",
            "Phủ cấp 3 luôn mạnh hơn Phủ cấp 4",
            "Phủ cấp 0 đảm bảo không còn lỗi chia cho 0",
          ],
          correctIndex: 1,
          explanation:
            "Slide 332–333 khẳng định nguyên văn: 'Phủ các nhánh đảm bảo phủ các lệnh' và 'Phủ các điều kiện con chưa chắc đảm bảo phủ các nhánh'.",
        },
        {
          id: "q-6-1-3",
          question: "Một đoạn chương trình gồm 32 câu lệnh `if (ci) si1 else si2;` nối tiếp độc lập nhau có tổng cộng bao nhiêu đường thi hành khác nhau?",
          options: ["32 đường", "64 đường", "1024 đường", "2³² (khoảng 4 tỷ) đường"],
          correctIndex: 3,
          explanation:
            "Slide 328: 32 lệnh if-else nối tiếp tạo ra 2^32 ≈ 4 tỷ đường thi hành khác nhau — minh chứng cho việc không thể vét cạn mọi đường.",
        },
        {
          id: "q-6-1-4",
          question: "Loại lỗi nào sau đây mà bản thân kiểm thử hộp trắng đơn thuần thường KHÔNG phát hiện được (Slide 329)?",
          options: [
            "Lỗi trong câu lệnh rẽ nhánh đã có sẵn trong code",
            "Yêu cầu bị lập trình viên viết THIẾU hoàn toàn một nhánh xử lý (ví dụ quên viết nhánh `if (a < 0)`)",
            "Lỗi cú pháp vòng lặp",
            "Nhánh lệnh không thể truy cập trong hàm",
          ],
          correctIndex: 1,
          explanation:
            "Slide 329: Vì hộp trắng thiết kế test dựa trên mã nguồn hiện có, nếu mã nguồn viết thiếu hẳn nhánh `a < 0` so với đặc tả, hộp trắng sẽ không tự phát hiện nhánh bị thiếu đó.",
        },
      ],
      essay: {
        id: "e-6-1",
        question:
          "Giải thích tại sao 100% Phủ lệnh (Phủ cấp 1) là CHƯA ĐỦ để đảm bảo chất lượng mã nguồn, và chứng minh bằng một đoạn code ngắn (có thể dùng ví dụ `if (cond) x = 1; e = 1/x;` hoặc tự viết) rằng Phủ nhánh (Phủ cấp 2) phát hiện được lỗi mà Phủ lệnh bỏ sót.",
        hint: "Chỉ ra đặc điểm của lệnh `if` không có `else`: chỉ cần nhánh TRUE chạy 1 lần là đã phủ 100% lệnh, nhưng nhánh FALSE (bỏ qua thân if) chưa từng được kiểm tra.",
        minChars: 80,
        modelAnswer:
          "Phủ lệnh (cấp 1) chỉ đòi hỏi mỗi dòng lệnh trong mã nguồn chạy ít nhất 1 lần. Với câu lệnh `if` không có phần `else` (như `int x = 0; if (a == b) x = 1; return 1 / x;`), chỉ cần 1 test case làm điều kiện `a == b` bằng TRUE là cả 3 dòng lệnh đều được thực thi (đạt 100% phủ lệnh). Tuy nhiên nhánh FALSE (khi `a != b`, giữ nguyên `x = 0`) chưa từng chạy nên lỗi chia cho 0 bị bỏ lọt hoàn toàn. Khi nâng lên Phủ nhánh (cấp 2), ta bắt buộc phải có thêm test case cho nhánh FALSE (`a != b`), lập tức kích hoạt `1 / 0` và phát hiện lỗi.",
        rubricPoints: [
          {
            label: "Nêu đúng bản chất Phủ cấp 1 (chạy mỗi lệnh ≥ 1 lần) và điểm mù với lệnh if thiếu else",
            keywords: ["phủ lệnh", "cấp 1", "true", "else", "nhánh"],
          },
          {
            label: "Đưa ra đoạn code minh họa cụ thể (như x=0, if(...) x=1, 1/x)",
            keywords: ["if", "x = 0", "1/x", "chia", "0"],
          },
          {
            label: "Chứng minh Phủ nhánh (cấp 2) bắt buộc thử nhánh FALSE nên phát hiện ra lỗi",
            keywords: ["phủ nhánh", "cấp 2", "false", "phát hiện"],
          },
        ],
      },
    },
    {
      id: "6.2",
      chapterId: 6,
      code: "6.2",
      title: "Kiểm thử đường thi hành cơ sở & Độ phức tạp Cyclomatic V(G)",
      slideRange: "Slide 335–353",
      durationMin: 16,
      objectives: [
        "Chuyển đổi mã nguồn / lưu đồ thành Đồ thị dòng (Flow Graph) đúng quy tắc.",
        "Tính thành thạo Độ phức tạp Cyclomatic V(G) bằng cả 3 công thức và hiểu ngưỡng cảnh báo V(G) > 10.",
        "Áp dụng 5 bước tìm tập C đường thi hành tuyến tính độc lập và sinh bộ ca kiểm thử tương ứng.",
      ],
      blocks: [
        { type: "heading", text: "Đồ thị dòng (Flow Graph) & Độ phức tạp Cyclomatic V(G) (Slide 335–345)" },
        {
          type: "diagram",
          diagramId: "cyclomatic-cfg",
          title: "Minh họa Đồ thị dòng & Tính độ phức tạp Cyclomatic V(G) cho ví dụ Read A và WHILE NOT EOF",
        },
        {
          type: "callout",
          variant: "key",
          title: "3 công thức tính Độ phức tạp chu trình Cyclomatic V(G)",
          text: "1) V(G) = E − N + 2 (E: số cung/cạnh, N: số nút) • 2) V(G) = P + 1 (P: số nút quyết định nhị phân / vị từ; lưu ý nếu điều kiện ghép A && B thì tách thành 2 nút quyết định nhị phân riêng như Slide 350–351!) • 3) V(G) = Số miền phẳng (tính cả miền bao ngoài đồ thị). Khuyến nghị kỹ nghệ: Nếu V(G) > 10, nên chia nhỏ module để giảm xác suất gây lỗi!",
        },
        { type: "heading", text: "5 bước xác định tập C đường tuyến tính độc lập (Slide 336, 349–353)" },
        {
          type: "bullets",
          items: [
            "Bước 1: Chọn đường cơ bản (đường phổ biến nhất từ nút bắt đầu tới nút kết thúc).",
            "Bước 2: Chọn đường thứ 2 bằng cách đảo cung xuất của nút quyết định đầu tiên trên đường cơ bản và giữ tối đa phần còn lại.",
            "Bước 3–4: Lần lượt đảo cung xuất cho nút quyết định thứ 2, 3... trên đường cơ bản cho tới hết.",
            "Bước 5: Lặp dùng các đường vừa tìm làm đường cơ bản mới để đảo các nút quyết định mới gặp cho đến khi đủ đúng C = V(G) đường độc lập (mỗi đường mới phải chứa ít nhất 1 cạnh/lệnh mới chưa xuất hiện).",
          ],
        },
        {
          type: "code",
          language: "text",
          title: "Ví dụ chuẩn Slide 352–353: WHILE NOT EOF (P = 3 nút quyết định → C = 3 + 1 = 4)",
          code: `1: WHILE NOT EOF LOOP
2:   Read Record;
2:   IF field1 equals 0 THEN
3:     Add field1 to Total; Increment Counter
4:   ELSE
4:     IF field2 equals 0 THEN
5:       Print Total, Counter; Reset Counter
6:     ELSE
6:       Subtract field2 from Total
7:     END IF
8:   END IF; Print "End Record"
9: END LOOP; Print Counter

→ 4 đường độc lập:
  Path 1: 1, 9                  (Input: File rỗng)
  Path 2: 1, 2, 3, 8, 1, 9      (Input: 1 bản ghi, field1 = 0, field2 = 2)
  Path 3: 1, 2, 4, 5, 7, 8, 1, 9 (Input: 1 bản ghi, field1 = 3, field2 = 0)
  Path 4: 1, 2, 4, 6, 7, 8, 1, 9 (Input: 1 bản ghi, field1 = 3, field2 = 6)`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Lưu ý quan trọng khi kiểm thử hộp trắng thuần túy (Slide 353)",
          text: "Do chỉ nhìn mã nguồn mà không có đặc tả, ta không tự suy ra được Expected Output chuẩn nghiệp vụ — nhưng nhờ gắn từng Test Case với một đường chạy cụ thể, nếu đường 1–9 bị lỗi ta khoanh vùng được ngay lỗi nằm ở câu lệnh 1 hoặc 9.",
        },
      ],
      quizzes: [
        {
          id: "q-6-2-1",
          question: "Một đồ thị dòng có E = 11 cung và N = 9 nút (Slide 341, 344). Độ phức tạp Cyclomatic V(G) bằng bao nhiêu?",
          options: ["2", "3", "4", "5"],
          correctIndex: 2,
          explanation: "V(G) = E − N + 2 = 11 − 9 + 2 = 4 (Slide 344).",
        },
        {
          id: "q-6-2-2",
          question: "Theo khuyến nghị trong bài giảng (Slide 335), khi độ phức tạp Cyclomatic V(G) của một module vượt quá ngưỡng nào thì ta nên tách nhỏ module để giảm xác suất lỗi?",
          options: ["V(G) > 3", "V(G) > 5", "V(G) > 10", "V(G) > 50"],
          correctIndex: 2,
          explanation:
            "Slide 335: 'Lưu ý: nếu V(G) > 10, ta nên chia module thành các module nhỏ hơn để giảm xác suất gây lỗi.'",
        },
        {
          id: "q-6-2-3",
          question: "Trong ví dụ hàm `double average(...)` ở Slide 350–351 có `while (value[i] != -999 && tcnt < 100)`, `if (min <= value[i] && value[i] <= max)` và `if (vcnt > 0)`, vì sao độ phức tạp Cyclomatic lại bằng C = 6 (chứ không phải 4)?",
          options: [
            "Vì có 6 biến cục bộ trong hàm",
            "Vì các điều kiện ghép `&&` được tách thành từng nút quyết định nhị phân riêng → tổng cộng có P = 5 nút quyết định nhị phân, nên C = 5 + 1 = 6",
            "Vì có 6 câu lệnh `return` trong hàm",
            "Vì vòng lặp chạy tối đa 6 lần",
          ],
          correctIndex: 1,
          explanation:
            "Slide 350–351: Điều kiện while có 2 nút nhị phân (2, 3), if thứ nhất có 2 nút nhị phân (5, 6), if thứ hai có 1 nút (10) → P = 5 → C = 5 + 1 = 6 đường độc lập.",
        },
        {
          id: "q-6-2-4",
          question: "Cho đoạn mã: `Read A; IF A > 0 THEN IF A = 21 THEN Print 'Key'; ENDIF ENDIF` (Slide 349). Độ phức tạp V(G) và tập đường cơ bản là gì?",
          options: [
            "V(G) = 2; gồm 2 đường: 1-2-5 và 1-2-3-4-5",
            "V(G) = 3; gồm 3 đường: 1-2-3-4-5, 1-2-5, và 1-2-3-5",
            "V(G) = 4; gồm 4 đường",
            "V(G) = 5; gồm 5 đường",
          ],
          correctIndex: 1,
          explanation:
            "Slide 349: Có 2 nút quyết định (nút 2: A>0, nút 3: A=21) → V(G) = 2 + 1 = 3. Ba đường độc lập: 1-2-3-4-5 (A=21), 1-2-5 (A=-5), và 1-2-3-5 (VD A=10).",
        },
      ],
      essay: {
        id: "e-6-2",
        question:
          "Cho đoạn mã:\n1: Read x, y\n2: IF x > 0 THEN\n3:   IF y > 0 THEN print 'Q1'\n4:   ELSE print 'Q4'\n5: ELSE print 'Left'\n6: End\nHãy xác định số nút quyết định P, tính độ phức tạp Cyclomatic V(G), liệt kê đủ V(G) đường thi hành độc lập và chọn 1 cặp dữ liệu (x, y) cho mỗi đường.",
        hint: "Có 2 nút quyết định (x > 0 và y > 0) → V(G) = P + 1 = 3 đường độc lập. Chọn (x, y) ứng với 3 đường: x≤0; x>0 & y>0; x>0 & y≤0.",
        minChars: 80,
        modelAnswer:
          "Đoạn mã có 2 nút quyết định nhị phân là nút 2 (`x > 0`) và nút 3 (`y > 0`), nên P = 2 → Độ phức tạp Cyclomatic V(G) = P + 1 = 3. Tập 3 đường thi hành tuyến tính độc lập và dữ liệu kiểm thử tương ứng: (1) Đường 1-2-5-6 (nhánh `x > 0` sai): chọn `x = -1, y = 2` → in 'Left'; (2) Đường 1-2-3-6 (cả `x > 0` và `y > 0` đều đúng): chọn `x = 3, y = 4` → in 'Q1'; (3) Đường 1-2-3-4-6 (`x > 0` đúng, `y > 0` sai): chọn `x = 3, y = -2` → in 'Q4'.",
        rubricPoints: [
          {
            label: "Tính đúng P = 2 và V(G) = 3",
            keywords: ["p = 2", "v(g) = 3", "3", "2"],
          },
          {
            label: "Liệt kê đủ 3 đường thi hành độc lập tương ứng 3 nhánh ('Left', 'Q1', 'Q4')",
            keywords: ["left", "q1", "q4"],
          },
          {
            label: "Chọn được 3 bộ dữ liệu đầu vào (x, y) chính xác kích hoạt từng đường",
            keywords: ["x =", "y =", "-", "dương", "âm"],
          },
        ],
      },
    },
    {
      id: "6.3",
      chapterId: 6,
      code: "6.3",
      title: "Kiểm thử vòng lặp (Đơn, Lồng nhau, Ghép nối & LoopTestExampleApp)",
      slideRange: "Slide 354–360",
      durationMin: 12,
      objectives: [
        "Ghi nhớ 7 trường hợp chuẩn khi kiểm thử Vòng lặp đơn (Simple Loop Testing).",
        "Nắm vững quy trình 3 bước kiểm thử Vòng lặp lồng nhau và nguyên tắc xử lý Vòng lặp ghép nối.",
        "Thiết kế đầy đủ 8 test cases TC01–TC08 cho chương trình Java LoopTestExampleApp.",
      ],
      blocks: [
        { type: "heading", text: "Chiến lược cho 3 cấu trúc vòng lặp (Slide 354–356)" },
        {
          type: "table",
          caption: "Phân loại và quy tắc thiết kế ca kiểm thử vòng lặp",
          headers: ["Loại vòng lặp", "Quy tắc thiết kế Test Case (với n là số lần lặp tối đa)"],
          rows: [
            [
              "Vòng lặp đơn (Simple Loop)",
              "Kiểm tra 7 tình huống: (1) Bỏ qua vòng lặp (0 lần); (2) Lặp 1 lần; (3) Lặp 2 lần; (4) Lặp k lần điển hình (k < n); (5) Lặp n − 1 lần; (6) Lặp n lần (tối đa); (7) Lặp n + 1 lần / giá trị ngoài biên trên và dưới.",
            ],
            [
              "Vòng lặp lồng nhau (Nested Loops)",
              "3 bước từ trong ra ngoài: (1) Bắt đầu vòng lặp trong cùng, đặt mọi vòng ngoài ở giá trị tối thiểu; (2) Test min, điển hình, max−1, max cho vòng trong cùng; (3) Dịch dần ra ngoài từng vòng (test như bước 2 trong khi giữ các vòng bên trong ở giá trị tiêu biểu) tới tận vòng ngoài cùng.",
            ],
            [
              "Vòng lặp ghép nối (Concatenated Loops)",
              "Nếu 2 vòng lặp ĐỘC LẬP nhau → kiểm tra từng vòng như vòng lặp đơn. Nếu 2 vòng NỐI TIẾP phụ thuộc nhau (kết quả vòng 1 làm giá trị khởi đầu vòng 2) → kiểm tra như vòng lặp lồng nhau.",
            ],
          ],
        },
        { type: "heading", text: "Ví dụ chuẩn: LoopTestExampleApp (Java — Slide 357–360)" },
        {
          type: "code",
          language: "java",
          title: "Vòng lặp chính trong LoopTestExampleApp (MINIMUM = 1, MAXIMUM = 10)",
          code: `private static final int MINIMUM = 1;
private static final int MAXIMUM = 10;
int numberOfIterations = 0;

for (int index = input; index >= MINIMUM && index <= MAXIMUM; index++) {
  numberOfIterations++;
}
// Công thức số lần lặp:
// N = 11 - input  nếu 1 <= input <= 10
// N = 0           nếu input < 1 hoặc input > 10`,
        },
        {
          type: "table",
          caption: "Bảng 8 Test Cases chuẩn cho LoopTestExampleApp (Slide 360)",
          headers: ["Test Case", "Input", "Số lần lặp mong đợi", "Vai trò trong Simple Loop Testing"],
          rows: [
            ["TC01", "-1", "0", "Ngoài biên dưới (< MINIMUM) — bỏ qua vòng lặp"],
            ["TC02", "0", "0", "Sát dưới biên dưới (< MINIMUM) — bỏ qua vòng lặp"],
            ["TC03", "1", "10", "Lặp tối đa (n = 10 lần)"],
            ["TC04", "2", "9", "Lặp tối đa − 1 (n − 1 = 9 lần)"],
            ["TC05", "5", "6", "Lặp số lần điển hình (k = 6 lần)"],
            ["TC06", "9", "2", "Lặp 2 lần"],
            ["TC07", "10", "1", "Lặp 1 lần"],
            ["TC08", "11", "0", "Ngoài biên trên (> MAXIMUM) — bỏ qua vòng lặp"],
          ],
        },
      ],
      quizzes: [
        {
          id: "q-6-3-1",
          question: "Trong `LoopTestExampleApp` (MINIMUM = 1, MAXIMUM = 10, `for (index = input; index >= 1 && index <= 10; index++)`), để kiểm thử trường hợp vòng lặp chạy ĐÚNG 1 lần và ĐÚNG 9 lần (max - 1), ta cần truyền giá trị `input` nào?",
          options: [
            "input = 1 (1 lần) và input = 9 (9 lần)",
            "input = 10 (1 lần) và input = 2 (9 lần)",
            "input = 0 (1 lần) và input = 10 (9 lần)",
            "input = 9 (1 lần) và input = 1 (9 lần)",
          ],
          correctIndex: 1,
          explanation:
            "Công thức N = 11 − input (với 1 ≤ input ≤ 10): để N = 1 → input = 10 (TC07); để N = 9 → input = 2 (TC04) (Slide 359–360).",
        },
        {
          id: "q-6-3-2",
          question: "Khi kiểm thử Vòng lặp lồng nhau (Nested Loops — Slide 355), bước 1 ta bắt đầu từ vòng lặp nào?",
          options: [
            "Bắt đầu từ vòng lặp ngoài cùng trước, đặt vòng trong cùng ở giá trị tối đa",
            "Bắt đầu từ vòng lặp trong cùng, đặt tất cả các vòng ngoài ở giá trị tham số nhỏ nhất cho sự lặp lại của chúng",
            "Chạy đồng thời giá trị lớn nhất cho tất cả các vòng lặp để kiểm tra tràn bộ nhớ",
            "Chỉ kiểm tra vòng lặp ngoài cùng và bỏ qua vòng bên trong",
          ],
          correctIndex: 1,
          explanation:
            "Slide 355: Bước 1 bắt đầu vòng lặp trong cùng, đặt tất cả các vòng ngoài với giá trị tham số nhỏ nhất; sau đó dịch dần ra từng vòng ngoài.",
        },
        {
          id: "q-6-3-3",
          question: "Khi gặp 2 vòng lặp ghép nối (Concatenated Loops) mà giá trị kết thúc của vòng lặp 1 được dùng làm giá trị ban đầu cho vòng lặp 2, ta áp dụng chiến lược kiểm thử nào?",
          options: [
            "Kiểm tra như 2 vòng lặp đơn độc lập",
            "Kiểm tra chúng như các vòng lặp lồng nhau",
            "Bỏ qua vòng lặp 2 vì đã test vòng lặp 1",
            "Chỉ kiểm tra trường hợp bỏ qua cả 2 vòng lặp",
          ],
          correctIndex: 1,
          explanation:
            "Slide 356: Nếu hai vòng nối tiếp mà vòng 1 làm giá trị ban đầu cho vòng 2 thì kiểm tra chúng như các vòng lặp lồng nhau.",
        },
      ],
      essay: {
        id: "e-6-3",
        question:
          "Cho vòng lặp xử lý tối đa 20 phần tử mảng: `for (int i = 0; i < count; i++) process(arr[i]);` với ràng buộc `0 <= count <= 20`. Hãy áp dụng kỹ thuật Simple Loop Testing để thiết kế bảng Test Cases (ghi rõ giá trị `count`, số lần lặp mong đợi và mục đích kiểm thử của từng ca).",
        hint: "Áp dụng đủ 7 trường hợp của vòng lặp đơn: 0 lần, 1 lần, 2 lần, k điển hình (VD 10), n-1 (19), n (20), và ngoài biên (VD -1 và 21).",
        minChars: 80,
        modelAnswer:
          "Áp dụng Simple Loop Testing với số lần lặp tối đa n = 20, ta thiết kế các test cases cho biến `count`: (1) `count = -1`: ngoài biên dưới (0 lần / báo lỗi hợp lệ đầu vào); (2) `count = 0`: bỏ qua vòng lặp (0 lần); (3) `count = 1`: lặp đúng 1 lần; (4) `count = 2`: lặp đúng 2 lần; (5) `count = 10`: lặp số lần điển hình (k < n); (6) `count = 19`: lặp n − 1 lần; (7) `count = 20`: lặp tối đa n lần; (8) `count = 21`: ngoài biên trên (n + 1, kiểm tra bảo vệ vượt giới hạn mảng).",
        rubricPoints: [
          {
            label: "Bao phủ đủ các trường hợp đầu vòng lặp (0, 1, 2 lần)",
            keywords: ["0", "1", "2", "bỏ qua"],
          },
          {
            label: "Bao phủ giá trị điển hình (k) và các biên trên (19, 20)",
            keywords: ["19", "20", "điển hình", "tối đa"],
          },
          {
            label: "Bao phủ trường hợp vượt biên (-1 hoặc 21 / n+1)",
            keywords: ["21", "-1", "ngoài biên", "vượt"],
          },
        ],
      },
    },
    {
      id: "6.4",
      chapterId: 6,
      code: "6.4",
      title: "Kiểm thử luồng dữ liệu (Chu kỳ sống biến d/r/u & 9 Cặp đôi bất thường)",
      slideRange: "Slide 361–367",
      durationMin: 13,
      objectives: [
        "Hiểu 3 hành động trên đời sống của một biến: d (define), r (reference), u (undefine) và trạng thái chưa tồn tại (~).",
        "Phân loại chính xác 3 cặp mở đầu (~d, ~r, ~u) và 9 cặp đôi (dd, dr, du, rd, rr, ru, ud, ur, uu) thành Bình thường / Bất thường nghi ngờ / Lỗi chắc chắn.",
        "Áp dụng quy trình kiểm thử dòng dữ liệu để phát hiện cặp bất thường (như `~dduk` của biến `e` trong hàm `foo`).",
      ],
      blocks: [
        { type: "heading", text: "Phân tích đời sống của một biến: d, r, u và trạng thái ~ (Slide 361–363)" },
        {
          type: "bullets",
          items: [
            "Kiểm thử luồng dữ liệu (Data Flow Testing) phát hiện các lỗi dùng biến bất hợp lý: gán/nhập sai, thiếu định nghĩa biến trước khi dùng, biến bị ghi đè chưa kịp dùng hoặc dùng sau khi đã hủy.",
            "3 thao tác cơ bản: d (define — định nghĩa/gán/nhập giá trị), r (reference — đọc/tham khảo giá trị; một số biểu đồ dùng u = use và k = kill), u (undefine — hủy/xóa bỏ biến). Ký hiệu ~ là trạng thái biến chưa tồn tại.",
            "3 khả năng mở đầu trên biến: `~d` (bình thường: chưa tồn tại rồi được định nghĩa) • `~r` (LỖI: chưa tồn tại đã đem dùng ngay — giá trị rác!) • `~u` (KHÔNG BÌNH THƯỜNG: chưa tồn tại đã hủy).",
          ],
        },
        {
          type: "table",
          caption: "Bảng phân loại đầy đủ 9 cặp đôi hành động trên đời sống biến (Slide 363)",
          headers: ["Cặp đôi", "Ý nghĩa chuỗi thao tác", "Đánh giá kỹ thuật"],
          rows: [
            ["dr", "Định nghĩa rồi được dùng", "Đúng và bình thường (Chuẩn)"],
            ["rd", "Được dùng rồi định nghĩa giá trị mới", "Hợp lý"],
            ["rr", "Được dùng rồi dùng tiếp", "Hợp lý"],
            ["ru", "Được dùng rồi bị hủy", "Hợp lý"],
            ["ud", "Bị xóa bỏ rồi được định nghĩa lại", "Chấp nhận được"],
            ["dd", "Định nghĩa rồi lại định nghĩa nữa (chưa kịp dùng)", "Hơi lạ — có thể chấp nhận được nhưng NGHI NGỜ có lỗi lập trình"],
            ["du", "Định nghĩa rồi bị xóa bỏ ngay (không dùng)", "Hơi lạ — có thể chấp nhận được nhưng NGHI NGỜ có lỗi lập trình"],
            ["ur", "Bị xóa bỏ rồi lại đem ra dùng", "LỖI (Chắc chắn bất thường)"],
            ["uu", "Bị xóa bỏ rồi lại bị xóa lần nữa", "Có lẽ là LỖI lập trình (double-free / hủy lặp)"],
          ],
        },
        { type: "heading", text: "Quy trình & Ví dụ phân tích biến e trong hàm foo (Slide 364–367)" },
        {
          type: "bullets",
          items: [
            "Quy trình 4 bước: (1) Xây dựng đồ thị dòng điều khiển nhị phân rồi gắn nhãn thao tác biến thành đồ thị dòng dữ liệu; (2) Tính độ phức tạp Cyclomatic C = P + 1; (3) Xác định C đường tuyến tính độc lập; (4) Lặp kiểm tra đời sống từng biến trên tối đa C đường đó để ghi nhận mọi cặp bất thường.",
            "Ví dụ hàm `foo(a,b,c,d)` có P = 2 → C = 3 đường. Xét biến cục bộ `float e;` (khai báo dòng 2 `d(e)`, gán dòng 8 `e = 1/x` `d(e)`, trả về dòng 9 `u(e)`/`r(e)`, hủy cuối hàm `k(all)`):",
            "• Kịch bản 1 & 2 (đi qua dòng 8–9): `~dduk` (hoặc `~ddru`) → xuất hiện cặp `dd` bất thường (khai báo `e` rồi gán lại ở dòng 8 mà chưa dùng trước đó — cần kiểm tra xem có thừa/lỗi không).",
            "• Kịch bản 3 (rẽ ở dòng 3 `if (a==0) return 0;`): `~dk` (hoặc `~du`) → khai báo `e` rồi thoát ngay không dùng tới.",
          ],
        },
      ],
      quizzes: [
        {
          id: "q-6-4-1",
          question: "Trong bảng 9 cặp đôi hành động trên biến (d = define, r = reference, u = undefine — Slide 363), cặp đôi nào chắc chắn là LỖI?",
          options: [
            "dr (định nghĩa rồi dùng)",
            "rd (dùng rồi định nghĩa mới)",
            "ur (bị xóa bỏ rồi lại đem dùng)",
            "rr (dùng rồi dùng tiếp)",
          ],
          correctIndex: 2,
          explanation:
            "Slide 363: `ur` (biến bị xóa bỏ rồi được dùng) được đánh dấu rõ là LỖI; `uu` có lẽ là lỗi lập trình; `dd` và `du` hơi lạ, có thể có lỗi.",
        },
        {
          id: "q-6-4-2",
          question: "Trạng thái mở đầu `~r` trên một biến có ý nghĩa gì (Slide 362)?",
          options: [
            "Biến chưa tồn tại rồi được gán giá trị xác định",
            "Biến chưa tồn tại (chưa được định nghĩa/khởi tạo) nhưng đã được tham khảo/sử dụng ngay",
            "Biến đã dùng xong rồi được xóa đi",
            "Biến được định nghĩa 2 lần liên tiếp",
          ],
          correctIndex: 1,
          explanation:
            "Slide 362: `~r` là biến chưa tồn tại rồi được dùng ngay (không biết trị nào → lỗi dùng biến chưa khởi tạo).",
        },
        {
          id: "q-6-4-3",
          question: "Trong ví dụ hàm `foo(a, b, c, d)` ở Slide 366–367, kịch bản đời sống `~dduk` của biến `e` cho thấy điều gì cần tập trung kiểm tra?",
          options: [
            "Biến `e` chưa bao giờ được khai báo",
            "Xuất hiện cặp đôi `dd` bất thường (định nghĩa 2 lần liên tiếp mà chưa dùng ở giữa)",
            "Biến `e` bị xóa hai lần liên tiếp",
            "Không có bất kỳ dấu hiệu bất thường nào",
          ],
          correctIndex: 1,
          explanation:
            "Slide 367: Kịch bản 1 & 2 (`~dduk`) chứa cặp đôi `dd` bất thường nên cần tập trung chú ý kiểm tra xem có phải lỗi không.",
        },
        {
          id: "q-6-4-4",
          question: "Nếu một module có độ phức tạp Cyclomatic bằng C, thì theo quy trình kiểm thử dòng dữ liệu (Slide 365), mỗi biến dữ liệu có tối đa bao nhiêu kịch bản đời sống cơ bản cần kiểm tra?",
          options: ["Tối đa 1 kịch bản", "Tối đa C kịch bản", "Tối đa C² kịch bản", "Luôn cố định 9 kịch bản"],
          correctIndex: 1,
          explanation:
            "Slide 365: Xác định C đường tuyến tính độc lập cơ bản; lặp kiểm thử đời sống từng biến → mỗi biến có tối đa C kịch bản đời sống khác nhau.",
        },
      ],
      essay: {
        id: "e-6-4",
        question:
          "Xét đoạn mã sau cho biến `total`:\n`int total = 100; total = price * qty; return 0;` (kết thúc hàm hủy `total`).\nHãy viết chuỗi ký hiệu đời sống của biến `total` (dùng `~, d, r, u`), chỉ ra TẤT CẢ các cặp bất thường xuất hiện và giải thích chúng báo hiệu loại lỗi lập trình gì.",
        hint: "Khởi tạo `total = 100` là `d`, gán lại `total = price * qty` là `d`, không có lệnh đọc `total` nào (`return 0`), cuối hàm hủy biến là `u` → chuỗi `~ddu` chứa cả `dd` và `du`!",
        minChars: 75,
        modelAnswer:
          "Chuỗi đời sống của biến `total` là `~ddu`: biến chưa tồn tại (`~`) → được khởi tạo `total = 100` (`d`) → bị gán đè ngay `total = price * qty` (`d`) → kết thúc hàm `return 0` nên biến bị hủy mà chưa bao giờ được đọc (`u`). Chuỗi này chứa 2 cặp bất thường: (1) Cặp `dd` báo hiệu giá trị khởi tạo `100` bị ghi đè vô ích hoặc lập trình viên gõ nhầm `=` thay vì `+=`; (2) Cặp `du` báo hiệu kết quả `price * qty` tính ra nhưng không hề được sử dụng (có thể lập trình viên quên `return total` mà lại viết nhầm `return 0`).",
        rubricPoints: [
          {
            label: "Viết đúng chuỗi đời sống `~ddu` cho biến `total`",
            keywords: ["~ddu", "ddu", "dd", "du"],
          },
          {
            label: "Chỉ ra và giải thích cặp bất thường `dd` (gán đè trước khi dùng / nhầm `+=`)",
            keywords: ["dd", "ghi đè", "định nghĩa", "chưa dùng"],
          },
          {
            label: "Chỉ ra và giải thích cặp bất thường `du` (tính xong bị hủy không dùng / quên `return total`)",
            keywords: ["du", "hủy", "xóa", "không dùng", "return"],
          },
        ],
      },
    },
  ],
}
