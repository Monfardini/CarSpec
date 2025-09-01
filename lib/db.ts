import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Tipos para os dados JSON do schema
export interface EngineData {
  type: string
  displacement: string
  cylinders: number
  configuration: string
  aspiration?: string
  fuelSystem?: string
}

export interface PerformanceData {
  power: string
  torque: string
  topSpeed?: string
  acceleration?: string
  fuelEconomy?: string
}

export interface DimensionsData {
  length: string
  width: string
  height: string
  wheelbase: string
  weight: string
  groundClearance?: string
}

export interface DrivetrainData {
  type: string // FR, FF, AWD, etc.
  transmission: string
  gears?: number
  differential?: string
}

export interface HistoryEvent {
  year: number
  event: string
  type: 'development' | 'launch' | 'expansion' | 'culture' | 'media' | 'racing' | 'production'
  description?: string
}

export interface RacingHeritage {
  championships?: string[]
  famousDrivers?: string[]
  achievements?: string
  racingDebut?: number
  majorVictories?: Array<{
    championship: string
    year: number
    driver: string
  }>
  culturalImpact?: {
    driftCulture?: string
    mediaAppearances?: string[]
    influenceScore?: number
  }
}

export interface SalesData {
  totalProduction?: number
  yearsActive: string
  marketPerformance?: string
  currentValueTrend?: string
  originalPrice?: string
  currentValue?: string
}

export interface CarData {
  id: string
  slug: string
  name: string
  brand: string
  model: string
  year: number
  generation?: string
  category: string
  country: string
  engine: EngineData
  performance: PerformanceData
  dimensions: DimensionsData
  drivetrain: DrivetrainData
  model3dUrl?: string
  images: string[]
  history: HistoryEvent[]
  racingHeritage?: RacingHeritage
  salesData?: SalesData
  description?: string
  trivia?: string[]
  featured: boolean
  isActive: boolean
}