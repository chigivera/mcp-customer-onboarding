"use client"

import { useOnboardingStore } from "@/lib/store"
import { LandingPage } from "@/components/landing-page"
import { OnboardingDashboard } from "@/components/onboarding-dashboard"

export default function Home() {
  const { currentStep } = useOnboardingStore()

  return currentStep === 0 ? <LandingPage /> : <OnboardingDashboard />
}
