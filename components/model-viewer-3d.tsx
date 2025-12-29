"use client"

import { Suspense, useRef, useMemo, useState, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, useGLTF, Environment } from "@react-three/drei"
import * as THREE from "three"

// Professional Area Light Component (RectAreaLight wrapper)
function AreaLight({ position, rotation, width, height, intensity, color = "#ffffff" }: {
  position: [number, number, number]
  rotation?: [number, number, number]
  width: number
  height: number
  intensity: number
  color?: string
}) {
  const lightRef = useRef<THREE.RectAreaLight>(null)
  
  return (
    <rectAreaLight
      ref={lightRef}
      position={position}
      rotation={rotation || [0, 0, 0]}
      width={width}
      height={height}
      intensity={intensity}
      color={color}
    />
  )
}

// Component to ensure scene background stays transparent
function TransparentBackground() {
  const { scene } = useThree()
  
  useFrame(() => {
    // Continuously ensure background stays null so gradient shows through
    if (scene.background !== null) {
      scene.background = null
    }
  })
  
  return null
}

// 3D Showroom/Simulator Environment Component
function ShowroomEnvironment({ darkMode = false }: { darkMode?: boolean }) {
  const floorColor = darkMode ? "#2a2a2a" : "#e8e8e8"
  const gridColor = darkMode ? "#404040" : "#d0d0d0"
  const wallColor = darkMode ? "#1a1a1a" : "#f5f5f5"
  const floorOpacity = darkMode ? 0.4 : 0.6
  const wallOpacity = darkMode ? 0.2 : 0.3
  
  return (
    <>
      {/* Showroom Floor - Grid pattern like a car showroom */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={floorColor}
          roughness={0.7}
          metalness={0.1}
          transparent
          opacity={floorOpacity}
        />
      </mesh>
      
      {/* Floor Grid Lines - Creates showroom floor effect */}
      <gridHelper args={[20, 20, gridColor, gridColor]} position={[0, -1.79, 0]} />
      
      {/* Subtle Back Wall - Creates depth */}
      <mesh rotation={[0, 0, 0]} position={[0, 2, -8]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.8}
          metalness={0.0}
          transparent
          opacity={wallOpacity}
        />
      </mesh>
      
      {/* Side Walls - Subtle for depth */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-8, 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.8}
          metalness={0.0}
          transparent
          opacity={wallOpacity * 0.7}
        />
      </mesh>
      
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[8, 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.8}
          metalness={0.0}
          transparent
          opacity={wallOpacity * 0.7}
        />
      </mesh>
    </>
  )
}

interface ModelProps {
  url: string
  isHovering: boolean
  hoverStartTime: number | null
  mousePosition: { x: number; y: number }
  uniqueId?: string
}

function Model({ url, isHovering, hoverStartTime, mousePosition, uniqueId }: ModelProps) {
  const { scene } = useGLTF(url)
  const meshRef = useRef<THREE.Group>(null)
  const groupRef = useRef<THREE.Group>(null)

  // Clone scene once and cache it per URL, and ensure materials are properly lit
  const clonedScene = useMemo(() => {
    if (!scene) return null
    // Always clone to avoid modifying the original cached scene
    const clone = scene.clone()
    
    // Traverse and enhance materials with roughness variation for realistic rendering
    // Add micro-contrast to remove "CG plastic" look
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Enable shadow casting for realistic shadows
        child.castShadow = true
        child.receiveShadow = true
        
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material]
          materials.forEach((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
              mat.needsUpdate = true
              mat.toneMapped = true
              
              // Preserve original material color - don't let environment affect base color
              // Store original color if not already stored
              if (!(mat as any).__originalColor) {
                (mat as any).__originalColor = mat.color.clone()
              }
              // Always restore original color to prevent color shifts
              mat.color.copy((mat as any).__originalColor)
              
              // Reduce environment map influence to prevent color changes
              if (mat instanceof THREE.MeshPhysicalMaterial) {
                mat.envMapIntensity = 0.5 // Lower intensity to reduce environment color influence
              }
              
              // Add roughness variation for realistic metal (no uniform roughness)
              if (mat.metalness !== undefined && mat.metalness > 0.5) {
                // Base roughness: 0.25-0.35
                const baseRoughness = mat.roughness !== undefined ? mat.roughness : 0.3
                // Add subtle noise variation (0.05-0.1 strength) to break up uniformity
                // This creates micro-contrast that makes metal look real, not plastic
                const noiseVariation = (Math.random() - 0.5) * 0.1 // ±0.05 variation
                mat.roughness = Math.max(0.15, Math.min(0.45, baseRoughness + noiseVariation))
              } else if (mat.roughness !== undefined) {
                // For non-metals, also add subtle variation
                const noiseVariation = (Math.random() - 0.5) * 0.08
                mat.roughness = Math.max(0.1, Math.min(1.0, mat.roughness + noiseVariation))
              }
            }
          })
        }
      }
    })
    
    return clone
  }, [scene, url])

  // Calculate bounding box to center and scale the model - consistent across all models
  const { scale, position } = useMemo(() => {
    if (!clonedScene) return { scale: 1, position: [0, 0, 0] as [number, number, number] }
    
    const box = new THREE.Box3().setFromObject(clonedScene)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    
    if (maxDim > 0) {
      // Consistent scale factor for all models (2.0)
      const calculatedScale = 2.0 / maxDim
      // Center the model by offsetting by the negative center
      return {
        scale: calculatedScale,
        position: [
          -center.x * calculatedScale, 
          -center.y * calculatedScale, 
          -center.z * calculatedScale
        ] as [number, number, number]
      }
    }
    
    return { scale: 1, position: [0, 0, 0] as [number, number, number] }
  }, [clonedScene])

  // Initial rotation to face forward like reference image (slight angle)
  const initialRotation = -0.3
  
  // Reset rotation when URL changes
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0, initialRotation, 0)
    }
  }, [url, initialRotation])
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Always keep X and Z rotation at 0 (no vertical rotation)
      groupRef.current.rotation.x = 0
      groupRef.current.rotation.z = 0
      
      if (isHovering && hoverStartTime) {
        const timeSinceHover = Date.now() - hoverStartTime
        // Wait 800ms before starting rotation
        if (timeSinceHover > 800) {
          // Only rotate horizontally (Y-axis) based on mouse X position
          // Start from initial rotation
          const targetY = initialRotation + (mousePosition.x * Math.PI * 0.4)
          
          // Smooth interpolation - only Y axis (horizontal rotation)
          groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * delta * 3
        }
      } else {
        // Reset to initial rotation when not hovering - static with slight angle
        groupRef.current.rotation.y += (initialRotation - groupRef.current.rotation.y) * delta * 3
      }
    }
  })

  if (!clonedScene) return null

  return (
    <group ref={groupRef} rotation={[0, initialRotation, 0]}>
      <primitive
        ref={meshRef}
        object={clonedScene}
        scale={scale}
        position={position}
      />
    </group>
  )
}

