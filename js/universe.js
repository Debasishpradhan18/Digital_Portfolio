/* ==========================================================================
   DEBASISH AI-OS 3D UNIVERSE CORE (js/universe.js)
   ========================================================================== */

class UniverseEngine {
    constructor() {
        this.canvas = document.getElementById('universe-canvas');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.planets = [];
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredPlanet = null;
        
        // Define coordinates of hubs in our unified continuous 3D map
        this.hubs = {
            command: { pos: { x: 0, y: 0, z: 30 }, look: { x: 0, y: 0, z: 0 } },
            universe: { pos: { x: 0, y: 3, z: 20 }, look: { x: 0, y: 0, z: -5 } },
            skills: { pos: { x: 22, y: 0, z: 25 }, look: { x: 22, y: 0, z: 0 } },
            vault: { pos: { x: -22, y: 0, z: 25 }, look: { x: -22, y: 0, z: 0 } }
        };
        
        // Static Project Database (Highly detailed technical definitions)
        this.projectData = [
            {
                id: 0,
                name: "AI-OS FOR HUMAN",
                tech: "Three.js // Web Audio API",
                icon: "fa-solid fa-desktop",
                desc: "An immersive WebGL operating environment designed as a gamified curved HUD cockpit. Combines boundary-free glassmorphic panels with active 3D logarithmic spiral galaxies, deep-space connected synapses, and vertical data streams. Integrates custom Web Audio oscillators to synthesize dynamic sound feedback in real-time and a SpeechRecognition intent engine (Devi AI) to control system actions.",
                stack: ["Three.js", "WebGL", "GSAP Animations", "HTML5", "Vanilla CSS3", "Web Audio API", "SpeechSynthesis"],
                code: "https://github.com/Debasishpradhan18/Ai-OS-for-human",
                live: "https://debasishpradhan18.github.io/Ai-OS-for-human/",
                color: 0xffb700
            },
            {
                id: 1,
                name: "JOB BOARD MATCHING CORE",
                tech: "MERN Stack // AI Matcher",
                icon: "fa-solid fa-brain",
                desc: "An enterprise-grade recruiting platform engineered with full MERN stack components. Incorporates a natural language parser (NLP) in Node.js to scan resume vocabulary semantics, maps technical candidate capabilities against job qualifications using vector-based scoring, and enforces secure authorization filters with token verification.",
                stack: ["React.js", "Node.js", "Express", "MongoDB", "Natural NLP", "JWT Cryptography"],
                code: "https://github.com/Debasishpradhan18/Job-Board",
                live: "https://github.com/Debasishpradhan18/Job-Board",
                color: 0x00f0ff
            },
            {
                id: 2,
                name: "EXPENSE TRACKER WITH AI",
                tech: "JavaScript // Cognitive Finance",
                icon: "fa-solid fa-wallet",
                desc: "An intelligent financial tracking application combining local browser databases with interactive dashboards. Automatically parses user expense entries, executes dynamic pattern-matching arrays to classify transaction categories, and generates responsive canvas graphs using Chart.js to project cumulative monthly savings.",
                stack: ["JavaScript (ES6+)", "HTML5 Canvas", "Chart.js", "LocalStorage API", "TailwindCSS"],
                code: "https://github.com/Debasishpradhan18/ExpenseTrackerWithAi",
                live: "https://debasishpradhan18.github.io/ExpenseTrackerWithAi/",
                color: 0x00ff66
            },
            {
                id: 3,
                name: "IPL ANALYTICS PIPELINE",
                tech: "Python // Exploratory BI",
                icon: "fa-solid fa-chart-column",
                desc: "A data science exploratory pipeline written in Python. Ingests historical seasonal tournament CSV databases, utilizes advanced Pandas and NumPy routines for data clearing and feature engineering, trains predictive Scikit-Learn classifiers to predict match results, and projects diagnostic metrics into Tableau business intelligence widgets.",
                stack: ["Python", "Pandas", "Scikit-Learn", "Tableau BI", "Jupyter", "Flask"],
                code: "https://github.com/Debasishpradhan18",
                live: "https://github.com/Debasishpradhan18",
                color: 0xbd00ff
            },
            {
                id: 4,
                name: "WEB DEV TUTORIAL PROJECTS",
                tech: "Frontend // HTML Canvas",
                icon: "fa-solid fa-code",
                desc: "A comprehensive repository of frontend interfaces, performance-optimized layout scripts, and modern styling architectures. Showcases modular JavaScript designs, responsive flex/grid layouts using CSS variables, and fluid custom animations to guide open-source developer communities.",
                stack: ["HTML5", "CSS3 Variables", "Modern JS (ES6)", "Bootstrap", "TailwindCSS", "Animations"],
                code: "https://github.com/Debasishpradhan18/web-dev-projects",
                live: "https://debasishpradhan18.github.io/web-dev-projects/",
                color: 0xff0066
            }
        ];
        
        this.init();
    }
    
