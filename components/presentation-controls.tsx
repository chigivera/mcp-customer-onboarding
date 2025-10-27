"use client"

import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"

export function PresentationControls() {
  const {
    presentationMode,
    isFullscreen,
    showPresenterNotes,
    showActivityLog,
    autoAdvanceEnabled,
    autoAdvanceDelay,
    togglePresentationMode,
    toggleFullscreen,
    togglePresenterNotes,
    toggleActivityLog,
    toggleAutoAdvance,
    setAutoAdvanceDelay,
  } = useOnboardingStore()

  return (
    <div className="fixed top-4 right-4 z-40 flex gap-2 flex-wrap justify-end max-w-xs">
      <div
        className="bg-slate-900/90 border border-slate-700 rounded-lg p-3 space-y-2"
        style={{
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="text-xs text-slate-400 font-semibold mb-2">Presentation Mode</div>

        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={togglePresentationMode}
            size="sm"
            className={`text-xs ${presentationMode ? "bg-purple-600 hover:bg-purple-700" : "bg-slate-700 hover:bg-slate-600"}`}
            title="P - Toggle Presentation Mode"
          >
            {presentationMode ? "Exit" : "Enter"} Presentation
          </Button>

          <Button
            onClick={toggleFullscreen}
            size="sm"
            variant="outline"
            className="text-xs border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
            title="F - Toggle Fullscreen"
          >
            {isFullscreen ? "Exit" : "Enter"} Fullscreen
          </Button>
        </div>

        {presentationMode && (
          <div className="space-y-2 pt-2 border-t border-slate-700">
            <div className="flex gap-2">
              <Button
                onClick={togglePresenterNotes}
                size="sm"
                variant="outline"
                className={`text-xs flex-1 ${
                  showPresenterNotes
                    ? "border-blue-500 text-blue-400 bg-blue-500/10"
                    : "border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
                }`}
                title="N - Toggle Presenter Notes"
              >
                Notes {showPresenterNotes ? "On" : "Off"}
              </Button>

              <Button
                onClick={toggleActivityLog}
                size="sm"
                variant="outline"
                className={`text-xs flex-1 ${
                  showActivityLog
                    ? "border-blue-500 text-blue-400 bg-blue-500/10"
                    : "border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
                }`}
                title="L - Toggle Activity Log"
              >
                Log {showActivityLog ? "On" : "Off"}
              </Button>
            </div>

            <div className="flex gap-2 items-center">
              <label className="text-xs text-slate-400 flex items-center gap-2 flex-1">
                <input
                  type="checkbox"
                  checked={autoAdvanceEnabled}
                  onChange={toggleAutoAdvance}
                  className="w-3 h-3 rounded"
                />
                Auto-advance
              </label>
              {autoAdvanceEnabled && (
                <select
                  value={autoAdvanceDelay}
                  onChange={(e) => setAutoAdvanceDelay(Number(e.target.value))}
                  className="text-xs bg-slate-800 border border-slate-600 rounded px-2 py-1 text-slate-300"
                >
                  <option value={3}>3s</option>
                  <option value={5}>5s</option>
                  <option value={10}>10s</option>
                </select>
              )}
            </div>

            <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-700">
              <div>Space - Start/Pause</div>
              <div>R - Reset</div>
              <div>E - Export</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
