/* ==========================================================================
   DEBASISH AI-OS CENTRAL CONTROLLER (js/main.js)
   ========================================================================== */

// Global System Configuration and State
const AI_OS = {
    audioActive: false,
    currentSection: 'command',
    bootComplete: false,
    audioContext: null,
    ambientSynth: null,
    sysLoadInterval: null,
    hudClockInterval: null,
    mouse: { x: 0, y: 0 }
};

// Initiate Boot Sequence and UI bindings
document.addEventListener('DOMContentLoaded', () => {
    initBootBindings();
    initNavigation();
    initTelemetryHUD();
    initSocialClickFallbacks();
});

/* ==========================================================================
   FUTURISTIC WEB AUDIO SYNTHESIZER (Dynamic SFX Engine)
   ========================================================================== */
function initAudioEngine() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        AI_OS.audioContext = new AudioContextClass();
        AI_OS.audioActive = true;
        
        // Start atmospheric background ambient synth drone
        startAmbientDrone();
        playBootChime();
    } catch (e) {
        console.warn("Web Audio API not supported on this platform: ", e);
    }
}

// Low atmospheric synth drone mimicking spaceship engine / mainframe computer
function startAmbientDrone() {
    if (!AI_OS.audioContext) return;
    
    const ctx = AI_OS.audioContext;
    
    // Low harmonic frequencies
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    
    osc1.type = 'sawtooth';
    osc1.frequency.value = 55; // A1 note
    
    osc2.type = 'triangle';
    osc2.frequency.value = 110.5; // A2 note slightly detuned
    
    filter.type = 'lowpass';
    filter.frequency.value = 150;
    filter.Q.value = 1;
    
    gain.gain.value = 0.08; // Safe soft volume
    
    // Wire node connections
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc1.start();
    osc2.start();
    
    // Retain variables to modify dynamically or terminate if needed
    AI_OS.ambientSynth = { osc1, osc2, gain, filter };
    
    // Slow automated resonance sweeps
    setInterval(() => {
        if (!AI_OS.audioActive) return;
        const now = ctx.currentTime;
        // Sweep low-pass filter frequency up and down for volumetric feel
        filter.frequency.setValueAtTime(filter.frequency.value, now);
        filter.frequency.exponentialRampToValueAtTime(100 + Math.random() * 200, now + 5);
    }, 6000);
}

// Play holographic click dynamically
function playSFX(type) {
    if (!AI_OS.audioActive || !AI_OS.audioContext) return;
    
    const ctx = AI_OS.audioContext;
    const now = ctx.currentTime;
    
    if (type === 'click') {
        // Futuristic short click
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1800, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
        
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(now + 0.09);
    } 
    else if (type === 'sweep') {
        // Navigation slide sweep
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);
        
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(now + 0.16);
    }
    else if (type === 'decrypted') {
        // Vault unlock sound
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc1.frequency.setValueAtTime(600, now);
        osc2.frequency.setValueAtTime(1200, now);
        
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.start(); osc2.start();
        osc1.stop(now + 0.31); osc2.stop(now + 0.31);
    }
}

// System Boot sound sweep
function playBootChime() {
    if (!AI_OS.audioContext) return;
    const ctx = AI_OS.audioContext;
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 1.2);
    
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(now + 1.6);
}

/* ==========================================================================
   SYSTEM BOOT INTERRUPTS & INITIALIZATION
   ========================================================================== */
function initBootBindings() {
    const btnInitiate = document.getElementById('btn-initiate-neural');
    const logLine = document.getElementById('boot-log-line');
    
    const bootLogs = [
        "INITIALIZING...",
        "LOADING DEBASISH_AI_OS",
        "CONNECTING TO NEURAL CORE",
        "ACCESS GRANTED"
    ];
    
    btnInitiate.addEventListener('click', () => {
        // Start dynamic Web Audio context
        initAudioEngine();
        
        // Hide button, trigger typewriter diagnostics logs
        btnInitiate.style.pointerEvents = 'none';
        gsap.to(btnInitiate, { opacity: 0, duration: 0.3 });
        
        let logIndex = 0;
        const logTimer = setInterval(() => {
            if (logIndex < bootLogs.length) {
                logLine.textContent = bootLogs[logIndex];
                playSFX('click');
                logIndex++;
            } else {
                clearInterval(logTimer);
                completeSystemBoot();
            }
        }, 500); // Slightly slower intervals so the user can absorb each step
    });
}