    init() {
        // 1. Create Scene & Renderer
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x030308, 0.018);
        
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(this.hubs.command.pos.x, this.hubs.command.pos.y, this.hubs.command.pos.z);
        this.camera.lookAt(this.hubs.command.look.x, this.hubs.command.look.y, this.hubs.command.look.z);
        
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // 2. Add Lighting
        const ambientLight = new THREE.AmbientLight(0x0c0c1b);
        this.scene.add(ambientLight);
        
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(5, 10, 7);
        this.scene.add(dirLight);
        
        const bluePoint = new THREE.PointLight(0x00f0ff, 4, 30);
        bluePoint.position.set(0, 0, 5);
        this.scene.add(bluePoint);
        
        const purplePoint = new THREE.PointLight(0xbd00ff, 4, 30);
        purplePoint.position.set(0, 5, -5);
        this.scene.add(purplePoint);

        // 3. Create Upgraded Cinematic Backgrounds
        this.createGalaxy();
        this.createSynapticWeb();
        this.createDataPipelines();
        this.createConstellations();
        
        // 4. Create Project Planetary System
        this.createPlanets();
        
        // 5. Create Vault Security Cylinder background (Centered at X=-22)
        this.createVaultSecurityVisuals();
        
        // Event Bindings
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('dblclick', () => this.onDoubleClick());
        
