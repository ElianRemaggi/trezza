"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, Instagram } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-amber-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">T</span>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-gray-900 dark:text-white">Trezza</h1>
              <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">CUERO PREMIUM</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("nosotros")}
              className="text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors"
            >
              Contacto
            </button>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <a
              href="https://www.instagram.com/trezza_calzados/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
            >
              <Instagram size={20} />
            </a>

            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-amber-200 dark:border-gray-700 pt-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-left text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors py-2"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("productos")}
                className="text-left text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors py-2"
              >
                Productos
              </button>
              <button
                onClick={() => scrollToSection("nosotros")}
                className="text-left text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors py-2"
              >
                Nosotros
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-left text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 font-medium transition-colors py-2"
              >
                Contacto
              </button>
              <a
                href="https://www.instagram.com/trezza_calzados/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 transition-colors py-2"
              >
                <Instagram size={20} />
                <span>Instagram</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
