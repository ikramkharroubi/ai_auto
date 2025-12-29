# Interactive 3D Car Simulator - Advanced Edition

A comprehensive web-based 3D car simulator built with Three.js, featuring detailed component visualization, interactive controls, and educational content.

## 🚀 Features

### 3D Visualization
- **Realistic Car Model**: Procedural 3D car with all major components
- **Detailed Components**: Engine, chassis, wheels, doors, ECU, battery, radiator, pistons, steering system
- **Interactive Selection**: Click any component to view detailed information
- **Highlighting**: Selected components glow with a cyan highlight

### Interactive Controls
- **Camera Controls**: Zoom, rotate, and pan using mouse/touch
- **Door Operations**: Open/close all four doors with smooth animations
- **Exploded View**: Separate components to explore internal structure
- **Component Visibility**: Show/hide individual parts
- **Color Customization**: Change chassis and engine colors in real-time

### Driving Simulation
- **Drive Mode**: Toggle realistic driving simulation
- **Acceleration/Braking**: Interactive controls for speed
- **Steering**: Adjustable steering angle with visual feedback
- **Wheel Rotation**: Wheels spin based on speed
- **Piston Animation**: Engine pistons move in realistic motion
- **Belt Animation**: Serpentine belt rotates during operation

### Educational Layer
- **Component Information**: Detailed specs for each part
- **Materials**: Lists materials used in construction
- **Maintenance Tips**: Service recommendations for each component
- **ECU Role**: Explains how the Engine Control Unit manages each component
- **Real-time Updates**: Information panel updates as you select parts

## 📁 Project Structure

```
/car
  ├── /assets
  │    └── /models          (Place your .glb/.obj models here)
  ├── /css
  │    └── style.css        (UI styling with responsive design)
  ├── /js
  │    ├── carData.js       (Component database with specs)
  │    ├── CarController.js (Car logic and animations)
  │    └── AnimationController.js (Smooth animation utilities)
  ├── index.html            (Main application)
  └── README.md            (This file)
```

## 🛠️ Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Python 3.x OR Node.js (for local server)

### Running Locally

**Option 1: Python HTTP Server**
```bash
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Option 2: Node.js (npx serve)**
```bash
npx serve
```
Then open the URL shown in terminal (usually `http://localhost:3000`)

**Option 3: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

## 🎮 How to Use

### Basic Interaction
1. **Select Components**: Click any car part to view its information
2. **Camera Control**: 
   - Left-click + drag: Rotate
   - Right-click + drag: Pan
   - Scroll: Zoom in/out
3. **Close Info Panel**: Click the × button or click outside

### Door Controls
- Use the "Doors" panel on the left
- Click any door button to open/close that door
- Doors animate smoothly with realistic rotation

### Driving Simulation
1. Click "Drive Mode" button
2. Use "Accelerate" and "Brake" buttons
3. Adjust steering with the slider
4. Watch wheels rotate and pistons move
5. Speed is displayed in real-time

### Color Customization
- Use the "Customize Colors" panel
- Pick colors for chassis and engine
- Changes apply instantly

### Component Visibility
- Click "Hide Parts" to toggle visibility controls
- Check/uncheck components to show/hide them
- Useful for exploring internal components

### Exploded View
- Click "Exploded View" to separate components
- Engine, ECU, and battery move outward
- Click again to restore original positions

## 🔧 Adding Your Own 3D Model

To replace the procedural car with a real 3D model:

1. **Prepare Your Model** (in Blender or similar):
   - Separate car into distinct objects
   - **CRITICAL**: Name each object (e.g., "chassis", "door_fl", "engine_block")
   - Export as `.glb` (glTF Binary)

2. **Place Model**:
   - Save your model as `car_model.glb` in `/assets/models/`

3. **Update Code**:
   - In `index.html`, find the "BUILD DETAILED CAR" section
   - Replace the procedural creation code with:
   ```javascript
   const loader = new GLTFLoader();
   loader.load('assets/models/car_model.glb', function (gltf) {
       const model = gltf.scene;
       model.traverse((child) => {
           if (child.isMesh) {
               child.castShadow = true;
               child.receiveShadow = true;
               child.userData.originalPos = child.position.clone();
               child.userData.originalRot = child.rotation.clone();
           }
       });
       carGroup.add(model);
       carController.initParts(); // Re-initialize after loading
   });
   ```

4. **Update Component Data**:
   - Add entries to `js/carData.js` matching your model's object names

## 📊 Component Database

The `carData.js` file contains information for each component:
- **title**: Component name
- **description**: Function and purpose
- **materials**: Materials used in construction
- **maintenance**: Service recommendations
- **ecuRole**: How the ECU manages this component

To add new components:
1. Add the component to the 3D scene
2. Add corresponding entry in `carData.js` with matching name
3. Component will automatically be selectable and informative

## 🎨 Customization

### Adding New Components
1. Create the 3D object in the scene
2. Name it appropriately
3. Add data to `carData.js`
4. Add controls in `index.html` if needed

### Modifying Animations
- Edit `CarController.js` for car-specific animations
- Edit `AnimationController.js` for general animation utilities
- Adjust timing and easing functions as needed

### Styling
- Modify `css/style.css` for UI changes
- All panels use CSS variables for easy theming
- Responsive breakpoints at 768px

## 🚗 Advanced Features

### Physics Integration (Future Enhancement)
For realistic driving physics, integrate Cannon-es:
```bash
npm install cannon-es
```
Then create physics bodies and sync with visual meshes.

### Performance Optimization
- Use LOD (Level of Detail) for complex models
- Implement frustum culling
- Use instancing for repeated components
- Compress textures and optimize geometry

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+
- ⚠️ Mobile browsers (limited touch controls)

## 🐛 Troubleshooting

**Model not loading?**
- Check browser console for errors
- Verify file path is correct
- Ensure CORS is enabled (use local server)

**Components not selectable?**
- Verify object names match `carData.js` entries
- Check that objects are added to `carGroup`
- Ensure raycasting includes all child objects

**Animations not smooth?**
- Check browser performance
- Reduce animation complexity
- Use `requestAnimationFrame` properly

## 📝 License

This project is open source and available for educational and commercial use.

## 🤝 Contributing

To extend this project:
1. Add new components to the car
2. Update component database
3. Add corresponding UI controls
4. Test on multiple browsers
5. Document new features

## 📚 Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [glTF Format](https://www.khronos.org/gltf/)
- [WebGL Best Practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)

---

**Built with ❤️ using Three.js**

