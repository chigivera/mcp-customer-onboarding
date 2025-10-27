"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"
import { SystemCard } from "./system-card"
import { ActivityLog } from "./activity-log"
import { CompletionScreen } from "./completion-screen"
import { PresentationControls } from "./presentation-controls"
import { PresenterNotes } from "./presenter-notes"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { RealtimeMetrics } from "./realtime-metrics"

export function OnboardingDashboard() {
  const {
    systems,
    currentStep,
    isOnboarding,
    updateSystemStatus,
    addActivityLog,
    resetOnboarding,
    completeOnboarding,
    errorSimulationEnabled,
    toggleErrorSimulation,
    successRate,
    presentationMode,
    isFullscreen,
    showPresenterNotes,
    showActivityLog,
    autoAdvanceEnabled,
    autoAdvanceDelay,
    toggleFullscreen,
    togglePresenterNotes,
    toggleActivityLog,
  } = useOnboardingStore()
  const [isSimulating, setIsSimulating] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useKeyboardShortcuts({
    onSpace: () => setIsPaused(!isPaused),
    onReset: resetOnboarding,
    onExport: () => {
      const summary = {
        timestamp: new Date().toISOString(),
        systems: systems.map((s) => ({ name: s.name, status: s.status, progress: s.progress })),
      }
      const blob = new Blob([JSON.stringify(summary, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "onboarding-report.json"
      a.click()
      addActivityLog("Audit report downloaded")
    },
    onPresenterNotes: togglePresenterNotes,
    onActivityLog: toggleActivityLog,
    onFullscreen: toggleFullscreen,
  })

  useEffect(() => {
    if (!isOnboarding || isSimulating || isPaused) return

    setIsSimulating(true)
    let systemIndex = 0
    let completedSystems = 0

    const simulateSystem = async () => {
      if (systemIndex >= systems.length) {
        completeOnboarding()
        const rate = Math.round((completedSystems / systems.length) * 100)
        addActivityLog(`All systems processed! Success rate: ${rate}%`)
        setIsSimulating(false)
        return
      }

      const system = systems[systemIndex]

      const shouldFail = errorSimulationEnabled && Math.random() < 0.3

      addActivityLog(`Starting ${system.name} provisioning...`)
      updateSystemStatus(system.id, "running", 0)

      const interval = setInterval(() => {
        updateSystemStatus(system.id, "running", (prev) => {
          const current = systems.find((s) => s.id === system.id)?.progress || 0
          const newProgress = Math.min(current + Math.random() * 30, shouldFail ? 75 : 95)
          return newProgress
        })
      }, 800)

      const duration = shouldFail ? 2000 + Math.random() * 1000 : 3000 + Math.random() * 1000

      setTimeout(() => {
        clearInterval(interval)
        if (shouldFail) {
          updateSystemStatus(system.id, "error", 0)
          addActivityLog(`${system.name} provisioning failed - manual retry required`)
        } else {
          updateSystemStatus(system.id, "complete", 100)
          addActivityLog(`${system.name} provisioning complete`)
          completedSystems++
        }
        systemIndex++
        setTimeout(simulateSystem, autoAdvanceEnabled ? autoAdvanceDelay * 1000 : 1000)
      }, duration)
    }

    simulateSystem()
  }, [
    isOnboarding,
    isSimulating,
    isPaused,
    systems,
    updateSystemStatus,
    addActivityLog,
    completeOnboarding,
    errorSimulationEnabled,
    autoAdvanceEnabled,
    autoAdvanceDelay,
  ])

  if (currentStep === 4) {
    return <CompletionScreen onReset={resetOnboarding} />
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 ${
        isFullscreen ? "fixed inset-0 overflow-auto" : ""
      }`}
      role="main"
      aria-label="Onboarding dashboard"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Onboarding Dashboard</h1>
              <p className="text-slate-400">Real-time provisioning status</p>
            </div>
            <div className="text-right" aria-live="polite" aria-atomic="true">
              <div className="text-4xl font-bold text-blue-400">{currentStep}/4</div>
              <p className="text-slate-400">Systems Configured</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg w-fit flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={errorSimulationEnabled}
                onChange={toggleErrorSimulation}
                className="w-4 h-4 rounded"
                aria-label="Enable error simulation mode"
              />
              <span className="text-sm text-slate-300">Error Simulation Mode</span>
            </label>
            {errorSimulationEnabled && (
              <span className="text-xs text-yellow-400 bg-yellow-500/20 px-2 py-1 rounded" aria-live="polite">
                30% failure rate
              </span>
            )}
            {isPaused && (
              <span className="text-xs text-orange-400 bg-orange-500/20 px-2 py-1 rounded" aria-live="polite">
                Paused (Space to resume)
              </span>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Systems Grid */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              {systems.map((system, idx) => (
                <SystemCard key={system.id} system={system} index={idx} />
              ))}
            </div>
            <ActivityLog />
          </div>

          {/* Real-time Metrics Sidebar */}
          <div className="lg:col-span-1">
            <RealtimeMetrics />
          </div>
          
        </div>

        {/* Action Buttons */}
   
      </div>

      <PresentationControls />
      {presentationMode && showPresenterNotes && <PresenterNotes />}
    </div>
  )
}
