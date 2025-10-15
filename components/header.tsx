"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl font-bold text-primary cursor-pointer hover:text-primary/80 transition-colors">
                  {"Messy Play Magic ✨"}
                </h1>
              </Link>
            </div>
          </div>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </Link>
              <Link
                href="/birthday-parties"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Birthday Parties
              </Link>
              <a href="/#activities" className="text-foreground hover:text-primary transition-colors font-medium">
                Activities
              </a>
              <a href="/#age-groups" className="text-foreground hover:text-primary transition-colors font-medium">
                Age Groups
              </a>
              <a href="/#resources" className="text-foreground hover:text-primary transition-colors font-medium">
                Resources
              </a>
              <Button variant="default" className="ml-4" asChild>
                <a href="/#booking">Get Started</a>
              </Button>
            </div>
          </nav>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card rounded-lg mt-2">
              <Link href="/about" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link
                href="/birthday-parties"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
              >
                Birthday Parties
              </Link>
              <a href="/#activities" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Activities
              </a>
              <a href="/#age-groups" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Age Groups
              </a>
              <a href="/#resources" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Resources
              </a>
              <div className="px-3 py-2">
                <Button variant="default" className="w-full" asChild>
                  <a href="/#booking">Get Started</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
