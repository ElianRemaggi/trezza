import { Badge } from "@/components/ui/badge"
import { Award, Heart, Scissors, Users } from "lucide-react"

export function About() {
  const values = [
    {
      icon: Award,
      title: "Calidad Premium",
      description: "Seleccionamos únicamente los mejores cueros para garantizar productos de máxima calidad.",
    },
    {
      icon: Scissors,
      title: "Técnicas Sofisticadas",
      description: "Métodos de temporada y técnicas refinadas para crear piezas únicas y elegantes.",
    },
    {
      icon: Heart,
      title: "Siempre al Detalle",
      description: "Cada producto es revisado minuciosamente para asegurar la perfección en cada detalle.",
    },
    {
      icon: Users,
      title: "Atención Personalizada",
      description: "Brindamos un servicio personalizado para que encuentres exactamente lo que buscas.",
    },
  ]

  return (
    <section
      id="nosotros"
      className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div>
              <Badge
                variant="outline"
                className="mb-4 border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-400"
              >
                Nuestra Historia
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
                Tradición y Excelencia en Mar del Plata
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                Trezza nace con la pasión por el cuero genuino y las técnicas sofisticadas, estableciéndose como una
                nueva referencia de calidad y elegancia en Mar del Plata. Nuestra dedicación por crear productos
                excepcionales nos distingue desde el primer día.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Ubicados en el corazón de la ciudad, en Alvarado 1281, ofrecemos una experiencia única donde cada
                cliente encuentra piezas que reflejan su personalidad y estilo.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Image */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl leather-texture">
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Técnicas sofisticadas de cuero en Trezza"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-15 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
