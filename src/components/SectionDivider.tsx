import { cn } from "@/lib/utils"

interface SectionDividerProps {
  number: string
  label: string
}

export default function SectionDivider({ number, label }: SectionDividerProps) {
  return (
    <div className={cn("hidden md:flex", "w-full items-center justify-center")} style={{ height: "320px" }}>
      <div className="flex items-center relative" style={{ maxWidth: "1200px", width: "100%", gap: "27px" }}>
        <span style={{ fontFamily: "Noto Sans SC", fontSize: "16px", color: "white" }}>
          {number}
        </span>
        <div
          className="flex items-center"
          style={{ position: "absolute", width: "712px", height: "39px", borderBottom: "1px solid rgb(54, 54, 54)" }}
        >
          <span style={{ fontSize: "16px", color: "white" }}>{label}</span>
        </div>
      </div>
    </div>
  )
}
