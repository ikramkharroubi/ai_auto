"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { CarController } from "@/lib/carController"
import { AnimationController } from "@/lib/animationController"
import { carData } from "@/lib/carData"
import { Layers } from "lucide-react"
import "./car-simulator.css"

interface CarSimulatorProps {
  isInDialog?: boolean
}

export function CarSimulator({ isInDialog = false }: CarSimulatorProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)
  const carControllerRef = useRef<CarController | null>(null)
  const animControllerRef = useRef<AnimationController | null>(null)
  const carGroupRef = useRef<THREE.Group | null>(null)
  const engineGroupRef = useRef<THREE.Group | null>(null)
  const loadedModelRef = useRef<THREE.Group | null>(null)
  const raycasterRef = useRef<THREE.Raycaster | null>(null)
  const mouseRef = useRef<THREE.Vector2>(new THREE.Vector2())
  const selectedObjectRef = useRef<THREE.Object3D | null>(null)
  const originalMaterialsRef = useRef<Map<string, number>>(new Map())
  const allMeshesRef = useRef<THREE.Mesh[]>([])
  const animationFrameRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(0)

  // UI State
  const [bgMode, setBgMode] = useState<'dark' | 'grey'>('dark')
  const [wireframeMode, setWireframeMode] = useState(false)
  const [isDriving, setIsDriving] = useState(false)
  const [isDecomposed, setIsDecomposed] = useState(false)
  const [speed, setSpeed] = useState(0)
  const [steeringValue, setSteeringValue] = useState(0)
  const [accelerating, setAccelerating] = useState(false)
  const [braking, setBraking] = useState(false)
  const acceleratingRef = useRef(false)
  const brakingRef = useRef(false)
  const isDrivingRef = useRef(false)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ view: true })
  const [showOverview, setShowOverview] = useState(false)
  const [showComponentSubmenu, setShowComponentSubmenu] = useState(false)
  const [showVisibilityControls, setShowVisibilityControls] = useState(false)
  const [selectedPart, setSelectedPart] = useState<{ title: string; desc: string; materials: string; maint: string; ecu: string } | null>(null)
  const [showInfoPanel, setShowInfoPanel] = useState(false)
  const [showSimulatorSidebar, setShowSimulatorSidebar] = useState(true)

  // Initialize scene
  useEffect(() => {
    if (!canvasRef.current) return

    // Setup scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x1a1a1a)
    scene.fog = new THREE.Fog(0x1a1a1a, 20, 100)
    sceneRef.current = scene

    // Setup camera and renderer - account for sidebar (256px), simulator sidebar (280px if visible), and header (64px)
    const sidebarWidth = isInDialog ? 0 : 256
    const simulatorSidebarWidth = showSimulatorSidebar ? 280 : 0
    const headerHeight = isInDialog ? 0 : 64
    const canvasWidth = window.innerWidth - sidebarWidth - simulatorSidebarWidth
    const canvasHeight = window.innerHeight - headerHeight
    
    const camera = new THREE.PerspectiveCamera(60, canvasWidth / canvasHeight, 0.1, 1000)
    camera.position.set(3, 2, 3)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(canvasWidth, canvasHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    canvasRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Setup controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.minDistance = 2
    controls.maxDistance = 20
    controlsRef.current = controls

    // Setup lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)
    
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2)
    dirLight.position.set(5, 10, 7)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.width = 2048
    dirLight.shadow.mapSize.height = 2048
    dirLight.shadow.camera.near = 0.5
    dirLight.shadow.camera.far = 50
    dirLight.shadow.camera.left = -10
    dirLight.shadow.camera.right = 10
    dirLight.shadow.camera.top = 10
    dirLight.shadow.camera.bottom = -10
    scene.add(dirLight)

    const pointLight = new THREE.PointLight(0x00d2ff, 0.8, 20)
    pointLight.position.set(-5, 5, -5)
    scene.add(pointLight)

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4)
    fillLight.position.set(-5, 5, -5)
    scene.add(fillLight)

    // Grid
    const grid = new THREE.GridHelper(20, 20, 0x444444, 0x222222)
    scene.add(grid)

    // Car group
    const carGroup = new THREE.Group()
    scene.add(carGroup)
    carGroupRef.current = carGroup

    // Engine group
    const engineGroup = new THREE.Group()
    engineGroup.name = 'v8_engine'
    engineGroupRef.current = engineGroup

    // Controllers
    const carController = new CarController(carGroup)
    carControllerRef.current = carController
    animControllerRef.current = new AnimationController()

    // Raycaster
    raycasterRef.current = new THREE.Raycaster()

    // Setup model helper function
    const setupModel = (model: THREE.Group) => {
      model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.visible = true
          child.castShadow = true
          child.receiveShadow = true
          
          if (!child.userData.originalPos) {
            child.userData.originalPos = child.position.clone()
          }
          if (!child.userData.originalRot) {
            child.userData.originalRot = child.rotation.clone()
          }
          
          if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material]
            materials.forEach(mat => {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.roughness = 0.3
                mat.metalness = 0.7
                if (mat.transparent !== undefined) {
                  mat.transparent = false
                }
                if (mat.opacity !== undefined && mat.opacity < 1) {
                  mat.opacity = 1.0
                }
              }
            })
          }
        }
      })
    }

    // Load model
    const loader = new GLTFLoader()
    loader.load(
      '/3d/v8_hot_rod_engine.glb',
      (gltf) => {
        const model = gltf.scene
        loadedModelRef.current = model
        
        setupModel(model)
        
        // Calculate bounding box to center and scale
        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        
        // Center the model
        model.position.sub(center)
        
        // Scale to fit
        const maxDimension = Math.max(size.x, size.y, size.z)
        const targetSize = 2
        const scale = targetSize / maxDimension
        model.scale.set(scale, scale, scale)
        model.position.set(0, 0, 0)
        
        engineGroup.add(model)
        carGroup.add(engineGroup)
        
        // Extract all meshes
        const allMeshes: THREE.Mesh[] = []
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            allMeshes.push(child)
            child.visible = true
            
            if (!child.userData.uniqueId) {
              child.userData.uniqueId = `mesh_${allMeshes.length - 1}`
            }
            
            const meshName = (child.name || '').toLowerCase()
            if (!child.userData.componentType) {
              if (meshName.includes('fan') || meshName.includes('supercharger')) {
                child.userData.componentType = 'supercharger'
              } else if (meshName.includes('gear') || meshName.includes('crank')) {
                child.userData.componentType = 'crankshaft'
              } else if (meshName.includes('cylinder') && !meshName.includes('head')) {
                child.userData.componentType = 'cylinder'
              } else if (meshName.includes('head')) {
                child.userData.componentType = 'cylinder_head'
              } else if (meshName.includes('chrome') || meshName.includes('cube')) {
                child.userData.componentType = 'engine_block'
              } else {
                child.userData.componentType = 'engine_block'
              }
            }
          }
        })
        allMeshesRef.current = allMeshes
        
        carController.initParts()
        renderer.render(scene, camera)
      },
      undefined,
      (error) => {
        console.error('Error loading model:', error)
      }
    )

    // Animation loop
    function animate(currentTime: number) {
      animationFrameRef.current = requestAnimationFrame(animate)

      const deltaTime = Math.min((currentTime - lastTimeRef.current) / 1000, 0.1)
      if (deltaTime === 0) {
        lastTimeRef.current = currentTime
        return
      }
      lastTimeRef.current = currentTime

      if (carControllerRef.current) {
        if (acceleratingRef.current && isDrivingRef.current) {
          carControllerRef.current.accelerate(deltaTime)
        } else if (brakingRef.current) {
          carControllerRef.current.brake(deltaTime)
        } else if (!acceleratingRef.current && !brakingRef.current && isDrivingRef.current) {
          carControllerRef.current.state.speed = Math.max(carControllerRef.current.state.speed - deltaTime * 2, 0)
        }
        carControllerRef.current.update(deltaTime)
        setSpeed(Math.round(carControllerRef.current.state.speed * 10))
      }

      if (controlsRef.current) {
        controlsRef.current.update()
      }
      if (renderer && scene && camera) {
        renderer.render(scene, camera)
      }
    }

    animate(0)

    // Handle resize
    const handleResize = () => {
      if (camera && renderer) {
        const sidebarWidth = isInDialog ? 0 : 256
        const simulatorSidebarWidth = showSimulatorSidebar ? 280 : 0
        const headerHeight = isInDialog ? 0 : 64
        const canvasWidth = window.innerWidth - sidebarWidth - simulatorSidebarWidth
        const canvasHeight = window.innerHeight - headerHeight
        camera.aspect = canvasWidth / canvasHeight
        camera.updateProjectionMatrix()
        renderer.setSize(canvasWidth, canvasHeight)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (canvasRef.current && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [showSimulatorSidebar, isInDialog])

  // Mouse click handler
  const handleCanvasClick = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement
    if (target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.closest('#sidebar') || target.closest('#info-panel') || target.closest('aside') || target.closest('header')) {
      return
    }

    if (!rendererRef.current || !cameraRef.current || !carGroupRef.current || !raycasterRef.current) return

    const canvasRect = rendererRef.current.domElement.getBoundingClientRect()
    mouseRef.current.x = ((event.clientX - canvasRect.left) / canvasRect.width) * 2 - 1
    mouseRef.current.y = -((event.clientY - canvasRect.top) / canvasRect.height) * 2 + 1

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current)
    const intersects = raycasterRef.current.intersectObjects(carGroupRef.current.children, true)

    if (intersects.length > 0) {
      const meshIntersects = intersects.filter(i => 
        i.object instanceof THREE.Mesh || i.object instanceof THREE.SkinnedMesh || i.object instanceof THREE.InstancedMesh
      )
      
      if (meshIntersects.length > 0) {
        const uniqueMeshes = new Map()
        meshIntersects.forEach(intersection => {
          const mesh = intersection.object
          const uuid = mesh.uuid
          if (!uniqueMeshes.has(uuid) || intersection.distance < uniqueMeshes.get(uuid).distance) {
            uniqueMeshes.set(uuid, intersection)
          }
        })
        
        const uniqueIntersections = Array.from(uniqueMeshes.values())
          .sort((a: any, b: any) => a.distance - b.distance)
        
        const closestMesh = uniqueIntersections[0].object
        selectComponent(closestMesh)
      } else {
        deselectComponent()
      }
    } else {
      deselectComponent()
    }
  }, [])

  // Select component
  const selectComponent = useCallback((object: THREE.Object3D) => {
    clearAllHighlights()
    
    if (selectedObjectRef.current) {
      deselectComponent()
    }

    let targetMesh = object
    if (!(targetMesh instanceof THREE.Mesh) && !(targetMesh instanceof THREE.SkinnedMesh) && !(targetMesh instanceof THREE.InstancedMesh)) {
      targetMesh.traverse((child) => {
        if ((child instanceof THREE.Mesh || child instanceof THREE.SkinnedMesh || child instanceof THREE.InstancedMesh) && targetMesh === object) {
          targetMesh = child
        }
      })
    }
    
    selectedObjectRef.current = targetMesh as THREE.Mesh

    // Highlight
    if (targetMesh instanceof THREE.Mesh && targetMesh.material) {
      const materials = Array.isArray(targetMesh.material) ? targetMesh.material : [targetMesh.material]
      const clonedMaterials: THREE.Material[] = []
      
      materials.forEach((mat, index) => {
        const key = targetMesh.uuid + '_' + index
        
        if (!targetMesh.userData.clonedMaterials) {
          targetMesh.userData.clonedMaterials = []
        }
        
        let clonedMat = targetMesh.userData.clonedMaterials[index]
        if (!clonedMat) {
          clonedMat = mat.clone()
          targetMesh.userData.clonedMaterials[index] = clonedMat
        }
        
        clonedMaterials.push(clonedMat)
        
        if (!originalMaterialsRef.current.has(key)) {
          const originalColor = (clonedMat as any).emissive ? (clonedMat as any).emissive.getHex() : 0x000000
          originalMaterialsRef.current.set(key, originalColor)
        }
        
        if ((clonedMat as any).emissive) {
          (clonedMat as any).emissive.setHex(0x00d2ff)
        } else {
          (clonedMat as any).emissive = new THREE.Color(0x00d2ff)
        }
      })
      
      targetMesh.material = clonedMaterials.length === 1 ? clonedMaterials[0] : clonedMaterials
    }

    // Find component data
    const componentName = findComponentName(object)
    const data = carData[componentName]
    
    if (data) {
      setSelectedPart({
        title: data.title,
        desc: data.description,
        materials: data.materials || 'N/A',
        maint: data.maintenance,
        ecu: data.ecuRole || 'N/A'
      })
      setShowInfoPanel(true)
    } else {
      const meshName = (object.name || '').toLowerCase()
      let inferredTitle = "Engine Component"
      let inferredDesc = "Part of the V8 hot rod engine assembly."
      
      if (meshName.includes('cube') || meshName.includes('block')) {
        inferredTitle = "Engine Block Component"
        inferredDesc = "Structural component of the V8 engine block."
      } else if (meshName.includes('cylinder')) {
        inferredTitle = "Cylinder Component"
        inferredDesc = "Part of the engine cylinder assembly where combustion occurs."
      } else if (meshName.includes('fan') || meshName.includes('supercharger')) {
        inferredTitle = "Supercharger/Intake Component"
        inferredDesc = "Part of the forced induction system that compresses air for the engine."
      }
      
      setSelectedPart({
        title: inferredTitle,
        desc: inferredDesc + " Mesh name: " + (object.name || 'unnamed'),
        materials: 'Aluminum, Steel, or Composite materials',
        maint: 'Inspect during regular engine maintenance.',
        ecu: 'ECU monitors engine parameters and may control related systems'
      })
      setShowInfoPanel(true)
    }
  }, [])

  // Deselect component
  const deselectComponent = useCallback(() => {
    if (selectedObjectRef.current && selectedObjectRef.current instanceof THREE.Mesh) {
      if (selectedObjectRef.current.material) {
        const materials = Array.isArray(selectedObjectRef.current.material) ? selectedObjectRef.current.material : [selectedObjectRef.current.material]
        materials.forEach((mat, index) => {
          const key = selectedObjectRef.current!.uuid + '_' + index
          const originalColor = originalMaterialsRef.current.get(key)
          if (originalColor !== undefined) {
            if ((mat as any).emissive) {
              (mat as any).emissive.setHex(originalColor)
            }
          } else {
            if ((mat as any).emissive) {
              (mat as any).emissive.setHex(0x000000)
            }
          }
        })
      }
      selectedObjectRef.current = null
    }
    
    setShowInfoPanel(false)
    setSelectedPart(null)
  }, [])

  // Clear all highlights
  const clearAllHighlights = useCallback(() => {
    if (!carGroupRef.current) return
    carGroupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material]
          materials.forEach((mat, index) => {
            if ((mat as any).emissive) {
              const key = child.uuid + '_' + index
              const originalColor = originalMaterialsRef.current.get(key)
              if (originalColor !== undefined) {
                (mat as any).emissive.setHex(originalColor)
              } else {
                (mat as any).emissive.setHex(0x000000)
              }
            }
          })
        }
      }
    })
  }, [])

  // Find component name
  const findComponentName = useCallback((object: THREE.Object3D): string => {
    if (object.userData && object.userData.componentType && carData[object.userData.componentType]) {
      return object.userData.componentType
    }
    
    const name = object.name
    if (name && carData[name]) {
      return name
    }
    
    const meshNameMapping: Record<string, string> = {
      'cube': 'engine_block',
      'cube001': 'engine_block',
      'cylinder': 'cylinder',
      'fan': 'supercharger',
      'gear': 'crankshaft',
      'chrome': 'engine_block',
      'material': 'engine_block',
    }
    
    if (name) {
      const lowerName = name.toLowerCase()
      for (const [pattern, dataKey] of Object.entries(meshNameMapping)) {
        if (lowerName.includes(pattern) && carData[dataKey]) {
          object.userData.componentType = dataKey
          return dataKey
        }
      }
    }
    
    return name || 'Unknown'
  }, [])

  // Attach click handler
  useEffect(() => {
    if (rendererRef.current) {
      const canvas = rendererRef.current.domElement
      canvas.addEventListener('click', handleCanvasClick)
      return () => {
        canvas.removeEventListener('click', handleCanvasClick)
      }
    }
  }, [handleCanvasClick])

  // Update background mode
  useEffect(() => {
    if (sceneRef.current) {
      if (bgMode === 'dark') {
        sceneRef.current.background = new THREE.Color(0x1a1a1a)
        sceneRef.current.fog = new THREE.Fog(0x1a1a1a, 20, 100)
      } else {
        sceneRef.current.background = new THREE.Color(0xd3d3d3)
        sceneRef.current.fog = new THREE.Fog(0xd3d3d3, 20, 100)
      }
    }
  }, [bgMode])

  // Update wireframe mode
  useEffect(() => {
    if (carGroupRef.current) {
      carGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material]
            materials.forEach(mat => {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.wireframe = wireframeMode
              }
            })
          }
        }
      })
    }
  }, [wireframeMode])

  // Update steering
  useEffect(() => {
    if (carControllerRef.current) {
      const angle = (steeringValue * Math.PI) / 180
      carControllerRef.current.steerWheels(angle)
    }
  }, [steeringValue])

  // Update driving mode
  useEffect(() => {
    isDrivingRef.current = isDriving
    if (carControllerRef.current) {
      carControllerRef.current.setDrivingMode(isDriving)
    }
  }, [isDriving])

  // Update accelerating/braking refs
  useEffect(() => {
    acceleratingRef.current = accelerating
  }, [accelerating])

  useEffect(() => {
    brakingRef.current = braking
  }, [braking])

  // Update canvas size when sidebar visibility changes
  useEffect(() => {
    if (rendererRef.current && cameraRef.current) {
      const sidebarWidth = isInDialog ? 0 : 256
      const simulatorSidebarWidth = showSimulatorSidebar ? 280 : 0
      const headerHeight = isInDialog ? 0 : 64
      const canvasWidth = window.innerWidth - sidebarWidth - simulatorSidebarWidth
      const canvasHeight = window.innerHeight - headerHeight
      
      cameraRef.current.aspect = canvasWidth / canvasHeight
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(canvasWidth, canvasHeight)
    }
  }, [showSimulatorSidebar, isInDialog])

  // Decompose function
  const handleDecompose = useCallback(() => {
    if (!loadedModelRef.current || !carGroupRef.current) return

    const allMeshes: THREE.Mesh[] = []
    
    if (loadedModelRef.current) {
      loadedModelRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (!allMeshes.includes(child)) {
            if (child.userData.originalVisible === undefined) {
              child.userData.originalVisible = child.visible
            }
            child.visible = true
            
            if (!child.userData.originalPos) {
              child.userData.originalPos = child.position.clone()
            }
            if (!child.userData.originalRot) {
              child.userData.originalRot = child.rotation.clone()
            }
            if (!child.userData.originalScale) {
              child.userData.originalScale = child.scale.clone()
            }
            child.updateMatrixWorld()
            const worldPos = new THREE.Vector3()
            child.getWorldPosition(worldPos)
            child.userData.originalWorldPos = worldPos.clone()
            allMeshes.push(child)
          }
        }
      })
    }
    
    carGroupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && !allMeshes.includes(child)) {
        if (child.userData.originalVisible === undefined) {
          child.userData.originalVisible = child.visible
        }
        child.visible = true
        
        if (!child.userData.originalPos) {
          child.userData.originalPos = child.position.clone()
        }
        if (!child.userData.originalRot) {
          child.userData.originalRot = child.rotation.clone()
        }
        if (!child.userData.originalScale) {
          child.userData.originalScale = child.scale.clone()
        }
        child.updateMatrixWorld()
        const worldPos = new THREE.Vector3()
        child.getWorldPosition(worldPos)
        child.userData.originalWorldPos = worldPos.clone()
        allMeshes.push(child)
      }
    })

    if (!isDecomposed) {
      const box = new THREE.Box3()
      allMeshes.forEach(mesh => {
        mesh.updateMatrixWorld()
        box.expandByObject(mesh)
      })
      const centerWorld = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      const maxSize = Math.max(size.x, size.y, size.z)

      allMeshes.forEach((mesh, index) => {
        const originalWorldPos = mesh.userData.originalWorldPos as THREE.Vector3
        
        const dir = originalWorldPos.clone().sub(centerWorld)
        let distance = dir.length()
        
        if (distance < 0.01) {
          const angle = (index / allMeshes.length) * Math.PI * 2
          const elevation = Math.acos(2 * (index % allMeshes.length) / allMeshes.length - 1)
          dir.set(
            Math.sin(elevation) * Math.cos(angle),
            Math.cos(elevation),
            Math.sin(elevation) * Math.sin(angle)
          )
          distance = maxSize * 0.2
        } else {
          dir.normalize()
        }
        
        const baseSpread = maxSize * 0.25
        const distanceFactor = Math.min(distance / maxSize, 1.0)
        const additionalSpread = distanceFactor * maxSize * 0.35
        const totalSpread = baseSpread + additionalSpread
        
        const newWorldPos = originalWorldPos.clone().add(dir.multiplyScalar(totalSpread))
        
        mesh.parent?.updateMatrixWorld()
        let localNewPos: THREE.Vector3
        try {
          localNewPos = mesh.parent!.worldToLocal(newWorldPos)
        } catch (e) {
          const localCenter = mesh.parent!.worldToLocal(centerWorld.clone())
          const localDir = (mesh.userData.originalPos as THREE.Vector3).clone().sub(localCenter)
          const localDist = localDir.length()
          if (localDist > 0.01) {
            localDir.normalize()
          } else {
            localDir.set(0, 1, 0)
          }
          localNewPos = (mesh.userData.originalPos as THREE.Vector3).clone().add(localDir.multiplyScalar(totalSpread))
        }
        
        const maxBound = maxSize * 2.5
        localNewPos.x = Math.max(-maxBound, Math.min(maxBound, localNewPos.x))
        localNewPos.y = Math.max(-maxBound, Math.min(maxBound, localNewPos.y))
        localNewPos.z = Math.max(-maxBound, Math.min(maxBound, localNewPos.z))
        
        animateMeshPosition(mesh, mesh.userData.originalPos as THREE.Vector3, localNewPos, 1.0)
      })
      
      setIsDecomposed(true)
    } else {
      allMeshes.forEach((mesh) => {
        if (mesh.userData.originalPos) {
          animateMeshPosition(mesh, mesh.position.clone(), mesh.userData.originalPos as THREE.Vector3, 0.8)
          if (mesh.userData.originalVisible !== undefined) {
            mesh.visible = mesh.userData.originalVisible
          }
        }
      })
      setIsDecomposed(false)
    }
  }, [isDecomposed])

  const animateMeshPosition = (mesh: THREE.Mesh | THREE.Vector3, startPos: THREE.Vector3, targetPos: THREE.Vector3, duration: number) => {
    const startTime = Date.now()
    const start = startPos.clone()
    const target = targetPos.clone()
    
    function animate() {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      
      if (mesh instanceof THREE.Mesh) {
        mesh.position.lerpVectors(start, target, eased)
      } else {
        mesh.lerpVectors(start, target, eased)
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        if (mesh instanceof THREE.Mesh) {
          mesh.position.copy(target)
        } else {
          mesh.copy(target)
        }
      }
    }
    animate()
  }

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <div 
      className={`car-simulator-container ${!showSimulatorSidebar ? 'sidebar-hidden' : ''}`}
      data-in-dialog={isInDialog ? 'true' : 'false'}
    >
      <div id="canvas-container" ref={canvasRef} className={showOverview ? 'overview-open' : ''}></div>

      {/* Overview Right Sidebar */}
      <div id="overview-sidebar" className={showOverview ? 'active' : 'hidden'}>
        <div className="overview-header">
          <h2>Engine Components</h2>
          <button className="close-btn" onClick={() => setShowOverview(false)}>×</button>
        </div>
        <div className="overview-content">
          <div className="part-card">
            <div className="card-image">
              <img src="/car/modelinfo.jpg" alt="V8 Engine Overview" />
            </div>
            <div className="card-content">
              <h3>V8 Engine Block</h3>
              <p>The core of the engine, housing all cylinders and providing the foundation for the entire powertrain system.</p>
            </div>
          </div>
          <div className="part-card">
            <div className="card-image">
              <img src="/car/1.PNG" alt="Exploded Engine View" />
            </div>
            <div className="card-content">
              <h3>Complete Engine Assembly</h3>
              <p>Exploded view showing all major components including cylinder heads, valve covers, supercharger, carburetor, and exhaust headers.</p>
            </div>
          </div>
          <div className="part-card">
            <div className="card-image">
              <img src="/car/2.PNG" alt="Supercharger & Intake" />
            </div>
            <div className="card-content">
              <h3>Supercharger & Intake System</h3>
              <p>Forced induction system with individual throttle bodies and velocity stacks. Compresses air for increased power output.</p>
            </div>
          </div>
          <div className="part-card">
            <div className="card-image">
              <img src="/car/3.PNG" alt="Carburetor & Accessories" />
            </div>
            <div className="card-content">
              <h3>Carburetor & Accessories</h3>
              <p>Multi-barrel carburetor system with water pump, pulleys, and bearings. Manages fuel-air mixture delivery.</p>
            </div>
          </div>
          <div className="part-card">
            <div className="card-image">
              <img src="/car/4.PNG" alt="Cylinder Head & Valve Cover" />
            </div>
            <div className="card-content">
              <h3>Cylinder Head & Valve Cover</h3>
              <p>Seals the top of cylinders, houses valves and spark plugs. Valve cover protects internal components and displays engine branding.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Component Models Submenu */}
      <div id="component-submenu" className={`component-submenu ${showComponentSubmenu ? 'visible' : ''}`}
        onMouseEnter={() => setShowComponentSubmenu(true)}
        onMouseLeave={() => setShowComponentSubmenu(false)}
      >
        <div className="submenu-header">
          <h3>Car Component Models</h3>
        </div>
        <div className="submenu-content">
          {['8v Engine', 'V6 Turbo Engine', 'V12 Supercharged', 'Inline 4 Cylinder', 'Rotary Engine', 'Hybrid Powertrain', 'Electric Motor', 'Diesel Engine', 'V8 Hemi', 'Flat 6 Boxer', 'V10 Racing', 'Twin Turbo V8', 'Inline 6 Cylinder', 'W16 Quad Turbo', 'V8 Supercharged', 'Hybrid V6', 'Electric Dual Motor', 'V8 Diesel', 'Inline 5 Cylinder', 'V8 Bi-Turbo'].map((item, idx) => (
            <div key={idx} className="model-item">{item}</div>
          ))}
        </div>
        <div className="scroll-indicator"></div>
      </div>

      {/* Info Panel */}
      {showInfoPanel && selectedPart && (
        <div id="info-panel" className="active">
          <button className="close-btn" onClick={() => deselectComponent()}>×</button>
          <h2>{selectedPart.title}</h2>
          <div className="label">Function</div>
          <p>{selectedPart.desc}</p>
          <div className="label">Materials</div>
          <p>{selectedPart.materials}</p>
          <div className="label">Maintenance</div>
          <p>{selectedPart.maint}</p>
          <div className="label">ECU Role</div>
          <p>{selectedPart.ecu}</p>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        className="simulator-sidebar-toggle"
        onClick={() => setShowSimulatorSidebar(!showSimulatorSidebar)}
        aria-label="Toggle simulator sidebar"
      >
        <Layers className="w-5 h-5" />
      </button>

      {/* Professional Left Sidebar */}
      <div id="sidebar" className={showSimulatorSidebar ? 'visible' : 'hidden'}>
        <div className="sidebar-section">
          <div className={`section-header ${openSections.component ? 'active' : ''}`} onClick={() => toggleSection('component')}>
            <span>Component</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.component && (
            <div className="section-content active">
              <div className="car-component-item"
                onMouseEnter={() => setShowComponentSubmenu(true)}
                onMouseLeave={() => setTimeout(() => setShowComponentSubmenu(false), 200)}
              >
                <span className="car-component-label">Car Component</span>
                <span className="arrow">▶</span>
              </div>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className={`section-header ${openSections.overview ? 'active' : ''}`} onClick={() => toggleSection('overview')}>
            <span>Overview</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.overview && (
            <div className="section-content active">
              <button className="sidebar-btn" onClick={() => setShowOverview(true)}>Show Parts</button>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className={`section-header ${openSections.view ? 'active' : ''}`} onClick={() => toggleSection('view')}>
            <span>View</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.view && (
            <div className="section-content active">
              <button className="sidebar-btn" onClick={() => setWireframeMode(!wireframeMode)}>
                {wireframeMode ? "Solid" : "Wireframe"}
              </button>
              <button className="sidebar-btn" onClick={() => setBgMode(bgMode === 'dark' ? 'grey' : 'dark')}>
                {bgMode === 'dark' ? "Dark" : "Grey"}
              </button>
              <button className="sidebar-btn" onClick={() => {
                if (cameraRef.current && controlsRef.current) {
                  cameraRef.current.position.set(3, 2, 3)
                  controlsRef.current.target.set(0, 0, 0)
                  controlsRef.current.update()
                }
                if (carControllerRef.current) {
                  if (carControllerRef.current.state.exploded) {
                    carControllerRef.current.toggleExplodedView()
                  }
                  if (carControllerRef.current.state.isDriving) {
                    carControllerRef.current.setDrivingMode(false)
                    setIsDriving(false)
                  }
                }
                deselectComponent()
              }}>Reset View</button>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className={`section-header ${openSections.simulation ? 'active' : ''}`} onClick={() => toggleSection('simulation')}>
            <span>Simulation</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.simulation && (
            <div className="section-content active">
              <button className="sidebar-btn" onClick={() => {
                setIsDriving(!isDriving)
              }}>
                {isDriving ? "Stop" : "Drive Mode"}
              </button>
              {isDriving && (
                <div className="sub-menu">
                  <button className="sidebar-btn sub-btn"
                    onMouseDown={() => setAccelerating(true)}
                    onMouseUp={() => setAccelerating(false)}
                    onMouseLeave={() => setAccelerating(false)}
                  >Accelerate</button>
                  <button className="sidebar-btn sub-btn"
                    onMouseDown={() => setBraking(true)}
                    onMouseUp={() => setBraking(false)}
                    onMouseLeave={() => setBraking(false)}
                  >Brake</button>
                  <div className="control-row">
                    <label>Steering</label>
                    <input type="range" min="-30" max="30" value={steeringValue}
                      onChange={(e) => setSteeringValue(Number(e.target.value))}
                    />
                    <span>{steeringValue}°</span>
                  </div>
                  <div className="speed-display">
                    Speed: <span>{speed}</span> mph
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className={`section-header ${openSections.display ? 'active' : ''}`} onClick={() => toggleSection('display')}>
            <span>Display</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.display && (
            <div className="section-content active">
              <button className="sidebar-btn" onClick={() => {
                if (carControllerRef.current) {
                  carControllerRef.current.toggleExplodedView()
                }
              }}>Exploded View</button>
              <button className="sidebar-btn" onClick={handleDecompose}>
                {isDecomposed ? 'Compose' : 'Decompose'}
              </button>
              <button className="sidebar-btn" onClick={() => setShowVisibilityControls(!showVisibilityControls)}>Visibility</button>
              {showVisibilityControls && (
                <div className="sub-menu">
                  {['chassis', 'engine_block', 'piston_1', 'ecu', 'battery', 'radiator'].map(part => (
                    <label key={part} className="checkbox-label">
                      <input type="checkbox" defaultChecked data-part={part} />
                      {part.charAt(0).toUpperCase() + part.slice(1).replace('_', ' ')}
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <div className={`section-header ${openSections.customize ? 'active' : ''}`} onClick={() => toggleSection('customize')}>
            <span>Customize</span>
            <span className="arrow">▶</span>
          </div>
          {openSections.customize && (
            <div className="section-content active">
              <div className="color-control">
                <label>Chassis</label>
                <input type="color" defaultValue="#cc0000" onChange={(e) => {
                  if (carControllerRef.current) {
                    carControllerRef.current.changePartColor('chassis', e.target.value)
                  }
                }} />
              </div>
              <div className="color-control">
                <label>Engine</label>
                <input type="color" defaultValue="#333333" onChange={(e) => {
                  if (carControllerRef.current) {
                    carControllerRef.current.changePartColor('engine_block', e.target.value)
                  }
                }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

