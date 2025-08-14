export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">T</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold">Trezza</h3>
                <p className="text-xs text-amber-400 font-medium">CUERO PREMIUM</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Nueva marca creando productos de cuero premium en Mar del Plata. Calidad sofisticada que perdura en el
              tiempo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Enlaces Rápidos</h4>
            <div className="space-y-2">
              <a href="#inicio" className="block text-gray-300 hover:text-amber-400 transition-colors">
                Inicio
              </a>
              <a href="#productos" className="block text-gray-300 hover:text-amber-400 transition-colors">
                Productos
              </a>
              <a href="#nosotros" className="block text-gray-300 hover:text-amber-400 transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="block text-gray-300 hover:text-amber-400 transition-colors">
                Contacto
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contacto</h4>
            <div className="space-y-2 text-gray-300">
              <p>Alvarado 1281</p>
              <p>Mar del Plata, Buenos Aires</p>
              <p>Argentina</p>
              <a
                href="https://www.instagram.com/trezza_calzados/"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-amber-400 transition-colors"
              >
                @trezza_calzados
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Trezza. Todos los derechos reservados. | Cuero premium en Mar del Plata
          </p>
        </div>
      </div>
    </footer>
  )
}
