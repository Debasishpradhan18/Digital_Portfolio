/* ==========================================================================
   DEBASISH AI-OS 3D SKILLS MATRIX NEURAL NET (js/matrix.js)
   ========================================================================== */

class SkillsMatrix {
    constructor() {
        this.group = null;
        this.nodes = [];
        this.synapses = null;
        this.raycaster = new THREE.Raycaster();
        this.hoveredNode = null;
        
        // Comprehensive Skills Database
        this.skillsData = [
            { id: 0, name: "React", prof: 90, count: "12+ systems", integration: "CRITICAL", color: 0x00f0ff, desc: "Expert in developing highly modular client architectures, reactive component states, hooks, custom contexts, and optimized virtual-dom renderings." },
            { id: 1, name: "Node.js", prof: 88, count: "15+ services", integration: "HIGH", color: 0x00ff66, desc: "Proficient in designing scalable server-side microservices, REST APIs, asynchronous database transactions, and WebSockets real-time synchronization pipelines." },
            { id: 2, name: "MongoDB", prof: 85, count: "10+ clusters", integration: "HIGH", color: 0x00ff66, desc: "Skilled in document-based database indexing, high-performance aggregation pipelines, schema architecture layout, and cloud-scale database operations." },
            { id: 3, name: "Express", prof: 88, count: "15+ services", integration: "HIGH", color: 0xe0e0e0, desc: "Highly experienced in crafting flexible middleware architectures, secure authentication filters, routing configurations, and cross-origin security measures." },
            { id: 4, name: "Python", prof: 82, count: "8+ engines", integration: "HIGH", color: 0x306998, desc: "Advanced scripting capability, object-oriented software design, massive CSV data aggregation pipelines (Pandas/NumPy), and automated shell scripts." },
            { id: 5, name: "AI/ML", prof: 78, count: "4+ custom models", integration: "EXPERIMENTAL", color: 0xbd00ff, desc: "Deep study of predictive regression systems, deep learning classification networks (TensorFlow/Keras), vector-embeddings, and data forecasting models." },
            { id: 6, name: "Tableau", prof: 80, count: "6+ dashboard suites", integration: "MEDIUM", color: 0xffb700, desc: "Visual storytelling through custom business intelligence reports, complex field parameters, interactive map displays, and cohort retention metrics." },
            { id: 7, name: "JavaScript", prof: 92, count: "25+ projects", integration: "CRITICAL", color: 0xffb700, desc: "Full master of modern EcmaScript syntax (ES6+), lexical closures, prototypical inheritance patterns, high-order map/reduce filters, and asynchronous call stacks." },
            { id: 8, name: "C++", prof: 85, count: "10+ programs", integration: "HIGH", color: 0x00599c, desc: "Strong command of memory allocations, object-oriented programming foundations, low-level pointer arithmetic, and highly optimized data structures and algorithms." },
            { id: 9, name: "SQL", prof: 82, count: "8+ schemas", integration: "HIGH", color: 0x00ff66, desc: "Relational database architecting, complex table joins, secure transactions control, optimized index queries, and structured query management." },
            { id: 10, name: "Git", prof: 88, count: "30+ repos", integration: "CRITICAL", color: 0xf05032, desc: "Decentralized version control workflows, branch integration strategies, conflict resolutions, pull request reviews, and cooperative GitHub codebases hosting." },
            { id: 11, name: "PyTorch", prof: 75, count: "3+ networks", integration: "EXPERIMENTAL", color: 0xee4c2c, desc: "Engineering custom neural network architectures, backpropagation tensors monitoring, convolutional layers mapping, and deep learning model training routines." }
        ];
        
        this.init();
    }
    
    init() {
        // Wait briefly for main Three.js engine to load scene
        const checkSceneTimer = setInterval(() => {
            if (window.UniverseScene && window.UniverseScene.scene) {
                clearInterval(checkSceneTimer);
                this.buildNeuralNetwork();
            }
        }, 100);
        
        // Listen to mouse actions for node clicks when active in skills section
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('click', () => this.onClick());
    }
    
