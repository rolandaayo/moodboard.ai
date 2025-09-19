"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"

export default function AppPage() {
  const [storyline, setStoryline] = React.useState("")
  const [aiStory, setAiStory] = React.useState<string | null>(null)

  const handleGenerate = () => {
    const sample =
      "A cinematic visual journey through Lagos — blending warm sunset palettes, bustling street textures, and modern minimalist interiors. Focus on handcrafted materials, tropical greens, and bold typographic overlays to narrate a story of creative energy and calm refinement."
    setAiStory(sample)
  }

  const images = [
    "/images/product-ui.jpeg",
    "/images/new-product-ui.jpeg",
    "/images/dashboard-preview.png",
    "/images/parallel-coding-agents.png",
    "/images/realtime-coding-previews.png",
    "/images/deployment-easy.png",
  ]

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
              <Link
                href="/app"
                className="px-3 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Create Moodboard
              </Link>
              <Link href="/app/saved" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                Saved Moodboards
              </Link>
              <Link href="/app/settings" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                Settings
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="rounded-xl border border-border bg-card p-4 md:p-6">
            <div className="flex flex-col gap-4">
              <div>
                <h1 className="text-xl md:text-2xl font-semibold">Create a Moodboard</h1>
                <p className="text-sm text-muted-foreground">Describe the storyline or concept and generate visuals.</p>
              </div>

              <div className="grid gap-3">
                <label htmlFor="story" className="text-sm font-medium">
                  Moodboard storyline or concept
                </label>
                <Textarea
                  id="story"
                  placeholder="e.g., Urban tropical atelier in Lagos with warm sunset tones, handcrafted textures, and minimalist typography"
                  value={storyline}
                  onChange={(e) => setStoryline(e.target.value)}
                  className="min-h-[120px]"
                />
                <div className="flex items-center gap-3">
                  <Input placeholder="Optional: keywords (e.g., Ikoyi, Balogun Market, terracotta)" />
                  <Button onClick={handleGenerate} className="shrink-0">
                    Generate Moodboard
                  </Button>
                </div>
              </div>

              <Separator className="my-2" />

              {/* AI Storyline Placeholder */}
              <section>
                <h2 className="text-lg font-semibold mb-2">AI-generated storyline</h2>
                <div className="rounded-lg border border-border bg-background/30 p-4 text-sm leading-6 text-muted-foreground">
                  {aiStory ?? "Your AI-generated storyline will appear here after generation."}
                </div>
              </section>

              {/* Image Grid Placeholder */}
              <section>
                <h2 className="text-lg font-semibold mb-3">Moodboard preview</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {images.map((src, idx) => (
                    <div key={src + idx} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
                      <Image src={src} alt="Moodboard preview" fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary">Export as PDF</Button>
              </div>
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


