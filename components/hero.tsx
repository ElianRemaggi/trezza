"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function Hero() {
  const scrollToProducts = () => {
    const element = document.getElementById("productos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center px-4 relative bg-[#f5f0e8] dark:bg-gray-900"
    >
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto space-y-12 animate-fade-in-up">
          <div className="space-y-8">
            <div className="flex justify-center">
              <img src="/trezza-logo.png" alt="Trezza" className="h-32 md:h-40 lg:h-48 w-auto object-contain" />
            </div>

            <div className="flex items-center justify-center space-x-2 text-amber-700 dark:text-amber-400">
              <Star className="w-5 h-5 fill-current" />
              <span className="text-sm font-medium uppercase tracking-wider">Cuero Premium</span>
              <Star className="w-5 h-5 fill-current" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 dark:text-white leading-tight">
              Elegancia y Distinción
              <span className="text-transparent bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text block">
                en Cada Detalle
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Descubre nuestra exclusiva colección de zapatos, carteras y cinturones elaborados con el mejor cuero.
              Calidad y tendencia que perdura en el tiempo.
            </p>
          </div>

          <div className="flex justify-center">
            <Button
              onClick={scrollToProducts}
              size="lg"
              className="bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 text-white px-12 py-4 text-lg font-medium group shadow-xl"
            >
              Ver Colección
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">100%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Cuero Genuino</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Premium</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Calidad Superior</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Único</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Diseño Exclusivo</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 left-8 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-10 blur-xl"></div>
      <div className="absolute bottom-1/4 right-8 w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-10 blur-xl"></div>
    </section>
  )
}