    buildNeuralNetwork() {
        const scene = window.UniverseScene.scene;
        
        // Center of our skills world X=22, Y=0, Z=0
        this.group = new THREE.Group();
        this.group.position.set(22, 0, 0);
        
        // 1. Generate floating nodes in a compact spherical cluster
        const radius = 5;
        this.skillsData.forEach((skill, idx) => {
            // Distribute spherical coordinates uniformly
            const phi = Math.acos(-1 + (2 * idx) / this.skillsData.length);
            const theta = Math.sqrt(this.skillsData.length * Math.PI) * phi;
            
            const px = Math.cos(theta) * Math.sin(phi) * radius * 0.7;
            const py = Math.sin(theta) * Math.sin(phi) * radius * 0.7;
            const pz = Math.cos(phi) * radius * 0.7;
            
            const nodeGroup = new THREE.Group();
            nodeGroup.position.set(px, py, pz);
            nodeGroup.userData = { skillIndex: idx };
            
            // Sphere Mesh Node
            const geom = new THREE.SphereGeometry(0.35, 16, 16);
            const mat = new THREE.MeshPhongMaterial({
                color: skill.color,
                emissive: skill.color,
                emissiveIntensity: 0.2,
                shininess: 100,
                transparent: true,
                opacity: 0.95
            });
            const mesh = new THREE.Mesh(geom, mat);
            nodeGroup.add(mesh);
            
            // Orbiting Halo ring on each skill node
            const ringGeom = new THREE.RingGeometry(0.48, 0.51, 32);
            const ringMat = new THREE.MeshBasicMaterial({
                color: skill.color,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.4
            });
            const ring = new THREE.Mesh(ringGeom, ringMat);
            ring.rotation.x = Math.PI / 2;
            nodeGroup.add(ring);
            
            this.group.add(nodeGroup);
            this.nodes.push(nodeGroup);
            
            nodeGroup.userData.mesh = mesh;
            nodeGroup.userData.ring = ring;
        });
        
        // 2. Connect synapse lines between logically paired technologies
        const connections = [
            [7, 0], // JavaScript -> React
            [7, 1], // JavaScript -> Node
            [1, 3], // Node -> Express
            [3, 2], // Express -> MongoDB
            [1, 2], // Node -> MongoDB
            [4, 5], // Python -> AI/ML
            [4, 6], // Python -> Tableau
            [5, 1], // AI/ML -> Node (integrated services)
            [8, 4], // C++ -> Python (algorithmic base)
            [1, 9], // Node -> SQL (relational backend)
            [2, 9], // MongoDB -> SQL (database models cross)
            [10, 7], // Git -> JavaScript (version control)
            [10, 4], // Git -> Python (version control)
            [5, 11], // AI/ML -> PyTorch (deep learning engines)
            [4, 11]  // Python -> PyTorch (ML library binding)
        ];
        
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending
        });
        
        const points = [];
        connections.forEach(conn => {
            const startNode = this.nodes[conn[0]];
            const endNode = this.nodes[conn[1]];
            
            points.push(startNode.position.clone());
            points.push(endNode.position.clone());
        });
        
        const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
        this.synapses = new THREE.LineSegments(lineGeom, lineMaterial);
        this.group.add(this.synapses);
        
        // Add to main global scene
        scene.add(this.group);
    }
    
    updateRotation(time) {
        // Slow automated rotate to the neural system group
        if (this.group) {
            this.group.rotation.y = time * 0.05;
            this.group.rotation.x = Math.sin(time * 0.02) * 0.08;
            
            // Orbiting node rings rotate individual axes
            this.nodes.forEach(node => {
                if (node.userData.ring) {
                    node.userData.ring.rotation.z += 0.015;
                }
            });
        }
    }
    
    onMouseMove(e) {
        if (AI_OS.currentSection !== 'skills' || !this.group) return;
        
        const camera = window.UniverseScene.camera;
        this.raycaster.setFromCamera(window.UniverseScene.mouse, camera);
        
        // Check intersections against individual skill spheres
        const intersects = this.raycaster.intersectObjects(this.nodes, true);
        
        if (intersects.length > 0) {
            let rootNode = intersects[0].object;
            while (rootNode.parent && rootNode.parent !== this.group) {
                rootNode = rootNode.parent;
            }
            
            if (this.hoveredNode !== rootNode) {
                if (this.hoveredNode) this.resetNodeHighlight(this.hoveredNode);
                this.hoveredNode = rootNode;
                this.highlightNode(rootNode);
            }
        } else {
            if (this.hoveredNode) {
                this.resetNodeHighlight(this.hoveredNode);
                this.hoveredNode = null;
            }
        }
    }
    
    onClick() {
        if (AI_OS.currentSection !== 'skills' || !this.hoveredNode) return;
        
        const idx = this.hoveredNode.userData.skillIndex;
        this.revealSkillStats(idx);
    }
    
    highlightNode(group) {
        document.body.style.cursor = 'pointer';
        gsap.to(group.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.2 });
        if (group.userData.ring) {
            gsap.to(group.userData.ring.material, { opacity: 0.9, duration: 0.2 });
        }
        
        // Telemetry readout title update
        const idx = group.userData.skillIndex;
        const name = this.skillsData[idx].name;
        document.getElementById('hud-coordinates').textContent = `NEURAL NODE: ${name}`;
    }
    
    resetNodeHighlight(group) {
        document.body.style.cursor = 'default';
        gsap.to(group.scale, { x: 1.0, y: 1.0, z: 1.0, duration: 0.2 });
        if (group.userData.ring) {
            gsap.to(group.userData.ring.material, { opacity: 0.4, duration: 0.2 });
        }
    }
    
    revealSkillStats(idx) {
        if (window.playSFX) window.playSFX('click');
        
        const skill = this.skillsData[idx];
        
        // DOM adjustments
        document.getElementById('skill-default-prompt').classList.add('hidden-panel');
        
        const statsDisplay = document.getElementById('skill-stats-display');
        statsDisplay.classList.remove('hidden-panel');
        
        // Typings / stats populate
        document.getElementById('skill-title').textContent = skill.name;
        document.getElementById('skill-proficiency-val').textContent = `${skill.prof}%`;
        document.getElementById('skill-integration').textContent = skill.integration;
        document.getElementById('skill-count').textContent = skill.count;
        document.getElementById('skill-description').textContent = skill.desc;
        
        // Animate progress bar with GSAP
        const fillBar = document.getElementById('skill-proficiency-bar');
        gsap.fromTo(fillBar, {
            width: '0%'
        }, {
            width: `${skill.prof}%`,
            duration: 0.8,
            ease: 'power2.out'
        });
        
        // Small fade animation on stats block container
        gsap.fromTo(statsDisplay, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
    }
}

// Global hook up
document.addEventListener('DOMContentLoaded', () => {
    window.SkillsNeuralMatrix = new SkillsMatrix();
});
