import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Instagram } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-400"
          >
            Visitanos
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
            Encontranos en Mar del Plata
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Te esperamos en nuestra tienda para que puedas ver y sentir la calidad de nuestros productos de cuero
            premium.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="border-amber-200 dark:border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Dirección</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Alvarado 1281
                      <br />
                      Mar del Plata, Buenos Aires
                      <br />
                      Argentina
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 dark:border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Horarios</h3>
                    <div className="space-y-1 text-gray-600 dark:text-gray-300">
                      <p>Lunes a Viernes: 10:00 - 19:30</p>
                      <p>Sábados: 10:00 - 19:30</p>
                      <p>Domingos: Cerrado</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Seguinos en Redes</h3>
              <div className="flex space-x-4">
                <Button
                  asChild
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                >
                  <a
                    href="https://www.instagram.com/trezza_calzados/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>@trezza_calzados</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative">
            <Card className="border-amber-200 dark:border-gray-700 overflow-hidden h-full">
              <CardContent className="p-0 h-full min-h-[400px]">
                <div className="relative w-full h-full bg-gradient-to-br from-amber-100 to-orange-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                  <img
                    src="/placeholder.svg?height=400&width=600"
                    alt="Ubicación de Trezza en Mar del Plata"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Trezza</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Alvarado 1281</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