function completeSystemBoot() {
    const bootLoader = document.getElementById('neural-boot-loader');
    
    // CSS class updates to bodies
    document.body.classList.remove('neural-offline');
    document.body.classList.add('neural-online');
    
    // Animate out Boot Loader panel
    gsap.to(bootLoader, {
        opacity: 0,
        duration: 1,
        ease: 'power3.inOut',
        onComplete: () => {
            bootLoader.style.display = 'none';
            AI_OS.bootComplete = true;
            
            // Introduce bottom dock using a custom GSAP animation
            gsap.fromTo('.hud-bottom-dock', {
                y: 50,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'elastic.out(1, 0.75)'
            });
            
            // Trigger futuristic profile hologram activation sequence
            setTimeout(() => {
                triggerProfileActivation();
            }, 400);
            
            // Trigger Devi AI automatic vocal welcome greetings
            setTimeout(() => {
                if (window.DeviAI && typeof window.DeviAI.vocalize === 'function') {
                    window.DeviAI.vocalize("Welcome to the digital universe of Debasish.");
                    window.DeviAI.postSystemMessage("Welcome to the digital universe of Debasish.");
                }
            }, 800);
        }
    });
}

/* ==========================================================================
   NAVIGATION ENGINE
   ========================================================================== */
function initNavigation() {
    const dockItems = document.querySelectorAll('.dock-item');
    const sections = document.querySelectorAll('.os-section');
    
    dockItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const target = item.getAttribute('data-target');
            if (target === AI_OS.currentSection) return;
            
            playSFX('sweep');
            
            // UI state tags
            dockItems.forEach(btn => btn.classList.remove('active'));
            item.classList.add('active');
            
            switchSection(target);
        });
    });
}

function switchSection(targetSection) {
    const currentSectionEl = document.getElementById(`section-${AI_OS.currentSection}`);
    const targetSectionEl = document.getElementById(`section-${targetSection}`);
    
    // Fly the Three.js 3D Universe camera to a pre-defined coordinate depending on space section
    if (window.UniverseScene && typeof window.UniverseScene.flyTo === 'function') {
        window.UniverseScene.flyTo(targetSection);
    }
    
    // Animates layouts out of focus
    gsap.to(currentSectionEl, {
        opacity: 0,
        scale: 0.96,
        y: 20,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
            currentSectionEl.classList.remove('active-section');
            
            // Activates next layout
            targetSectionEl.classList.add('active-section');
            gsap.fromTo(targetSectionEl, {
                opacity: 0,
                scale: 0.96,
                y: -20
            }, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
            
            AI_OS.currentSection = targetSection;
            
            // Special Section Trigger routines
            if (targetSection === 'vault') {
                // Initialize Decryption timelines
                if (window.VaultDecryption && typeof window.VaultDecryption.triggerRandomDecryption === 'function') {
                    window.VaultDecryption.triggerRandomDecryption();
                }
            }
        }
    });
}

/* ==========================================================================
   TELEMETRY AND SYSTEMS STATS GENERATORS (Top HUD, sidebar widgets)
   ========================================================================== */
