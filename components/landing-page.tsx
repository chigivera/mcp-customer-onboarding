"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useOnboardingStore } from "@/lib/store"
import { DataPreviewModal } from "./data-preview-modal"
import { ROIMetrics } from "./roi-metrics"

const CUSTOMER_FIELDS = [
  "CustomerName",
  "PrimaryContact",
  "Email",
  "ServiceTier",
  "Devices",
  "Locations",
  "ContactList",
  "ServerInfo",
  "NetworkDetails",
  "WorkstationCount",
]

const REQUIRED_FIELDS = ["CustomerName", "Email", "ServiceTier"]

export function LandingPage() {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const [showPreview, setShowPreview] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { setCustomerData, startOnboarding, addActivityLog } = useOnboardingStore()

  const validateData = (data: Record<string, string>): boolean => {
    const errors: Record<string, string> = {}

    REQUIRED_FIELDS.forEach((field) => {
      if (!data[field] || data[field].trim() === "") {
        errors[field] = "This field is required"
      }
    })

    if (data.Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email)) {
      errors.Email = "Invalid email format"
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    setFileError(null)

    if (!file.name.endsWith(".json") && !file.name.endsWith(".csv")) {
      setFileError("Invalid file format. Please upload a CSV or JSON file.")
      setUploadedFile(null)
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        let data: Record<string, string> = {}

        if (file.name.endsWith(".json")) {
          const parsed = JSON.parse(content)
          if (typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error("JSON must be an object")
          }
          data = parsed
        } else if (file.name.endsWith(".csv")) {
          const lines = content.split("\n").filter((line) => line.trim())
          if (lines.length < 2) {
            throw new Error("CSV must have headers and at least one data row")
          }
          const headers = lines[0].split(",").map((h) => h.trim())
          const values = lines[1].split(",")
          headers.forEach((header, i) => {
            data[header] = values[i]?.trim() || ""
          })
        }

        if (validateData(data)) {
          setFormData(data)
          setUploadedFile(file.name)
          addActivityLog(`Loaded customer data from ${file.name}`)
          setShowPreview(true)
        } else {
          setFileError("Uploaded file is missing required fields")
          setUploadedFile(null)
        }
      } catch (error) {
        setFileError(`Error parsing file: ${error instanceof Error ? error.message : "Unknown error"}`)
        setUploadedFile(null)
      }
    }
    reader.readAsText(file)
  }

  const downloadTemplate = (format: "csv" | "json") => {
    let content: string
    let filename: string

    if (format === "csv") {
      const headers = CUSTOMER_FIELDS.join(",")
      const sampleData = [
        "Acme Corp",
        "John Doe",
        "john@acme.com",
        "Enterprise",
        "150",
        "5",
        "john@acme.com,jane@acme.com",
        "2x Dell PowerEdge R750",
        "10.0.0.0/24",
        "100",
      ].join(",")
      content = `${headers}\n${sampleData}`
      filename = "customer-template.csv"
    } else {
      const template = {
        CustomerName: "Acme Corp",
        PrimaryContact: "John Doe",
        Email: "john@acme.com",
        ServiceTier: "Enterprise",
        Devices: "150",
        Locations: "5",
        ContactList: "john@acme.com,jane@acme.com",
        ServerInfo: "2x Dell PowerEdge R750",
        NetworkDetails: "10.0.0.0/24",
        WorkstationCount: "100",
      }
      content = JSON.stringify(template, null, 2)
      filename = "customer-template.json"
    }

    const blob = new Blob([content], { type: format === "csv" ? "text/csv" : "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    addActivityLog(`Downloaded ${format.toUpperCase()} template`)
  }

  const handleStartOnboarding = () => {
    if (validateData(formData)) {
      setShowPreview(true)
    }
  }

  const handleConfirmPreview = () => {
    setCustomerData(formData)
    addActivityLog(`Starting onboarding for ${formData.CustomerName || "New Customer"}`)
    startOnboarding()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-6">
            <div className="text-6xl font-bold mb-2" style={{ color: '#FF6B35', textShadow: '2px 2px 4px rgba(0,0,0,0.5)', letterSpacing: '2px' }}>
              AIRIAM
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">Customer Onboarding Platform</h1>
          <p className="text-lg text-slate-300">Automated Multi-System Provisioning & Cyber Resilience Integration</p>
        </div>

        {/* ROI Metrics Dashboard */}
        <ROIMetrics />

        {/* Main Content Grid */}
        <div className="grid gap-8">
          {/* File Upload Section */}
          <Card
            className="p-8 flex flex-col justify-between"
            style={{
              backdropFilter: "blur(12px)",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Upload Customer Data</h2>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json"
                onChange={handleFileInputChange}
                className="hidden"
                aria-label="Upload customer data file"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                  dragActive ? "border-blue-400 bg-blue-500/10" : "border-slate-500 hover:border-slate-400"
                }`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    fileInputRef.current?.click()
                  }
                }}
                aria-label="Drag and drop file upload area"
              >
                {uploadedFile ? (
                  <>
                    <svg
                      className="w-12 h-12 mx-auto mb-4 text-green-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <p className="text-green-400 font-semibold mb-2">{uploadedFile}</p>
                    <p className="text-sm text-slate-400">Click to change file</p>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-12 h-12 mx-auto mb-4 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                      />
                    </svg>
                    <p className="text-slate-300 mb-2">Drag and drop your CSV or JSON file</p>
                    <p className="text-sm text-slate-500">or click to browse</p>
                  </>
                )}
              </div>

              {fileError && (
                <p className="text-red-400 text-sm mt-4" role="alert">
                  {fileError}
                </p>
              )}

              <p className="text-xs text-slate-500 mt-4">Supported formats: .csv, .json</p>

              <div className="mt-6 space-y-2">
                <p className="text-sm text-slate-400 font-semibold">Download Template:</p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => downloadTemplate("csv")}
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent text-sm"
                    aria-label="Download CSV template"
                  >
                    CSV
                  </Button>
                  <Button
                    onClick={() => downloadTemplate("json")}
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent text-sm"
                    aria-label="Download JSON template"
                  >
                    JSON
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Manual Entry Section */}
          <Card
            className="p-8"
            style={{
              backdropFilter: "blur(12px)",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Manual Entry</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {CUSTOMER_FIELDS.map((field) => (
                <div key={field}>
                  <label htmlFor={field} className="text-sm text-slate-300 block mb-1">
                    {field}
                    {REQUIRED_FIELDS.includes(field) && (
                      <span className="text-red-400 ml-1" aria-label="required">
                        *
                      </span>
                    )}
                  </label>
                  <Input
                    id={field}
                    value={formData[field] || ""}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    placeholder={`Enter ${field}`}
                    className={`bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 ${
                      validationErrors[field] ? "border-red-500" : ""
                    }`}
                    aria-invalid={!!validationErrors[field]}
                    aria-describedby={validationErrors[field] ? `${field}-error` : undefined}
                  />
                  {validationErrors[field] && (
                    <p id={`${field}-error`} className="text-red-400 text-xs mt-1" role="alert">
                      {validationErrors[field]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <Button
            onClick={handleStartOnboarding}
            disabled={!formData.CustomerName}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Start onboarding process"
          >
            Start Onboarding
          </Button>
        </div>
      </div>

      {showPreview && (
        <DataPreviewModal
          data={formData}
          fileName={uploadedFile || "Manual Entry"}
          onConfirm={handleConfirmPreview}
          onCancel={() => setShowPreview(false)}
        />
      )}
    </div>
  )
}
