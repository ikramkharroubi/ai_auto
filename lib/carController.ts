// CarController.ts - Modular Car Logic and Animation Controller
import * as THREE from 'three'

export interface CarState {
  doorsOpen: { fl: boolean; fr: boolean; bl: boolean; br: boolean }
  isDriving: boolean
  speed: number
  steeringAngle: number
  exploded: boolean
}

export class CarController {
  carGroup: THREE.Group
  parts: Record<string, THREE.Mesh | THREE.Object3D> = {}
  animations: Record<string, any> = {}
  state: CarState = {
    doorsOpen: { fl: false, fr: false, bl: false, br: false },
    isDriving: false,
    speed: 0,
    steeringAngle: 0,
    exploded: false
  }

  constructor(carGroup: THREE.Group) {
    this.carGroup = carGroup
    this.initParts()
  }

  initParts() {
    // Store references to all car parts
    this.carGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        this.parts[child.name] = child
        // Store original transforms
        if (!child.userData.originalPos) {
          child.userData.originalPos = child.position.clone()
        }
        if (!child.userData.originalRot) {
          child.userData.originalRot = child.rotation.clone()
        }
      }
    })
  }

  // Door Operations
  toggleDoor(doorName: string) {
    const door = this.parts[doorName]
    if (!door) return

    const doorKey = doorName.split('_')[1] as 'fl' | 'fr' | 'bl' | 'br'
    const isOpen = this.state.doorsOpen[doorKey] || false
    const newState = !isOpen
    this.state.doorsOpen[doorKey] = newState

    // Animate door opening (rotate around hinge)
    const targetRotation = newState ? Math.PI / 3 : 0 // 60 degrees
    this.animateRotation(door, 'y', targetRotation, 0.5)
  }

  // Engine Animations
  animatePistons(deltaTime: number) {
    if (!this.state.isDriving) return

    // Animate pistons moving up and down with realistic 4-stroke cycle
    const time = Date.now() * 0.005
    const rpm = this.state.speed * 100 // Convert speed to RPM
    const stroke = 0.15 // Piston stroke length
    
    // V8 firing order: 1-8-4-3-6-5-7-2 (simplified to 8 pistons)
    const firingOrder = [0, Math.PI, Math.PI/2, 3*Math.PI/2, Math.PI/4, 5*Math.PI/4, 3*Math.PI/4, 7*Math.PI/4]
    
    for (let i = 1; i <= 8; i++) {
      const piston = this.parts[`piston_${i}`] || this.parts[`piston_${(i % 2) + 1}`]
      if (piston && piston instanceof THREE.Mesh) {
        const phase = firingOrder[i - 1] || (i * Math.PI / 4)
        piston.position.y = (piston.userData.originalPos as THREE.Vector3).y + Math.sin(time * rpm * 0.01 + phase) * stroke
      }
    }
  }

  animateCrankshaft(deltaTime: number) {
    if (!this.state.isDriving) return
    
    const crankshaft = this.parts['crankshaft']
    if (crankshaft && crankshaft instanceof THREE.Mesh) {
      const rpm = this.state.speed * 100
      crankshaft.rotation.z += deltaTime * rpm * 0.01
    }
  }

  animateCamshaft(deltaTime: number) {
    if (!this.state.isDriving) return
    
    const camshaft = this.parts['camshaft']
    if (camshaft && camshaft instanceof THREE.Mesh) {
      // Camshaft rotates at half crankshaft speed
      const rpm = this.state.speed * 100
      camshaft.rotation.z += deltaTime * rpm * 0.005
    }
  }

  animateValves(deltaTime: number) {
    if (!this.state.isDriving) return
    
    const time = Date.now() * 0.005
    const rpm = this.state.speed * 100
    
    // Animate intake and exhaust valves
    for (let i = 1; i <= 8; i++) {
      const intakeValve = this.parts[`valve_intake_${i}`] || this.parts['valve_intake']
      const exhaustValve = this.parts[`valve_exhaust_${i}`] || this.parts['valve_exhaust']
      
      if (intakeValve && intakeValve instanceof THREE.Mesh) {
        // Intake valve opens during intake stroke
        const phase = (i * Math.PI / 4)
        const lift = Math.max(0, Math.sin(time * rpm * 0.01 + phase)) * 0.05
        intakeValve.position.y = (intakeValve.userData.originalPos as THREE.Vector3).y + lift
      }
      
      if (exhaustValve && exhaustValve instanceof THREE.Mesh) {
        // Exhaust valve opens during exhaust stroke
        const phase = (i * Math.PI / 4) + Math.PI
        const lift = Math.max(0, Math.sin(time * rpm * 0.01 + phase)) * 0.05
        exhaustValve.position.y = (exhaustValve.userData.originalPos as THREE.Vector3).y + lift
      }
    }
  }

  animateBelt(deltaTime: number) {
    const belt = this.parts['belt']
    if (belt && belt instanceof THREE.Mesh && this.state.isDriving) {
      const rpm = this.state.speed * 100
      belt.rotation.z += deltaTime * rpm * 0.01
    }
  }

  animateTurbo(deltaTime: number) {
    if (!this.state.isDriving) return
    
    const turbo = this.parts['turbocharger']
    if (turbo && turbo instanceof THREE.Mesh) {
      const rpm = this.state.speed * 100
      // Turbo spins much faster than engine
      turbo.rotation.z += deltaTime * rpm * 0.1
    }
  }

  // Wheel Operations
  rotateWheels(deltaTime: number, speed: number) {
    const wheelNames = ['wheel_fl', 'wheel_fr', 'wheel_bl', 'wheel_br']
    wheelNames.forEach(name => {
      const wheel = this.parts[name]
      if (wheel && wheel instanceof THREE.Mesh) {
        wheel.rotation.x -= speed * deltaTime
      }
    })
  }

  steerWheels(angle: number) {
    this.state.steeringAngle = angle
    const frontWheels = [this.parts['wheel_fl'], this.parts['wheel_fr']]
    frontWheels.forEach(wheel => {
      if (wheel && wheel instanceof THREE.Mesh) {
        wheel.rotation.z = angle
      }
    })
  }

  // Driving Simulation
  setDrivingMode(enabled: boolean) {
    this.state.isDriving = enabled
    if (!enabled) {
      this.state.speed = 0
      this.steerWheels(0)
    }
  }

  accelerate(deltaTime: number) {
    if (this.state.isDriving) {
      this.state.speed = Math.min(this.state.speed + deltaTime * 5, 10) // Max speed
    }
  }

  brake(deltaTime: number) {
    this.state.speed = Math.max(this.state.speed - deltaTime * 8, 0)
  }

  // Exploded View
  toggleExplodedView() {
    this.state.exploded = !this.state.exploded
    const offset = this.state.exploded ? 1.5 : 0

    // Move engine up
    const engine = this.parts['engine_block']
    if (engine && engine instanceof THREE.Mesh) {
      const targetY = (engine.userData.originalPos as THREE.Vector3).y + offset
      this.animatePosition(engine, 'y', targetY, 1.0)
    }

    // Move ECU out
    const ecu = this.parts['ecu']
    if (ecu && ecu instanceof THREE.Mesh) {
      const targetZ = (ecu.userData.originalPos as THREE.Vector3).z + (this.state.exploded ? 0.8 : 0)
      this.animatePosition(ecu, 'z', targetZ, 1.0)
    }

    // Move battery out
    const battery = this.parts['battery']
    if (battery && battery instanceof THREE.Mesh) {
      const targetX = (battery.userData.originalPos as THREE.Vector3).x + (this.state.exploded ? 0.6 : 0)
      this.animatePosition(battery, 'x', targetX, 1.0)
    }
  }

  // Animation Helpers
  animatePosition(object: THREE.Object3D, axis: 'x' | 'y' | 'z', target: number, duration: number) {
    const start = object.position[axis]
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = this.easeInOutCubic(progress)
      
      object.position[axis] = start + (target - start) * eased
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    animate()
  }

  animateRotation(object: THREE.Object3D, axis: 'x' | 'y' | 'z', target: number, duration: number) {
    const start = object.rotation[axis]
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = this.easeInOutCubic(progress)
      
      object.rotation[axis] = start + (target - start) * eased
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    animate()
  }

  easeInOutCubic(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  // Color Customization
  changePartColor(partName: string, color: string) {
    const part = this.parts[partName]
    if (part && part instanceof THREE.Mesh && part.material) {
      const material = part.material as THREE.MeshStandardMaterial
      if (material) {
        material.color.set(color)
      }
    }
  }

  // Update loop
  update(deltaTime: number) {
    if (this.state.isDriving) {
      this.rotateWheels(deltaTime, this.state.speed)
      this.animatePistons(deltaTime)
      this.animateCrankshaft(deltaTime)
      this.animateCamshaft(deltaTime)
      this.animateValves(deltaTime)
      this.animateBelt(deltaTime)
      this.animateTurbo(deltaTime)
      
      // Chassis bobbing effect
      const chassis = this.parts['chassis']
      if (chassis && chassis instanceof THREE.Mesh) {
        const time = Date.now() * 0.005
        chassis.position.y = (chassis.userData.originalPos as THREE.Vector3).y + Math.sin(time * 5) * 0.02
      }
    }
  }
}

