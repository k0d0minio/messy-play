"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">{"Messy Play Magic ✨"}</h1>
            </div>
          </div>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#activities" className="text-foreground hover:text-primary transition-colors font-medium">
                Activities
              </a>
              <a href="#age-groups" className="text-foreground hover:text-primary transition-colors font-medium">
                Age Groups
              </a>
              <a href="#resources" className="text-foreground hover:text-primary transition-colors font-medium">
                Resources
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </a>
              <Button variant="default" className="ml-4">
                Get Started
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
              <a href="#activities" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Activities
              </a>
              <a href="#age-groups" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Age Groups
              </a>
              <a href="#resources" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Resources
              </a>
              <a href="#about" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                About
              </a>
              <div className="px-3 py-2">
                <Button variant="default" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
