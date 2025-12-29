// carData.js - Comprehensive Component Database
export const carData = {
    "chassis": {
        title: "Carbon Fiber Chassis",
        description: "The structural skeleton of the vehicle. Made from reinforced carbon fiber for high rigidity and low weight. Provides the foundation for all other components.",
        materials: "T700 Carbon Fiber, Aluminum honeycomb core, Epoxy resin",
        maintenance: "Check for stress fractures every 10,000 miles. Inspect mounting points annually.",
        ecuRole: "N/A - Structural component"
    },
    "wheel_fl": {
        title: "Front Left Wheel",
        description: "20-inch forged alloy rim with high-performance sport tires. Provides traction and supports vehicle weight.",
        materials: "Forged aluminum alloy, High-performance rubber compound",
        maintenance: "Rotate tires every 5,000 miles. Check pressure monthly (32 PSI). Inspect for wear patterns.",
        ecuRole: "ABS sensors monitor wheel speed for traction control"
    },
    "wheel_fr": {
        title: "Front Right Wheel",
        description: "20-inch forged alloy rim with high-performance sport tires. Provides traction and supports vehicle weight.",
        materials: "Forged aluminum alloy, High-performance rubber compound",
        maintenance: "Rotate tires every 5,000 miles. Check pressure monthly (32 PSI). Inspect for wear patterns.",
        ecuRole: "ABS sensors monitor wheel speed for traction control"
    },
    "wheel_bl": {
        title: "Rear Left Wheel",
        description: "20-inch forged alloy rim with high-performance sport tires. Provides traction and supports vehicle weight.",
        materials: "Forged aluminum alloy, High-performance rubber compound",
        maintenance: "Rotate tires every 5,000 miles. Check pressure monthly (32 PSI). Inspect for wear patterns.",
        ecuRole: "ABS sensors monitor wheel speed for traction control"
    },
    "wheel_br": {
        title: "Rear Right Wheel",
        description: "20-inch forged alloy rim with high-performance sport tires. Provides traction and supports vehicle weight.",
        materials: "Forged aluminum alloy, High-performance rubber compound",
        maintenance: "Rotate tires every 5,000 miles. Check pressure monthly (32 PSI). Inspect for wear patterns.",
        ecuRole: "ABS sensors monitor wheel speed for traction control"
    },
    "engine_block": {
        title: "V8 Twin-Turbo Engine Block",
        description: "4.0L displacement producing 600HP. Features direct injection, dry-sump lubrication, and forged internals. The heart of the vehicle's powertrain.",
        materials: "Cast aluminum block, Forged steel crankshaft, Titanium connecting rods",
        maintenance: "Oil change required every 3,000 miles. Check coolant levels weekly. Inspect belts every 15,000 miles.",
        ecuRole: "ECU controls fuel injection timing, turbo boost pressure, and ignition timing"
    },
    "piston_1": {
        title: "Piston #1",
        description: "Forged aluminum piston with compression rings. Converts combustion energy into mechanical motion. Part of the V8 engine's reciprocating assembly.",
        materials: "Forged 4032 aluminum, Chrome-plated compression rings",
        maintenance: "Inspect during major service (60,000 miles). Check ring gap and piston clearance.",
        ecuRole: "ECU calculates optimal fuel-air mixture for each cylinder based on piston position"
    },
    "piston_2": {
        title: "Piston #2",
        description: "Forged aluminum piston with compression rings. Converts combustion energy into mechanical motion.",
        materials: "Forged 4032 aluminum, Chrome-plated compression rings",
        maintenance: "Inspect during major service (60,000 miles). Check ring gap and piston clearance.",
        ecuRole: "ECU calculates optimal fuel-air mixture for each cylinder based on piston position"
    },
    "door_fl": {
        title: "Front Left Door",
        description: "Lightweight aluminum door with power windows and locks. Features side impact protection beams.",
        materials: "Aluminum outer skin, Steel reinforcement beams, Tempered glass",
        maintenance: "Lubricate hinges annually. Check window regulator every 2 years.",
        ecuRole: "Body Control Module (BCM) manages power locks, windows, and door ajar sensors"
    },
    "door_fr": {
        title: "Front Right Door",
        description: "Lightweight aluminum door with power windows and locks. Features side impact protection beams.",
        materials: "Aluminum outer skin, Steel reinforcement beams, Tempered glass",
        maintenance: "Lubricate hinges annually. Check window regulator every 2 years.",
        ecuRole: "Body Control Module (BCM) manages power locks, windows, and door ajar sensors"
    },
    "door_bl": {
        title: "Rear Left Door",
        description: "Lightweight aluminum door with power windows and locks. Features side impact protection beams.",
        materials: "Aluminum outer skin, Steel reinforcement beams, Tempered glass",
        maintenance: "Lubricate hinges annually. Check window regulator every 2 years.",
        ecuRole: "Body Control Module (BCM) manages power locks, windows, and door ajar sensors"
    },
    "door_br": {
        title: "Rear Right Door",
        description: "Lightweight aluminum door with power windows and locks. Features side impact protection beams.",
        materials: "Aluminum outer skin, Steel reinforcement beams, Tempered glass",
        maintenance: "Lubricate hinges annually. Check window regulator every 2 years.",
        ecuRole: "Body Control Module (BCM) manages power locks, windows, and door ajar sensors"
    },
    "ecu": {
        title: "Engine Control Unit (ECU)",
        description: "The brain of the vehicle. A sophisticated computer that monitors and controls engine performance, emissions, and efficiency. Processes data from 50+ sensors in real-time.",
        materials: "Printed circuit board, Silicon microprocessors, Aluminum housing",
        maintenance: "No routine maintenance required. Check for error codes via OBD-II port if issues arise.",
        ecuRole: "Central processing unit that coordinates all engine functions: fuel injection, ignition timing, turbo boost, emissions control, and diagnostic monitoring"
    },
    "battery": {
        title: "Lithium-Ion Battery",
        description: "12V lithium-ion battery providing power to all electrical systems. Features advanced thermal management and fast charging capability.",
        materials: "Lithium-ion cells, Battery management system (BMS), Aluminum casing",
        maintenance: "Check voltage monthly. Replace every 5-7 years. Keep terminals clean.",
        ecuRole: "ECU monitors battery voltage and state of charge. Manages charging system and load distribution"
    },
    "radiator": {
        title: "Aluminum Radiator",
        description: "High-efficiency cooling system that dissipates engine heat. Features dual-pass design for optimal thermal management.",
        materials: "Aluminum fins and tubes, Plastic end tanks, Coolant (50/50 mix)",
        maintenance: "Flush coolant every 30,000 miles. Check for leaks monthly. Inspect fins for damage.",
        ecuRole: "ECU controls electric cooling fan speed based on engine temperature sensors"
    },
    "steering_wheel": {
        title: "Steering System",
        description: "Electric power steering with variable assist. Provides precise control and feedback. Includes steering angle sensor.",
        materials: "Leather-wrapped wheel, Aluminum hub, Electric motor assist",
        maintenance: "Check alignment annually. Inspect power steering fluid (if applicable) every 15,000 miles.",
        ecuRole: "ECU receives steering angle input and adjusts power assist based on speed and driving conditions"
    },
    "belt": {
        title: "Serpentine Belt",
        description: "Multi-ribbed belt driving alternator, water pump, power steering pump, and A/C compressor. Critical for engine operation.",
        materials: "Reinforced rubber with fiber cords, Poly-V design",
        maintenance: "Inspect every 15,000 miles. Replace every 60,000-90,000 miles or if cracks appear.",
        ecuRole: "ECU monitors belt-driven components but doesn't directly control the belt"
    },
    "crankshaft": {
        title: "Crankshaft",
        description: "Forged steel crankshaft that converts reciprocating piston motion into rotational power. The backbone of the engine's power delivery system.",
        materials: "Forged 4340 steel, Precision balanced, Micro-polished journals",
        maintenance: "Inspect during major rebuild (100,000+ miles). Check for bearing wear and balance.",
        ecuRole: "ECU uses crankshaft position sensor (CKP) to determine engine timing and RPM"
    },
    "camshaft": {
        title: "Camshaft",
        description: "Controls valve timing and lift. Features variable valve timing (VVT) for optimal performance across RPM range.",
        materials: "Billet steel, Hardened lobes, Precision ground",
        maintenance: "Inspect timing chain/belt every 60,000 miles. Check for lobe wear during major service.",
        ecuRole: "ECU controls variable valve timing (VVT) solenoids to optimize valve timing based on load and RPM"
    },
    "valve_intake": {
        title: "Intake Valve",
        description: "Allows air-fuel mixture into combustion chamber. Features sodium-filled stem for heat dissipation.",
        materials: "Stainless steel head, Titanium stem, Hardened seat",
        maintenance: "Inspect valve clearance every 30,000 miles. Check for carbon buildup.",
        ecuRole: "ECU controls intake valve timing via VVT system to optimize air-fuel mixture"
    },
    "valve_exhaust": {
        title: "Exhaust Valve",
        description: "Releases combustion gases from cylinder. Designed to withstand extreme temperatures.",
        materials: "Inconel head, Stellite face, Hardened seat",
        maintenance: "Inspect valve clearance every 30,000 miles. Check for warping or burning.",
        ecuRole: "ECU controls exhaust valve timing for optimal scavenging and emissions control"
    },
    "connecting_rod": {
        title: "Connecting Rod",
        description: "Links piston to crankshaft, transferring combustion force. Forged for maximum strength.",
        materials: "Forged 4340 steel, H-beam design, ARP bolts",
        maintenance: "Inspect during major rebuild. Check for stretch and bearing wear.",
        ecuRole: "N/A - Mechanical component, but ECU monitors load through knock sensors"
    },
    "cylinder_head": {
        title: "Cylinder Head",
        description: "Seals the top of cylinders and houses valves, spark plugs, and fuel injectors. Critical for compression.",
        materials: "Aluminum alloy, Hardened valve seats, Precision machined",
        maintenance: "Check head gasket every 60,000 miles. Inspect for warping during major service.",
        ecuRole: "ECU controls fuel injectors and spark plugs mounted in cylinder head"
    },
    "turbocharger": {
        title: "Twin Turbocharger",
        description: "Forced induction system compressing intake air for increased power. Features twin-scroll design for reduced lag.",
        materials: "Cast iron housing, Inconel turbine wheel, Ceramic ball bearings",
        maintenance: "Check boost pressure regularly. Inspect for oil leaks. Replace every 100,000 miles.",
        ecuRole: "ECU controls wastegate and boost pressure via electronic boost controller"
    },
    "intercooler": {
        title: "Intercooler",
        description: "Cools compressed air from turbocharger, increasing air density and power output.",
        materials: "Aluminum core, Plastic end tanks, Bar-and-plate design",
        maintenance: "Inspect for damage and blockages. Clean fins every 30,000 miles.",
        ecuRole: "ECU monitors intake air temperature (IAT) sensor to adjust fuel mixture"
    },
    "fuel_injector": {
        title: "Fuel Injector",
        description: "High-pressure direct injection system delivering precise fuel amounts. Features multi-hole nozzle for optimal atomization.",
        materials: "Stainless steel body, Piezoelectric actuator, Diamond-coated nozzle",
        maintenance: "Clean every 30,000 miles. Replace every 100,000 miles or if flow rate degrades.",
        ecuRole: "ECU controls injector pulse width and timing for optimal fuel delivery"
    },
    "spark_plug": {
        title: "Spark Plug",
        description: "Ignites air-fuel mixture in combustion chamber. Iridium-tipped for longevity and performance.",
        materials: "Iridium center electrode, Platinum side electrode, Ceramic insulator",
        maintenance: "Replace every 30,000-60,000 miles. Check gap during service.",
        ecuRole: "ECU controls ignition timing and spark energy based on engine conditions"
    },
    "oil_pump": {
        title: "Oil Pump",
        description: "Circulates engine oil through lubrication system. Dry-sump design for high-performance applications.",
        materials: "Aluminum housing, Steel gears, High-pressure seals",
        maintenance: "Check oil pressure regularly. Inspect during major service.",
        ecuRole: "ECU monitors oil pressure sensor and can trigger warnings if pressure drops"
    },
    "water_pump": {
        title: "Water Pump",
        description: "Circulates coolant through engine and radiator. Electric design for precise control.",
        materials: "Aluminum housing, Ceramic impeller, Sealed bearings",
        maintenance: "Inspect every 60,000 miles. Check for leaks and bearing wear.",
        ecuRole: "ECU controls electric water pump speed based on engine temperature"
    }
};

