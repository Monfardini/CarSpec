'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Car, 
  Star, 
  Heart, 
  Eye, 
  Calendar, 
  Zap, 
  Globe,
  Plus,
  Check
} from 'lucide-react'

interface CarCardProps {
  car: {
    id: string
    slug: string
    name: string
    brand: string
    year: number
    category: string
    country: string
    images: string[]
    performance: {
      power: string
      torque: string
    }
    drivetrain: {
      type: string
    }
    description?: string
    featured?: boolean
  }
  showAddToCollection?: boolean
  isInFavorites?: boolean
  onToggleFavorite?: (carId: string) => void
  onAddToCollection?: (carId: string) => void
}

export default function CarCard({ 
  car, 
  showAddToCollection = false,
  isInFavorites = false,
  onToggleFavorite,
  onAddToCollection
}: CarCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onToggleFavorite) {
      onToggleFavorite(car.id)
    }
  }

  const handleAddToCollection = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onAddToCollection) {
      onAddToCollection(car.id)
    }
  }

  const getCountryFlag = (country: string) => {
    const flags: { [key: string]: string } = {
      'Japan': '🇯🇵',
      'Germany': '🇩🇪',
      'Italy': '🇮🇹',
      'United Kingdom': '🇬🇧',
      'United States': '🇺🇸',
      'France': '🇫🇷',
      'Sweden': '🇸🇪',
      'South Korea': '🇰🇷',
      'Spain': '🇪🇸',
      'Netherlands': '🇳🇱',
    }
    return flags[country] || '🌍'
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'JDM Legend': 'from-red-500/20 to-orange-500/20 border-red-500/30 text-red-400',
      'Supercar': 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400',
      'Classic': 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30 text-yellow-400',
      'Muscle Car': 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-400',
      'Sports Car': 'from-green-500/20 to-teal-500/20 border-green-500/30 text-green-400',
      'Luxury': 'from-gray-500/20 to-slate-500/20 border-gray-500/30 text-gray-400',
    }
    return colors[category] || 'from-gray-500/20 to-slate-500/20 border-gray-500/30 text-gray-400'
  }

  return (
    <Link href={`/cars/${car.slug}`} className="group block">
      <div 
        className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Header com badges */}
        <div className="relative">
          {/* Imagem do carro */}
          <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative overflow-hidden">
            {car.images && car.images.length > 0 ? (
              <>
                <img
                  src={car.images[0]}
                  alt={car.name}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  } ${isHovered ? 'scale-110' : 'scale-100'}`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageLoaded(true)}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                    <div className="spinner w-8 h-8"></div>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
                <Car className="h-16 w-16 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </>
            )}

            {/* Overlay com gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            {/* Badges superiores */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              <div className="flex flex-col gap-2">
                {car.featured && (
                  <div className="flex items-center gap-1 bg-yellow-500/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-black">
                    <Star size={12} fill="currentColor" />
                    Destaque
                  </div>
                )}
                <div className={`bg-gradient-to-r ${getCategoryColor(car.category)} backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold border`}>
                  {car.category}
                </div>
              </div>

              {/* Ações */}
              <div className="flex flex-col gap-2">
                {onToggleFavorite && (
                  <button
                    onClick={handleFavoriteClick}
                    className={`p-2 backdrop-blur-sm rounded-lg transition-all duration-200 ${
                      isInFavorites
                        ? 'bg-red-500/90 text-white scale-110'
                        : 'bg-black/50 text-gray-300 hover:bg-red-500/50 hover:text-white'
                    }`}
                  >
                    <Heart size={16} fill={isInFavorites ? 'currentColor' : 'none'} />
                  </button>
                )}
                
                {showAddToCollection && onAddToCollection && (
                  <button
                    onClick={handleAddToCollection}
                    className="p-2 bg-black/50 backdrop-blur-sm rounded-lg text-gray-300 hover:bg-blue-500/50 hover:text-white transition-all duration-200"
                  >
                    <Plus size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Informações na parte inferior da imagem */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="flex items-center gap-2 text-white">
                <Calendar size={14} />
                <span className="text-sm font-semibold">{car.year}</span>
              </div>
              
              <div className="flex items-center gap-1 text-white">
                <span className="text-lg">{getCountryFlag(car.country)}</span>
                <Globe size={14} />
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo do card */}
        <div className="p-6">
          {/* Brand e modelo */}
          <div className="mb-3">
            <p className="text-sm text-blue-400 font-medium mb-1">{car.brand}</p>
            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
              {car.name}
            </h3>
          </div>

          {/* Descrição */}
          {car.description && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {car.description}
            </p>
          )}

          {/* Especificações principais */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div className="bg-gray-700/30 rounded-lg p-2">
              <Zap className="h-4 w-4 text-yellow-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Potência</p>
              <p className="text-sm font-semibold text-white">{car.performance.power}</p>
            </div>
            
            <div className="bg-gray-700/30 rounded-lg p-2">
              <Car className="h-4 w-4 text-green-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Torque</p>
              <p className="text-sm font-semibold text-white">{car.performance.torque}</p>
            </div>
            
            <div className="bg-gray-700/30 rounded-lg p-2">
              <Eye className="h-4 w-4 text-purple-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Tração</p>
              <p className="text-sm font-semibold text-white">{car.drivetrain.type}</p>
            </div>
          </div>

          {/* Call to action */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-400 group-hover:text-blue-300 transition-colors">
              <Eye size={16} />
              <span className="text-sm font-medium">Ver Detalhes</span>
            </div>
            
            <div className="flex items-center gap-1 text-gray-500">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs">3D Disponível</span>
            </div>
          </div>
        </div>

        {/* Indicador de hover */}
        <div className={`h-1 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
      </div>
    </Link>
  )
}