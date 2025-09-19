"use client"

import React from "react"
import Link from "next/link"

import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"

export default function SavedMoodboardsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6">
        <Header />

        <div className="mt-4 md:mt-8 grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] gap-6">
          {/* Sidebar */}
          <aside className="rounded-xl border border-border bg-card p-4 h-fit sticky top-4">
            <nav className="flex flex-col gap-1">
              <Link href="/app/dashboard" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                Dashboard
              </Link>
              <Link href="/app" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                Create Moodboard
              </Link>
              <Link
                href="/app/saved"
                className="px-3 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Saved Moodboards
              </Link>
              <Link href="/app/settings" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                Settings
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="rounded-xl border border-border bg-card p-4 md:p-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-xl md:text-2xl font-semibold">Saved Moodboards</h1>
              <p className="text-sm text-muted-foreground">Browse and manage your saved moodboards.</p>
            </div>
            <div className="mt-6 rounded-lg border border-border p-6 text-sm text-muted-foreground">
              Your saved moodboards will appear here.
            </div>
          </main>
        </div>

        <div className="mt-10">
          <FooterSection />
        </div>
      </div>
    </div>
  )
}


