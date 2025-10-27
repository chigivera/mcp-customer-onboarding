"use client"

import { Card } from "@/components/ui/card"
import { useOnboardingStore } from "@/lib/store"
import { useEffect, useRef } from "react"

export function ActivityLog() {
  const { activityLog, presentationMode } = useOnboardingStore()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [activityLog])

  const getLogColor = (log: string) => {
    if (log.includes("complete") || log.includes("successfully")) {
      return "bg-green-500/10 border-green-500/30 text-green-300"
    }
    if (log.includes("failed") || log.includes("error")) {
      return "bg-red-500/10 border-red-500/30 text-red-300"
    }
    if (log.includes("Starting") || log.includes("Deploying")) {
      return "bg-blue-500/10 border-blue-500/30 text-blue-300"
    }
    return "bg-slate-700/30 border-slate-600/50 text-slate-300"
  }

  return (
    <Card
      className="p-6 h-fit flex flex-col"
      style={{
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <h2 className="text-xl font-bold text-white mb-4">Activity Log</h2>
      <div
        ref={scrollContainerRef}
        className="space-y-2 flex-1 overflow-y-auto"
        style={{
          scrollBehavior: "smooth",
        }}
      >
        {activityLog.length === 0 ? (
          <div className="text-sm text-slate-500 text-center py-8">No activity yet</div>
        ) : (
          activityLog.map((log, idx) => (
            <div
              key={idx}
              className={`text-sm p-2 rounded border transition-all duration-300 animate-slide-in-left ${getLogColor(
                log,
              )}`}
              style={{
                animationDelay: presentationMode ? `${idx * 0.05}s` : "0s",
              }}
            >
              <div className="flex items-start gap-2">
                <span className="text-xs text-slate-500 flex-shrink-0 mt-0.5">{log.split(":")[0]}</span>
                <span className="flex-1">{log.split(":").slice(1).join(":").trim()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
