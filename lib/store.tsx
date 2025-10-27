"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export type SystemStatus = "pending" | "running" | "complete" | "error"

export interface SystemCard {
  id: string
  name: string
  icon: string
  status: SystemStatus
  progress: number
  estimatedTime: string
  steps: string[]
  currentStep: number
}

export interface OnboardingState {
  currentStep: number
  systems: SystemCard[]
  customerData: Record<string, string>
  activityLog: string[]
  isOnboarding: boolean
  errorSimulationEnabled: boolean
  successRate: number
  presentationMode: boolean
  isFullscreen: boolean
  showPresenterNotes: boolean
  showActivityLog: boolean
  autoAdvanceEnabled: boolean
  autoAdvanceDelay: number

  setCustomerData: (data: Record<string, string>) => void
  startOnboarding: () => void
  updateSystemStatus: (systemId: string, status: SystemStatus, progress: number) => void
  addActivityLog: (message: string) => void
  resetOnboarding: () => void
  completeOnboarding: () => void
  toggleErrorSimulation: () => void
  retrySystem: (systemId: string) => void
  togglePresentationMode: () => void
  toggleFullscreen: () => void
  togglePresenterNotes: () => void
  toggleActivityLog: () => void
  toggleAutoAdvance: () => void
  setAutoAdvanceDelay: (delay: number) => void
}

const initialSystems: SystemCard[] = [
  {
    id: "autotask",
    name: "Autotask PSA",
    icon: "📊",
    status: "pending",
    progress: 0,
    estimatedTime: "2-3 min",
    steps: [
      "Creating customer record",
      "Setting up onboarding project",
      "Configuring service contracts",
      "Setting up billing schedules",
    ],
    currentStep: 0,
  },
  {
    id: "ncentral",
    name: "N-able N-central",
    icon: "🖥️",
    status: "pending",
    progress: 0,
    estimatedTime: "2-3 min",
    steps: [
      "Creating organization setup",
      "Deploying monitoring agents",
      "Configuring alert policies",
      "Setting up automated maintenance",
    ],
    currentStep: 0,
  },
  {
    id: "sentinelone",
    name: "SentinelOne EDR",
    icon: "🛡️",
    status: "pending",
    progress: 0,
    estimatedTime: "3-4 min",
    steps: [
      "Creating security policies",
      "Registering endpoints",
      "Enabling threat detection",
      "Configuring automated responses",
    ],
    currentStep: 0,
  },
  {
    id: "netsuite",
    name: "Oracle NetSuite",
    icon: "💰",
    status: "pending",
    progress: 0,
    estimatedTime: "2-3 min",
    steps: [
      "Creating customer account",
      "Setting up payment terms",
      "Generating initial invoice",
      "Configuring recurring billing",
    ],
    currentStep: 0,
  },
]

const OnboardingContext = createContext<OnboardingState | undefined>(undefined)

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [systems, setSystems] = useState(initialSystems)
  const [customerData, setCustomerDataState] = useState<Record<string, string>>({})
  const [activityLog, setActivityLog] = useState<string[]>([])
  const [isOnboarding, setIsOnboarding] = useState(false)
  const [errorSimulationEnabled, setErrorSimulationEnabled] = useState(false)
  const [successRate, setSuccessRate] = useState(0)
  const [presentationMode, setPresentationMode] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showPresenterNotes, setShowPresenterNotes] = useState(false)
  const [showActivityLog, setShowActivityLog] = useState(true)
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useState(false)
  const [autoAdvanceDelay, setAutoAdvanceDelayState] = useState(5)

  const setCustomerData = useCallback((data: Record<string, string>) => {
    setCustomerDataState(data)
  }, [])

  const startOnboarding = useCallback(() => {
    setIsOnboarding(true)
    setCurrentStep(1)
  }, [])

  const updateSystemStatus = useCallback((systemId: string, status: SystemStatus, progress: number) => {
    setSystems((prevSystems) =>
      prevSystems.map((sys) =>
        sys.id === systemId
          ? {
              ...sys,
              status,
              progress,
              currentStep: Math.min(sys.steps.length, Math.ceil((progress / 100) * sys.steps.length)),
            }
          : sys,
      ),
    )
  }, [])

  const addActivityLog = useCallback((message: string) => {
    setActivityLog((prevLog) => [`${new Date().toLocaleTimeString()}: ${message}`, ...prevLog])
  }, [])

  const resetOnboarding = useCallback(() => {
    setCurrentStep(0)
    setSystems(initialSystems)
    setCustomerDataState({})
    setActivityLog([])
    setIsOnboarding(false)
  }, [])

  const completeOnboarding = useCallback(() => {
    setCurrentStep(4)
    setIsOnboarding(false)
  }, [])

  const toggleErrorSimulation = useCallback(() => {
    setErrorSimulationEnabled((prev) => !prev)
  }, [])

  const retrySystem = useCallback((systemId: string) => {
    setSystems((prevSystems) =>
      prevSystems.map((sys) =>
        sys.id === systemId
          ? {
              ...sys,
              status: "running",
              progress: 0,
              currentStep: 0,
            }
          : sys,
      ),
    )
  }, [])

  const togglePresentationMode = useCallback(() => {
    setPresentationMode((prev) => !prev)
  }, [])

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev)
  }, [])

  const togglePresenterNotes = useCallback(() => {
    setShowPresenterNotes((prev) => !prev)
  }, [])

  const toggleActivityLog = useCallback(() => {
    setShowActivityLog((prev) => !prev)
  }, [])

  const toggleAutoAdvance = useCallback(() => {
    setAutoAdvanceEnabled((prev) => !prev)
  }, [])

  const setAutoAdvanceDelay = useCallback((delay: number) => {
    setAutoAdvanceDelayState(delay)
  }, [])

  const value: OnboardingState = {
    currentStep,
    systems,
    customerData,
    activityLog,
    isOnboarding,
    errorSimulationEnabled,
    successRate,
    presentationMode,
    isFullscreen,
    showPresenterNotes,
    showActivityLog,
    autoAdvanceEnabled,
    autoAdvanceDelay,
    setCustomerData,
    startOnboarding,
    updateSystemStatus,
    addActivityLog,
    resetOnboarding,
    completeOnboarding,
    toggleErrorSimulation,
    retrySystem,
    togglePresentationMode,
    toggleFullscreen,
    togglePresenterNotes,
    toggleActivityLog,
    toggleAutoAdvance,
    setAutoAdvanceDelay,
  }

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboardingStore(): OnboardingState {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error("useOnboardingStore must be used within OnboardingProvider")
  }
  return context
}
