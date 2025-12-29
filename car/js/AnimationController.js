// AnimationController.js - Smooth Animation Utilities
export class AnimationController {
    constructor() {
        this.animations = new Map();
    }

    // Lerp helper
    lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    // Smooth animation for position
    animateTo(object, property, targetValue, duration = 1.0, callback = null) {
        const key = `${object.uuid}_${property}`;
        
        // Cancel existing animation
        if (this.animations.has(key)) {
            cancelAnimationFrame(this.animations.get(key).frameId);
        }

        const startValue = object[property];
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeInOutCubic(progress);
            
            object[property] = this.lerp(startValue, targetValue, eased);
            
            if (progress < 1) {
                const frameId = requestAnimationFrame(animate);
                this.animations.set(key, { frameId, startValue, targetValue, duration });
            } else {
                this.animations.delete(key);
                if (callback) callback();
            }
        };
        
        animate();
    }

    // Easing functions
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    easeOutElastic(t) {
        const c4 = (2 * Math.PI) / 3;
        return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    }

    // Stop all animations
    stopAll() {
        this.animations.forEach(anim => {
            cancelAnimationFrame(anim.frameId);
        });
        this.animations.clear();
    }
}

