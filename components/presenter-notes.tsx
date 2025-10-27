"use client"

import { Card } from "@/components/ui/card"

export function PresenterNotes() {
  const notes = [
    "Welcome to the MSP Onboarding Platform demonstration",
    "This platform automates customer provisioning across 4 key systems",
    "Watch as each system provisions in real-time with progress tracking",
    "Error simulation mode can demonstrate recovery workflows",
    "All activities are logged for audit and compliance purposes",
    "Export reports for customer documentation and records",
  ]

  return (
    <Card
      className="fixed bottom-4 left-4 w-80 max-h-48 overflow-y-auto z-40"
      style={{
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        border: "1px solid rgba(59, 130, 246, 0.3)",
      }}
    >
      <div className="p-4">
        <h3 className="text-sm font-bold text-blue-400 mb-3">Presenter Notes</h3>
        <ul className="space-y-2">
          {notes.map((note, idx) => (
            <li key={idx} className="text-xs text-slate-300 leading-relaxed">
              <span className="text-blue-400 font-semibold">{idx + 1}.</span> {note}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
