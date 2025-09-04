// Add Three.js wireframe cube to #floatingShapes
// Assumes Three.js is loaded via CDN in HTML

// Use global THREE from CDN script include

const container = document.getElementById('floatingShapes');
if (!container) throw new Error('No floatingShapes container found');
container.innerHTML = '';
// Set up scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(container.offsetWidth, container.offsetHeight);
container.appendChild(renderer.domElement);

// Create multiple random wireframe cubes
const cubes = [];
const numCubes = 8;
// Calculate visible area in world units at camera.position.z
camera.position.z = 12;
let aspect = container.offsetWidth / container.offsetHeight;
let vFOV = camera.fov * Math.PI / 180; // vertical fov in radians
let viewHeight = 2 * Math.tan(vFOV / 2) * camera.position.z;
let viewWidth = viewHeight * aspect;

function isOverlapping(x, y, size, others) {
    for (const other of others) {
        const dx = x - other.x;
        const dy = y - other.y;
        const minDist = (size + other.size) / 2 + 0.2;
        if (Math.abs(dx) < minDist && Math.abs(dy) < minDist) return true;
    }
    return false;
}

function placeCubes() {
    // Remove old cubes from scene
    cubes.forEach(cubeObj => scene.remove(cubeObj.mesh));
    cubes.length = 0;
    const placed = [];
    for (let i = 0; i < numCubes; i++) {
        const size = Math.random() * 2 + 1; // 1 to 3 units, same for all axes
        let x, y, tries = 0;
        do {
            x = (Math.random() - 0.5) * viewWidth;
            y = (Math.random() - 0.5) * viewHeight;
            tries++;
        } while (isOverlapping(x, y, size, placed) && tries < 100);
        placed.push({ x, y, size });

        // Use EdgesGeometry to show only the cube's edges (no diagonals)
        const geometry = new THREE.BoxGeometry(size, size, size); // all sides equal
        const edges = new THREE.EdgesGeometry(geometry);
        // Neon aquamarine: #7FFFD4
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0x7FFFD4 });
        const cube = new THREE.LineSegments(edges, lineMaterial);
        // Place cube
        cube.position.x = x;
        cube.position.y = y;
        cube.position.z = 0;
        // Random initial rotation
        cube.rotation.x = Math.random() * Math.PI;
        cube.rotation.y = Math.random() * Math.PI;
        scene.add(cube);
        cubes.push({
            mesh: cube,
            size,
            speedX: (Math.random() - 0.5) * 0.005,
            speedY: (Math.random() - 0.5) * 0.005,
            floatSpeed: 0.001 + Math.random() * 0.0015, // upward speed
            viewHeight
        });
    }
}
placeCubes();

camera.position.z = 12;

function animate() {
    requestAnimationFrame(animate);
    function isOverlappingRuntime(x, y, size, idx) {
        for (let j = 0; j < cubes.length; j++) {
            if (j === idx) continue;
            const other = cubes[j];
            const dx = x - other.mesh.position.x;
            const dy = y - other.mesh.position.y;
            const minDist = (size + other.size) / 2 + 0.2;
            if (Math.abs(dx) < minDist && Math.abs(dy) < minDist) return true;
        }
        return false;
    }
    cubes.forEach((cubeObj, idx) => {
        cubeObj.mesh.rotation.x += cubeObj.speedX;
        cubeObj.mesh.rotation.y += cubeObj.speedY;
        cubeObj.mesh.position.y += cubeObj.floatSpeed;
        // Reset to bottom if above the visible area
        if (cubeObj.mesh.position.y > viewHeight / 2) {
            let x, y, tries = 0;
            do {
                x = (Math.random() - 0.5) * viewWidth;
                y = -viewHeight / 2;
                tries++;
            } while (isOverlappingRuntime(x, y, cubeObj.size, idx) && tries < 100);
            cubeObj.mesh.position.x = x;
            cubeObj.mesh.position.y = y;
            cubeObj.mesh.position.z = 0;
        }
    });
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    camera.aspect = container.offsetWidth / container.offsetHeight;
    camera.updateProjectionMatrix();
    aspect = container.offsetWidth / container.offsetHeight;
    vFOV = camera.fov * Math.PI / 180;
    viewHeight = 2 * Math.tan(vFOV / 2) * camera.position.z;
    viewWidth = viewHeight * aspect;
    placeCubes();
});
