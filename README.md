# DEBASISH // AI-OS 3D Personal Portfolio Universe

An immersive, movie-grade WebGL 3D Personal Portfolio and desktop operating environment designed as a curved, glassmorphic starship cockpit HUD. Built using **Three.js**, **GSAP**, and a synthesized **Web Audio API** engine.

🌐 **Live Production Link:** [debasishpradhan18.github.io/Digital_Portfolio](https://debasishpradhan18.github.io/Digital_Portfolio/)

---

## 🚀 Key Architectural Subsystems

### 1. Multi-Layered WebGL 3D Parallax Universe
Drifting dynamically in the background is a mathematically generated deep-space universe:
* **3D Spiral Galaxy:** Renders 7,000 volumetric star particles distributed along 3 spiral arms using logarithmic equations, transitioning from a white-hot cyan core to glowing purple arms and dark blue tips.
* **Deep Space Synaptic Neural Web:** Spawns 70 slowly drifting coordinate nodes in 3D space, automatically calculating Euclidean distances in real-time to connect neighboring nodes with neon cyan/purple synapses of fluctuating opacity.
* **Holographic Neon Data Streams:** Renders 16 vertical data bus channels, with glowing neon packets traveling down at random speed factors and wrapping around viewport boundaries.
* **Constellations Decryption:** Maps 3 distinct constellation systems, dynamically fading connections in and out using GSAP transitions to simulate remote diagnostic scans.

### 2. Interactive 3D Project Universe
A volumetric planetary system mapped in an orbit centered around the origin representing core engineering projects:
* Volumetric planetary spheres color-coded by technology stacks (React, Node.js, Python, Tableau).
* Double-clicking any planet triggers a camera coordinate zoom interpolation and deploys a root-level widescreen detail portal overlay.
* Integrated with live **GitHub Pages** deployment endpoints for instant application launching.

### 3. Interactive 3D Skills Matrix
An interactive rotating tech sphere matrix illustrating React, Node.js, Express, MongoDB, Python, PyTorch, C++, and Tableau capability statistics. Decrypts expertise levels and descriptions upon selection.

### 4. Intelligent Speech-to-Text Voice Assistant (Devi AI)
Acts as the central digital guide inside the digital portfolio:
* **Live Voice Typing (Speech-to-Text):** Integrated with `webkitSpeechRecognition` to capture voice stream tokens and print them in real-time inside the terminal chat prompt.
* **Weighted Semantic Intents Classifier:** Processes spoken or typed queries, maps them against biography/skills/projects intents using custom RegEx word boundaries, and executes system navigation actions.
* **Dynamic Wave Visualizer:** Renders fluid waves on canvas (compound amplitude modulations) alongside glowing concentric voice-activity rings and rotating radar ticks when active.
* **Voice Output Controls:** Synced to a SpeechSynthesis engine with quick voice mute/unmute visual panel buttons.

### 5. Secure Credentials Decryption Portal
A secure decryption gate intercepting resume downloads:
* Displays a floating 3D rotated document mockup angled in perspective space, overlaid with a sweeping vertical scanning laser.
* Persistently records download telemetry inside browser `localStorage` and displays a real-time zero-padded decryption counter.
* Triggers simulated security authorization sequences before transmitting the physical PDF payload.

### 6. Curved Widescreen HUD Styling (Neon Glassmorphic Design)
* **Widescreen Perspective Wrap:** Panels are tilted in 3D space (left panels tilt inward to the right, right panels tilt inward to the left) to simulate a curved cockpit dashboard. Hovering pulls panels closer to the viewport (`translateZ(25px)`) in a smooth 3D parallax pop-out.
* **Floating Corner Brackets:** Panels are enclosed in floating, glowing neon cyan and purple hardware corner brackets.
* **Scanner Sweeps:** Custom linear gradients scan panels vertically, injecting micro-telemetry metadata (`[DEVI_SYS_v2.6]`) into their paths.
* **Fluid Mobile Responsiveness:** Fully overhauled media queries that automatically flatten 3D tilts, convert wide tab selectors into compact 2x2 grids, and wrap grids into vertical flex columns on small viewports.

---

## 🛠 Tech Stack & Core Dependencies

* **3D Graphics Engine:** Three.js (WebGL renderer, FogExp2, BufferGeometry, PointsMaterial)
* **Animation Suite:** GSAP (GreenSock Animation Platform)
* **Audio Engine:** HTML5 Web Audio API (real-time synthesizers, oscillator nodes, low-pass filter sweeps)
* **Speech Processing:** Web Speech API (webkitSpeechRecognition & SpeechSynthesis)
* **Icons & Vector Graphics:** FontAwesome 6 (fa-brands & fa-solid icons)
* **Typography:** Google Fonts (Orbitron, Share Tech Mono, Montserrat)
* **Frontend Core:** HTML5, Vanilla CSS3 (Neon Glassmorphism variables, flexbox, CSS variables, grid, media queries)

---

## 💻 Local Installation & Setup

1. Clone this repository locally to your machine:
   ```bash
   git clone https://github.com/Debasishpradhan18/Digital_Portfolio.git
