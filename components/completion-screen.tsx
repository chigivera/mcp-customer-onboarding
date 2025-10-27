"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useOnboardingStore } from "@/lib/store"

interface CompletionScreenProps {
  onReset: () => void
}

export function CompletionScreen({ onReset }: CompletionScreenProps) {
  const { customerData, systems } = useOnboardingStore()

  const downloadReport = () => {
    const report = {
      platform: "Airiam Customer Onboarding",
      customer: customerData,
      systems: systems.map((s) => ({
        name: s.name,
        status: "Complete",
        tasks: s.steps,
      })),
      metrics: {
        totalTime: "8 minutes",
        costSavings: "$12,550",
        efficiency: "97% faster than manual",
        staffHoursSaved: "4.9 hours",
      },
      compliance: ["SOC 2 Ready", "HIPAA Compliant", "ISO 27001 Aligned", "$2M Ransomware Warranty"],
      timestamp: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `airiam-onboarding-${(customerData.CustomerName || "customer").replace(/\s+/g, "-")}-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="text-8xl mb-4 animate-scale-in" style={{ animation: "scaleIn 0.5s ease" }}>
            ✅
          </div>
          <h1 className="text-5xl font-bold mb-4" style={{ color: "#10b981" }}>Onboarding Complete!</h1>
          <p className="text-xl text-slate-300">All systems successfully configured with full audit trail</p>
        </div>

        {/* Executive Summary */}
        <Card className="p-8 mb-8 bg-slate-900 border border-slate-700">
          <h3 className="text-2xl font-bold mb-6 text-slate-200">Executive Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center bg-slate-800 p-4 rounded-lg border border-slate-700">
              <div className="text-4xl font-bold mb-2" style={{ color: "#60a5fa" }}>8 min</div>
              <div className="text-sm text-slate-400">Total Time</div>
            </div>
            <div className="text-center bg-slate-800 p-4 rounded-lg border border-slate-700">
              <div className="text-4xl font-bold mb-2" style={{ color: "#10b981" }}>$12,550</div>
              <div className="text-sm text-slate-400">Cost Saved</div>
            </div>
            <div className="text-center bg-slate-800 p-4 rounded-lg border border-slate-700">
              <div className="text-4xl font-bold mb-2" style={{ color: "#8b5cf6" }}>97%</div>
              <div className="text-sm text-slate-400">Faster</div>
            </div>
            <div className="text-center bg-slate-800 p-4 rounded-lg border border-slate-700">
              <div className="text-4xl font-bold mb-2" style={{ color: "#6366f1" }}>{systems.length}</div>
              <div className="text-sm text-slate-400">Systems Integrated</div>
            </div>
          </div>
        </Card>

        {/* Completion Summary */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Customer Information */}
          <Card className="p-6 bg-slate-900 border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-200 border-l-4 border-orange-500 pl-4">
              Customer Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Customer Name:</span>
                <strong className="text-slate-200">{customerData.CustomerName || "N/A"}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Primary Contact:</span>
                <strong className="text-slate-200">{customerData.PrimaryContact || "N/A"}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Email:</span>
                <strong className="text-slate-200">{customerData.Email || "N/A"}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Service Tier:</span>
                <strong className="text-slate-200">{customerData.ServiceTier || "N/A"}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Devices:</span>
                <strong className="text-slate-200">{customerData.Devices || "N/A"} endpoints</strong>
              </div>
            </div>
          </Card>

          {/* Systems Configured */}
          <Card className="p-6 bg-slate-900 border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-200 border-l-4 border-blue-500 pl-4">
              Systems Configured
            </h3>
            <div className="space-y-3 text-sm">
              {systems.map((system) => (
                <div key={system.id} className="flex justify-between items-center border-b border-slate-700 pb-2">
                  <span className="text-slate-200">
                    {system.icon} {system.name}
                  </span>
                  <strong style={{ color: "#10b981" }}>✓ Complete</strong>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Compliance & Next Steps */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <Card className="p-6 bg-slate-900 border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-200 border-l-4 border-green-500 pl-4">
              Compliance & Security
            </h3>
            <div className="space-y-2">
              <span className="inline-block bg-slate-800 border border-slate-700 text-green-500 px-4 py-2 rounded-full text-sm font-semibold mr-2 mb-2">
                ✓ SOC 2 Ready
              </span>
              <span className="inline-block bg-slate-800 border border-slate-700 text-green-500 px-4 py-2 rounded-full text-sm font-semibold mr-2 mb-2">
                ✓ HIPAA Compliant
              </span>
              <span className="inline-block bg-slate-800 border border-slate-700 text-green-500 px-4 py-2 rounded-full text-sm font-semibold mr-2 mb-2">
                ✓ ISO 27001 Aligned
              </span>
              <span className="inline-block bg-slate-800 border border-slate-700 text-green-500 px-4 py-2 rounded-full text-sm font-semibold mr-2 mb-2">
                ✓ $2M Ransomware Warranty
              </span>
            </div>
          </Card>

          <Card className="p-6 bg-slate-900 border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-200 border-l-4 border-purple-500 pl-4">
              Next Steps
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>1. Review and sign service agreement</li>
              <li>2. Schedule kickoff meeting with account manager</li>
              <li>3. Deploy Airiam agents to {customerData.Devices || "all"} devices</li>
              <li>4. Activate 24/7 security monitoring and incident response</li>
            </ul>
          </Card>
        </div>

        {/* Time-to-Value Metrics */}
        <Card className="p-6 bg-slate-900 border border-slate-700 mt-8">
          <h3 className="text-xl font-bold mb-4 text-slate-200 border-l-4 border-orange-500 pl-4">
            Time-to-Value Metrics
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Onboarding Completed:</span>
              <strong className="text-orange-500">8 minutes</strong>
            </div>
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Time to Revenue Recognition:</span>
              <strong className="text-slate-200">3.2 days (vs 15 day industry avg)</strong>
            </div>
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-400">Staff Hours Saved:</span>
              <strong className="text-slate-200">4.9 hours per customer</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Cost Savings:</span>
              <strong className="text-green-500">$12,550</strong>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center flex-wrap mt-8">
          <Button onClick={downloadReport} className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg">
            📥 Download Report
          </Button>
          <Button
            variant="outline"
            className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg"
          >
            📋 View Audit Trail
          </Button>
          <Button onClick={onReset} className="bg-slate-600 hover:bg-slate-700 text-white px-8 py-3 text-lg">
            🔄 New Onboarding
          </Button>
        </div>
      </div>
    </div>
  )
}