function initTelemetryHUD() {
    // 1. Clock telemetry update
    const clockEl = document.getElementById('hud-time');
    AI_OS.hudClockInterval = setInterval(() => {
        const d = new Date();
        clockEl.textContent = d.toTimeString().split(' ')[0];
    }, 1000);
    
    // 2. Sys loads fluctuate
    const sysLoadEl = document.getElementById('hud-sys-load');
    const sysMemEl = document.getElementById('hud-sys-mem');
    AI_OS.sysLoadInterval = setInterval(() => {
        if (!AI_OS.bootComplete) return;
        
        const load = (10 + Math.random() * 12).toFixed(1);
        sysLoadEl.textContent = `${load}%`;
        
        const bytes = Math.floor(118 + Math.random() * 20);
        sysMemEl.textContent = `${bytes}MB / 16GB`;
    }, 3000);
    
    // 3. Lateral Telemetry feed updates
    const telemetryFeed = document.getElementById('quantum-telemetry-feed');
    const feeds = [
        "SYNAPSE FILTER LOCKED // 99.82%",
        "DATA CACHE CLEARED // SECURE PROTOCOL",
        "THREE.JS DRAW CALLS STABILIZED",
        "PORTFOLIO LINK SEED INJECTION ACTIVE",
        "AI ENGINE LISTENING ON COGNITIVE LINK",
        "GRAVITY COEFFICIENT: 9.807 m/s²",
        "VOLUMETRIC FOG DENSITY STABLE",
        "NEURAL CHANNELS STREAMING SECURE DATA"
    ];
    
    setInterval(() => {
        if (!AI_OS.bootComplete) return;
        const line = feeds[Math.floor(Math.random() * feeds.length)];
        const time = new Date().toTimeString().split(' ')[0];
        
        // Append log line
        const p = document.createElement('div');
        p.innerHTML = `<span class="text-cyan">[${time}]</span> ${line}`;
        telemetryFeed.appendChild(p);
        
        // Keep feed lines trimmed
        if (telemetryFeed.children.length > 5) {
            telemetryFeed.removeChild(telemetryFeed.firstChild);
        }
    }, 4500);
    
    // 4. Coordinates monitoring on mouse movements
    const coordsEl = document.getElementById('hud-coordinates');
    window.addEventListener('mousemove', (e) => {
        AI_OS.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        AI_OS.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        
        if (AI_OS.bootComplete) {
            const z = (Math.sin(Date.now() / 1000) * 5).toFixed(2);
            coordsEl.textContent = `X:${(AI_OS.mouse.x * 10).toFixed(2)} Y:${(AI_OS.mouse.y * 10).toFixed(2)} Z:${z}`;
        }
    });
}

/* ==========================================================================
   FUTURISTIC PROFILE HOLOGRAM ACTIVATION
   ========================================================================== */
