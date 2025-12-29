"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"

interface EnvironmentSimulatorProps {
  darkMode?: boolean
  className?: string
  modelPath?: string
}

function EnvironmentSimulator({ darkMode = true, className = "", modelPath }: EnvironmentSimulatorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)
  const gridHelperRef = useRef<THREE.GridHelper | null>(null)
  const loadedModelRef = useRef<THREE.Group | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const allMeshesRef = useRef<THREE.Mesh[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Initialize scene, camera, renderer, and controls only once
  useEffect(() => {
    if (!containerRef.current) return

    // Setup scene
    const scene = new THREE.Scene()
    const backgroundColor = darkMode ? 0x1a1a1a : 0xd3d3d3
    scene.background = new THREE.Color(backgroundColor)
    scene.fog = new THREE.Fog(backgroundColor, 20, 100)
    sceneRef.current = scene

    // Setup camera
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(3, 3, 3)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Setup renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    // Ensure canvas can receive pointer events
    const canvas = renderer.domElement
    canvas.style.touchAction = 'none'
    canvas.style.pointerEvents = 'auto'
    canvas.style.display = 'block'
    canvas.style.position = 'absolute'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.zIndex = '1'
    containerRef.current.appendChild(canvas)
    rendererRef.current = renderer

    // Setup OrbitControls - enable rotation in all axes
    const controls = new OrbitControls(camera, canvas)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.minDistance = 2
    controls.maxDistance = 20
    controls.enableRotate = true
    controls.enablePan = true
    controls.enableZoom = true
    // Allow rotation in all directions (no polar angle restrictions)
    controls.minPolarAngle = 0
    controls.maxPolarAngle = Math.PI
    // Ensure controls are active
    controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    }
    controlsRef.current = controls

    // Setup cursor styles for canvas
    canvas.style.cursor = 'grab'
    const handleMouseDown = () => {
      canvas.style.cursor = 'grabbing'
    }
    const handleMouseUp = () => {
      canvas.style.cursor = 'grab'
    }
    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('mouseup', handleMouseUp)
    canvas.addEventListener('touchstart', handleMouseDown, { passive: false })
    canvas.addEventListener('touchend', handleMouseUp, { passive: false })

    // Create grid helper
    const gridColor1 = darkMode ? 0x444444 : 0x888888
    const gridColor2 = darkMode ? 0x222222 : 0xcccccc
    const gridHelper = new THREE.GridHelper(20, 20, gridColor1, gridColor2)
    scene.add(gridHelper)
    gridHelperRef.current = gridHelper

    // Add subtle lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 10, 5)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 50
    directionalLight.shadow.camera.left = -10
    directionalLight.shadow.camera.right = 10
    directionalLight.shadow.camera.top = 10
    directionalLight.shadow.camera.bottom = -10
    scene.add(directionalLight)

    // Model group to hold loaded models
    const modelGroup = new THREE.Group()
    scene.add(modelGroup)

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate)
      
      if (controlsRef.current) {
        controlsRef.current.update()
      }
      
      if (renderer && scene && camera) {
        renderer.render(scene, camera)
      }
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (camera && renderer && containerRef.current) {
        camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('mouseup', handleMouseUp)
      canvas.removeEventListener('touchstart', handleMouseDown)
      canvas.removeEventListener('touchend', handleMouseUp)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (containerRef.current && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas)
      }
      if (controlsRef.current) {
        controlsRef.current.dispose()
      }
      renderer.dispose()
    }
  }, []) // Only run once on mount

  // Update background and grid when darkMode changes (without recreating everything)
  useEffect(() => {
    if (sceneRef.current) {
      const backgroundColor = darkMode ? 0x1a1a1a : 0xd3d3d3
      sceneRef.current.background = new THREE.Color(backgroundColor)
      sceneRef.current.fog = new THREE.Fog(backgroundColor, 20, 100)
      
      // Update grid colors
      if (gridHelperRef.current && sceneRef.current) {
        const gridColor1 = darkMode ? 0x444444 : 0x888888
        const gridColor2 = darkMode ? 0x222222 : 0xcccccc
        const newGrid = new THREE.GridHelper(20, 20, gridColor1, gridColor2)
        // Use scene directly instead of parent
        sceneRef.current.remove(gridHelperRef.current)
        sceneRef.current.add(newGrid)
        gridHelperRef.current = newGrid
      }
    }
  }, [darkMode])

  // Load model when modelPath changes
  useEffect(() => {
    if (!modelPath || !sceneRef.current) return

    setIsLoading(true)
    
    // Remove previous model if exists
    if (loadedModelRef.current) {
      sceneRef.current.remove(loadedModelRef.current)
      loadedModelRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.geometry) child.geometry.dispose()
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(mat => mat.dispose())
            } else {
              child.material.dispose()
            }
          }
        }
      })
      loadedModelRef.current = null
    }

    const loader = new GLTFLoader()
    loader.load(
      modelPath,
      (gltf) => {
        const model = gltf.scene
        loadedModelRef.current = model

        // Setup model materials and shadows first
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true
            child.receiveShadow = true
            
            if (child.material) {
              const materials = Array.isArray(child.material) ? child.material : [child.material]
              materials.forEach(mat => {
                if (mat instanceof THREE.MeshStandardMaterial) {
                  mat.roughness = 0.3
                  mat.metalness = 0.7
                }
              })
            }
          }
        })

        // Calculate bounding box to get size for scaling
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        
        // Scale to fit nicely in the view
        const maxDimension = Math.max(size.x, size.y, size.z)
        const targetSize = 2.5
        const scale = targetSize / maxDimension
        model.scale.set(scale, scale, scale)
        
        // After scaling, recalculate bounding box to center and position on grid
        const scaledBox = new THREE.Box3().setFromObject(model)
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3())
        const scaledMinY = scaledBox.min.y
        
        // Center the model on X and Z axes, and position bottom on grid (Y = 0)
        model.position.x = -scaledCenter.x  // Center on X axis
        model.position.z = -scaledCenter.z  // Center on Z axis
        model.position.y = -scaledMinY       // Bottom sits on grid (Y = 0)

        // NOW store original positions AFTER scaling and positioning
        // This ensures decomposition works with the final positioned/scaled model
        const allMeshes: THREE.Mesh[] = []
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Store original position, rotation, scale, and visibility for decomposition
            // These are the FINAL positions after scaling and centering
            child.userData.originalPos = child.position.clone()
            child.userData.originalRot = child.rotation.clone()
            child.userData.originalScale = child.scale.clone()
            child.userData.originalVisible = child.visible
            
            // Update world position for decomposition
            child.updateMatrixWorld()
            const worldPos = new THREE.Vector3()
            child.getWorldPosition(worldPos)
            child.userData.originalWorldPos = worldPos.clone()
            
            allMeshes.push(child)
          }
        })
        allMeshesRef.current = allMeshes
        console.log('✅✅✅ Model loaded with', allMeshes.length, 'meshes')

        // Add to scene
        if (sceneRef.current) {
          sceneRef.current.add(model)
        }

        // Model loaded successfully

        // Adjust camera to view the model - zoom closer
         if (cameraRef.current && controlsRef.current) {
           const modelSize = Math.max(size.x, size.y, size.z) * scale
           // Zoom in a little bit more (reduced from 1.2 to 1.0)
           const distance = modelSize * 1.0
           cameraRef.current.position.set(distance, distance * 0.6, distance)
           cameraRef.current.lookAt(0, 0, 0)
           controlsRef.current.target.set(0, 0, 0)
           controlsRef.current.update()
         }

        setIsLoading(false)
      },
      (progress) => {
        // Loading progress (optional)
        if (progress.total > 0) {
          const percent = (progress.loaded / progress.total) * 100
          console.log(`Loading model: ${percent.toFixed(2)}%`)
        } else {
          console.log(`Loading model: ${progress.loaded} bytes`)
        }
      },
      (error) => {
        console.error('Error loading model:', error)
        setIsLoading(false)
      }
    )

    // Cleanup function
    return () => {
      if (loadedModelRef.current && sceneRef.current) {
        sceneRef.current.remove(loadedModelRef.current)
        loadedModelRef.current.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (child.geometry) child.geometry.dispose()
            if (child.material) {
              if (Array.isArray(child.material)) {
                child.material.forEach(mat => mat.dispose())
              } else {
                child.material.dispose()
              }
            }
          }
        })
        loadedModelRef.current = null
      }
    }
  }, [modelPath])

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
      style={{ 
        position: 'relative',
        pointerEvents: 'auto',
        overflow: 'hidden',
        touchAction: 'none',
        userSelect: 'none',
      }}
    >
      {isLoading && (
        <div 
          className="absolute inset-0 flex items-center justify-center z-10 bg-background/50 backdrop-blur-sm"
          style={{ pointerEvents: 'none' }}
        >
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2"></div>
            <p className="text-sm text-muted-foreground">Loading model...</p>
          </div>
        </div>
      )}
    </div>
  )
}

export { EnvironmentSimulator }