        this.initDOMBindings();
        this.animate();
    }
    
    createGalaxy() {
        const particleCount = 7000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        const numArms = 3;
        const spin = 1.3;
        const maxRadius = 45;
        
        // Offset core slightly to float beautifully in middle-right space
        const galaxyCenterX = 8;
        const galaxyCenterY = -2;
        const galaxyCenterZ = -12;
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            const armIndex = i % numArms;
            const r = Math.pow(Math.random(), 2.2) * maxRadius;
            const theta = (armIndex / numArms) * Math.PI * 2 + (r * spin * 0.06);
            
            // Scatter dispersion gets tighter at larger radii
            const scatterFactor = 1.0 - (r / maxRadius) * 0.7;
            const scatterX = (Math.random() - 0.5) * 4.5 * scatterFactor;
            const scatterY = (Math.random() - 0.5) * 2.8 * scatterFactor;
            const scatterZ = (Math.random() - 0.5) * 4.5 * scatterFactor;
            
            positions[i3] = Math.cos(theta) * r + scatterX + galaxyCenterX;
            positions[i3+1] = scatterY + galaxyCenterY;
            positions[i3+2] = Math.sin(theta) * r + scatterZ + galaxyCenterZ;
            
            // Colors: White-hot cyan core -> glowing purple arms -> dark blue tips
            const ratio = r / maxRadius;
            if (ratio < 0.15) {
                colors[i3] = 0.85; colors[i3+1] = 0.98; colors[i3+2] = 1.0;
            } else if (ratio < 0.6) {
                colors[i3] = 0.74; colors[i3+1] = 0.0; colors[i3+2] = 1.0;
            } else {
                colors[i3] = 0.0; colors[i3+1] = 0.45; colors[i3+2] = 0.9;
            }
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const size = 0.07 + Math.random() * 0.08;
        const material = new THREE.PointsMaterial({
            size: size,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        
        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    createSynapticWeb() {
        this.synapseNodes = [];
        const nodeCount = 70;
        
        for (let i = 0; i < nodeCount; i++) {
            this.synapseNodes.push({
                pos: new THREE.Vector3(
                    (Math.random() - 0.5) * 90,
                    (Math.random() - 0.5) * 55,
                    (Math.random() - 0.5) * 60 - 25
                ),
                vel: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.015,
                    (Math.random() - 0.5) * 0.02
                )
            });
        }
        
        this.maxConnections = 160;
        this.synapseGeometry = new THREE.BufferGeometry();
        this.synapsePositions = new Float32Array(this.maxConnections * 2 * 3);
        this.synapseColors = new Float32Array(this.maxConnections * 2 * 3);
        
        this.synapseGeometry.setAttribute('position', new THREE.BufferAttribute(this.synapsePositions, 3));
        this.synapseGeometry.setAttribute('color', new THREE.BufferAttribute(this.synapseColors, 3));
        
        const mat = new THREE.LineBasicMaterial({
            vertexColors: true,
            transparent: true,
            opacity: 0.32,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        
        this.synapseWebMesh = new THREE.LineSegments(this.synapseGeometry, mat);
        this.scene.add(this.synapseWebMesh);
        
        const pointsGeom = new THREE.BufferGeometry();
        const pointsPos = new Float32Array(nodeCount * 3);
        for (let i = 0; i < nodeCount; i++) {
            pointsPos[i*3] = this.synapseNodes[i].pos.x;
            pointsPos[i*3+1] = this.synapseNodes[i].pos.y;
            pointsPos[i*3+2] = this.synapseNodes[i].pos.z;
        }
        pointsGeom.setAttribute('position', new THREE.BufferAttribute(pointsPos, 3));
        
        const pointsMat = new THREE.PointsMaterial({
            size: 0.16,
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });
        this.synapseNodeMesh = new THREE.Points(pointsGeom, pointsMat);
        this.scene.add(this.synapseNodeMesh);
    }

    createDataPipelines() {
        this.pipelines = [];
        const pipelineCount = 16;
        
        const pointsGeom = new THREE.BufferGeometry();
        this.packetPositions = new Float32Array(pipelineCount * 3);
        this.packetColors = new Float32Array(pipelineCount * 3);
        
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.03,
            blending: THREE.AdditiveBlending
        });
        
        for (let i = 0; i < pipelineCount; i++) {
            const x = (Math.random() - 0.5) * 80;
            const z = (Math.random() - 0.5) * 50 - 15;
            const yStart = -35;
            const yEnd = 35;
            
            const points = [
                new THREE.Vector3(x, yStart, z),
                new THREE.Vector3(x, yEnd, z)
            ];
            const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(lineGeom, lineMaterial);
            this.scene.add(line);
            
            const colorRatio = Math.random();
            const color = colorRatio < 0.5 ? new THREE.Color(0x00f0ff) : new THREE.Color(0xbd00ff);
            
            this.pipelines.push({
                x: x,
                z: z,
                y: yStart + Math.random() * (yEnd - yStart),
                yStart: yStart,
                yEnd: yEnd,
                speed: 0.08 + Math.random() * 0.14,
                color: color
            });
            
            this.packetPositions[i*3] = x;
            this.packetPositions[i*3+1] = this.pipelines[i].y;
            this.packetPositions[i*3+2] = z;
            
            this.packetColors[i*3] = color.r;
            this.packetColors[i*3+1] = color.g;
            this.packetColors[i*3+2] = color.b;
        }
        
        pointsGeom.setAttribute('position', new THREE.BufferAttribute(this.packetPositions, 3));
        pointsGeom.setAttribute('color', new THREE.BufferAttribute(this.packetColors, 3));
        
        const pointsMat = new THREE.PointsMaterial({
            size: 0.32,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        this.packetsMesh = new THREE.Points(pointsGeom, pointsMat);
        this.scene.add(this.packetsMesh);
    }

    createConstellations() {
        this.constellations = [
            {
                points: [
                    new THREE.Vector3(-30, 15, -20),
                    new THREE.Vector3(-25, 20, -22),
                    new THREE.Vector3(-18, 18, -25),
                    new THREE.Vector3(-20, 10, -24),
                    new THREE.Vector3(-28, 8, -21),
                    new THREE.Vector3(-30, 15, -20)
                ],
                color: 0x00f0ff
            },
            {
                points: [
                    new THREE.Vector3(25, 12, -18),
                    new THREE.Vector3(32, 18, -20),
                    new THREE.Vector3(35, 8, -22),
                    new THREE.Vector3(25, 12, -18)
                ],
                color: 0xbd00ff
            },
            {
                points: [
                    new THREE.Vector3(-15, -12, -18),
                    new THREE.Vector3(-8, -10, -22),
                    new THREE.Vector3(-10, -18, -24),
                    new THREE.Vector3(-18, -15, -20),
                    new THREE.Vector3(-15, -12, -18)
                ],
                color: 0x00ff66
            }
        ];
        
        this.constellationMeshes = [];
        
        this.constellations.forEach(c => {
            const geom = new THREE.BufferGeometry().setFromPoints(c.points);
            
            const mat = new THREE.LineBasicMaterial({
                color: c.color,
                transparent: true,
                opacity: 0.05,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            const mesh = new THREE.Line(geom, mat);
            this.scene.add(mesh);
            this.constellationMeshes.push(mesh);
            
            const starGeom = new THREE.BufferGeometry().setFromPoints(c.points);
            const starMat = new THREE.PointsMaterial({
                size: 0.18,
                color: c.color,
                transparent: true,
                opacity: 0.4
            });
            const stars = new THREE.Points(starGeom, starMat);
            this.scene.add(stars);
        });
        
        this.activeConstellationIdx = 0;
        this.scanConstellations();
    }
    
    scanConstellations() {
        const currentMesh = this.constellationMeshes[this.activeConstellationIdx];
        
        gsap.to(currentMesh.material, {
            opacity: 0.45,
            duration: 2.0,
            ease: 'sine.inOut',
            onComplete: () => {
                gsap.to(currentMesh.material, {
                    opacity: 0.05,
                    duration: 2.0,
                    delay: 1.5,
                    ease: 'sine.inOut',
                    onComplete: () => {
                        this.activeConstellationIdx = (this.activeConstellationIdx + 1) % this.constellationMeshes.length;
                        this.scanConstellations();
                    }
                });
            }
        });
    }
    
    createPlanets() {
        // Create 5 planets in an orbit centered at origin
        const radius = 9;
        this.projectData.forEach((proj, idx) => {
            const angle = (idx / this.projectData.length) * Math.PI * 2;
            const px = Math.cos(angle) * radius;
            const pz = Math.sin(angle) * radius - 4; // Shift back slightly
            const py = (Math.random() - 0.5) * 2;
            
            const group = new THREE.Group();
            group.position.set(px, py, pz);
            group.userData = { projectIndex: idx };
            
            // Core Sphere Mesh
            const sphereGeom = new THREE.SphereGeometry(1.0, 32, 32);
            const sphereMat = new THREE.MeshPhongMaterial({
                color: proj.color,
                shininess: 90,
                specular: 0xffffff,
                transparent: true,
                opacity: 0.7,
                wireframe: false
            });
            const core = new THREE.Mesh(sphereGeom, sphereMat);
            group.add(core);
            
            // Wireframe mesh overlay
            const wireGeom = new THREE.SphereGeometry(1.04, 16, 16);
            const wireMat = new THREE.MeshBasicMaterial({
                color: proj.color,
                wireframe: true,
                transparent: true,
                opacity: 0.12
            });
            const wireMesh = new THREE.Mesh(wireGeom, wireMat);
            group.add(wireMesh);
            
            // Holographic orbit ring
            const ringGeom = new THREE.RingGeometry(1.4, 1.45, 64);
            const ringMat = new THREE.MeshBasicMaterial({
                color: proj.color,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.4
            });
            const ring = new THREE.Mesh(ringGeom, ringMat);
            ring.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.4;
            group.add(ring);
            
            // Satellites for MERN or dual coordinate rings
            if (proj.id === 2 || proj.id === 0) {
                const ringGeom2 = new THREE.RingGeometry(1.6, 1.63, 64);
                const ring2 = new THREE.Mesh(ringGeom2, ringMat);
                ring2.rotation.y = Math.PI / 2;
                group.add(ring2);
            }
            
            this.scene.add(group);
            this.planets.push(group);
            
            // Link group children references for rotation updates
            group.userData.core = core;
            group.userData.ring = ring;
        });
    }
    
    createVaultSecurityVisuals() {
        // Vault backdrop at X=-22. Represents rotating virtual locks
        const group = new THREE.Group();
        group.position.set(-22, 0, -5);
        
        const count = 3;
        for (let i = 0; i < count; i++) {
            const rad = 2 + i * 1.5;
            const geom = new THREE.RingGeometry(rad, rad + 0.1, 64);
            const mat = new THREE.MeshBasicMaterial({
                color: 0xbd00ff,
                transparent: true,
                opacity: 0.15 - i * 0.03,
                side: THREE.DoubleSide
            });
            const mesh = new THREE.Mesh(geom, mat);
            mesh.rotation.x = Math.PI / 2.2;
            group.add(mesh);
            
            // Fast rotation references
            mesh.userData = { speed: (i + 1) * 0.003 * (i % 2 === 0 ? 1 : -1) };
        }
        
        this.scene.add(group);
        this.vaultVisuals = group;
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    onMouseMove(e) {
        this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }
    
    onDoubleClick() {
        if (this.hoveredPlanet) {
            const idx = this.hoveredPlanet.userData.projectIndex;
            this.openProjectPortal(idx);
        }
    }
    
    initDOMBindings() {
        // Close project dialog overlay
        document.getElementById('btn-close-portal').addEventListener('click', () => {
            this.closeProjectPortal();
        });
        
        // Manual project selector buttons click
        const buttons = document.querySelectorAll('.selector-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-project'));
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                this.openProjectPortal(idx);
            });
        });
        
        // Listen to escape key to exit portal
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeProjectPortal();
            }
        });
    }
    
    openProjectPortal(idx) {
        if (window.playSFX) window.playSFX('click');
        
        const proj = this.projectData[idx];
        const planet = this.planets[idx];
        
        // Set values in overlay
        document.getElementById('portal-project-title').textContent = proj.name;
        document.getElementById('portal-project-tech').textContent = proj.tech;
        document.getElementById('portal-project-description').textContent = proj.desc;
        
        // Set icon class
        const iconEl = document.getElementById('portal-project-icon');
        iconEl.className = `${proj.icon} text-cyan`;
        
        // Set stack tags
        const stackContainer = document.getElementById('portal-project-stack');
        stackContainer.innerHTML = '';
        proj.stack.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'cap-tag';
            tag.innerHTML = `<i class="fa-solid fa-chevron-right text-cyan"></i> ${tech}`;
            stackContainer.appendChild(tag);
        });
        
        // Set Action Links
        document.getElementById('portal-link-code').href = proj.code;
        document.getElementById('portal-link-live').href = proj.live;
        
        // Show panel with GSAP scaling
        const overlay = document.getElementById('project-portal-overlay');
        overlay.classList.remove('hidden-panel');
        
        gsap.fromTo('.portal-panel', {
            scale: 0.8,
            opacity: 0
        }, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out'
        });
        
        // Camera flies close to the clicked planet node in 3D
        const targetPos = new THREE.Vector3();
        planet.getWorldPosition(targetPos);
        
        gsap.to(this.camera.position, {
            x: targetPos.x,
            y: targetPos.y + 0.3,
            z: targetPos.z + 3.2,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
                this.camera.lookAt(targetPos);
            }
        });
    }
    
    closeProjectPortal() {
        const overlay = document.getElementById('project-portal-overlay');
        if (overlay.classList.contains('hidden-panel')) return;
        
        if (window.playSFX) window.playSFX('click');
        
        gsap.to('.portal-panel', {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            ease: 'power3.in',
            onComplete: () => {
                overlay.classList.add('hidden-panel');
                // Reset selector buttons active class
                document.querySelectorAll('.selector-btn').forEach(btn => btn.classList.remove('active'));
            }
        });
        
        // Return camera back to Universe section coordinate
        this.flyTo('universe');
    }
    
    flyTo(hubName) {
        const target = this.hubs[hubName];
        if (!target) return;
        
        // Animate position
        gsap.to(this.camera.position, {
            x: target.pos.x,
            y: target.pos.y,
            z: target.pos.z,
            duration: 1.6,
            ease: 'power2.inOut'
        });
        
        // Animate lookAt using an intermediate object vector
        const lookVector = new THREE.Vector3(target.look.x, target.look.y, target.look.z);
        const tempLook = new THREE.Vector3();
        
        // Simple linear interpolation wrapper inside GSAP progress ticks
        gsap.to({}, {
            duration: 1.6,
            onUpdate: function() {
                // Smoothly look at target center coordinate
                this.camera.lookAt(lookVector);
            }.bind(this)
        });
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const time = Date.now() * 0.001;
        
        // 1. Slow drift floating motion to stars nebula & galaxy core
        if (this.particles) {
            this.particles.rotation.y = time * 0.008;
            this.particles.rotation.z = Math.sin(time * 0.004) * 0.04;
        }
        
        // 2. Drifting synapse nodes and lines updates
        if (this.synapseNodes && this.synapseWebMesh) {
            const limitX = 45, limitY = 28, limitZ = 30;
            
            const pointsPos = this.synapseNodeMesh.geometry.attributes.position.array;
            
            this.synapseNodes.forEach((node, idx) => {
                node.pos.add(node.vel);
                
                if (Math.abs(node.pos.x) > limitX) node.vel.x *= -1;
                if (Math.abs(node.pos.y) > limitY) node.vel.y *= -1;
                if (node.pos.z > 5 || node.pos.z < -45) node.vel.z *= -1;
                
                pointsPos[idx*3] = node.pos.x;
                pointsPos[idx*3+1] = node.pos.y;
                pointsPos[idx*3+2] = node.pos.z;
            });
            this.synapseNodeMesh.geometry.attributes.position.needsUpdate = true;
            
            let connCount = 0;
            const linePos = this.synapseGeometry.attributes.position.array;
            const lineCol = this.synapseGeometry.attributes.color.array;
            
            for (let i = 0; i < this.synapseNodes.length; i++) {
                if (connCount >= this.maxConnections) break;
                
                for (let j = i + 1; j < this.synapseNodes.length; j++) {
                    if (connCount >= this.maxConnections) break;
                    
                    const dist = this.synapseNodes[i].pos.distanceTo(this.synapseNodes[j].pos);
                    if (dist < 13.5) {
                        const idx = connCount * 6;
                        
                        linePos[idx] = this.synapseNodes[i].pos.x;
                        linePos[idx+1] = this.synapseNodes[i].pos.y;
                        linePos[idx+2] = this.synapseNodes[i].pos.z;
                        
                        linePos[idx+3] = this.synapseNodes[j].pos.x;
                        linePos[idx+4] = this.synapseNodes[j].pos.y;
                        linePos[idx+5] = this.synapseNodes[j].pos.z;
                        
                        const fade = 1.0 - (dist / 13.5);
                        const intensity = 0.08 + fade * 0.28;
                        
                        lineCol[idx] = 0.0; lineCol[idx+1] = intensity * 0.8; lineCol[idx+2] = intensity;
                        lineCol[idx+3] = intensity * 0.6; lineCol[idx+4] = 0.0; lineCol[idx+5] = intensity;
                        
                        connCount++;
                    }
                }
            }
            
            for (let k = connCount; k < this.maxConnections; k++) {
                const idx = k * 6;
                linePos[idx] = 0; linePos[idx+1] = 0; linePos[idx+2] = 0;
                linePos[idx+3] = 0; linePos[idx+4] = 0; linePos[idx+5] = 0;
            }
            
            this.synapseGeometry.attributes.position.needsUpdate = true;
            this.synapseGeometry.attributes.color.needsUpdate = true;
        }
        
        // 3. Falling Holographic Data Streams Updates
        if (this.pipelines && this.packetsMesh) {
            const positions = this.packetsMesh.geometry.attributes.position.array;
            
            this.pipelines.forEach((p, idx) => {
                p.y -= p.speed;
                if (p.y < p.yStart) {
                    p.y = p.yEnd;
                }
                
                positions[idx*3+1] = p.y;
            });
            
            this.packetsMesh.geometry.attributes.position.needsUpdate = true;
        }
        
        // 2. Planets rotating, revolving, and floating
        this.planets.forEach((planet, idx) => {
            // Revolving planetary group slightly in space
            planet.position.y += Math.sin(time + idx * 1.5) * 0.002;
            
            // Rotating core sphere and holographic coordinate rings
            if (planet.userData.core) planet.userData.core.rotation.y += 0.005;
            if (planet.userData.ring) planet.userData.ring.rotation.z -= 0.004;
        });
        
        // 3. Vault rotating cylinders
        if (this.vaultVisuals) {
            this.vaultVisuals.children.forEach(mesh => {
                if (mesh.userData.speed) {
                    mesh.rotation.z += mesh.userData.speed;
                }
            });
        }
        
        // 4. Skills network floating rotate (centered X=22)
        if (window.SkillsNeuralMatrix && typeof window.SkillsNeuralMatrix.updateRotation === 'function') {
            window.SkillsNeuralMatrix.updateRotation(time);
        }
        
        // 5. Mouse-Reactive lighting and depth parallax
        if (AI_OS.bootComplete) {
            // Small depth parallax shift on camera based on mouse coordinates
            this.camera.position.x += (this.hubs[AI_OS.currentSection].pos.x + (this.mouse.x * 1.2) - this.camera.position.x) * 0.05;
            this.camera.position.y += (this.hubs[AI_OS.currentSection].pos.y + (this.mouse.y * 1.2) - this.camera.position.y) * 0.05;
        }
        
        // 6. Raycast planet hover highlights
        if (AI_OS.currentSection === 'universe' && !document.getElementById('project-portal-overlay').classList.contains('hidden-panel') === false) {
            this.raycaster.setFromCamera(this.mouse, this.camera);
            
            // Check planet hits
            const intersects = this.raycaster.intersectObjects(this.planets, true);
            
            if (intersects.length > 0) {
                // Find parent group representing the planetary system
                let rootGroup = intersects[0].object;
                while (rootGroup.parent && rootGroup.parent !== this.scene) {
                    rootGroup = rootGroup.parent;
                }
                
                if (this.hoveredPlanet !== rootGroup) {
                    if (this.hoveredPlanet) this.resetPlanetHighlight(this.hoveredPlanet);
                    
                    this.hoveredPlanet = rootGroup;
                    this.highlightPlanet(rootGroup);
                }
            } else {
                if (this.hoveredPlanet) {
                    this.resetPlanetHighlight(this.hoveredPlanet);
                    this.hoveredPlanet = null;
                }
            }
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    highlightPlanet(group) {
        document.body.style.cursor = 'pointer';
        
        // Scales planet and increase opacity with GSAP
        gsap.to(group.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 0.3 });
        if (group.userData.ring) {
            gsap.to(group.userData.ring.material, { opacity: 0.9, duration: 0.3 });
        }
        
        // Sync telemetry coordinates display on HUD
        const idx = group.userData.projectIndex;
        const name = this.projectData[idx].name;
        document.getElementById('hud-coordinates').textContent = `SELECTED WORLD: ${name}`;
    }
    
    resetPlanetHighlight(group) {
        document.body.style.cursor = 'default';
        
        gsap.to(group.scale, { x: 1.0, y: 1.0, z: 1.0, duration: 0.3 });
        if (group.userData.ring) {
            gsap.to(group.userData.ring.material, { opacity: 0.4, duration: 0.3 });
        }
    }
}

// Global hook up
document.addEventListener('DOMContentLoaded', () => {
    // Check boot state and start engine
    window.UniverseScene = new UniverseEngine();
});
