import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { OnboardingProvider } from "@/lib/store"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MSP Onboarding Platform",
  description: "Professional customer onboarding simulation for managed service providers",
  generator: "v0.app",
  openGraph: {
    title: "MSP Onboarding Platform",
    description: "Streamline customer provisioning across all systems",
    type: "website",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' fontSize='75' fill='%233b82f6'>⚙</text></svg>"
        />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className={`font-sans antialiased dark`}>
        <OnboardingProvider>{children}</OnboardingProvider>
      </body>
    </html>
  )
}
