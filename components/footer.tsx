"use client"

import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">{"Messy Play Magic ✨"}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {
                "Expert-designed messy play activities that support child development through safe, creative, and educational experiences."
              }
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{"Activities"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/activities/6-12-months" className="hover:text-primary transition-colors">
                  {"6-12 Months"}
                </a>
              </li>
              <li>
                <a href="/activities/12-24-months" className="hover:text-primary transition-colors">
                  {"12-24 Months"}
                </a>
              </li>
              <li>
                <a href="/activities/2-3-years" className="hover:text-primary transition-colors">
                  {"2-3 Years"}
                </a>
              </li>
              <li>
                <a href="/activities/3-5-years" className="hover:text-primary transition-colors">
                  {"3-5 Years"}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{"Resources"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/resources/safety-checklists" className="hover:text-primary transition-colors">
                  {"Safety Guides"}
                </a>
              </li>
              <li>
                <a href="/resources/activity-guides" className="hover:text-primary transition-colors">
                  {"Activity PDFs"}
                </a>
              </li>
              <li>
                <a href="/resources/video-tutorials" className="hover:text-primary transition-colors">
                  {"Video Tutorials"}
                </a>
              </li>
              <li>
                <a href="/resources/community" className="hover:text-primary transition-colors">
                  {"Parent Community"}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{"Support"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/about#contact" className="hover:text-primary transition-colors">
                  {"Contact Us"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" onClick={(e) => { e.preventDefault(); alert("FAQ page coming soon!"); }}>
                  {"FAQ"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" onClick={(e) => { e.preventDefault(); alert("Privacy policy coming soon!"); }}>
                  {"Privacy Policy"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" onClick={(e) => { e.preventDefault(); alert("Terms of service coming soon!"); }}>
                  {"Terms of Service"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            {"Made with "}
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            {" for little explorers and their families"}
          </p>
        </div>
      </div>
    </footer>
  )
}
