import { Suspense } from 'react'
import Link from 'next/link'
import { 
  Car, 
  Zap, 
  Award, 
  Users, 
  ArrowRight, 
  Star,
  Play,
  Globe,
  TrendingUp
} from 'lucide-react'

// Componente de loading
function LoadingCard() {
  return (
    <div className="bg-gray-800/50 rounded-xl p-6 animate-pulse">
      <div className="bg-gray-700 h-48 rounded-lg mb-4"></div>
      <div className="bg-gray-700 h-6 rounded mb-2"></div>
      <div className="bg-gray-700 h-4 rounded w-3/4"></div>
    </div>
  )
}

// Dados mockados para demonstração (depois virão do banco)
const featuredCars = [
  {
    id: 1,
    slug: 'toyota-ae86-trueno',
    name: 'Toyota AE86 Trueno',
    year: 1986,
    category: 'JDM Legend',
    image: '/images/ae86-preview.jpg',
    description: 'Ícone da cultura drift mundial',
    stats: { power: '130 HP', weight: '970 kg', drivetrain: 'FR' }
  },
  {
    id: 2,
    slug: 'nissan-skyline-gtr-r34',
    name: 'Nissan Skyline GT-R R34',
    year: 1999,
    category: 'JDM Legend',
    image: '/images/r34-preview.jpg',
    description: 'O lendário Godzilla das ruas',
    stats: { power: '276 HP', weight: '1560 kg', drivetrain: 'AWD' }
  },
  {
    id: 3,
    slug: 'mclaren-f1',
    name: 'McLaren F1',
    year: 1992,
    category: 'Supercar',
    image: '/images/f1-preview.jpg',
    description: 'O supercar definitivo dos anos 90',
    stats: { power: '627 HP', weight: '1138 kg', drivetrain: 'RWD' }
  }
]

const stats = [
  { icon: Car, label: 'Carros no Museu', value: '150+' },
  { icon: Globe, label: 'Países Representados', value: '25' },
  { icon: Award, label: 'Modelos 3D', value: '50+' },
  { icon: Users, label: 'Visualizações', value: '10K+' }
]

const categories = [
  { 
    name: 'JDM Legends', 
    icon: '🏎️', 
    count: 45, 
    description: 'Ícones japoneses que marcaram época',
    color: 'from-red-500 to-orange-500'
  },
  { 
    name: 'Supercars', 
    icon: '⚡', 
    count: 32, 
    description: 'Os mais rápidos e exclusivos',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    name: 'Clássicos', 
    icon: '🏆', 
    count: 28, 
    description: 'Lendas atemporais do automobilismo',
    color: 'from-yellow-500 to-red-500'
  },
  { 
    name: 'Muscle Cars', 
    icon: '💪', 
    count: 21, 
    description: 'Força bruta americana',
    color: 'from-blue-500 to-purple-500'
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background com gradiente animado */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-black"></div>
        
        {/* Elementos decorativos */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-32 right-32 w-48 h-48 bg-purple-500 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className="gradient-text">CarSpec</span>
              <br />
              <span className="text-white">Museum</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Explore os carros mais icônicos do mundo com{' '}
              <span className="text-blue-400 font-semibold">modelos 3D interativos</span>,{' '}
              especificações detalhadas e histórias fascinantes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link 
                href="/models"
                className="group flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
              >
                <Car size={24} />
                Explorar Carros
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button className="group flex items-center gap-3 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/50 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 border border-gray-700 hover:border-gray-600">
                <Play size={20} />
                Ver Demo 3D
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-lg p-4 animate-fadeInUp"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <stat.icon className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Carros em <span className="gradient-text">Destaque</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Conheça alguns dos modelos mais icônicos da nossa coleção
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Suspense fallback={
              <>
                <LoadingCard />
                <LoadingCard />
                <LoadingCard />
              </>
            }>
              {featuredCars.map((car, index) => (
                <Link 
                  key={car.id}
                  href={`/cars/${car.slug}`}
                  className="group block animate-fadeInUp"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10">
                    {/* Imagem do carro (placeholder) */}
                    <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
                      <Car className="h-16 w-16 text-gray-400" />
                      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-sm text-white">
                        {car.year}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-blue-400 font-semibold bg-blue-400/10 px-2 py-1 rounded">
                          {car.category}
                        </span>
                        <Star className="h-4 w-4 text-yellow-400" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {car.name}
                      </h3>
                      
                      <p className="text-gray-400 text-sm mb-4">
                        {car.description}
                      </p>

                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{car.stats.power}</span>
                        <span>{car.stats.weight}</span>
                        <span>{car.stats.drivetrain}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </Suspense>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/models"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Ver Todos os Carros
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Explore por <span className="gradient-text">Categoria</span>
            </h2>
            <p className="text-xl text-gray-400">
              Diferentes eras e estilos do automobilismo mundial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                href={`/models?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="group block animate-fadeInUp"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/50 transition-all duration-300 transform hover:scale-105">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-2xl mb-4 mx-auto`}>
                    {category.icon}
                  </div>
                  
                  <h3 className="text-lg font-bold text-white text-center mb-2 group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-sm text-gray-400 text-center mb-4">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center justify-center gap-2 text-blue-400">
                    <span className="text-2xl font-bold">{category.count}</span>
                    <span className="text-sm">modelos</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para Explorar?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Mergulhe no mundo fascinante dos automóveis com nossa experiência 3D única
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/models"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <Zap size={20} />
              Começar Agora
            </Link>
            
            <Link 
              href="/collections"
              className="inline-flex items-center gap-3 bg-transparent border-2 border-gray-600 hover:border-blue-500 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300"
            >
              <TrendingUp size={20} />
              Ver Coleções
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}