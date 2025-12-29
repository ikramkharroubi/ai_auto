// PhysicsController.js - Cannon-es Physics Integration
export class PhysicsController {
    constructor(world, carGroup, CANNON) {
        this.world = world;
        this.carGroup = carGroup;
        this.CANNON = CANNON;
        this.carBody = null;
        this.wheelBodies = [];
        this.vehicle = null;
        this.chassisBody = null;
        
        this.initPhysics();
    }

    initPhysics() {
        // Create physics body for car chassis
        const chassisShape = new this.CANNON.Box(new this.CANNON.Vec3(2, 0.5, 1));
        this.chassisBody = new this.CANNON.Body({ mass: 1500 }); // 1500 kg
        this.chassisBody.addShape(chassisShape);
        this.chassisBody.position.set(0, 1, 0);
        this.chassisBody.angularVelocity.set(0, 0, 0);
        this.chassisBody.angularDamping = 0.4;
        this.world.add(this.chassisBody);

        // Create vehicle
        this.vehicle = new this.CANNON.RaycastVehicle({
            chassisBody: this.chassisBody
        });

        // Vehicle tuning
        const wheelOptions = {
            radius: 0.4,
            directionLocal: new this.CANNON.Vec3(0, -1, 0),
            suspensionStiffness: 30,
            suspensionRestLength: 0.3,
            frictionSlip: 1.4,
            dampingRelaxation: 2.3,
            dampingCompression: 4.4,
            maxSuspensionForce: 100000,
            rollInfluence: 0.01,
            axleLocal: new this.CANNON.Vec3(-1, 0, 0),
            chassisConnectionPointLocal: new this.CANNON.Vec3(1, 0, 1),
            maxSuspensionTravel: 0.3,
            customSlidingRotationalSpeed: -30,
            useCustomSlidingRotationalSpeed: true
        };

        // Add wheels
        const wheelPositions = [
            new this.CANNON.Vec3(1.2, 0, 1.1),   // Front left
            new this.CANNON.Vec3(1.2, 0, -1.1),  // Front right
            new this.CANNON.Vec3(-1.2, 0, 1.1), // Rear left
            new this.CANNON.Vec3(-1.2, 0, -1.1) // Rear right
        ];

        wheelPositions.forEach((pos, index) => {
            const wheelInfo = { ...wheelOptions };
            wheelInfo.chassisConnectionPointLocal = pos;
            this.vehicle.addWheel(wheelInfo);
        });

        this.vehicle.addToWorld(this.world);

        // Store wheel bodies
        this.wheelBodies = this.vehicle.wheelInfos.map((wheel, index) => {
            return {
                info: wheel,
                body: this.vehicle.wheelBodies[index]
            };
        });
    }

    // Apply engine force
    applyEngineForce(force) {
        this.vehicle.applyEngineForce(force, 2); // Rear left
        this.vehicle.applyEngineForce(force, 3); // Rear right
    }

    // Apply steering
    setSteering(angle) {
        this.vehicle.setSteeringValue(angle, 0); // Front left
        this.vehicle.setSteeringValue(angle, 1); // Front right
    }

    // Apply braking
    applyBrake(brakeForce) {
        for (let i = 0; i < 4; i++) {
            this.vehicle.setBrake(brakeForce, i);
        }
    }

    // Sync visual meshes with physics bodies
    syncVisuals(carController) {
        // Sync chassis
        if (this.chassisBody && carController.parts['chassis']) {
            const chassis = carController.parts['chassis'];
            chassis.position.copy(this.chassisBody.position);
            chassis.quaternion.copy(this.chassisBody.quaternion);
        }

        // Sync wheels
        const wheelNames = ['wheel_fl', 'wheel_fr', 'wheel_bl', 'wheel_br'];
        this.wheelBodies.forEach((wheel, index) => {
            const wheelMesh = carController.parts[wheelNames[index]];
            if (wheelMesh && wheel.body) {
                wheelMesh.position.copy(wheel.body.position);
                wheelMesh.quaternion.copy(wheel.body.quaternion);
            }
        });
    }

    // Update physics world
    update(deltaTime) {
        this.world.step(deltaTime);
    }

    // Reset vehicle position
    reset() {
        this.chassisBody.position.set(0, 1, 0);
        this.chassisBody.quaternion.set(0, 0, 0, 1);
        this.chassisBody.velocity.set(0, 0, 0);
        this.chassisBody.angularVelocity.set(0, 0, 0);
    }
}

