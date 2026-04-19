// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
        navbar.classList.add('bg-transparent');
    }
});

// Three.js 3D Animation (Abstract Medical DNA/Cross)
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    // Position camera so the object is on the right side on desktop
    camera.position.z = 5;
    camera.position.x = window.innerWidth > 768 ? -2 : 0;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create a group for our DNA/Abstract shape
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // Create particles for a DNA-like structure
    const particleCount = 100;
    const geometry = new THREE.SphereGeometry(0.08, 16, 16);
    
    // Modern medical blue/accent colors
    const material1 = new THREE.MeshStandardMaterial({ 
        color: 0x576CBC, 
        emissive: 0x19376D,
        roughness: 0.2,
        metalness: 0.8
    });
    
    const material2 = new THREE.MeshStandardMaterial({ 
        color: 0xA5D7E8, 
        emissive: 0x0B2447,
        roughness: 0.2,
        metalness: 0.8
    });

    for (let i = 0; i < particleCount; i++) {
        // Strand 1
        const t = i * 0.2;
        const x1 = Math.sin(t) * 1.5;
        const y1 = (i - particleCount/2) * 0.1;
        const z1 = Math.cos(t) * 1.5;

        const sphere1 = new THREE.Mesh(geometry, material1);
        sphere1.position.set(x1, y1, z1);
        dnaGroup.add(sphere1);

        // Strand 2
        const x2 = Math.sin(t + Math.PI) * 1.5;
        const y2 = (i - particleCount/2) * 0.1;
        const z2 = Math.cos(t + Math.PI) * 1.5;

        const sphere2 = new THREE.Mesh(geometry, material2);
        sphere2.position.set(x2, y2, z2);
        dnaGroup.add(sphere2);

        // Connecting rods (every few steps)
        if (i % 3 === 0) {
            const rodGeometry = new THREE.CylinderGeometry(0.02, 0.02, 3, 8);
            const rodMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
            const rod = new THREE.Mesh(rodGeometry, rodMaterial);
            
            // Position at center of the two points
            rod.position.set((x1+x2)/2, y1, (z1+z2)/2);
            
            // Look at one of the points to align
            rod.lookAt(x1, y1, z1);
            // Rotate 90 degrees to connect them correctly
            rod.rotateX(Math.PI / 2);
            
            dnaGroup.add(rod);
        }
    }

    // Position the entire group to the right for desktop
    if (window.innerWidth > 768) {
        dnaGroup.position.x = 3;
    } else {
        dnaGroup.position.x = 0;
        dnaGroup.position.y = 2; // Move up on mobile
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0xA5D7E8, 2, 10);
    pointLight.position.set(-2, 0, 2);
    scene.add(pointLight);

    // Animation loop
    const clock = new THREE.Clock();

    const animate = () => {
        requestAnimationFrame(animate);
        
        const elapsedTime = clock.getElapsedTime();

        // Gentle rotation
        dnaGroup.rotation.y = elapsedTime * 0.2;
        dnaGroup.rotation.z = Math.sin(elapsedTime * 0.1) * 0.1;
        
        // Gentle floating
        dnaGroup.position.y = Math.sin(elapsedTime * 0.5) * 0.2;

        renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        
        // Update camera position based on screen size
        if (window.innerWidth > 768) {
            camera.position.x = -2;
            dnaGroup.position.x = 3;
            dnaGroup.position.y = 0;
        } else {
            camera.position.x = 0;
            dnaGroup.position.x = 0;
            dnaGroup.position.y = 2;
        }
        
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Intro Animation using GSAP
    gsap.from(dnaGroup.position, {
        y: -10,
        duration: 2,
        ease: "power3.out"
    });
    
    gsap.from(dnaGroup.rotation, {
        y: Math.PI * 2,
        duration: 2.5,
        ease: "power2.out"
    });
};

// Initialize after DOM loads
document.addEventListener('DOMContentLoaded', initThreeJS);

// Form submission prevent default
const form = document.querySelector('form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Appointment Confirmed ✓';
        btn.classList.add('bg-green-500', 'text-white');
        btn.classList.remove('bg-light', 'text-primary');
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('bg-green-500', 'text-white');
            btn.classList.add('bg-light', 'text-primary');
            form.reset();
        }, 3000);
    });
}
