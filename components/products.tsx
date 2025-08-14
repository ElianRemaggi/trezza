import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Products() {
  const products = [
    {
      title: "Botas de Cuero",
      description:
        "Botas elegantes confeccionadas with cuero de primera calidad. Desde estilos urbanos hasta diseños sofisticados para toda ocasión.",
      image: "/products/botas.png",
      features: ["Cuero genuino", "Suela resistente", "Diseño de tendencia", "Comodidad superior"],
    },
    {
      title: "Carteras Premium",
      description:
        "Carteras y bolsos de cuero auténtico con acabados impecables. Funcionalidad y estilo en cada diseño de temporada.",
      image: "/products/botas-cartera1.png",
      features: ["Cuero seleccionado", "Herrajes de calidad", "Múltiples compartimentos", "Diseño funcional"],
    },
    {
      title: "Cinturones Sofisticados",
      description:
        "Cinturones de cuero trabajados con técnicas sofisticadas y hebillas de primera calidad. El complemento perfecto para tu estilo.",
      image: "/products/cinturon.jpg",
      features: ["Hecho a mano", "Cuero resistente", "Hebillas premium", "Variedad de estilos"],
    },
  ]

  const gallery = [
    { image: "/products/bota-cartera.png", alt: "Botas altas con cartera" },
    { image: "/products/botas1.png", alt: "Botas militares" },
    { image: "/products/botas-cartera2.png", alt: "Botas con ojales y cartera" },
    { image: "/products/botas-cartera3.png", alt: "Botas moteras con cartera" },
  ]

  return (
    <section id="productos" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-400"
          >
            Nuestra Colección
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
            Productos de Cuero Premium
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            ¡Preparate para vestirte con los zapatos más increíbles de la temporada! DescubrÍ nuestra alucinante
            colección llena de estilo y comodidad. Vení y elegí tus favoritos antes de que se agoten.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-amber-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3">{product.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{product.description}</p>

                <div className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4">Más de Nuestra Colección</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((item, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.alt}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