interface ModelViewer3DProps {
  modelPath: string
  className?: string
  uniqueId?: string
  darkMode?: boolean
  // When true, allow free orbit controls (rotate in all axes, pan enabled)
  freeOrbit?: boolean
  // When true, use the same lighting as the car simulator instead of studio lighting
  useSimulatorLighting?: boolean
}

export function ModelViewer3D({
  modelPath,
  className = "",
  uniqueId,
  darkMode = false,
  freeOrbit = false,
  useSimulatorLighting = false,
}: ModelViewer3DProps) {
  const [isHovering, setIsHovering] = useState(false)
  const [hoverStartTime, setHoverStartTime] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)

  // Reset everything when model changes
  useEffect(() => {
    setIsHovering(false)
    setHoverStartTime(null)
    setMousePosition({ x: 0, y: 0 })
    // Reset camera if it exists
    if (cameraRef.current) {
      cameraRef.current.position.set(0, -0.2, 3.0) // Move back for narrower FOV
      cameraRef.current.lookAt(0, 0, 0)
    }
  }, [modelPath])

  // Preload common models
  useEffect(() => {
    try {
      useGLTF.preload("/3d/v8_hot_rod_engine.glb")
      useGLTF.preload("/3d/f6_boxer_engine.glb")
      useGLTF.preload("/3d/tag-_porsche_tte_po1__www.vecarz.com.glb")
      useGLTF.preload("/3d/steering_wheel_classic.glb")
      useGLTF.preload("/3d/racing_car_seat.glb")
      useGLTF.preload("/3d/chevy_impala_tyre.glb")
    } catch (e) {
      // Ignore preload errors
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    setMousePosition({ x, y })
  }

  const handleMouseEnter = () => {
    setIsHovering(true)
    setHoverStartTime(Date.now())
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setHoverStartTime(null)
  }

  return (
    <div
      key={uniqueId || modelPath}
      className={`w-full h-full ${className} relative cursor-grab active:cursor-grabbing`}
      // Background changes based on dark mode
      style={{ 
        background: darkMode 
          ? 'radial-gradient(circle at center, #2a2a2a 0%, #1a1a1a 30%, #0f0f0f 60%, #000000 100%)' 
          : 'radial-gradient(circle at center, #fafafa 0%, #e8e8e8 25%, #d5d5d5 50%, #c0c0c0 75%, #a8a8a8 100%)' 
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Canvas
        key={`canvas-${uniqueId || modelPath}`}
          gl={{ 
          antialias: true, 
          alpha: true, // Make canvas transparent so gradient shows through
          toneMapping: THREE.ACESFilmicToneMapping, // Professional color grading
          toneMappingExposure: 1.4, // +0.4 exposure boost to prevent washed/flat look (corrected contrast)
          preserveDrawingBuffer: false,
          powerPreference: "high-performance", // Use dedicated GPU if available
          stencil: false, // Optimize performance
          depth: true // Enable depth buffer for proper rendering
        }}
        camera={{ 
          position: [0, -0.2, 3.0], // Move camera BACK for narrower FOV (product photography)
          fov: 35 // Equivalent to ~100mm focal length (telephoto, no wide lens distortion, crisp product shots)
        }}
        style={{ background: 'transparent' }} // Transparent so parent gradient shows
        onCreated={({ scene, camera, gl }) => {
          // Don't set scene.background - let the gradient show through
          scene.background = null
          // Store camera ref and set professional photography position
          cameraRef.current = camera as THREE.PerspectiveCamera
          camera.position.set(0, -0.2, 3.0) // Move back for narrower FOV (product photography)
          camera.lookAt(0, 0, 0) // Look at center of model
          // Professional tone mapping with corrected exposure for contrast
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.4 // +0.4 exposure boost to prevent washed/flat look
          gl.shadowMap.enabled = true // Enable shadows for shadow catcher
          gl.shadowMap.type = THREE.PCFSoftShadowMap // Soft shadows
          gl.outputColorSpace = THREE.SRGBColorSpace // Correct color space
        }}
      >
        <Suspense key={`suspense-${uniqueId || modelPath}`} fallback={null}>
          <TransparentBackground />
          
          {/* 🏢 3D SHOWROOM/SIMULATOR ENVIRONMENT */}
          <ShowroomEnvironment darkMode={darkMode} />
          
          {useSimulatorLighting ? (
            /* 🚗 CAR SIMULATOR LIGHTING (same as car-simulator.tsx) */
            <>
              <ambientLight intensity={0.8} color="#ffffff" />
              
              <directionalLight 
                intensity={1.2} 
                color="#ffffff"
                position={[5, 10, 7]}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-near={0.5}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
              />
              
              <pointLight 
                intensity={0.8} 
                color="#00d2ff"
                position={[-5, 5, -5]}
                distance={20}
              />
              
              <directionalLight 
                intensity={0.4} 
                color="#ffffff"
                position={[-5, 5, -5]}
              />
            </>
          ) : (
            /* 🎯 PROFESSIONAL STUDIO LIGHTING SETUP */
            <>
              {/* 1️⃣ Studio HDRI Environment (Base Ambient Light ONLY) */}
              {/* HDRI strength: 0.2-0.35 - MUST be weak, area lights are main light source */}
              {/* Keep same environment preset to prevent material color changes */}
              <Environment 
                preset="studio"
                // Note: drei Environment doesn't expose intensity directly, but preset="studio" 
                // is already relatively soft. For production, you'd load custom HDRI with low intensity.
                // The key is that area lights below provide the MAIN lighting, not HDRI.
                // Using same preset for both modes to keep model colors consistent
              />
              
              {/* 2️⃣ Professional 3-Point Lighting System */}
              
              {/* 🎯 KEY LIGHT - Main shape light (minimalistic, from side, NOT from top) */}
              {/* Position: 45° front-right, SIDE level (not above), minimalistic professional setup */}
              <AreaLight
                position={[4, 0, 3]} // 45° front-right, SIDE level (not above)
                rotation={[0, Math.PI / 4, 0]} // Angle toward model from side
                width={5} // Moderate size for soft reflections
                height={5}
                intensity={1.5} // Minimalistic professional intensity
                color="#ffffff"
              />
              
              {/* Minimal directional light for subtle shadows */}
              <directionalLight 
                position={[4, 1, 3]} 
                intensity={0.08} 
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={10}
                shadow-camera-left={-2}
                shadow-camera-right={2}
                shadow-camera-top={2}
                shadow-camera-bottom={-2}
              />
              
              {/* 🎯 FILL LIGHT - Soft shadow control (minimalistic) */}
              {/* Bigger size than key, very soft, job is ONLY to lift shadows */}
              <AreaLight
                position={[-4, 0, -2]} // Opposite side of key, SIDE level
                rotation={[0, -Math.PI / 4, 0]} // Angle toward model from side
                width={6} // Moderate size
                height={6}
                intensity={0.5} // Minimalistic fill
                color="#ffffff"
              />
              
              {/* 🎯 RIM/BACK LIGHT - Subtle edge definition (minimalistic) */}
              {/* Tall strip, slightly offset, minimalistic professional look */}
              <AreaLight
                position={[0, 0, -4]} // Behind model, SIDE level (not above)
                rotation={[0, 0, 0]} // Pointing forward
                width={3}
                height={6} // Tall strip for edge definition
                intensity={0.8} // Minimalistic rim
                color="#ffffff"
              />
              
              {/* 3️⃣ REFLECTION CARDS - Secret weapon for highlights (at least 4 cards) */}
              {/* Long rectangular area lights for controlled highlights like studio softboxes */}
              {/* Place near engine edges, circular parts, wheels - creates controlled highlights */}
              
              {/* Reflection card 1 - Top edge highlight (MINIMAL - almost removed) */}
              <AreaLight
                position={[0, 5, 0]} // Above model
                rotation={[-Math.PI / 2, 0, 0]} // Pointing down
                width={10}
                height={2} // Long, thin strip
                intensity={0.05} // MINIMAL - barely visible
                color="#ffffff"
              />
              
              {/* Minimal reflection cards - only if needed for specific highlights */}
              {/* Removed most reflection cards for minimalistic professional look */}
              
              {/* 🎯 FRONT FACE LIGHT - Minimalistic single front light */}
              {/* One clean front light for visibility - minimalistic professional */}
              <AreaLight
                position={[0, 0, 4]} // In front of model, SIDE level
                rotation={[0, Math.PI, 0]} // Pointing directly at front face
                width={6} // Moderate size
                height={6}
                intensity={0.8} // Minimalistic professional intensity
                color="#ffffff"
              />
              
              {/* Soft ambient fill - minimal, just to prevent pure black shadows */}
              <ambientLight intensity={darkMode ? 0.15 : 0.08} />
            </>
          )}
          
          {/* 4️⃣ SHADOW CATCHER PLANE - Prevents floating model look */}
          {/* Very soft contact shadow under model (now integrated with showroom floor) */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
            <planeGeometry args={[20, 20]} />
            <shadowMaterial opacity={0.2} transparent />
          </mesh>
          <Model
            key={`model-${uniqueId || modelPath}`}
            url={modelPath}
            uniqueId={uniqueId}
            isHovering={isHovering}
            hoverStartTime={hoverStartTime}
            mousePosition={mousePosition}
          />
          <OrbitControls
            enableZoom={true}
            enablePan={freeOrbit}
            enableRotate={true}
            minDistance={2.0}
            maxDistance={5.0}
            autoRotate={false}
            enableDamping={true}
            dampingFactor={0.15}
            rotateSpeed={0.8}
            zoomSpeed={0.8}
            minPolarAngle={freeOrbit ? 0.15 : Math.PI / 2}
            maxPolarAngle={freeOrbit ? Math.PI - 0.15 : Math.PI / 2}
            target={[0, 0, 0]}
            key={uniqueId || modelPath}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}


