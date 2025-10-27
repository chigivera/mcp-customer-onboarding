"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { useOnboardingStore } from "@/lib/store"

export function RealtimeMetrics() {
  const { systems, isOnboarding } = useOnboardingStore()
  const [startTime, setStartTime] = useState<number | null>(null)
  const [timeElapsed, setTimeElapsed] = useState("0s")
  const [hoursSaved, setHoursSaved] = useState("0")
  const [costSavings, setCostSavings] = useState("$0")
  const [efficiency, setEfficiency] = useState(0)

  useEffect(() => {
    if (isOnboarding && !startTime) {
      setStartTime(Date.now())
    }
  }, [isOnboarding, startTime])

  useEffect(() => {
    if (!startTime) return

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000)
      const minutes = Math.floor(elapsed / 60)
      const seconds = elapsed % 60
      setTimeElapsed(minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`)

      // Calculate hours saved (manual process takes 5 hours average)
      const manualHours = 5
      const automatedHours = elapsed / 3600
      const hours = Math.max(0, manualHours - automatedHours).toFixed(1)
      setHoursSaved(hours)

      // Cost savings calculation ($150/hr labor cost)
      const savings = Math.round(parseFloat(hours) * 150)
      setCostSavings(`$${savings.toLocaleString()}`)

      // Efficiency calculation
      const systemsCompleted = systems.filter((s) => s.status === "complete").length
      const efficiencyPercent = Math.min(100, Math.round((systemsCompleted / systems.length) * 100))
      setEfficiency(efficiencyPercent)
    }, 100)

    return () => clearInterval(interval)
  }, [startTime, systems])

  const systemsComplete = systems.filter((s) => s.status === "complete").length

  return (
    <Card
      className="p-6 bg-slate-900 border border-slate-700"
      style={{
        backdropFilter: "blur(12px)",
      }}
    >
      <h3 className="text-lg font-bold mb-5 text-slate-200 border-b-2 border-slate-700 pb-3 flex items-center gap-2">
        📊 Live Metrics
      </h3>

      <div className="space-y-5">
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Time Elapsed</div>
          <div className="text-3xl font-bold" style={{ color: "#60a5fa" }}>{timeElapsed}</div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Staff Hours Saved</div>
          <div className="text-3xl font-bold" style={{ color: "#10b981" }}>{hoursSaved}</div>
          <div className="text-xs font-semibold mt-1" style={{ color: "#10b981" }}>vs 4-6 hrs manual</div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Cost Savings</div>
          <div className="text-3xl font-bold" style={{ color: "#f59e0b" }}>{costSavings}</div>
          <div className="text-xs text-slate-500 mt-1">per onboarding</div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Process Efficiency</div>
          <div className="text-3xl font-bold" style={{ color: "#8b5cf6" }}>{efficiency}%</div>
          <div className="w-full h-2 bg-slate-700 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full transition-all duration-1000 ease-in-out"
              style={{ 
                width: `${efficiency}%`,
                background: "linear-gradient(90deg, #10b981, #f59e0b)"
              }}
            />
          </div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Systems Integrated</div>
          <div className="text-3xl font-bold" style={{ color: "#6366f1" }}>
            {systemsComplete}/{systems.length}
          </div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Compliance Status</div>
          <div className="text-2xl font-bold" style={{ color: "#10b981" }}>✓ Tracked</div>
        </div>
      </div>
    </Card>
  )
}