function triggerProfileActivation() {
    const avatar = document.querySelector('.profile-avatar-container');
    const face = document.querySelector('.avatar-face');
    const glowPulse = document.querySelector('.avatar-glow-pulse');
    const particlesContainer = document.querySelector('.avatar-particles-container');
    
    if (!avatar || !face) return;
    
    // 1. Enter activating phase
    avatar.classList.add('activating');
    
    // Play sci-fi sync blips
    if (typeof playSFX === 'function') {
        playSFX('decrypted');
        setTimeout(() => playSFX('click'), 180);
        setTimeout(() => playSFX('click'), 360);
    }
    
    const tl = gsap.timeline({
        onComplete: () => {
            // 2. Activation sequence complete
            avatar.classList.remove('activating');
            avatar.classList.add('activated');
            
            // Premium final holographic trace flash decay
            gsap.fromTo(face, 
                { filter: 'brightness(2.5) contrast(1.3) saturate(1.2)' }, 
                { filter: 'brightness(1.05) contrast(1.05) saturate(1)', duration: 0.8, ease: 'power2.out' }
            );
        }
    });
    
    // Flicker 1: Vertical compression & complete dark blink
    tl.to(face, { 
        opacity: 0.0, 
        scaleY: 0.02, 
        scaleX: 1.2, 
        filter: 'brightness(0)',
        duration: 0.06 
    })
      .to(face, { 
          opacity: 1, 
          scaleY: 1, 
          scaleX: 1, 
          filter: 'brightness(2.2) contrast(1.2) drop-shadow(0 0 8px #00f0ff)',
          duration: 0.09,
          onStart: () => {
              // Expand pulse glow
              if (glowPulse) {
                  gsap.fromTo(glowPulse, {
                      scale: 0.9,
                      opacity: 0.9,
                      borderColor: '#00f0ff'
                  }, {
                      scale: 1.8,
                      opacity: 0,
                      duration: 0.5,
                      ease: 'power2.out'
                  });
              }
              // Spawn some particles
              spawnAvatarParticles(particlesContainer, 10);
          }
      })
      .delay(0.12); // pause between blinks
      
    // Flicker 2: Skew shift & complete dark blink
    tl.to(face, { 
        opacity: 0.0, 
        skewX: 25, 
        scaleX: 0.2, 
        filter: 'brightness(0)',
        duration: 0.07 
    })
      .to(face, { 
          opacity: 1, 
          skewX: 0, 
          scaleX: 1, 
          filter: 'brightness(2.2) contrast(1.2) drop-shadow(0 0 8px #bd00ff)',
          duration: 0.1,
          onStart: () => {
              if (glowPulse) {
                  gsap.fromTo(glowPulse, {
                      scale: 0.9,
                      opacity: 0.9,
                      borderColor: '#bd00ff'
                  }, {
                      scale: 2.0,
                      opacity: 0,
                      duration: 0.5,
                      ease: 'power2.out'
                  });
              }
              spawnAvatarParticles(particlesContainer, 12);
          }
      })
      .delay(0.15);
      
    // Flicker 3: Quantum compression & complete dark blink
    tl.to(face, { 
        opacity: 0.0, 
        scale: 0.01, 
        filter: 'brightness(0)',
        duration: 0.06 
    })
      .to(face, { 
          opacity: 1, 
          scale: 1, 
          filter: 'brightness(2.5) contrast(1.3) drop-shadow(0 0 10px #00f0ff)',
          duration: 0.09,
          onStart: () => {
              if (glowPulse) {
                  gsap.fromTo(glowPulse, {
                      scale: 0.9,
                      opacity: 1,
                      borderColor: '#00f0ff'
                  }, {
                      scale: 2.2,
                      opacity: 0,
                      duration: 0.6,
                      ease: 'power2.out'
                  });
              }
              spawnAvatarParticles(particlesContainer, 15);
          }
      });
}

// Particle generator helper
function spawnAvatarParticles(container, count) {
    if (!container) return;
    
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        
        // Random offset from center
        const angle = Math.random() * Math.PI * 2;
        const startDist = 30 + Math.random() * 30;
        const endDist = startDist + 50 + Math.random() * 60;
        
        const startX = Math.cos(angle) * startDist;
        const startY = Math.sin(angle) * startDist;
        const endX = Math.cos(angle) * endDist;
        const endY = Math.sin(angle) * endDist;
        
        // Custom styling for each particle
        p.style.left = `calc(50% + ${startX}px)`;
        p.style.top = `calc(50% + ${startY}px)`;
        p.style.width = `${2 + Math.random() * 4}px`;
        p.style.height = p.style.width;
        p.style.background = Math.random() > 0.5 ? '#00f0ff' : '#bd00ff';
        p.style.position = 'absolute';
        p.style.borderRadius = '50%';
        p.style.pointerEvents = 'none';
        p.style.boxShadow = `0 0 6px ${p.style.background}`;
        
        container.appendChild(p);
        
        // Animate particle floating outwards and fading out
        gsap.to(p, {
            x: endX - startX,
            y: endY - startY,
            opacity: 0,
            scale: 0.2,
            duration: 0.6 + Math.random() * 0.8,
            ease: 'power1.out',
            onComplete: () => p.remove()
        });
    }
}

/* ==========================================================================
   SOCIAL BUTTONS PROTOCOL ROUTING (Click Fallback Engine)
   ========================================================================== */
function initSocialClickFallbacks() {
    // Explicit click bindings to override CSS 3D Stacking blocks in strict environments
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.social-icon-btn') || e.target.closest('.biometric-row a');
        if (btn) {
            const href = btn.getAttribute('href');
            if (href) {
                e.preventDefault();
                if (window.playSFX) window.playSFX('click');
                window.open(href, '_blank');
            }
        }
    });
}
