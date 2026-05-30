/* ==========================================================================
   DEBASISH AI-OS INTELLIGENT COMPASS ASSISTANT (js/assistant.js)
   ========================================================================== */

class AssistantDEVI {
    constructor() {
        this.speaking = false;
        this.listening = false;
        this.voiceMuted = false;
        this.dockOrbCanvas = document.getElementById('assistant-orb-canvas');
        this.largeOrbCanvas = document.getElementById('large-assistant-orb-canvas');
        this.activeUtterance = null;
        
        // Comprehensive Semantic Intents Knowledge Base (Highly Optimized & Structured)
        this.intents = [
            {
                id: 'greetings',
                keywords: ['hello', 'hi', 'hey', 'greetings', 'greetings devi', 'good morning', 'good afternoon', 'good evening', 'yo', 'sup'],
                reply: "Greetings, User. Cognitive voice link is fully established. What coordinates of Debasish's digital portfolio shall we explore today?"
            },
            {
                id: 'identity',
                keywords: ['who are you', 'what is devi', 'who created you', 'what do you do', 'about you', 'design', 'creator', 'devi'],
                reply: "I am DEVI, the digital consciousness of Debasish's digital universe. I was designed to guide visitors, explain system telemetries, and authorize secure access to his engineering files."
            },
            {
                id: 'biography',
                keywords: ['who is debasish', 'about debasish', 'tell me about debasish', 'debasish pradhan', 'debasish', 'author', 'developer', 'who is he'],
                reply: "Debasish Pradhan is a Computer Science and Engineering student, full-stack web developer, and AI practitioner located in Bhubaneswar, Odisha, India. He bridges visual creativity with machine learning backends. Initiating Biometric Logs decryption.",
                action: { type: 'nav', target: 'vault', tab: 'profile' }
            },
            {
                id: 'education',
                keywords: ['education', 'degree', 'college', 'study', 'btech', 'university', 'academic', 'academics', 'where did he study', 'qualification', 'qualifications'],
                reply: "Debasish is pursuing his Bachelors in Computer Science & Engineering (B.Tech). His computational training includes pointer-level structures, relational database normalization, artificial intelligence models, and immersive graphics. Decrypting Biometric Logs.",
                action: { type: 'nav', target: 'vault', tab: 'profile' }
            },
            {
                id: 'contact',
                keywords: ['contact', 'email', 'linkedin', 'instagram', 'phone', 'hire', 'social', 'reach him', 'github link', 'github profile', 'debasishpradhan826@gmail.com'],
                reply: "You can reach Debasish via email at debasishpradhan826@gmail.com, view his repos on GitHub (github.com/Debasishpradhan18), or connect professionally on LinkedIn (linkedin.com/in/debasish-pradhan-a142b2329). Decrypting contact card.",
                action: { type: 'nav', target: 'vault', tab: 'profile' }
            },
            {
                id: 'hobbies',
                keywords: ['youtube', 'hobbies', 'hobby', 'interest', 'innovative', 'what does he do in free time', 'free time', 'passion'],
                reply: "Debasish is highly passionate about creating innovative things, exploring cognitive AI libraries, and sharing technical tutorials on his YouTube Channel."
            },
            {
                id: 'status',
                keywords: ['status', 'system', 'temp', 'load', 'ram', 'fps', 'mainframe', 'cpu', 'memory', 'health', 'diagnostics'],
                reply: "ALL COGNITIVE SUBSYSTEMS OPERATIVE // VOLUMETRIC GRAPHICS LOAD STABLE // SOUND DRIVER CHIME IN ACTIVE PHASE // MAIN mainframe TEMP: 38C."
            },
            {
                id: 'easter_hack',
                keywords: ['destruct', 'hack', 'override', 'self-destruct', 'hack the core', 'self destruct', 'destroy'],
                reply: "WARNING // COGNITIVE HACK PROTOCOL DETECTED // JUST JOKING, USER. THE CENTRAL MAINFRAME ENCRYPTIONS ARE 100% SECURE."
            },
            // Technical Skills (Link to active UI highlights)
            {
                id: 'skill_react',
                keywords: ['react', 'reactjs', 'components', 'hooks', 'virtual dom', 'frontend ui', 'react stack'],
                reply: "React is Debasish's primary frontend framework. He specializes in component state architecture, custom hook pipelines, and high-speed virtual-DOM layouts. Opening React matrix node.",
                action: { type: 'skill', index: 0 }
            },
            {
                id: 'skill_nodejs',
                keywords: ['node', 'nodejs', 'server backend', 'apis', 'microservices', 'backend'],
                reply: "Node.js serves as Debasish's core runtime for building scalable server-side microservices, robust REST APIs, and asynchronous database connections. Loading Node.js matrix node.",
                action: { type: 'skill', index: 1 }
            },
            {
                id: 'skill_mongodb',
                keywords: ['mongodb', 'mongo', 'nosql database', 'document store', 'database aggregation', 'nosql'],
                reply: "MongoDB is Debasish's relational NoSQL database. He is skilled in structural schema layout, index optimizations, and constructing complex aggregate queries. Opening MongoDB matrix node.",
                action: { type: 'skill', index: 2 }
            },
            {
                id: 'skill_express',
                keywords: ['express', 'expressjs', 'middleware', 'server routing'],
                reply: "Express is Debasish's server backend routing framework, enabling lightweight middleware pipelines, router controllers, and secure authorization filters. Opening Express matrix node.",
                action: { type: 'skill', index: 3 }
            },
            {
                id: 'skill_python',
                keywords: ['python', 'pandas', 'numpy', 'data analytics script', 'scripting'],
                reply: "Python is Debasish's primary language for machine learning and data science pipelines, utilizing Pandas, NumPy, Scikit-Learn, and Jupyter for advanced network training. Opening Python matrix node.",
                action: { type: 'skill', index: 4 }
            },
            {
                id: 'skill_aiml',
                keywords: ['ai', 'ml', 'machine learning', 'deep learning', 'model', 'cognitive systems', 'intelligence', 'artificial intelligence'],
                reply: "Debasish is deeply passionate about computational intelligence and machine learning, training predictive models, linear classifiers, and deep neural layers. Opening AI/ML matrix node.",
                action: { type: 'skill', index: 5 }
            },
            {
                id: 'skill_tableau',
                keywords: ['tableau', 'data visualization', 'dashboards', 'business intelligence', 'bi tool'],
                reply: "Tableau is Debasish's tool of choice for visual storytelling, creating elegant business intelligence reports and interactive telemetry dashboards for complex data streams. Opening Tableau matrix node.",
                action: { type: 'skill', index: 6 }
            },
            {
                id: 'skill_js',
                keywords: ['javascript', 'js', 'es6', 'asynchronous js', 'closures'],
                reply: "JavaScript is the core engine of Debasish's frontend creations. He has full mastery over modern ES6+ features, lexical scope closures, promises, and asynchronous event loops. Opening JavaScript matrix node.",
                action: { type: 'skill', index: 7 }
            },
            {
                id: 'skill_cpp',
                keywords: ['c++', 'cpp', 'pointers', 'memory allocation', 'data structures', 'algorithms'],
                reply: "C++ is Debasish's core algorithmic foundation. He has a strong command over pointers arithmetic, object-oriented concepts, sorting algorithms, and custom data structures. Opening C++ matrix node.",
                action: { type: 'skill', index: 8 }
            },
            {
                id: 'skill_sql',
                keywords: ['sql', 'relational database', 'joins', 'schema queries', 'database transaction', 'relational'],
                reply: "SQL is Debasish's relational database query foundation, allowing optimized table joins, secure transaction controllers, and normalized indexing schemas. Opening SQL matrix node.",
                action: { type: 'skill', index: 9 }
            },
            {
                id: 'skill_git',
                keywords: ['git', 'github', 'version control', 'repository commits', 'commits'],
                reply: "Git handles all decentralized version controls for Debasish. He manages collaborative repositories, resolves merge conflicts, and maintains clean deployment branches. Opening Git matrix node.",
                action: { type: 'skill', index: 10 }
            },
            {
                id: 'skill_pytorch',
                keywords: ['pytorch', 'tensors', 'deep learning network', 'layer training', 'tensor'],
                reply: "PyTorch is Debasish's framework for training complex deep neural networks, enabling custom backpropagation mapping, tensor calculation pipelines, and cognitive training sweeps. Opening PyTorch matrix node.",
                action: { type: 'skill', index: 11 }
            },
            // Projects (Active UI details opening with highly detailed professional explanations)
            {
                id: 'project_aios',
                keywords: ['aios', 'ai-os', 'ai os', 'holographic desktop', 'cinematic portfolio', '4d portfolio', 'ai-os for human', 'portfolio system', 'explain ai-os operating environment', 'explain aios', 'explain ai-os'],
                reply: "The AI-OS for Human is an advanced WebGL operating environment designed as a gamified cockpit HUD. It integrates Three.js to render 3D starfields and neural connections, custom Web Audio API oscillator nodes to synthesize dynamic UI sound sweeps in runtime, and GSAP timelines to interpolate layout transitions. Launching the planetary portal coordinates to inspect the blueprints.",
                action: { type: 'project', index: 0 }
            },
            {
                id: 'project_jobboard',
                keywords: ['job board', 'job portal', 'candidate matching', 'recruitment matcher', 'nlp recruiter', 'job board matching core', 'explain job board matching core', 'explain job board'],
                reply: "The Job Board Matching Core is a recruitment platform engineered on the MERN stack. It uses natural language processing (NLP) tokenization to parse resume semantics, extracts capability indexes, and runs vector-based matching algorithms against database job schemas using MongoDB aggregation channels. Launching the planetary portal coordinates to decrypt the server schemas.",
                action: { type: 'project', index: 1 }
            },
            {
                id: 'project_expense',
                keywords: ['expense tracker', 'budget tracker', 'personal finance', 'cognitive finance', 'expense tracker with ai', 'explain expense tracker with ai', 'explain expense tracker'],
                reply: "Expense Tracker with AI is a personal asset ledger combining browser-native LocalStorage APIs with responsive frontend UI components. It processes user financial transactions, automatically classifies expenditure vectors using keyword models, and renders interactive Chart.js widgets to forecast compound cash flows. Launching the planetary portal coordinates to inspect the UI scripts.",
                action: { type: 'project', index: 2 }
            },
            {
                id: 'project_ipl',
                keywords: ['ipl analytics', 'cricket telemetry', 'tableau dashboard', 'sports prediction', 'ipl analytics pipeline', 'explain ipl analytics pipeline', 'explain ipl analytics'],
                reply: "The IPL Analytics Pipeline is a data forecasting suite written in Python. It ingests historical seasonal tournament databases, performs data cleansing and outlier analysis using Pandas and NumPy, trains predictive Scikit-Learn classifiers to calculate team success odds, and embeds interactive business intelligence dashboards in Tableau. Launching the planetary portal coordinates to view the pipeline configurations.",
                action: { type: 'project', index: 3 }
            },
            {
                id: 'project_webdev',
                keywords: ['web dev tutorials', 'frontend components', 'css templates', 'tutorial code', 'web dev tutorial projects', 'web-dev-projects', 'explain web dev tutorial projects', 'explain web dev'],
                reply: "Web Dev Tutorial Projects is an open-source library of creative frontend layouts, lightweight micro-interactions, and high-performance visual scripts. It showcases modular component architectures, CSS custom variables, and responsive grid layouts designed as tutorials for developer communities. Launching the planetary portal coordinates to access the codebase.",
                action: { type: 'project', index: 4 }
            },
            {
                id: 'project_mern',
                keywords: ['show me his mern projects', 'show me mern projects', 'mern projects', 'mern project', 'show mern projects', 'what mern projects has he built', 'what mern projects does he have', 'job board projects', 'mern stack projects'],
                reply: "Debasish has developed robust MERN stack applications. His primary MERN system is the Job Board Matching Core, which integrates an intelligent NLP candidate scanner with Express and MongoDB backends. Warping to the Project Universe and opening the Job Board portal.",
                action: { type: 'project', index: 1 }
            },
            // Active Navigation Intents
            {
                id: 'nav_command',
                keywords: ['go to command', 'open command center', 'view dashboard', 'go home', 'main dashboard', 'diagnostic dashboard', 'home page', 'central core'],
                reply: "Navigating system coordinates back to the Central Core Command Center.",
                action: { type: 'nav', target: 'command' }
            },
            {
                id: 'nav_universe',
                keywords: ['go to projects', 'view project universe', 'show me projects', 'open projects', 'warp to projects', 'universe page', 'planetary world'],
                reply: "Warping camera telemetry coordinates to the 3D Project Universe. Double-click any planet to inspect secure engineering files.",
                action: { type: 'nav', target: 'universe' }
            },
            {
                id: 'nav_skills',
                keywords: ['what technologies does he know', 'what technologies does he work with', 'what technologies does he use', 'technologies he knows', 'go to skills', 'view skills matrix', 'show me skills', 'open skills network', 'skills matrix page', 'skills page', 'technologies', 'skillset', 'languages'],
                reply: "Debasish is highly skilled across web ecosystems, deep learning networks, and data analytics. His primary technologies include React, Node.js, Express, MongoDB, Python, PyTorch, C++, and Tableau. Warping coordinates to the 3D Skills Matrix cluster.",
                action: { type: 'nav', target: 'skills' }
            },
            {
                id: 'nav_vault',
                keywords: ['go to vault', 'open memory vault', 'show resume', 'download CV', 'download resume', 'timeline matrix', 'certifications', 'git commits', 'view profile', 'timeline page', 'vault page', 'experience'],
                reply: "Decrypting security gates inside the Memory Vault portal. Access authorized.",
                action: { type: 'nav', target: 'vault' }
            },
            {
                id: 'experience',
                keywords: ['experience', 'work experience', 'internship', 'internships', 'where has he worked', 'professional background', 'job timeline', 'what experience does he have'],
                reply: "Debasish has accumulated extensive full-stack web and data analytics experience through personal development labs, collaborative open-source projects, and engineering training. Opening his Chronological Timeline Matrix.",
                action: { type: 'nav', target: 'vault', tab: 'experience' }
            },
            {
                id: 'certifications',
                keywords: ['certifications', 'certification', 'certificates', 'achievements', 'trophies', 'credentials', 'awards', 'show certifications'],
                reply: "Debasish holds secure credentials in Machine Learning, Full-Stack MERN development, Tableau Data Analysis, and Advanced Python Algorithms. Decrypting his Certifications and Trophies logs.",
                action: { type: 'nav', target: 'vault', tab: 'achievements' }
            },
            {
                id: 'git_activity',
                keywords: ['git activity', 'github activity', 'commits', 'github commits', 'repositories', 'how active is he', 'open source contribution', 'view github activity'],
                reply: "Debasish is highly active on GitHub with over 340 commits and more than 15 functional repositories. Decrypting his Git Activity Matrix.",
                action: { type: 'nav', target: 'vault', tab: 'github' }
            },
            {
                id: 'future_vision',
                keywords: ['what are his future goals', 'what is his future vision', 'future goals', 'career objectives', 'aspirations', 'what does he want to do', 'future plans'],
                reply: "Debasish's future vision is focused on architecting state-of-the-art AI systems, building high-speed deep learning pipelines, and developing immersive visual digital portals to bridge human-computer intelligence."
            },
            {
                id: 'strengths',
                keywords: ['what are his strengths', 'key strengths', 'why hire debasish', 'what makes him unique', 'capabilities', 'superpowers', 'what are his key strengths'],
                reply: "Debasish's primary strengths are his rapid cognitive adaptability, strong command of full-stack engineering stacks, deep mathematical passion for machine learning, and ability to construct highly engaging interactive frontends."
            }
        ];

        this.init();
    }
    
