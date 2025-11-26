import * as THREE from 'three';

// --- Snippet for initializing a ThreeJs Canvas Quickly
function initThreeJs({
    container = document.body,
    fov = 75,
    near = 0.1,
    far = 1000,
    cameraPosition = { x: 0, y: 0, z: 5 },
    clearColor = 0x000000,
    antialias = true,
} = {}) {

    // --- Determine size source ---
    const isBody = container === document.body;

    const getSize = () => ({
        width:  isBody ? window.innerWidth  : (container.clientWidth  || window.innerWidth),
        height: isBody ? window.innerHeight : (container.clientHeight || window.innerHeight),
    });

    const { width, height } = getSize();

    // --- Scene ---
    const scene = new THREE.Scene();

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(fov, width / height, near, far);
    camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setClearColor(clearColor);
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Make the canvas overlay everything
    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.width = "100vw";
    renderer.domElement.style.height = "100vh";
    renderer.domElement.style.zIndex = "9999";
    renderer.domElement.style.pointerEvents = "none"; 

    // --- Styling if using the full page ---
    if (isBody) {
        document.body.style.margin = "0";
        document.body.style.padding = "0";
        document.body.style.overflow = "hidden";

        document.documentElement.style.width = "100%";
        document.documentElement.style.height = "100%";

        document.body.style.width = "100%";
        document.body.style.height = "100%";
    } else {
        if (!container.style.width)  container.style.width  = "100%";
        if (!container.style.height) container.style.height = "100%";
        container.style.overflow = "hidden";
    }

    // --- Smart Resize Handler ---
    function onResize() {
        const { width, height } = getSize();
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }

    window.addEventListener('resize', onResize);

    return { scene, camera, renderer };
}


// ---------------------------
// Example usage
// ---------------------------

const { scene, camera, renderer } = initThreeJs();

// Cube test object
const cube = new THREE.Mesh(
    new THREE.BoxGeometry(),
    new THREE.MeshBasicMaterial({ color: 0x00ff00 })
);
scene.add(cube);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}

animate();
