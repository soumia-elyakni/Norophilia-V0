"use client"

import { useAuth } from "@/contexts/AuthContext"
import LandingPage from "@/components/pages/LandingPage"
import Dashboard from "@/components/pages/Dashboard"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

export default function Home() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-dark"></div>
      </div>
    )
  }

  return (

    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{user ? <Dashboard /> : <LandingPage />}</main>
      <Footer />
    </div>
  )
}