    init() {
        this.initDockBindings();
        this.initChatEngine();
        this.initMuteToggle();
        this.initSpeechRecognition();
        this.startOrbRenderers();
    }
    
    initDockBindings() {
        const dock = document.getElementById('ai-assistant-dock');
        const overlay = document.getElementById('ai-assistant-overlay');
        const btnClose = document.getElementById('btn-close-assistant');
        
        // Open fullscreen assistant panel
        dock.addEventListener('click', () => {
            if (window.playSFX) window.playSFX('sweep');
            overlay.classList.remove('hidden-panel');
            
            // GSAP scale intro
            gsap.fromTo('.assistant-fullscreen-panel', {
                scale: 0.85,
                opacity: 0
            }, {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out'
            });
            
            // Speak welcome when panel opens
            this.vocalize("Quantum link established. DEVI interface activated.");
        });
        
        // Close overlay
        btnClose.addEventListener('click', () => {
            if (window.playSFX) window.playSFX('click');
            
            // Stop speaking immediately on close
            this.silenceVoice();
            
            gsap.to('.assistant-fullscreen-panel', {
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
    
    initChatEngine() {
        const form = document.getElementById('devi-chat-form');
        const input = document.getElementById('devi-input');
        const quickBtns = document.querySelectorAll('.quick-prompt-btn');
        
        // Chat form submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            
            this.processUserCommand(text);
            input.value = '';
        });
        
        // Quick prompts click hooks
        quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.textContent;
                this.processUserCommand(text);
            });
        });
    }

    initMuteToggle() {
        const muteBtn = document.getElementById('btn-devi-mute');
        if (!muteBtn) return;
        
        muteBtn.addEventListener('click', () => {
            if (window.playSFX) window.playSFX('click');
            
            this.voiceMuted = !this.voiceMuted;
            if (this.voiceMuted) {
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark text-muted"></i>';
                muteBtn.classList.add('glow-red');
                muteBtn.classList.remove('glow-cyan');
                this.silenceVoice();
                this.postSystemMessage("[SYSTEM ACTION]: DEVI VOICE OUTPUT DEACTIVATED.");
                this.printTerminalLog("muteVoiceOutput()", "DEVI Cybernetic Audio Vocalizations Disabled.");
            } else {
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-high text-cyan"></i>';
                muteBtn.classList.remove('glow-red');
                muteBtn.classList.add('glow-cyan');
                this.postSystemMessage("[SYSTEM ACTION]: DEVI VOICE OUTPUT ACTIVATED.");
                this.printTerminalLog("unmuteVoiceOutput()", "DEVI Cybernetic Audio Vocalizations Enabled.");
                this.vocalize("Voice feedback re-established.");
            }
        });
    }

    initSpeechRecognition() {
        const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
        const micBtn = document.getElementById('btn-devi-mic');
        
        if (!SpeechRecognitionClass) {
            // Hide mic button if browser has no support
            if (micBtn) micBtn.style.display = 'none';
            return;
        }
        
        const recognition = new SpeechRecognitionClass();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = true; // Set to true to print dynamic real-time voice inputs
        
        micBtn.addEventListener('click', () => {
            if (window.playSFX) window.playSFX('click');
            
            if (this.listening) {
                recognition.stop();
            } else {
                this.silenceVoice(); // stop DEVI from speaking
                try {
                    recognition.start();
                } catch (err) {
                    console.warn("Speech Recognition failed to start: ", err);
                }
            }
        });
        
        recognition.onstart = () => {
            this.listening = true;
            micBtn.classList.add('glow-cyan');
            micBtn.innerHTML = '<i class="fa-solid fa-microphone-lines text-cyan"></i>';
            document.getElementById('devi-speaking-indicator').textContent = "DEVI LISTENING...";
            document.getElementById('devi-speaking-indicator').className = "text-cyan glow-cyan";
            
            const inputEl = document.getElementById('devi-input');
            if (inputEl) {
                inputEl.value = '';
                inputEl.placeholder = "LISTENING PROTOCOL ACTIVE...";
            }
        };
        
        recognition.onend = () => {
            this.listening = false;
            micBtn.classList.remove('glow-cyan');
            micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
            document.getElementById('devi-speaking-indicator').textContent = "VOICE IDLE";
            document.getElementById('devi-speaking-indicator').className = "";
            
            const inputEl = document.getElementById('devi-input');
            if (inputEl && inputEl.placeholder === "LISTENING PROTOCOL ACTIVE...") {
                inputEl.placeholder = "INPUT QUANTUM COMMAND OR QUESTION...";
            }
        };
        
        recognition.onerror = (e) => {
            console.error("Speech Recognition error: ", e.error);
            this.listening = false;
            
            let errorMsg = "Speech feed interrupted.";
            if (e.error === 'not-allowed') {
                errorMsg = "MICROPHONE PERMISSION BLOCKED // CLICK THE MIC ICON IN YOUR BROWSER ADDRESS BAR AND SELECT 'ALLOW'.";
            } else if (e.error === 'no-speech') {
                errorMsg = "NO VOICE FEED DETECTED // ENSURE YOUR INPUT MIC IS UNMUTED AND SPEAK PROMPTLY AFTER LINK.";
            } else if (e.error === 'network') {
                errorMsg = "CLOUD LINK TIMEOUT // GOOGLE SPEECH ENGINE ENCOUNTERED NETWORK RESOLUTION DELAYS.";
            }
            
            this.postSystemMessage(`[SYSTEM ERROR]: ${errorMsg}`);
            this.vocalize("Cognitive voice link error.");
        };
        
        recognition.onresult = (e) => {
            let interimTranscript = '';
            let finalTranscript = '';
            
            for (let i = e.resultIndex; i < e.results.length; ++i) {
                if (e.results[i].isFinal) {
                    finalTranscript += e.results[i][0].transcript;
                } else {
                    interimTranscript += e.results[i][0].transcript;
                }
            }
            
            const textToShow = finalTranscript || interimTranscript;
            const inputEl = document.getElementById('devi-input');
            if (inputEl && textToShow) {
                inputEl.value = textToShow;
            }
            
            if (finalTranscript && finalTranscript.trim()) {
                recognition.stop();
                
                // Small Visual Confirmation Delay before submitting
                setTimeout(() => {
                    this.processUserCommand(finalTranscript);
                    if (inputEl) {
                        inputEl.value = '';
                    }
                }, 400);
            }
        };
    }
    
    processUserCommand(text) {
        // Render user bubble in chat immediately
        this.postUserMessage(text);
        
        // Render glowing system processing bubble
        this.postTypingIndicator();
        
        // Clean query text for semantic tokens matching
        const query = text.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
        const words = query.split(/\s+/);
        
        // Noise words to filter for semantic precision
        const noiseWords = ["a", "an", "the", "what", "is", "your", "can", "you", "tell", "me", "show", "open", "go", "to", "view", "how", "about", "who", "where", "did", "he", "his", "with", "for", "please", "page", "screen", "section", "holographic", "matrix"];
        const cleanWords = words.filter(w => !noiseWords.includes(w) && w.length > 1);
        
        let bestIntent = null;
        let highestScore = 0;
        
        // Helper to check if a phrase exists as a whole word/phrase in the query
        const hasWordBoundaryMatch = (text, phrase) => {
            const escaped = phrase.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regex = new RegExp('\\b' + escaped + '\\b', 'i');
            return regex.test(text);
        };
        
        // Weighted Semantic Scoring Loop
        for (const intent of this.intents) {
            let score = 0;
            
            for (const kw of intent.keywords) {
                // Exact full phrase matches carry extreme weight
                if (query === kw) {
                    score += 15;
                } else if (hasWordBoundaryMatch(query, kw)) {
                    // Safe whole-word boundary matches
                    score += 8;
                }
                
                // Word-by-word intersection checks
                const kwWords = kw.split(/\s+/);
                let intersectingWords = 0;
                
                for (const word of cleanWords) {
                    if (kwWords.includes(word)) {
                        intersectingWords++;
                    }
                }
                
                if (intersectingWords > 0) {
                    // Score normalized against keyword length
                    score += (intersectingWords / kwWords.length) * 4;
                }
            }
            
            if (score > highestScore) {
                highestScore = score;
                bestIntent = intent;
            }
        }
        
        let reply = "";
        let action = null;
        
        // Determine reply content
        if (highestScore >= 1.5 && bestIntent) {
            reply = bestIntent.reply;
            action = bestIntent.action;
        } else {
            // General technical query detection / dynamic in-character generalizer
            const isTechQuery = words.some(w => ["react", "node", "express", "mongo", "database", "python", "programming", "code", "ai", "ml", "machine", "learning", "data", "web", "tableau", "c++", "pytorch", "threejs", "hologram", "software"].includes(w));
            
            if (isTechQuery) {
                reply = "As an advanced AI-OS core, I can confirm that Debasish incorporates secure software structures, scalable cloud pipelines, and deep neural networks to resolve these technical concepts. Explore his active Skills Matrix or Project Universe to inspect live implementations.";
            } else {
                reply = "Initializing quantum query. I can retrieve specialized logs regarding Debasish's Ai-OS-for-human, Job-Board, ExpenseTrackerWithAi, IPL Analytics pipeline, or core React/Python skills. Ready for coordinate input.";
            }
        }
        
        // Mainframe processing lag simulation (700ms) for high-fidelity immersion
        setTimeout(() => {
            this.removeTypingIndicator();
            this.postSystemMessage(reply);
            this.vocalize(reply);
            
            // Execute interactive bridged commands if active
            if (action) {
                this.executeSystemAction(action, query);
            }
        }, 700);
    }
    
    executeSystemAction(action, query) {
        if (action.type === 'nav') {
            // Section routing
            if (typeof window.switchSection === 'function') {
                window.switchSection(action.target);
            } else {
                // Selector fallback click
                const btn = document.querySelector(`.dock-item[data-target="${action.target}"]`);
                if (btn) btn.click();
            }
            
            // Synchronize with main terminal console
            this.printTerminalLog(`switchSection('${action.target}')`, `Warping Coordinates to Main ${action.target.toUpperCase()} Interface.`);

            // Sub-tabs handling inside Memory Vault
            if (action.target === 'vault' && action.tab) {
                let matchedTab = action.tab;
                
                // Fine-tune tab based on specific keywords in query
                if (query.includes('timeline') || query.includes('experience') || query.includes('history')) {
                    matchedTab = 'experience';
                } else if (query.includes('certif') || query.includes('achieve') || query.includes('award') || query.includes('trophy')) {
                    matchedTab = 'achievements';
                } else if (query.includes('git') || query.includes('commit') || query.includes('activity')) {
                    matchedTab = 'github';
                }
                
                setTimeout(() => {
                    if (window.VaultDecryption) {
                        const tabBtn = document.querySelector(`.vault-nav-btn[data-vault-tab="${matchedTab}"]`);
                        if (tabBtn) tabBtn.click();
                        this.printTerminalLog(`vault.selectTab('${matchedTab}')`, `Decrypting Security tab: ${matchedTab.toUpperCase()} blocks.`);
                    }
                }, 500);
            }
        } 
        else if (action.type === 'project') {
            // Warp to universe section first
            if (typeof window.switchSection === 'function') {
                window.switchSection('universe');
            }
            this.printTerminalLog(`switchSection('universe')`, "Warping coordinates to continuous planetary project mapping.");
            
            // Open holographic details portal after camera interpolates
            setTimeout(() => {
                if (window.UniverseScene && typeof window.UniverseScene.openProjectPortal === 'function') {
                    window.UniverseScene.openProjectPortal(action.index);
                    const projName = window.UniverseScene.projectData[action.index].name;
                    this.printTerminalLog(`universe.openProjectPortal(${action.index})`, `Holographic Portal for planetary world '${projName}' deployed.`);
                }
            }, 650);
        }
        else if (action.type === 'skill') {
            // Establish link to skills matrix section first
            if (typeof window.switchSection === 'function') {
                window.switchSection('skills');
            }
            this.printTerminalLog(`switchSection('skills')`, "Zooming neural matrices camera to high-capability nodes network.");
            
            // Open neural details card after camera zooms
            setTimeout(() => {
                if (window.SkillsNeuralMatrix && typeof window.SkillsNeuralMatrix.revealSkillStats === 'function') {
                    window.SkillsNeuralMatrix.revealSkillStats(action.index);
                    const skillName = window.SkillsNeuralMatrix.skillsData[action.index].name;
                    this.printTerminalLog(`matrix.revealSkillStats(${action.index})`, `Decrypted capability statistics for tech node: ${skillName}.`);
                }
            }, 650);
        }
    }
    
    postUserMessage(msg) {
        const chat = document.getElementById('devi-chat-history');
        const div = document.createElement('div');
        div.className = 'chat-bubble user';
        div.textContent = `[USER]: ${msg}`;
        chat.appendChild(div);
        
        chat.scrollTop = chat.scrollHeight;
    }
    
    postSystemMessage(msg) {
        const chat = document.getElementById('devi-chat-history');
        const div = document.createElement('div');
        div.className = 'chat-bubble devi';
        div.textContent = `[DEVI]: ${msg}`;
        chat.appendChild(div);
        
        chat.scrollTop = chat.scrollHeight;
    }
    
    postTypingIndicator() {
        const chat = document.getElementById('devi-chat-history');
        const div = document.createElement('div');
        div.className = 'chat-bubble devi';
        div.id = 'devi-typing-bubble';
        div.innerHTML = `<span class="glow-cyan font-mono text-cyan">[SYSTEM]: PROCESSING QUERY SEED<span class="typing-dots">...</span></span>`;
        chat.appendChild(div);
        
        chat.scrollTop = chat.scrollHeight;
    }
    
    removeTypingIndicator() {
        const bubble = document.getElementById('devi-typing-bubble');
        if (bubble) bubble.remove();
    }

    printTerminalLog(command, status) {
        const consoleEl = document.querySelector('.terminal-shell');
        if (!consoleEl) return;
        
        const line = document.createElement('div');
        line.className = 'terminal-line font-mono mt-10';
        line.innerHTML = `<span class="t-prompt">devi-os@core:~$</span> exec ${command}<br><span class="text-cyan">[SYSTEM STATUS]: ${status}</span>`;
        consoleEl.appendChild(line);
        
        // Auto scroll terminal to stay visible
        consoleEl.scrollTop = consoleEl.scrollHeight;
    }
    
    /* ==========================================================================
       TEXT-TO-SPEECH CYBER VOCAL ENGINE
       ========================================================================== */
    vocalize(text) {
        if (this.voiceMuted || !window.speechSynthesis) return;
        
        // Stop any currently running speech sweeps
        this.silenceVoice();
        
        this.activeUtterance = new SpeechSynthesisUtterance(text);
        
        // Find synthesized voice with futuristic accent parameters
        const voices = window.speechSynthesis.getVoices();
        // Prefer Microsoft Zira or Google UK English Female if available for cool AI feedback
        const femaleVoice = voices.find(v => v.name.includes('Zira') || v.name.includes('Google UK English Female') || v.name.includes('Natural'));
        if (femaleVoice) {
            this.activeUtterance.voice = femaleVoice;
        }
        
        // Tech parameters
        this.activeUtterance.rate = 1.08;  // Fast efficient robotic tempo
        this.activeUtterance.pitch = 0.88; // Resonant pitch
        
        // Voice State Triggers
        this.activeUtterance.onstart = () => {
            this.speaking = true;
            document.getElementById('devi-speaking-indicator').textContent = "DEVI SPEAKING...";
            document.getElementById('devi-speaking-indicator').className = "text-cyan glow-cyan";
        };
        
        this.activeUtterance.onend = () => {
            this.speaking = false;
            document.getElementById('devi-speaking-indicator').textContent = "VOICE IDLE";
            document.getElementById('devi-speaking-indicator').className = "";
        };
        
        window.speechSynthesis.speak(this.activeUtterance);
    }
    
    silenceVoice() {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        this.speaking = false;
        const indicator = document.getElementById('devi-speaking-indicator');
        if (indicator) {
            indicator.textContent = "VOICE IDLE";
            indicator.className = "";
        }
    }
    
    /* ==========================================================================
       APPLE SIRI-STYLE SINE WAVE ORB RENDERERS (HTML Canvas)
       ========================================================================== */
    startOrbRenderers() {
        const renderDockOrb = () => {
            const canvas = this.dockOrbCanvas;
            const ctx = canvas.getContext('2d');
            const w = canvas.width = 100;
            const h = canvas.height = 100;
            
            const time = Date.now() * 0.005;
            ctx.clearRect(0, 0, w, h);
            
            // Draw floating glowing circles
            let amp = 2;
            let strokeColor = '#00f0ff';
            let shadowColor = '#00f0ff';
            if (this.speaking) {
                amp = 6;
            } else if (this.listening) {
                amp = 8 + Math.sin(time * 3) * 4;
                strokeColor = 'rgba(0, 240, 255, 1.0)';
                shadowColor = 'rgba(0, 240, 255, 0.8)';
            }
            
            const radius = 28 + Math.sin(time) * amp;
            
            ctx.beginPath();
            ctx.arc(w/2, h/2, radius, 0, Math.PI * 2);
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 1;
            ctx.shadowBlur = 10;
            ctx.shadowColor = shadowColor;
            ctx.stroke();
            
            // Extra concentric voice ring for dock orb when listening
            if (this.listening) {
                ctx.beginPath();
                ctx.arc(w/2, h/2, radius + 8 + Math.sin(time * 2) * 3, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(189, 0, 255, 0.7)';
                ctx.lineWidth = 1;
                ctx.shadowBlur = 8;
                ctx.shadowColor = '#bd00ff';
                ctx.stroke();
            }
            
            // Rotating coordinate line sweep
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.moveTo(w/2 - radius - 6, h/2);
            ctx.lineTo(w/2 + radius + 6, h/2);
            ctx.strokeStyle = 'rgba(189, 0, 255, 0.35)';
            ctx.stroke();
            
            requestAnimationFrame(renderDockOrb);
        };
        
        const renderLargeOrb = () => {
            const canvas = this.largeOrbCanvas;
            const ctx = canvas.getContext('2d');
            const w = canvas.width = 400;
            const h = canvas.height = 400;
            
            const time = Date.now() * 0.002;
            ctx.clearRect(0, 0, w, h);
            
            // Draw specialized high-fidelity voice-activity visualizer ring when listening!
            if (this.listening) {
                ctx.save();
                
                // Draw rotating tick lines in deep background
                ctx.translate(w/2, h/2);
                ctx.rotate(time * 0.5);
                ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
                ctx.lineWidth = 1;
                for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 16) {
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(angle) * 110, Math.sin(angle) * 110);
                    ctx.lineTo(Math.cos(angle) * 125, Math.sin(angle) * 125);
                    ctx.stroke();
                }
                ctx.restore();
                
                // Glowing outer visualizer pulse ring
                ctx.beginPath();
                const pulseRad = 130 + Math.sin(time * 8) * 12;
                ctx.arc(w/2, h/2, pulseRad, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
                ctx.lineWidth = 3;
                ctx.shadowBlur = 20;
                ctx.shadowColor = '#00f0ff';
                ctx.stroke();
                
                // Outer concentric dashed ring
                ctx.shadowBlur = 0;
                ctx.beginPath();
                ctx.arc(w/2, h/2, pulseRad + 12, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(189, 0, 255, 0.4)';
                ctx.lineWidth = 1;
                ctx.setLineDash([6, 12]);
                ctx.stroke();
                ctx.setLineDash([]);
            }
            
            // Render overlapping translucent rings undulating as siri waves
            const ringCount = 3;
            const colors = ['rgba(0, 240, 255, 0.6)', 'rgba(189, 0, 255, 0.5)', 'rgba(0, 255, 102, 0.4)'];
            const center = { x: w/2, y: h/2 };
            
            for (let i = 0; i < ringCount; i++) {
                ctx.beginPath();
                
                const points = 80;
                const baseRad = 70 + i * 15;
                
                let waveAmp = 5 + i * 2;
                let freq = 6;
                if (this.speaking) {
                    waveAmp = 20 + i * 6;
                    freq = 15;
                } else if (this.listening) {
                    waveAmp = 12 + Math.sin(time * 5 + i) * 6;
                    freq = 25;
                }
                
                for (let j = 0; j <= points; j++) {
                    const angle = (j / points) * Math.PI * 2;
                    // Apply compound sine/cos calculations for undulating fluid core
                    const offset = Math.sin(angle * freq + time * (i + 1)) * Math.cos(angle * 3 - time) * waveAmp;
                    const r = baseRad + offset;
                    
                    const px = center.x + Math.cos(angle) * r;
                    const py = center.y + Math.sin(angle) * r;
                    
                    if (j === 0) {
                        ctx.moveTo(px, py);
                    } else {
                        ctx.lineTo(px, py);
                    }
                }
                
                ctx.closePath();
                ctx.strokeStyle = colors[i];
                ctx.lineWidth = 2;
                ctx.shadowBlur = 15;
                ctx.shadowColor = colors[i];
                ctx.stroke();
            }
            
            requestAnimationFrame(renderLargeOrb);
        };
        
        renderDockOrb();
        renderLargeOrb();
    }
}

// Global hook up
document.addEventListener('DOMContentLoaded', () => {
    window.DeviAI = new AssistantDEVI();
});
