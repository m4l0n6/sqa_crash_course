import { useState } from "react"
import { Info, AlertTriangle, KeyRound, Terminal, ListChecks } from "lucide-react"
import type { LessonBlock } from "@/types/course"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { SqaDiagram } from "@/components/diagrams/SqaDiagram"

interface LessonBlockRendererProps {
  blocks: LessonBlock[]
  sectionId: string
}

export function LessonBlockRenderer({ blocks, sectionId }: LessonBlockRendererProps) {
  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => (
        <SingleBlock key={`${sectionId}-b-${idx}`} block={block} blockKey={`${sectionId}-b-${idx}`} />
      ))}
    </div>
  )
}

function SingleBlock({ block, blockKey }: { block: LessonBlock; blockKey: string }) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({})

  switch (block.type) {
    case "heading":
      return (
        <h3 className="text-lg sm:text-xl font-semibold text-foreground pt-4 pb-1 border-b border-border/70">
          {block.text}
        </h3>
      )

    case "paragraph":
      return (
        <p className="text-[15.5px] leading-[1.72] text-foreground/90">
          {block.text}
        </p>
      )

    case "bullets":
      return (
        <div className="space-y-2.5">
          {block.title && (
            <p className="text-sm font-semibold text-foreground">{block.title}</p>
          )}
          <ul className="space-y-2 pl-1">
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[15px] leading-[1.68] text-foreground/90">
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )

    case "callout": {
      const Icon =
        block.variant === "warning"
          ? AlertTriangle
          : block.variant === "key"
          ? KeyRound
          : Info
      const accentStyle =
        block.variant === "warning"
          ? "border-destructive/50 bg-destructive/8"
          : block.variant === "key"
          ? "border-primary/50 bg-primary/10"
          : "border-border bg-secondary/50"

      return (
        <Alert className={accentStyle}>
          <Icon className="h-4 w-4 text-primary" />
          <AlertTitle className="font-semibold text-foreground">{block.title}</AlertTitle>
          <AlertDescription className="text-sm leading-relaxed text-foreground/85 mt-1">
            {block.text}
          </AlertDescription>
        </Alert>
      )
    }

    case "table":
      return (
        <div className="rounded-md border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              {block.caption && (
                <TableCaption className="text-left px-4 pb-3 pt-1 text-xs text-muted-foreground">
                  {block.caption}
                </TableCaption>
              )}
              <TableHeader className="bg-muted/60">
                <TableRow>
                  {block.headers.map((h) => (
                    <TableHead key={h} className="font-semibold text-foreground text-xs uppercase tracking-wide whitespace-normal py-3">
                      {h}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {block.rows.map((row, rIdx) => (
                  <TableRow key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <TableCell
                        key={cIdx}
                        className={`text-sm leading-relaxed align-top whitespace-normal py-3 ${
                          cIdx === 0 ? "font-medium text-foreground min-w-[130px]" : "text-foreground/85"
                        }`}
                      >
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )

    case "code":
      return (
        <div className="rounded-md border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <Terminal className="h-3.5 w-3.5 text-primary" />
              <span>{block.title ?? "Mã nguồn minh họa"}</span>
            </div>
            <Badge variant="outline" className="font-mono text-[10px] uppercase">
              {block.language}
            </Badge>
          </div>
          <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-foreground/95 bg-background/60">
            <code>{block.code}</code>
          </pre>
        </div>
      )

    case "diagram":
      return <SqaDiagram diagramId={block.diagramId} title={block.title} />

    case "checklist": {
      const doneCount = block.items.filter((_, i) => checkedItems[i]).length
      return (
        <Card className="border-primary/35 bg-secondary/30">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-primary" />
                <CardTitle className="text-base">{block.title}</CardTitle>
              </div>
              <Badge variant="secondary" className="font-mono text-xs">
                {doneCount}/{block.items.length} mục đã rà soát
              </Badge>
            </div>
            <CardDescription>{block.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {block.items.map((item, idx) => {
              const id = `${blockKey}-chk-${idx}`
              const isChecked = Boolean(checkedItems[idx])
              return (
                <div key={id} className="flex items-start gap-3">
                  <Checkbox
                    id={id}
                    checked={isChecked}
                    onCheckedChange={(v) =>
                      setCheckedItems((prev) => ({ ...prev, [idx]: Boolean(v) }))
                    }
                    className="mt-0.5"
                  />
                  <Label
                    htmlFor={id}
                    className={`text-sm leading-relaxed cursor-pointer font-normal ${
                      isChecked ? "line-through text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    {item}
                  </Label>
                </div>
              )
            })}
          </CardContent>
        </Card>
      )
    }
  }
}
