"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import type { SystemCard as SystemCardType } from "@/lib/store"
import { useOnboardingStore } from "@/lib/store"

interface SystemCardProps {
  system: SystemCardType
  index?: number
}

const statusConfig = {
  pending: { label: "Pending", color: "bg-gray-500", textColor: "text-gray-700" },
  running: { label: "Running", color: "bg-blue-500", textColor: "text-blue-700" },
  complete: { label: "Complete", color: "bg-green-500", textColor: "text-green-700" },
  error: { label: "Error", color: "bg-red-500", textColor: "text-red-700" },
}

export function SystemCard({ system, index = 0 }: SystemCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { retrySystem, presentationMode } = useOnboardingStore()
  const config = statusConfig[system.status]

  return (
    <div
      className="transition-all duration-300"
      style={{
        animation: presentationMode ? `stagger-in 0.6s ease-out forwards` : "none",
        animationDelay: presentationMode ? `${index * 0.1}s` : "0s",
      }}
    >
      <Card
        className={`p-6 cursor-pointer transition-all duration-300 ${
          system.status === "error" ? "border-red-500/50" : ""
        } ${system.status === "running" && presentationMode ? "animate-pulse-glow" : ""}`}
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: system.status === "error" ? "rgba(239, 68, 68, 0.1)" : "rgba(255, 255, 255, 0.1)",
          border: system.status === "error" ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(255, 255, 255, 0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor =
            system.status === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(255, 255, 255, 0.15)"
          e.currentTarget.style.borderColor =
            system.status === "error" ? "rgba(239, 68, 68, 0.4)" : "rgba(255, 255, 255, 0.3)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor =
            system.status === "error" ? "rgba(239, 68, 68, 0.1)" : "rgba(255, 255, 255, 0.1)"
          e.currentTarget.style.borderColor =
            system.status === "error" ? "rgba(239, 68, 68, 0.3)" : "rgba(255, 255, 255, 0.2)"
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className={`text-5xl ${system.status === "error" ? "opacity-50" : ""}`}>{system.icon}</div>
            <div>
              <h3 className="text-xl font-bold text-white">{system.name}</h3>
              <p className="text-sm text-slate-400">{system.estimatedTime}</p>
            </div>
          </div>
          <Badge className={`${config.color} text-white`}>{config.label}</Badge>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-300">Progress</span>
              <span className="text-sm font-semibold text-white">{system.progress}%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                style={{
                  width: `${system.progress}%`,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              />
            </div>
          </div>

          {system.status === "complete" && (
            <div className="flex items-center gap-2 text-green-400 animate-slide-in-left">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm">Onboarding complete</span>
            </div>
          )}

          {system.status === "error" && (
            <div className="space-y-3 animate-slide-in-left">
              <div className="flex items-start gap-2 text-red-400">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm">Provisioning failed. Click retry to recover.</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  retrySystem(system.id)
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2 rounded transition-colors"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-slate-600 animate-slide-in-left">
            <div className="space-y-2">
              {system.steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`text-sm p-2 rounded transition-all duration-300 ${
                    idx < system.currentStep
                      ? "text-green-400 bg-green-500/10"
                      : idx === system.currentStep
                        ? "text-blue-400 bg-blue-500/10"
                        : "text-slate-500"
                  }`}
                  style={{
                    animation: idx === system.currentStep ? "pulse 2s infinite" : "none",
                  }}
                >
                  {idx < system.currentStep ? "✓" : idx === system.currentStep ? "→" : "○"} {step}
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
