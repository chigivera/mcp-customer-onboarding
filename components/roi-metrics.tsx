"use client"

import { Card } from "@/components/ui/card"

const metrics = [
  {
    label: "Avg Onboarding Time",
    value: "8 min",
    comparison: "↓ 97% vs Manual",
    status: "success",
  },
  {
    label: "Cost Per Onboarding",
    value: "$2,450",
    comparison: "↓ $12,550 saved",
    status: "success",
  },
  {
    label: "Success Rate",
    value: "99.8%",
    comparison: "↑ 23% vs Manual",
    status: "success",
  },
  {
    label: "Time to Revenue",
    value: "3.2 days",
    comparison: "↓ 11.8 days faster",
    status: "success",
  },
  {
    label: "Audit Compliance",
    value: "24/7",
    comparison: "✓ Always Ready",
    status: "success",
  },
]

export function ROIMetrics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "#10b981" // green-500
      case "warning":
        return "#f59e0b" // amber-500
      case "error":
        return "#ef4444" // red-500
      default:
        return "#6b7280" // gray-500
    }
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <Card
          key={index}
          className="p-6 bg-slate-900 border border-slate-700 text-center hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
        >
          <div
            className="text-3xl font-bold mb-2"
            style={{ color: getStatusColor(metric.status) }}
          >
            {metric.value}
          </div>
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">{metric.label}</div>
          <div
            className="text-xs font-semibold mt-1"
            style={{ color: getStatusColor("success") }}
          >
            {metric.comparison}
          </div>
        </Card>
      ))}
    </div>
  )
}

