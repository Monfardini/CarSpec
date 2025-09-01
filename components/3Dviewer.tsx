'use client'

import { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import * as THREE from 'three'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Camera, 
  Settings,
  Maximize,
  Volume2,
  VolumeX
} from 'lucide-react'

interface CarModel3DProps {
  modelUrl?: string
  autoRotate?: boolean
}

// Componente do modelo 3D do carro
function CarModel3D({ modelUrl, autoRotate = true }: CarModel3DProps) {
  const meshRef = useRef<THREE.Group>(null)
  
  // Para demonstração, vamos criar um modelo básico se não houver URL
  useFrame((state) => {
    if (meshRef.current && autoRotate) {
      meshRef.current.rotation.y += 0.005
    }
  })

  if (!modelUrl) {
    // Modelo placeholder - substitua por GLTFLoader quando tiver modelos reais
    return (
      <group ref={meshRef} scale={[1.5, 1.5, 1.5]}>
        {/* Corpo principal do carro */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2, 0.6, 4]} />
          <meshStandardMaterial color="#dc2626" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Capô */}
        <mesh position={[0, 0.8, 1.5]}>
          <boxGeometry args={[1.8, 0.2, 1]} />
          <meshStandardMaterial color="#b91c1c" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Teto */}
        <mesh position={[0, 1.2, -0.5]}>
          <boxGeometry args={[1.6, 0.1, 2]} />
          <meshStandardMaterial color="#991b1b" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Rodas */}
        <mesh position={[0.8, 0, 1.2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[-0.8, 0, 1.2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0.8, 0, -1.2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[-0.8, 0, -1.2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.9} roughness={0.1} />
        </mesh>
        
        {/* Para-brisas */}
        <mesh position={[0, 1.1, 0.8]} rotation={[0.3, 0, 0]}>
          <planeGeometry args={[1.5, 0.8]} />
          <meshStandardMaterial 
            color="#87ceeb" 
            transparent 
            opacity={0.3} 
            metalness={0.1} 
            roughness={0.1} 
          />
        </mesh>
      </group>
    )
  }

  // Aqui seria o carregamento do modelo real
  // const gltf = useLoader(GLTFLoader, modelUrl)
  // return <primitive ref={meshRef} object={gltf.scene} scale={[1, 1, 1]} />
  
  return null
}

// Componente principal do visualizador
interface Car3DViewerProps {
  carData: {
    name: string
    model3dUrl?: string
    year: number
    brand: string
  }
  className?: string
  showControls?: boolean
  autoRotate?: boolean
}

export default function Car3DViewer({ 
  carData, 
  className = "", 
  showControls = true,
  autoRotate: initialAutoRotate = true 
}: Car3DViewerProps) {
  const [isAutoRotating, setIsAutoRotating] = useState(initialAutoRotate)
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([5, 3, 5])
  const [selectedCamera, setSelectedCamera] = useState('default')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  const containerRef = useRef<HTMLDivElement>(null)

  const cameraAngles = [
    { id: 'default', name: 'Vista Principal', position: [5, 3, 5] as [number, number, number] },
    { id: 'front', name: 'Frontal', position: [0, 2, 8] as [number, number, number] },
    { id: 'side', name: 'Lateral', position: [8, 2, 0] as [number, number, number] },
    { id: 'rear', name: 'Traseira', position: [0, 2, -8] as [number, number, number] },
    { id: 'top', name: 'Superior', position: [0, 10, 0] as [number, number, number] },
    { id: 'interior', name: 'Interior', position: [2, 1.5, 3] as [number, number, number] }
  ]

  const handleCameraChange = (angle: typeof cameraAngles[0]) => {
    setCameraPosition(angle.position)
    setSelectedCamera(angle.id)
    setIsAutoRotating(false)
  }

  const resetView = () => {
    setCameraPosition([5, 3, 5])
    setSelectedCamera('default')
    setIsAutoRotating(true)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    // Simular carregamento
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div 
      ref={containerRef}
      className={`relative bg-gradient-to-br from-gray-900 via-blue-900/20 to-black rounded-2xl overflow-hidden ${className} ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
      }`}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="spinner w-12 h-12 mx-auto mb-4 border-blue-500"></div>
            <p className="text-white font-medium">Carregando modelo 3D...</p>
            <p className="text-gray-400 text-sm">Preparando {carData.name}</p>
          </div>
        </div>
      )}

      {/* Header com informações do carro */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3">
          <h3 className="text-white font-bold text-lg">{carData.name}</h3>
          <p className="text-gray-300 text-sm">{carData.brand} • {carData.year}</p>
        </div>

        {/* Controles principais */}
        {showControls && (
          <div className="flex gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 backdrop-blur-sm rounded-lg transition-colors ${
                soundEnabled 
                  ? 'bg-blue-600/80 text-white' 
                  : 'bg-black/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            
            <button
              onClick={toggleFullscreen}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-lg text-gray-300 hover:bg-gray-700/50 transition-colors"
            >
              <Maximize size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Canvas 3D */}
      <div className="w-full h-full min-h-[400px]">
        <Canvas shadows>
          <PerspectiveCamera 
            makeDefault 
            position={cameraPosition}
            fov={50}
          />
          
          {/* Iluminação */}
          <ambientLight intensity={0.4} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1} 
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <spotLight 
            position={[0, 10, 0]} 
            intensity={0.5} 
            angle={0.3}
            penumbra={0.5}
            castShadow
          />

          {/* Modelo do carro */}
          <Suspense fallback={null}>
            <CarModel3D 
              modelUrl={carData.model3dUrl} 
              autoRotate={isAutoRotating}
            />
          </Suspense>

          {/* Sombras no chão */}
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4} 
          />

          {/* Ambiente (reflexos) */}
          <Environment preset="city" />

          {/* Controles de órbita */}
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={20}
            autoRotate={isAutoRotating}
            autoRotateSpeed={1}
          />
        </Canvas>
      </div>

      {/* Controles inferiores */}
      {showControls && (
        <div className="absolute bottom-4 left-4 right-4 z-10">
          {/* Controles de reprodução */}
          <div className="flex justify-center mb-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-lg p-2 flex gap-2">
              <button
                onClick={() => setIsAutoRotating(!isAutoRotating)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isAutoRotating 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {isAutoRotating ? <Pause size={16} /> : <Play size={16} />}
                {isAutoRotating ? 'Pausar' : 'Rotacionar'}
              </button>
              
              <button
                onClick={resetView}
                className="p-2 bg-gray-700 text-gray-300 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <RotateCcw size={16} />
              </button>

              <button className="p-2 bg-gray-700 text-gray-300 hover:bg-gray-600 rounded-lg transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>

          {/* Seletor de ângulos de câmera */}
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
            <div className="flex gap-2 overflow-x-auto">
              {cameraAngles.map((angle) => (
                <button
                  key={angle.id}
                  onClick={() => handleCameraChange(angle)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    selectedCamera === angle.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700/50 hover:bg-gray-600/50 text-gray-300'
                  }`}
                >
                  <Camera size={14} />
                  {angle.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Indicador de qualidade 3D */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-sm">
          <div className="flex items-center gap-2 text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>3D Ativo</span>
          </div>
        </div>
      </div>
    </div>
  )
}