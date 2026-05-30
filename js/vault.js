/* ==========================================================================
   DEBASISH AI-OS SECURE MEMORY VAULT CONTROLLER (js/vault.js)
   ========================================================================== */

class MemoryVault {
    constructor() {
        this.activeTab = 'profile';
        this.init();
    }
    
    init() {
        this.initTabNavigation();
        this.generateGitActivityGrid();
        this.initDownloadButton();
    }
    
    initTabNavigation() {
        const navBtns = document.querySelectorAll('.vault-nav-btn');
        const panels = document.querySelectorAll('.vault-tab-panel');
        
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-vault-tab');
                if (target === this.activeTab) return;
                
                if (window.playSFX) window.playSFX('sweep');
                
                // Toggle active buttons
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Toggle active panels
                panels.forEach(p => p.classList.remove('active-tab'));
                const activePanel = document.getElementById(`vault-tab-${target}`);
                activePanel.classList.add('active-tab');
                
                this.activeTab = target;
                
                // Trigger decryption animation on newly opened tab's headers & text blocks
                this.triggerDecryptionOnPanel(activePanel);
            });
        });
    }
    
    generateGitActivityGrid() {
        const grid = document.getElementById('mock-git-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        // Build 112 cells (28 columns x 4 rows) for a compact activity log
        const cellCount = 112;
        for (let i = 0; i < cellCount; i++) {
            const cell = document.createElement('div');
            cell.className = 'git-cell';
            
            // Randomize activity levels to simulate realistic contributions
            const rand = Math.random();
            if (rand < 0.5) {
                // Inactive (default dark style)
            } else if (rand < 0.75) {
                cell.classList.add('active-l1');
            } else if (rand < 0.88) {
                cell.classList.add('active-l2');
            } else if (rand < 0.95) {
                cell.classList.add('active-l3');
            } else {
                cell.classList.add('active-l4');
            }
            
            grid.appendChild(cell);
        }
    }
    
    initDownloadButton() {
        const btn = document.getElementById('btn-download-resume');
        const overlay = document.getElementById('resume-portal-overlay');
        const btnClose = document.getElementById('btn-close-resume-portal');
        const btnPdf = document.getElementById('btn-download-pdf-protocol');
        const btnWeb = document.getElementById('btn-open-web-protocol');
        const counterEl = document.getElementById('resume-download-counter');
        const txIdEl = document.getElementById('resume-transaction-id');
        
        if (!btn || !overlay) return;
        
        // Helper to update counter display with zero-padding
        const updateDownloadCounter = () => {
            const count = parseInt(localStorage.getItem('resume_downloads') || '0', 10);
            if (counterEl) {
                counterEl.textContent = count < 10 ? `0${count}` : count;
            }
        };
        
        // Helper to generate transaction ID
        const generateTxId = () => {
            const rand = Math.floor(1000 + Math.random() * 9000);
            if (txIdEl) {
                txIdEl.textContent = `CV_TX_${rand}`;
            }
            return `CV_TX_${rand}`;
        };
        
        // Open modal
        btn.addEventListener('click', () => {
            if (window.playSFX) window.playSFX('click');
            
            overlay.classList.remove('hidden-panel');
            updateDownloadCounter();
            const txId = generateTxId();
            
            // GSAP zoom intro
            gsap.fromTo('.resume-portal-panel', {
                scale: 0.85,
                opacity: 0
            }, {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out'
            });
            
            if (window.DeviAI && typeof window.DeviAI.vocalize === 'function') {
                window.DeviAI.vocalize("Secured credential logs decrypted. Select payload transmission protocol.");
            }
        });
        
        // Close modal
        if (btnClose) {
            btnClose.addEventListener('click', () => {
                if (window.playSFX) window.playSFX('click');
                
                gsap.to('.resume-portal-panel', {
                    scale: 0.85,
                    opacity: 0,
                    duration: 0.3,
                    ease: 'power2.in',
                    onComplete: () => {
                        overlay.classList.add('hidden-panel');
                    }
                });
            });
        }
        
        // Download PDF Option
        if (btnPdf) {
            btnPdf.addEventListener('click', () => {
                if (window.playSFX) window.playSFX('decrypted');
                
                // Track count
                let downloads = parseInt(localStorage.getItem('resume_downloads') || '0', 10);
                downloads++;
                localStorage.setItem('resume_downloads', downloads.toString());
                updateDownloadCounter();
                
                // Print to terminal console
                if (window.DeviAI && typeof window.DeviAI.printTerminalLog === 'function') {
                    window.DeviAI.printTerminalLog("resume.decryptPDF()", `Authorization granted. Download payload transmitted. Total secure decryptions: ${downloads}.`);
                }
                
                // Alert chat
                if (window.DeviAI && typeof window.DeviAI.postSystemMessage === 'function') {
                    window.DeviAI.postSystemMessage("DOWNSTREAM DETECTED // AUTHORIZING DATA BLOCK CV_DEBASISH.PDF // TRANSFER COMPLETE");
                    window.DeviAI.vocalize("Downstream transmission complete.");
                }
                
                // Trigger simulated secure download indicator
                btnPdf.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> TRANSMITTING PAYLOAD...';
                btnPdf.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    btnPdf.innerHTML = '<i class="fa-solid fa-check text-green"></i> PAYLOAD TRANSMITTED';
                    
                    // Direct file download trigger for debasishpradhanInternship.resume.pdf
                    const link = document.createElement('a');
                    link.href = 'debasishpradhanInternship.resume.pdf';
                    link.download = 'debasishpradhanInternship.resume.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    setTimeout(() => {
                        btnPdf.innerHTML = '<i class="fa-solid fa-file-pdf"></i> OFFLINE PDF PROTOCOL';
                        btnPdf.style.pointerEvents = 'auto';
                    }, 2000);
                }, 1200);
            });
        }
        
        // Open Live Web Timeline Option
        if (btnWeb) {
            btnWeb.addEventListener('click', () => {
                if (window.playSFX) window.playSFX('click');
                
                // Track count
                let downloads = parseInt(localStorage.getItem('resume_downloads') || '0', 10);
                downloads++;
                localStorage.setItem('resume_downloads', downloads.toString());
                updateDownloadCounter();
                
                // Close modal
                gsap.to('.resume-portal-panel', {
                    scale: 0.85,
                    opacity: 0,
                    duration: 0.25,
                    ease: 'power2.in',
                    onComplete: () => {
                        overlay.classList.add('hidden-panel');
                        
                        // Warp navigation
                        if (typeof window.switchSection === 'function') {
                            window.switchSection('vault');
                        }
                        const tabBtn = document.querySelector(".vault-nav-btn[data-vault-tab='experience']");
                        if (tabBtn) tabBtn.click();
                        
                        // Print to terminal console
                        if (window.DeviAI && typeof window.DeviAI.printTerminalLog === 'function') {
                            window.DeviAI.printTerminalLog("resume.connectWeb()", "Synchronizing online biological timelines matrices. Live link established.");
                        }
                        
                        // Alert chat
                        if (window.DeviAI && typeof window.DeviAI.postSystemMessage === 'function') {
                            window.DeviAI.postSystemMessage("CONNECTING LIVE WEB MAIN PROTOCOL // DECRYPTING CHRONOLOGICAL TIMELINE MATRIX");
                            window.DeviAI.vocalize("Live web timeline established.");
                        }
                    }
                });
            });
        }
    }
    
    // Hacker-style random letter decryption visualizer
    triggerRandomDecryption() {
        const activePanel = document.getElementById(`vault-tab-${this.activeTab}`);
        this.triggerDecryptionOnPanel(activePanel);
    }
    
    triggerDecryptionOnPanel(panel) {
        // Query headers and description rows in the active panel (using direct child selection to preserve markup)
        const decryptElements = panel.querySelectorAll('h3, .biometric-row > span, .biometric-row > a, .node-desc, .node-title, .issuer, h4');
        const charSet = "0123456789%@#$&*+=/{}[]<>?XYZ";
        
        decryptElements.forEach(el => {
            // Skip elements that don't have text or are nested
            if (!el.textContent.trim()) return;
            
            const originalText = el.getAttribute('data-original-text') || el.textContent;
            // Cache original text for consecutive triggers
            el.setAttribute('data-original-text', originalText);
            
            let iteration = 0;
            const maxIterations = originalText.length;
            
            // Set element text to blanks / symbols to start
            el.textContent = originalText.split('').map(() => charSet[Math.floor(Math.random() * charSet.length)]).join('');
            
            const decryptTimer = setInterval(() => {
                el.textContent = originalText.split('').map((char, index) => {
                    // If letter index has been passed, show correct character
                    if (index < iteration) {
                        return originalText[index];
                    }
                    // Avoid space decrypting into symbols
                    if (char === ' ') return ' ';
                    // Otherwise keep cycling random characters
                    return charSet[Math.floor(Math.random() * charSet.length)];
                }).join('');
                
                if (iteration >= maxIterations) {
                    clearInterval(decryptTimer);
                    el.textContent = originalText; // Ensure absolute correctness at end
                }
                
                iteration += Math.ceil(maxIterations / 10); // Increase decryption speed
            }, 30);
        });
    }
}

// Global hook up
document.addEventListener('DOMContentLoaded', () => {
    window.VaultDecryption = new MemoryVault();
});
