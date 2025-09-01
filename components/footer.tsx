import { Car, Github, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  CarSpec Museum
                </h3>
                <p className="text-sm text-gray-400">Inspired by Gran Turismo</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Explore a coleção mais completa de carros icônicos com modelos 3D interativos, 
              especificações detalhadas e histórias fascinantes da indústria automobilística.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/models" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Modelos
                </a>
              </li>
              <li>
                <a href="/collections" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Coleções
                </a>
              </li>
              <li>
                <a href="/admin" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Admin
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categorias</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/models?category=sports" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Carros Esportivos
                </a>
              </li>
              <li>
                <a href="/models?category=classic" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Clássicos
                </a>
              </li>
              <li>
                <a href="/models?category=supercar" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Supercars
                </a>
              </li>
              <li>
                <a href="/models?category=jdm" className="text-gray-400 hover:text-blue-400 transition-colors">
                  JDM Legends
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            Feito com <Heart size={16} className="text-red-500" /> por DevTeam
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={20} />
            </a>
            <p className="text-sm text-gray-500">
              © 2024 CarSpec Museum. Inspirado em Gran Turismo.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}