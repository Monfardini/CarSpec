import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import slugify from 'slugify'

// Utility para combinar classes CSS
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Gerar slug para URLs
export function generateSlug(text: string): string {
  return slugify(text, {
    lower: true,
    strict: true,
    locale: 'en'
  })
}

// Formatar números
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pt-BR').format(num)
}

// Formatar datas
export function formatDate(date: Date | string, locale: string = 'pt-BR'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(dateObj)
}

// Validar URLs
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Truncar texto
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

// Converter HP para diferentes unidades
export function convertPower(hp: number, unit: 'kw' | 'ps' | 'hp'): number {
  switch (unit) {
    case 'kw':
      return Math.round(hp * 0.7457)
    case 'ps':
      return Math.round(hp * 1.0139)
    case 'hp':
    default:
      return hp
  }
}

// Converter torque para diferentes unidades
export function convertTorque(lbft: number, unit: 'nm' | 'kgfm' | 'lbft'): number {
  switch (unit) {
    case 'nm':
      return Math.round(lbft * 1.3558)
    case 'kgfm':
      return Math.round(lbft * 0.1383)
    case 'lbft':
    default:
      return lbft
  }
}

// Obter bandeira do país
export function getCountryFlag(country: string): string {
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
    'Brazil': '🇧🇷',
    'Australia': '🇦🇺',
    'Canada': '🇨🇦',
    'Switzerland': '🇨🇭',
    'Austria': '🇦🇹',
    'Belgium': '🇧🇪',
    'Czech Republic': '🇨🇿',
    'Denmark': '🇩🇰',
    'Norway': '🇳🇴',
    'Finland': '🇫🇮'
  }
  return flags[country] || '🌍'
}

// Obter cor da categoria
export function getCategoryColor(category: string): {
  gradient: string
  border: string
  text: string
} {
  const colors: { [key: string]: { gradient: string; border: string; text: string } } = {
    'JDM Legend': {
      gradient: 'from-red-500/20 to-orange-500/20',
      border: 'border-red-500/30',
      text: 'text-red-400'
    },
    'Supercar': {
      gradient: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-500/30',
      text: 'text-purple-400'
    },
    'Classic': {
      gradient: 'from-yellow-500/20 to-orange-500/20',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400'
    },
    'Muscle Car': {
      gradient: 'from-blue-500/20 to-indigo-500/20',
      border: 'border-blue-500/30',
      text: 'text-blue-400'
    },
    'Sports Car': {
      gradient: 'from-green-500/20 to-teal-500/20',
      border: 'border-green-500/30',
      text: 'text-green-400'
    },
    'Luxury': {
      gradient: 'from-gray-500/20 to-slate-500/20',
      border: 'border-gray-500/30',
      text: 'text-gray-400'
    }
  }
  
  return colors[category] || {
    gradient: 'from-gray-500/20 to-slate-500/20',
    border: 'border-gray-500/30',
    text: 'text-gray-400'
  }
}

// Obter ícone da categoria
export function getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    'JDM Legend': '🏎️',
    'Supercar': '⚡',
    'Classic': '🏆',
    'Muscle Car': '💪',
    'Sports Car': '🏁',
    'Luxury': '✨',
    'SUV': '🚙',
    'Sedan': '🚗',
    'Hatchback': '🚙',
    'Convertible': '🏖️',
    'Wagon': '🚐',
    'Coupe': '🎯'
  }
  return icons[category] || '🚗'
}

// Calcular score de performance
export function calculatePerformanceScore(specs: {
  power: number
  torque: number
  weight: number
  topSpeed?: number
  acceleration?: number
}): number {
  const { power, torque, weight, topSpeed = 0, acceleration = 0 } = specs
  
  // Power to weight ratio (mais importante)
  const powerToWeight = power / (weight / 1000) // HP per ton
  
  // Normalize acceleration (lower is better, so invert)
  const accelScore = acceleration > 0 ? (20 - Math.min(acceleration, 20)) * 5 : 0
  
  // Speed score
  const speedScore = Math.min(topSpeed, 400) / 4
  
  // Combined score (0-100)
  const score = Math.min(
    (powerToWeight * 0.4) + 
    (accelScore * 0.3) + 
    (speedScore * 0.2) + 
    (Math.min(torque, 1000) / 10 * 0.1),
    100
  )
  
  return Math.round(score)
}

// Validar dados do carro
export interface CarValidationError {
  field: string
  message: string
}

export function validateCarData(data: any): CarValidationError[] {
  const errors: CarValidationError[] = []
  
  if (!data.name || data.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'Nome é obrigatório' })
  }
  
  if (!data.brand || data.brand.trim().length === 0) {
    errors.push({ field: 'brand', message: 'Marca é obrigatória' })
  }
  
  if (!data.year || data.year < 1885 || data.year > new Date().getFullYear() + 2) {
    errors.push({ field: 'year', message: 'Ano inválido' })
  }
  
  if (!data.category || data.category.trim().length === 0) {
    errors.push({ field: 'category', message: 'Categoria é obrigatória' })
  }
  
  if (!data.country || data.country.trim().length === 0) {
    errors.push({ field: 'country', message: 'País é obrigatório' })
  }
  
  return errors
}

// Função para debounce (útil para busca)
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Função para throttle
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Gerar ID único
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

// Verificar se é dispositivo móvel
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
}

// Calcular tempo de leitura
export function calculateReadingTime(text: string): number {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

// Formatar tamanho de arquivo
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}