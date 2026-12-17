import type { DiagramId } from "@/types/course"

interface SqaDiagramProps {
  diagramId: DiagramId
  title: string
}

export function SqaDiagram({ diagramId, title }: SqaDiagramProps) {
  return (
    <figure className="my-5 rounded-md border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-muted/40">
        <span className="text-xs font-medium tracking-tight text-foreground">{title}</span>
        <span className="font-mono text-[11px] text-muted-foreground uppercase">Sơ đồ minh họa</span>
      </div>
      <div className="p-4 sm:p-6 sqa-ruled-ground overflow-x-auto">
        <div className="min-w-[560px] max-w-3xl mx-auto">
          {renderDiagramSvg(diagramId)}
        </div>
      </div>
    </figure>
  )
}

function renderDiagramSvg(id: DiagramId) {
  switch (id) {
    case "error-fault-failure":
      return (
        <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="Chuỗi Error Fault Failure">
          <defs>
            <marker id="arr-eff" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Step 1: Error */}
          <rect x="16" y="34" width="190" height="84" rx="6" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="111" y="60" textAnchor="middle" fill="var(--primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">1. ERROR (Lỗi)</text>
          <text x="111" y="82" textAnchor="middle" fill="var(--foreground)" fontSize="12.5">Con người gây sai lầm</text>
          <text x="111" y="100" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">(Lập trình viên viết nhầm i=1)</text>

          <line x1="206" y1="76" x2="254" y2="76" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arr-eff)" />

          {/* Step 2: Fault */}
          <rect x="262" y="34" width="196" height="84" rx="6" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="360" y="60" textAnchor="middle" fill="var(--primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">2. FAULT (Sai sót)</text>
          <text x="360" y="82" textAnchor="middle" fill="var(--foreground)" fontSize="12.5">Tồn tại trong mã nguồn</text>
          <text x="360" y="100" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">(for int i = 1; i &lt; arr.length)</text>

          <line x1="458" y1="76" x2="506" y2="76" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arr-eff)" />

          {/* Step 3: Failure */}
          <rect x="514" y="34" width="190" height="84" rx="6" fill="var(--card)" stroke="var(--destructive)" strokeWidth="1.8" />
          <text x="609" y="60" textAnchor="middle" fill="var(--destructive)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">3. FAILURE (Hỏng hóc)</text>
          <text x="609" y="82" textAnchor="middle" fill="var(--foreground)" fontSize="12.5">Sai khác ở kết quả đầu ra</text>
          <text x="609" y="100" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">([0,7,2] trả 0 thay vì 1)</text>

          {/* Bottom comparison note */}
          <rect x="16" y="146" width="334" height="58" rx="5" fill="var(--secondary)" stroke="var(--border)" />
          <text x="28" y="169" fill="var(--foreground)" fontSize="10" fontFamily="var(--font-mono)">Test 1: numZero([2,7,0]) → Exp: 1 | Act: 1</text>
          <text x="28" y="190" fill="var(--muted-foreground)" fontSize="10.5">Trạng thái lỗi KHÔNG lan truyền → Không Failure</text>

          <rect x="370" y="146" width="334" height="58" rx="5" fill="var(--secondary)" stroke="var(--destructive)" strokeOpacity="0.6" />
          <text x="382" y="169" fill="var(--foreground)" fontSize="10" fontFamily="var(--font-mono)">Test 2: numZero([0,7,2]) → Exp: 1 | Act: 0</text>
          <text x="382" y="190" fill="var(--destructive)" fontSize="10.5">Lỗi lan truyền tới count → Xảy ra FAILURE</text>
        </svg>
      )

    case "mccall-tree":
      return (
        <svg viewBox="0 0 720 280" className="w-full h-auto" role="img" aria-label="Mô hình chất lượng McCall">
          <rect x="240" y="12" width="240" height="40" rx="6" fill="var(--primary)" />
          <text x="360" y="37" textAnchor="middle" fill="var(--primary-foreground)" fontSize="13.5" fontWeight="600">
            CHẤT LƯỢNG PHẦN MỀM (McCall)
          </text>

          {/* Branch lines */}
          <path d="M360 52 L360 76 M120 76 L600 76 M120 76 L120 96 M360 76 L360 96 M600 76 L600 96" stroke="var(--border)" strokeWidth="1.6" fill="none" />

          {/* Group 1: Product Operation */}
          <rect x="18" y="96" width="204" height="36" rx="5" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
          <text x="120" y="119" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">1. Vận hành sản phẩm (5)</text>
          {["Chính xác (Correctness)", "Tin cậy (Reliability)", "Hiệu quả (Efficiency)", "Toàn vẹn (Integrity)", "Sử dụng được (Usability)"].map((t, i) => (
            <g key={t} transform={`translate(18, ${142 + i * 26})`}>
              <rect width="204" height="22" rx="4" fill="var(--secondary)" stroke="var(--border)" />
              <text x="10" y="15" fill="var(--foreground)" fontSize="11">{t}</text>
            </g>
          ))}

          {/* Group 2: Product Revision */}
          <rect x="258" y="96" width="204" height="36" rx="5" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
          <text x="360" y="119" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">2. Rà soát sản phẩm (3)</text>
          {["Bảo trì được (Maintainability)", "Linh động (Flexibility)", "Kiểm thử được (Testability)"].map((t, i) => (
            <g key={t} transform={`translate(258, ${142 + i * 26})`}>
              <rect width="204" height="22" rx="4" fill="var(--secondary)" stroke="var(--border)" />
              <text x="10" y="15" fill="var(--foreground)" fontSize="11">{t}</text>
            </g>
          ))}

          {/* Group 3: Product Transition */}
          <rect x="498" y="96" width="204" height="36" rx="5" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
          <text x="600" y="119" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">3. Chuyển giao sản phẩm (3)</text>
          {["Khả chuyển (Portability)", "Tái sử dụng (Reusability)", "Cộng tác (Interoperability)"].map((t, i) => (
            <g key={t} transform={`translate(498, ${142 + i * 26})`}>
              <rect width="204" height="22" rx="4" fill="var(--secondary)" stroke="var(--border)" />
              <text x="10" y="15" fill="var(--foreground)" fontSize="11">{t}</text>
            </g>
          ))}
        </svg>
      )

    case "v-model":
      return (
        <svg viewBox="0 0 720 290" className="w-full h-auto" role="img" aria-label="Mô hình Chữ V">
          <defs>
            <marker id="arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {[
            { left: "Requirement Analysis", mid: "Acceptance Test Design", right: "Acceptance Testing", xL: 20, xR: 520, y: 18 },
            { left: "System Design", mid: "System Test Design", right: "System Testing", xL: 72, xR: 468, y: 74 },
            { left: "Architecture Design", mid: "Integration Test Design", right: "Integration Testing", xL: 124, xR: 416, y: 130 },
            { left: "Module Design", mid: "Unit Test Design", right: "Unit Testing", xL: 176, xR: 364, y: 186 },
          ].map((row) => (
            <g key={row.left}>
              <rect x={row.xL} y={row.y} width="180" height="36" rx="5" fill="var(--card)" stroke="var(--border)" strokeWidth="1.4" />
              <text x={row.xL + 90} y={row.y + 22} textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="500">{row.left}</text>

              <line x1={row.xL + 184} y1={row.y + 18} x2={row.xR - 4} y2={row.y + 18} stroke="var(--primary)" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arr-v)" />
              <text x="360" y={row.y + 13} textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontFamily="var(--font-mono)">{row.mid}</text>

              <rect x={row.xR} y={row.y} width="180" height="36" rx="5" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="1.4" />
              <text x={row.xR + 90} y={row.y + 22} textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="600">{row.right}</text>
            </g>
          ))}
          {/* Bottom vertex */}
          <rect x="270" y="242" width="180" height="36" rx="5" fill="var(--primary)" />
          <text x="360" y="265" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12.5" fontWeight="600">Coding (Lập trình)</text>
          {/* V diagonals */}
          <path d="M110 54 L145 74 M162 110 L198 130 M214 166 L250 186 M266 222 L315 242" stroke="var(--muted-foreground)" strokeWidth="1.4" />
          <path d="M405 242 L454 222 M470 186 L506 166 M522 130 L558 110 M574 74 L610 54" stroke="var(--primary)" strokeWidth="1.6" />
        </svg>
      )

    case "scrum-sprint":
      return (
        <svg viewBox="0 0 720 225" className="w-full h-auto" role="img" aria-label="Quy trình Scrum Sprint">
          <defs>
            <marker id="arr-sc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Backlog -> Sprint Backlog -> Sprint Loop -> Increment */}
          <rect x="16" y="48" width="136" height="82" rx="6" fill="var(--card)" stroke="var(--border)" strokeWidth="1.4" />
          <text x="84" y="76" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">Product Backlog</text>
          <text x="84" y="96" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">Danh sách ưu tiên</text>
          <text x="84" y="113" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">(Product Owner)</text>

          <line x1="152" y1="89" x2="188" y2="89" stroke="var(--primary)" strokeWidth="1.8" markerEnd="url(#arr-sc)" />

          <rect x="196" y="48" width="136" height="82" rx="6" fill="var(--card)" stroke="var(--border)" strokeWidth="1.4" />
          <text x="264" y="76" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">Sprint Backlog</text>
          <text x="264" y="96" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">Sprint Planning</text>
          <text x="264" y="113" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">Chọn việc cho Sprint</text>

          <line x1="332" y1="89" x2="368" y2="89" stroke="var(--primary)" strokeWidth="1.8" markerEnd="url(#arr-sc)" />

          {/* Sprint Cycle */}
          <circle cx="448" cy="89" r="64" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="2" />
          <text x="448" y="80" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700">SPRINT</text>
          <text x="448" y="98" textAnchor="middle" fill="var(--primary)" fontSize="11" fontFamily="var(--font-mono)">1 – 4 tuần</text>
          <text x="448" y="116" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Daily Scrum 24h</text>

          <line x1="512" y1="89" x2="550" y2="89" stroke="var(--primary)" strokeWidth="1.8" markerEnd="url(#arr-sc)" />

          <rect x="558" y="48" width="146" height="82" rx="6" fill="var(--primary)" />
          <text x="631" y="78" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700">Increment</text>
          <text x="631" y="98" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10.5">“Done” &amp; Shippable</text>
          <text x="631" y="115" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10">Demo &amp; Retrospective</text>

          {/* 3 Roles strip */}
          {[
            { role: "Product Owner (1)", desc: "Đại diện khách hàng, ưu tiên tính năng", x: 16 },
            { role: "Scrum Master (1)", desc: "Hướng dẫn quy trình, tháo gỡ trở ngại", x: 252 },
            { role: "Development Team (3–9)", desc: "Nhóm tự tổ chức, thực hiện & kiểm thử", x: 488 },
          ].map((r) => (
            <g key={r.role} transform={`translate(${r.x}, 164)`}>
              <rect width="216" height="46" rx="5" fill="var(--card)" stroke="var(--border)" />
              <text x="12" y="20" fill="var(--foreground)" fontSize="11.5" fontWeight="600">{r.role}</text>
              <text x="12" y="36" fill="var(--muted-foreground)" fontSize="10.5">{r.desc}</text>
            </g>
          ))}
        </svg>
      )

    case "cost-of-bugs":
      return (
        <svg viewBox="0 0 720 250" className="w-full h-auto" role="img" aria-label="Chi phí sửa lỗi theo giai đoạn">
          {/* Axes */}
          <line x1="68" y1="200" x2="686" y2="200" stroke="var(--border)" strokeWidth="1.5" />
          <line x1="68" y1="24" x2="68" y2="200" stroke="var(--border)" strokeWidth="1.5" />
          <text x="20" y="116" fill="var(--muted-foreground)" fontSize="11" transform="rotate(-90 20 116)" textAnchor="middle">Chi phí sửa lỗi ($)</text>

          {/* Bars */}
          {[
            { stage: "Coding", cost: "$25", h: 16, mult: "1×", x: 100 },
            { stage: "Unit Test", cost: "$130", h: 32, mult: "5×", x: 215 },
            { stage: "Funct Test", cost: "$250", h: 52, mult: "8×", x: 330 },
            { stage: "Field Test", cost: "$1,000", h: 92, mult: "10×", x: 445 },
            { stage: "Post Release", cost: "$14,000", h: 158, mult: "20×+", x: 560, alert: true },
          ].map((b) => (
            <g key={b.stage}>
              <rect
                x={b.x}
                y={200 - b.h}
                width="76"
                height={b.h}
                rx="4"
                fill={b.alert ? "var(--destructive)" : "var(--primary)"}
                fillOpacity={b.alert ? "0.9" : "0.78"}
              />
              <text x={b.x + 38} y={193 - b.h} textAnchor="middle" fill={b.alert ? "var(--destructive)" : "var(--foreground)"} fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">
                {b.cost}
              </text>
              <text x={b.x + 38} y="218" textAnchor="middle" fill="var(--foreground)" fontSize="11.5">{b.stage}</text>
              <text x={b.x + 38} y="234" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="var(--font-mono)">({b.mult})</text>
            </g>
          ))}

          {/* Exponential trend curve */}
          <path d="M138 184 Q 370 175, 598 42" fill="none" stroke="var(--destructive)" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="86" y="28" width="290" height="38" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="98" y="45" fill="var(--primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">85% lỗi được đưa vào ngay ở pha Coding</text>
          <text x="98" y="60" fill="var(--muted-foreground)" fontSize="10.5">Nguồn: Capers Jones (1996) — Slide 114–115</text>
        </svg>
      )

    case "test-process-io":
      return (
        <svg viewBox="0 0 720 210" className="w-full h-auto" role="img" aria-label="Input Output Quy trình kiểm thử">
          {[
            { step: "1. Planning", inp: "Req, Spec, Plan", out: "Test Plan", x: 10 },
            { step: "2. Design", inp: "Spec, Test Plan", out: "Cases, Data", x: 152 },
            { step: "3. Execution", inp: "Cases, Scripts", out: "Results, Bugs", x: 294 },
            { step: "4. Report", inp: "Results, Scripts", out: "Reports, Exit", x: 436 },
            { step: "5. Closure", inp: "Plan, Reports", out: "Summary", x: 578 },
          ].map((s, idx) => (
            <g key={s.step} transform={`translate(${s.x}, 16)`}>
              <rect width="130" height="44" rx="4" fill="var(--secondary)" stroke="var(--border)" />
              <text x="65" y="17" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">INPUT</text>
              <text x="65" y="34" textAnchor="middle" fill="var(--foreground)" fontSize="10.5">{s.inp}</text>

              <line x1="65" y1="44" x2="65" y2="66" stroke="var(--primary)" strokeWidth="1.5" />

              <rect y="66" width="130" height="46" rx="5" fill="var(--primary)" />
              <text x="65" y="94" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700">{s.step}</text>

              <line x1="65" y1="112" x2="65" y2="134" stroke="var(--primary)" strokeWidth="1.5" />

              <rect y="134" width="130" height="44" rx="4" fill="var(--card)" stroke="var(--primary)" strokeOpacity="0.6" />
              <text x="65" y="151" textAnchor="middle" fill="var(--primary)" fontSize="9.5" fontFamily="var(--font-mono)">OUTPUT</text>
              <text x="65" y="168" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontWeight="500">{s.out}</text>

              {idx < 4 && <line x1="130" y1="89" x2="142" y2="89" stroke="var(--foreground)" strokeWidth="1.5" />}
            </g>
          ))}
        </svg>
      )

    case "defect-lifecycle":
      return (
        <svg viewBox="0 0 720 265" className="w-full h-auto" role="img" aria-label="Quy trình xử lý lỗi">
          <defs>
            <marker id="arr-df" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Queue -> Review -> Enough Info -> Real Bug -> Assign Dev -> Fixable -> Fix & Retest -> Close */}
          <rect x="260" y="10" width="200" height="32" rx="16" fill="var(--primary)" />
          <text x="360" y="30" textAnchor="middle" fill="var(--primary-foreground)" fontSize="11.5" fontWeight="700">Lỗi trong hàng đợi</text>
          <line x1="360" y1="42" x2="360" y2="60" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-df)" />

          <rect x="240" y="64" width="240" height="34" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="360" y="85" textAnchor="middle" fill="var(--foreground)" fontSize="11">Rà soát bởi Test Lead, Dev Lead, PM</text>
          <line x1="360" y1="98" x2="360" y2="116" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-df)" />

          {/* Decision 1: Đủ thông tin? */}
          <rect x="265" y="120" width="190" height="32" rx="5" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="360" y="140" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">Đủ thông tin &amp; Đúng là lỗi?</text>

          {/* Left branch: Thiếu thông tin */}
          <line x1="265" y1="136" x2="188" y2="136" stroke="var(--destructive)" strokeWidth="1.4" />
          <text x="226" y="130" textAnchor="middle" fill="var(--destructive)" fontSize="10" fontFamily="var(--font-mono)">Thiếu TT</text>
          <rect x="16" y="114" width="170" height="44" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="101" y="133" textAnchor="middle" fill="var(--foreground)" fontSize="10.5">Trả Tester bổ sung</text>
          <text x="101" y="149" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">→ Quay lại hàng đợi</text>

          {/* Right branch: Không phải lỗi */}
          <line x1="455" y1="136" x2="532" y2="136" stroke="var(--muted-foreground)" strokeWidth="1.4" />
          <text x="494" y="130" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="var(--font-mono)">Ko phải lỗi</text>
          <rect x="534" y="114" width="170" height="44" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="619" y="133" textAnchor="middle" fill="var(--foreground)" fontSize="10.5">Trả Tester đóng lỗi</text>
          <text x="619" y="149" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">→ Đóng lỗi</text>

          {/* Down: Yes -> Assign Dev */}
          <line x1="360" y1="152" x2="360" y2="174" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-df)" />
          <rect x="255" y="178" width="210" height="32" rx="5" fill="var(--card)" stroke="var(--primary)" />
          <text x="360" y="198" textAnchor="middle" fill="var(--foreground)" fontSize="11">Phân công Dev sửa → Có sửa được?</text>

          {/* Left: Không sửa được -> Treo */}
          <line x1="255" y1="194" x2="188" y2="194" stroke="var(--destructive)" strokeWidth="1.4" />
          <text x="222" y="188" textAnchor="middle" fill="var(--destructive)" fontSize="10" fontFamily="var(--font-mono)">No</text>
          <rect x="16" y="178" width="170" height="44" rx="5" fill="var(--card)" stroke="var(--destructive)" strokeOpacity="0.6" />
          <text x="101" y="197" textAnchor="middle" fill="var(--foreground)" fontSize="10.5">Giải thích PM/Leaders</text>
          <text x="101" y="213" textAnchor="middle" fill="var(--destructive)" fontSize="10">→ Trạng thái treo</text>

          {/* Right: Yes -> Re-test -> Close */}
          <line x1="465" y1="194" x2="532" y2="194" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-df)" />
          <text x="498" y="188" textAnchor="middle" fill="var(--primary)" fontSize="10" fontFamily="var(--font-mono)">Yes</text>
          <rect x="534" y="174" width="170" height="74" rx="5" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="619" y="195" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">Sửa &amp; Tester Re-test</text>
          <text x="619" y="214" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontFamily="var(--font-mono)">Pass → ĐÓNG LỖI</text>
          <text x="619" y="233" textAnchor="middle" fill="var(--destructive)" fontSize="10">Fail → Quay lại hàng đợi</text>
        </svg>
      )

    case "driver-stub":
      return (
        <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="Mô hình Driver và Stub">
          <defs>
            <marker id="arr-ds" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Left: System hierarchy */}
          <text x="155" y="22" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11.5" fontFamily="var(--font-mono)">Cấu trúc hệ thống thật</text>
          <rect x="115" y="34" width="80" height="34" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="155" y="55" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">Module A</text>

          <line x1="135" y1="68" x2="85" y2="104" stroke="var(--border)" strokeWidth="1.5" />
          <line x1="175" y1="68" x2="225" y2="104" stroke="var(--border)" strokeWidth="1.5" />

          <rect x="45" y="104" width="80" height="34" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="85" y="125" textAnchor="middle" fill="var(--foreground)" fontSize="12">Module C</text>

          <rect x="185" y="104" width="80" height="34" rx="5" fill="var(--primary)" />
          <text x="225" y="125" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700">Module B</text>

          <line x1="205" y1="138" x2="175" y2="174" stroke="var(--border)" strokeWidth="1.5" />
          <line x1="245" y1="138" x2="275" y2="174" stroke="var(--border)" strokeWidth="1.5" />

          <rect x="135" y="174" width="76" height="32" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="173" y="194" textAnchor="middle" fill="var(--foreground)" fontSize="11.5">Module D</text>
          <rect x="239" y="174" width="76" height="32" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="277" y="194" textAnchor="middle" fill="var(--foreground)" fontSize="11.5">Module E</text>

          {/* Divider arrow */}
          <line x1="335" y1="120" x2="392" y2="120" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr-ds)" />

          {/* Right: Unit test harness for B */}
          <text x="550" y="22" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">Kiểm thử đơn vị Module B</text>

          <rect x="440" y="34" width="220" height="38" rx="5" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="550" y="57" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">BỘ LÁI — Driver (thay A)</text>

          <line x1="518" y1="72" x2="518" y2="100" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-ds)" />
          <text x="480" y="90" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Dữ liệu vào</text>
          <line x1="582" y1="102" x2="582" y2="74" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-ds)" />
          <text x="622" y="90" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Kết quả</text>

          <rect x="490" y="102" width="120" height="38" rx="5" fill="var(--primary)" />
          <text x="550" y="125" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12.5" fontWeight="700">Module B (UUT)</text>

          <line x1="518" y1="140" x2="518" y2="168" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-ds)" />
          <text x="480" y="159" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Gọi hàm</text>
          <line x1="582" y1="170" x2="582" y2="142" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-ds)" />
          <text x="632" y="159" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Giá trị giả lập</text>

          <rect x="440" y="170" width="220" height="38" rx="5" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="550" y="193" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">CUỐNG — Stub (thay D, E)</text>
        </svg>
      )

    case "integration-tree":
      return (
        <svg viewBox="0 0 720 225" className="w-full h-auto" role="img" aria-label="Bottom-up vs Top-down Integration">
          {/* Left: Top-down */}
          <rect x="16" y="10" width="332" height="204" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="182" y="34" textAnchor="middle" fill="var(--primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">TOP-DOWN (Từ trên xuống — dùng Stub)</text>
          <rect x="148" y="48" width="68" height="28" rx="4" fill="var(--primary)" />
          <text x="182" y="66" textAnchor="middle" fill="var(--primary-foreground)" fontSize="11.5" fontWeight="700">M11 (Stage 1)</text>
          <line x1="164" y1="76" x2="112" y2="104" stroke="var(--primary)" strokeWidth="1.4" />
          <line x1="200" y1="76" x2="252" y2="104" stroke="var(--primary)" strokeWidth="1.4" />
          <rect x="78" y="104" width="68" height="26" rx="4" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="112" y="121" textAnchor="middle" fill="var(--foreground)" fontSize="11">M9 (Stg 2)</text>
          <rect x="218" y="104" width="68" height="26" rx="4" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="252" y="121" textAnchor="middle" fill="var(--foreground)" fontSize="11">M10 (Stg 2)</text>
          <line x1="112" y1="130" x2="72" y2="156" stroke="var(--border)" strokeWidth="1.3" />
          <line x1="112" y1="130" x2="152" y2="156" stroke="var(--border)" strokeWidth="1.3" />
          <line x1="252" y1="130" x2="252" y2="156" stroke="var(--border)" strokeWidth="1.3" />
          <rect x="34" y="156" width="76" height="26" rx="4" fill="var(--card)" stroke="var(--border)" strokeDasharray="3 2" />
          <text x="72" y="173" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">M8 → M1,M2</text>
          <rect x="118" y="156" width="74" height="26" rx="4" fill="var(--card)" stroke="var(--border)" strokeDasharray="3 2" />
          <text x="155" y="173" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">M3, M4, M5</text>
          <rect x="214" y="156" width="76" height="26" rx="4" fill="var(--card)" stroke="var(--border)" strokeDasharray="3 2" />
          <text x="252" y="173" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">M6, M7</text>
          <text x="182" y="202" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">Thay dần Stub theo Depth-first / Breadth-first</text>

          {/* Right: Bottom-up */}
          <rect x="372" y="10" width="332" height="204" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="538" y="34" textAnchor="middle" fill="var(--primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">BOTTOM-UP (Từ dưới lên — dùng Driver)</text>
          <rect x="504" y="48" width="68" height="28" rx="4" fill="var(--card)" stroke="var(--border)" />
          <text x="538" y="66" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">M11 (Stg 4)</text>
          <line x1="520" y1="76" x2="468" y2="104" stroke="var(--border)" strokeWidth="1.4" />
          <line x1="556" y1="76" x2="608" y2="104" stroke="var(--border)" strokeWidth="1.4" />
          <rect x="434" y="104" width="68" height="26" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="468" y="121" textAnchor="middle" fill="var(--foreground)" fontSize="11">M9 (Stg 3)</text>
          <rect x="574" y="104" width="68" height="26" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="608" y="121" textAnchor="middle" fill="var(--foreground)" fontSize="11">M10 (Stg 3)</text>
          <line x1="468" y1="130" x2="432" y2="156" stroke="var(--primary)" strokeWidth="1.4" />
          <line x1="468" y1="130" x2="508" y2="156" stroke="var(--primary)" strokeWidth="1.4" />
          <line x1="608" y1="130" x2="608" y2="156" stroke="var(--primary)" strokeWidth="1.4" />
          <rect x="392" y="156" width="84" height="26" rx="4" fill="var(--primary)" />
          <text x="434" y="173" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10.5" fontWeight="700">Cluster A: M1,2</text>
          <rect x="482" y="156" width="76" height="26" rx="4" fill="var(--primary)" />
          <text x="520" y="173" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10.5" fontWeight="700">M3, M4, M5</text>
          <rect x="566" y="156" width="88" height="26" rx="4" fill="var(--primary)" />
          <text x="610" y="173" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10.5" fontWeight="700">Cluster C: M6,7</text>
          <text x="538" y="202" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5">Gộp Cluster từ đáy lên → Tiết kiệm chi phí Stub</text>
        </svg>
      )

    case "bva-domain":
      return (
        <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="4 dạng phân tích giá trị biên">
          {[
            { title: "1. Standard BVA (4n+1)", x: 14, pts: [[76, 98], [26, 98], [36, 98], [116, 98], [126, 98], [76, 52], [76, 62], [76, 134], [76, 144]], dirty: [] },
            { title: "2. Robustness (6n+1)", x: 190, pts: [[76, 98], [26, 98], [36, 98], [116, 98], [126, 98], [76, 52], [76, 62], [76, 134], [76, 144]], dirty: [[16, 98], [136, 98], [76, 42], [76, 154]] },
            { title: "3. Worst-case (5ⁿ)", x: 366, pts: [26, 36, 76, 116, 126].flatMap((px) => [52, 62, 98, 134, 144].map((py) => [px, py])), dirty: [] },
            { title: "4. Robust WC (7ⁿ)", x: 542, pts: [26, 36, 76, 116, 126].flatMap((px) => [52, 62, 98, 134, 144].map((py) => [px, py])), dirty: [16, 136].flatMap((px) => [42, 52, 98, 144, 154].map((py) => [px, py])).concat([26, 76, 126].flatMap((px) => [42, 154].map((py) => [px, py]))) },
          ].map((box) => (
            <g key={box.title} transform={`translate(${box.x}, 10)`}>
              <rect width="164" height="198" rx="6" fill="var(--card)" stroke="var(--border)" />
              <text x="82" y="24" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">{box.title}</text>
              {/* Valid box */}
              <rect x="26" y="52" width="100" height="92" fill="var(--secondary)" stroke="var(--border)" strokeDasharray="3 2" />
              {box.pts.map(([px, py], idx) => (
                <circle key={idx} cx={px} cy={py} r="2.6" fill="var(--primary)" />
              ))}
              {box.dirty.map(([px, py], idx) => (
                <circle key={`d-${idx}`} cx={px} cy={py} r="2.6" fill="var(--destructive)" />
              ))}
              <text x="82" y="184" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">X1 ∈ [a, b], X2 ∈ [c, d]</text>
            </g>
          ))}
        </svg>
      )

    case "state-flight":
      return (
        <svg viewBox="0 0 720 235" className="w-full h-auto" role="img" aria-label="Chuyển dịch trạng thái vé máy bay">
          <defs>
            <marker id="arr-st" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Start dot */}
          <circle cx="28" cy="68" r="7" fill="var(--primary)" />
          <line x1="35" y1="68" x2="78" y2="68" stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#arr-st)" />

          {/* Main flow: Made -> Paid -> Ticketed -> Used */}
          {[
            { label: "1. Made", x: 84, y: 46, w: 112 },
            { label: "3. Paid", x: 258, y: 46, w: 112 },
            { label: "5. Ticketed", x: 432, y: 46, w: 118 },
            { label: "6. Used", x: 604, y: 46, w: 100 },
          ].map((s) => (
            <g key={s.label}>
              <rect x={s.x} y={s.y} width={s.w} height="44" rx="22" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.6" />
              <text x={s.x + s.w / 2} y={s.y + 26} textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="600">{s.label}</text>
            </g>
          ))}

          {/* Main arrows */}
          <line x1="196" y1="68" x2="252" y2="68" stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#arr-st)" />
          <text x="224" y="60" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">payMoney</text>

          <line x1="370" y1="68" x2="426" y2="68" stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#arr-st)" />
          <text x="398" y="60" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">print/Ticket</text>

          <line x1="550" y1="68" x2="598" y2="68" stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#arr-st)" />
          <text x="574" y="60" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">giveTicket</text>

          {/* Bottom cancel states */}
          <rect x="64" y="160" width="154" height="44" rx="22" fill="var(--secondary)" stroke="var(--destructive)" strokeWidth="1.5" />
          <text x="141" y="186" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="600">2. Cancelled (NonPay)</text>

          <rect x="308" y="160" width="164" height="44" rx="22" fill="var(--secondary)" stroke="var(--destructive)" strokeWidth="1.5" />
          <text x="390" y="186" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="600">4. Cancelled (ByCust)</text>

          {/* Cancel transitions */}
          <line x1="140" y1="90" x2="140" y2="154" stroke="var(--destructive)" strokeWidth="1.4" markerEnd="url(#arr-st)" />
          <text x="74" y="130" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">PayTimerExpires</text>

          <line x1="176" y1="90" x2="328" y2="160" stroke="var(--destructive)" strokeWidth="1.4" markerEnd="url(#arr-st)" />
          <text x="236" y="138" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">cancel</text>

          <line x1="330" y1="90" x2="386" y2="154" stroke="var(--destructive)" strokeWidth="1.4" markerEnd="url(#arr-st)" />
          <text x="366" y="124" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">cancel/Refund</text>

          <line x1="486" y1="90" x2="432" y2="154" stroke="var(--destructive)" strokeWidth="1.4" markerEnd="url(#arr-st)" />
          <text x="518" y="132" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">return/Refund</text>

          {/* Legend */}
          <text x="598" y="176" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontFamily="var(--font-mono)">Phủ cấp 1: 3 paths</text>
          <text x="598" y="196" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="var(--font-mono)">Phủ cấp 3: 5 paths</text>
        </svg>
      )

    case "cyclomatic-cfg":
      return (
        <svg viewBox="0 0 720 235" className="w-full h-auto" role="img" aria-label="Đồ thị dòng và độ phức tạp Cyclomatic">
          <defs>
            <marker id="arr-cfg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {/* Left: Read A example (Slide 349) */}
          <rect x="16" y="10" width="320" height="214" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="176" y="34" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">Ví dụ Read A (Slide 349): V(G) = 3</text>

          <circle cx="96" cy="64" r="15" fill="var(--secondary)" stroke="var(--border)" />
          <text x="96" y="68" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">1</text>
          <line x1="96" y1="79" x2="96" y2="100" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-cfg)" />

          <circle cx="96" cy="118" r="15" fill="var(--primary)" />
          <text x="96" y="122" textAnchor="middle" fill="var(--primary-foreground)" fontSize="11" fontWeight="700">2</text>
          <text x="56" y="122" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">A&gt;0?</text>

          <line x1="111" y1="118" x2="160" y2="118" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-cfg)" />
          <circle cx="178" cy="118" r="15" fill="var(--primary)" />
          <text x="178" y="122" textAnchor="middle" fill="var(--primary-foreground)" fontSize="11" fontWeight="700">3</text>
          <text x="178" y="96" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="var(--font-mono)">A==21?</text>

          <line x1="193" y1="118" x2="242" y2="118" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-cfg)" />
          <circle cx="260" cy="118" r="15" fill="var(--secondary)" stroke="var(--border)" />
          <text x="260" y="122" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">4</text>

          {/* Converge to 5 */}
          <line x1="96" y1="133" x2="96" y2="178" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-cfg)" />
          <path d="M178 133 L178 194 L114 194" fill="none" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arr-cfg)" />
          <path d="M260 133 L260 194 L114 194" fill="none" stroke="var(--primary)" strokeWidth="1.5" />

          <circle cx="96" cy="194" r="15" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="96" y="198" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">5</text>

          {/* Right: 3 Formulas & Threshold */}
          <rect x="356" y="10" width="348" height="214" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="530" y="36" textAnchor="middle" fill="var(--primary)" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600">3 Công thức Độ phức tạp Cyclomatic</text>
          {[
            { f: "V(G) = E − N + 2", d: "6 − 5 + 2 = 3 (E: cung, N: nút)", y: 58 },
            { f: "V(G) = P + 1", d: "2 + 1 = 3 (P: nút quyết định nhị phân)", y: 102 },
            { f: "V(G) = Số miền phẳng", d: "2 miền khép kín + 1 miền ngoài = 3", y: 146 },
          ].map((item) => (
            <g key={item.f} transform={`translate(374, ${item.y})`}>
              <rect width="312" height="36" rx="4" fill="var(--secondary)" stroke="var(--border)" />
              <text x="12" y="16" fill="var(--primary)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600">{item.f}</text>
              <text x="12" y="30" fill="var(--muted-foreground)" fontSize="10">{item.d}</text>
            </g>
          ))}
          <text x="530" y="206" textAnchor="middle" fill="var(--destructive)" fontSize="11" fontWeight="600">
            Cảnh báo: Nếu V(G) &gt; 10 → Nên chia nhỏ module!
          </text>
        </svg>
      )

    case "bug-lifecycle-tool":
      return (
        <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="Vòng đời lỗi Bug Life Cycle">
          <defs>
            <marker id="arr-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 1 L10 5 L0 9 Z" fill="var(--primary)" />
            </marker>
          </defs>
          {[
            { label: "New", x: 16, y: 82, w: 80, primary: true },
            { label: "Assigned", x: 128, y: 82, w: 96 },
            { label: "Fixed", x: 256, y: 82, w: 84 },
            { label: "Retested", x: 372, y: 82, w: 96, accent: true },
            { label: "Verified", x: 500, y: 82, w: 88 },
            { label: "Closed", x: 620, y: 82, w: 84, primary: true },
          ].map((st, idx, arr) => (
            <g key={st.label}>
              <rect
                x={st.x}
                y={st.y}
                width={st.w}
                height="38"
                rx="6"
                fill={st.primary ? "var(--primary)" : st.accent ? "var(--secondary)" : "var(--card)"}
                stroke={st.primary ? "var(--primary)" : "var(--border)"}
                strokeWidth="1.5"
              />
              <text
                x={st.x + st.w / 2}
                y={st.y + 23}
                textAnchor="middle"
                fill={st.primary ? "var(--primary-foreground)" : "var(--foreground)"}
                fontSize="12"
                fontWeight="600"
              >
                {st.label}
              </text>
              {idx < arr.length - 1 && (
                <line x1={st.x + st.w} y1="101" x2={arr[idx + 1].x - 4} y2="101" stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#arr-bl)" />
              )}
            </g>
          ))}

          {/* Re-opened loop */}
          <path d="M420 120 L420 176 L176 176 L176 124" fill="none" stroke="var(--destructive)" strokeWidth="1.6" markerEnd="url(#arr-bl)" />
          <rect x="248" y="160" width="110" height="30" rx="5" fill="var(--card)" stroke="var(--destructive)" />
          <text x="303" y="179" textAnchor="middle" fill="var(--destructive)" fontSize="11.5" fontWeight="600">Re-Opened</text>

          {/* 3 side states from Assigned */}
          <path d="M176 82 L176 34 L480 34" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.3" strokeDasharray="4 3" />
          {[
            { label: "Rejected", x: 242 },
            { label: "Deferred", x: 356 },
            { label: "Duplicate", x: 470 },
          ].map((s) => (
            <g key={s.label}>
              <rect x={s.x} y="18" width="96" height="30" rx="5" fill="var(--secondary)" stroke="var(--border)" />
              <text x={s.x + 48} y="37" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">{s.label}</text>
            </g>
          ))}
        </svg>
      )

    case "test-pyramid":
      return (
        <svg viewBox="0 0 720 250" className="w-full h-auto" role="img" aria-label="Tháp kiểm thử Test Pyramid">
          {/* Pyramid tiers */}
          <polygon points="240,20 176,78 304,78" fill="var(--destructive)" fillOpacity="0.82" />
          <text x="240" y="64" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">Manual / GUI</text>

          <polygon points="170,84 114,148 366,148 310,84" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="1.4" />
          <text x="240" y="114" textAnchor="middle" fill="var(--foreground)" fontSize="12.5" fontWeight="600">Acceptance Tests</text>
          <text x="240" y="132" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11">(API Layer)</text>

          <polygon points="108,154 46,226 434,226 372,154" fill="var(--primary)" />
          <text x="240" y="196" textAnchor="middle" fill="var(--primary-foreground)" fontSize="13.5" fontWeight="700">
            Unit Tests / Component Tests
          </text>

          {/* Tool mapping right */}
          {[
            { label: "GUI / Mobile", tools: "Selenium, UFT, Appium", y: 30 },
            { label: "API / Acceptance", tools: "Postman, Apigee, Tosca", y: 92 },
            { label: "Unit / Static", tools: "JUnit, NUnit, Jtest, Sonar", y: 154 },
            { label: "Perf & Security", tools: "JMeter, LoadRunner, OWASP ZAP, W3af", y: 204 },
          ].map((row) => (
            <g key={row.label} transform={`translate(454, ${row.y})`}>
              <rect width="250" height="36" rx="5" fill="var(--card)" stroke="var(--border)" />
              <text x="12" y="16" fill="var(--primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">{row.label}</text>
              <text x="12" y="30" fill="var(--foreground)" fontSize="10.5">{row.tools}</text>
            </g>
          ))}
        </svg>
      )
  }
}
