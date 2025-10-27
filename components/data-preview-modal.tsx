"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface DataPreviewModalProps {
  data: Record<string, string>
  fileName: string
  onConfirm: () => void
  onCancel: () => void
}

export function DataPreviewModal({ data, fileName, onConfirm, onCancel }: DataPreviewModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-title"
    >
      <Card
        className="w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(15, 23, 42, 0.98)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="preview-title" className="text-3xl font-bold text-white">
                Preview Customer Data
              </h2>
              <p className="text-sm text-slate-400 mt-1">File: {fileName}</p>
            </div>
            <Button
              onClick={onCancel}
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-white hover:bg-slate-700/50"
              aria-label="Close preview"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
                <div className="flex items-start gap-2 mb-2">
                  <svg className="w-4 h-4 mt-0.5 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <label className="text-sm font-semibold text-slate-300">{key}</label>
                </div>
                <p className="text-white wrap-break-word ml-6 text-sm">{value || <span className="text-slate-500 italic">Not provided</span>}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-slate-700 flex gap-3 justify-end bg-slate-900/50">
          <Button
            onClick={onCancel}
            variant="outline"
            className="border-slate-500 text-slate-300 hover:bg-slate-700/50 bg-transparent px-6"
            aria-label="Cancel and close preview"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6"
            aria-label="Confirm data and start onboarding"
          >
            Confirm & Start Onboarding
          </Button>
        </div>
      </Card>
    </div>
  )
}
