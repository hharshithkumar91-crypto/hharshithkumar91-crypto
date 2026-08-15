// Konga Harshith Kumar Portfolio Interactive Controller
// Aesthetic: Official, Professional, Classic, Bug-free JS execution

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProjectFilters();
    initCropAdvisorSimulator();
    initTerminalCLI();
    initSkillsAnimation();
});

/* ==========================================================================
   Navigation Bar Mechanics
   ========================================================================== */
function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-open');
            const icon = mobileToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // Scroll Navbar compaction
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Close mobile nav when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('mobile-open')) {
                navMenu.classList.remove('mobile-open');
                const icon = mobileToggle.querySelector('i');
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    });
}

/* ==========================================================================
   Project Filters Mechanics
   ========================================================================== */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-repo-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active states
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    card.style.display = 'flex';
                } else if (filterValue === 'ai-python' && category === 'ai-python') {
                    card.style.display = 'flex';
                } else if (filterValue === 'web-javascript' && category === 'web-javascript') {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================================================
   Smart Crop Advisor AI Simulator (Flagship Feature)
   ========================================================================== */
function initCropAdvisorSimulator() {
    const soilPreset = document.getElementById('soilPreset');
    const btnRun = document.getElementById('btnRunDiagnosis');
    
    // Inputs
    const soilN = document.getElementById('soilN');
    const soilP = document.getElementById('soilP');
    const soilK = document.getElementById('soilK');
    const soilPH = document.getElementById('soilPH');
    const temp = document.getElementById('temp');
    const humidity = document.getElementById('humidity');
    const leafOptions = document.querySelectorAll('.leaf-option');

    // Outputs tabs
    const tabTerminal = document.getElementById('tabTerminalLog');
    const tabReport = document.getElementById('tabReportCard');
    const logContent = document.getElementById('logContent');
    const reportContent = document.getElementById('reportContent');

    let selectedCondition = 'healthy';

    // Soil preset mappings
    const presets = {
        alluvial: { n: 80, p: 45, k: 200, ph: 6.5, t: 28, h: 70 },
        redsoil: { n: 45, p: 25, k: 120, ph: 5.5, t: 32, h: 50 },
        blackcotton: { n: 70, p: 50, k: 240, ph: 7.5, t: 30, h: 60 },
        coastal: { n: 35, p: 30, k: 150, ph: 6.8, t: 29, h: 85 }
    };

    // Load Presets
    if (soilPreset) {
        soilPreset.addEventListener('change', () => {
            const val = soilPreset.value;
            if (val !== 'custom' && presets[val]) {
                const p = presets[val];
                soilN.value = p.n;
                soilP.value = p.p;
                soilK.value = p.k;
                soilPH.value = p.ph;
                temp.value = p.t;
                humidity.value = p.h;
            }
        });
    }

    // Leaf pickers
    leafOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            leafOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedCondition = opt.getAttribute('data-condition');
        });
    });

    // Output tab switcher
    tabTerminal.addEventListener('click', () => {
        tabTerminal.classList.add('active');
        tabReport.classList.remove('active');
        logContent.classList.remove('hidden');
        reportContent.classList.add('hidden');
    });

    tabReport.addEventListener('click', () => {
        if (tabReport.disabled) return;
        tabReport.classList.add('active');
        tabTerminal.classList.remove('active');
        reportContent.classList.remove('hidden');
        logContent.classList.add('hidden');
    });

    // Run Diagnosis Engine
    if (btnRun) {
        btnRun.addEventListener('click', () => {
            // Update status indicator
            const statusDot = document.querySelector('.status-dot');
            const statusText = document.querySelector('.status-text');
            statusDot.className = 'status-dot loading';
            statusText.textContent = 'Analyzing...';
            btnRun.disabled = true;

            // Reset tabs
            tabReport.disabled = true;
            tabTerminal.classList.add('active');
            tabReport.classList.remove('active');
            logContent.classList.remove('hidden');
            reportContent.classList.add('hidden');

            // Clear log and print initial loading lines
            logContent.innerHTML = '';
            
            const nVal = parseInt(soilN.value) || 0;
            const pVal = parseInt(soilP.value) || 0;
            const kVal = parseInt(soilK.value) || 0;
            const phVal = parseFloat(soilPH.value) || 7.0;
            const tVal = parseInt(temp.value) || 25;
            const hVal = parseInt(humidity.value) || 60;

            const logLines = [
                `[INFO] [${new Date().toLocaleTimeString()}] Initializing crop prediction engine...`,
                `[INFO] Loading Machine Learning model parameters...`,
                `[INFO] Soil features compiled: N=${nVal}, P=${pVal}, K=${kVal}, pH=${phVal}, Temp=${tVal}°C, Humid=${hVal}%`,
                `[INFO] Classifying crop suitability via Random Forest Classifier...`,
                `[INFO] Leaf texture scanned. Launching CNN image classification...`,
                `[INFO] Scanned Leaf Condition: ${selectedCondition.replace('_', ' ').toUpperCase()}`,
                `[INFO] Evaluating confidence scores and advisory guidelines...`,
                `[SUCCESS] Diagnosis completed successfully.`
            ];

            let lineIdx = 0;
            function printLogLine() {
                if (lineIdx < logLines.length) {
                    const div = document.createElement('div');
                    div.className = 'console-log-line';
                    if (logLines[lineIdx].startsWith('[SUCCESS]')) {
                        div.classList.add('text-success');
                    } else if (logLines[lineIdx].startsWith('[INFO]')) {
                        div.style.color = '#3B82F6';
                    }
                    div.textContent = logLines[lineIdx];
                    logContent.appendChild(div);
                    lineIdx++;
                    setTimeout(printLogLine, 350);
                } else {
                    // Compilation done! Fill Report
                    compileDiagnosticReport(nVal, pVal, kVal, phVal, tVal, hVal, selectedCondition);
                    
                    // Enable report tab & activate it
                    tabReport.disabled = false;
                    statusDot.className = 'status-dot green';
                    statusText.textContent = 'Analysis Complete';
                    btnRun.disabled = false;
                    
                    setTimeout(() => {
                        tabReport.click();
                    }, 500);
                }
            }

            printLogLine();
        });
    }
}

function compileDiagnosticReport(n, p, k, ph, t, h, leafCond) {
    const recCropName = document.getElementById('recCropName');
    const recCropConf = document.getElementById('recCropConf');
    const recDiseaseName = document.getElementById('recDiseaseName');
    const recDiseaseAdvice = document.getElementById('recDiseaseAdvice');
    const diseaseBox = document.getElementById('diseaseBox');
    
    // NPK visual rows in report
    document.getElementById('repN').textContent = `${n} mg/kg`;
    document.getElementById('repP').textContent = `${p} mg/kg`;
    document.getElementById('repK').textContent = `${k} mg/kg`;
    document.getElementById('reppH').textContent = ph;
    document.getElementById('reportDate').textContent = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    // AI Crop suggestion logic
    let crop = 'Wheat (Triticum aestivum)';
    let conf = '91.2%';
    
    if (h > 80) {
        crop = 'Coconut (Cocos nucifera)';
        conf = '97.1%';
    } else if (n > 70 && k > 180 && ph >= 6.0 && ph <= 7.2) {
        crop = 'Rice (Oryza sativa)';
        conf = '96.4%';
    } else if (k > 200 && n <= 80 && ph >= 6.5) {
        crop = 'Cotton (Gossypium)';
        conf = '93.8%';
    } else if (ph < 6.0) {
        crop = 'Groundnut (Arachis hypogaea)';
        conf = '89.5%';
    } else if (t > 30) {
        crop = 'Sorghum (Sorghum bicolor)';
        conf = '92.6%';
    }

    recCropName.textContent = crop;
    recCropConf.textContent = `${conf} confidence`;

    // Disease classifications
    diseaseBox.className = 'disease-diagnostic-box';
    if (leafCond === 'healthy') {
        recDiseaseName.textContent = 'Healthy Leaf - Pathogens Not Detected';
        recDiseaseAdvice.textContent = 'No chemical interventions are necessary. Maintain normal watering and systemic nitrogen monitoring.';
        diseaseBox.style.borderLeft = '4px solid var(--color-success)';
        recDiseaseName.className = 'disease-value text-success';
    } else if (leafCond === 'rice_blast') {
        recDiseaseName.textContent = 'Rice Blast (Magnaporthe oryzae) Detected';
        recDiseaseAdvice.textContent = 'Apply Tricyclazole 75 WP at 0.6g/L or Hexaconazole 5 EC at 2ml/L. Avoid excess Nitrogen application and maintain field drainage.';
        diseaseBox.style.borderLeft = '4px solid var(--color-warning)';
        recDiseaseName.className = 'disease-value text-warning';
    } else if (leafCond === 'blight') {
        recDiseaseName.textContent = 'Late Blight (Phytophthora infestans) Detected';
        recDiseaseAdvice.textContent = 'Apply Mancozeb (0.2%) or Metalaxyl (0.1%) sprays. Cut down high humidity factors by thinning leaves and remove affected plant residue immediately.';
        diseaseBox.style.borderLeft = '4px solid var(--color-danger)';
        recDiseaseName.className = 'disease-value text-danger';
    } else if (leafCond === 'curl_virus') {
        recDiseaseName.textContent = 'Cotton Leaf Curl Virus (CLCuV) Detected';
        recDiseaseAdvice.textContent = 'Control vector whiteflies by spraying Imidacloprid (0.3 ml/L) or Afidopyropen. Uproot heavily infected plants to minimize secondary transmissions.';
        diseaseBox.style.borderLeft = '4px solid var(--color-danger)';
        recDiseaseName.className = 'disease-value text-danger';
    }
}

/* ==========================================================================
   Developer CLI Console Terminal Emulator
   ========================================================================== */
function initTerminalCLI() {
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalWindow = document.getElementById('terminalWindow');
    const clearBtn = document.getElementById('terminalClearBtn');

    // Focus input on terminal card click
    if (terminalWindow && terminalInput) {
        terminalWindow.addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            terminalOutput.innerHTML = '<div>Console screen buffer cleared. Type <span class="accent-color">help</span>.</div><br>';
        });
    }

    const commandRegistry = {
        help: () => {
            return `Available console commands:
  <span class="accent-color">about</span>       Show professional background summary
  <span class="accent-color">projects</span>    List all 9 GitHub repositories
  <span class="accent-color">skills</span>      Show programming skills statistics
  <span class="accent-color">neofetch</span>    Display system & profile specification
  <span class="accent-color">contact</span>     Show email and developer details
  <span class="accent-color">clear</span>       Clear the screen buffer`;
        },
        about: () => {
            return `Konga Harshith Kumar is a Software Engineer based in Warangal, India.
Specializes in Backend API Engineering, Machine Learning integrations, and Web architectures.
Main projects involve agricultural AI models and database optimization.`;
        },
        contact: () => {
            return `Official Contact Details:
  Email:    <a href="mailto:hharshithkumar91@gmail.com" class="accent-color">hharshithkumar91@gmail.com</a>
  GitHub:   <a href="https://github.com/hharshithkumar91-crypto" target="_blank" class="accent-color">github.com/hharshithkumar91-crypto</a>
  Location: Warangal, Telangana, India`;
        },
        skills: () => {
            return `Skills & Technology Distribution:
  Python:        [====================] 92%
  JavaScript:    [==================--] 88%
  AI & ML:       [==================--] 90%
  SQL/Databases: [================----] 80%
  HTML/CSS:      [=================---] 85%`;
        },
        neofetch: () => {
            return `
<span class="text-success">   _  _ _  _ </span>   guest@harshith-kumar-portfolio
<span class="text-success">   |__| |_/  </span>   ------------------------------
<span class="text-success">   |  | | \\_ </span>   OS: Portfolio OS v2.6.0
                Host: Konga Harshith Kumar
                Location: Warangal, India
                Shell: bash (interactive-portfolio)
                Editor: VS Code
                Flagship: Smart Crop Advisor AI
                Repos: 9 Public repositories`;
        }
    };

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const rawCmd = terminalInput.value;
                const cmd = rawCmd.trim().toLowerCase();
                
                // Echo command
                const echoLine = document.createElement('div');
                echoLine.className = 'terminal-input-line';
                echoLine.style.marginTop = '6px';
                echoLine.innerHTML = `<span class="prompt">guest@harshith-kumar:~$</span> <span>${rawCmd}</span>`;
                terminalOutput.appendChild(echoLine);

                // Handle clear command directly
                if (cmd === 'clear') {
                    terminalOutput.innerHTML = '';
                } else if (cmd !== '') {
                    const responseLine = document.createElement('div');
                    responseLine.className = 'mt-3';
                    
                    if (commandRegistry[cmd]) {
                        responseLine.innerHTML = commandRegistry[cmd]();
                    } else {
                        responseLine.innerHTML = `<span class="text-danger">Command not found: "${rawCmd}".</span> Type <span class="accent-color">help</span> to view available commands.`;
                    }
                    terminalOutput.appendChild(responseLine);
                }

                // Add empty spacer
                const spacer = document.createElement('div');
                spacer.style.height = '12px';
                terminalOutput.appendChild(spacer);

                // Clear input
                terminalInput.value = '';
                
                // Scroll to bottom
                terminalWindow.scrollTop = terminalWindow.scrollHeight;
            }
        });
    }
}

/* ==========================================================================
   Skills Loading Animation
   ========================================================================== */
function initSkillsAnimation() {
    const progressBars = document.querySelectorAll('.skill-progress-bar');
    
    // Intersection Observer to run animations when scrolled to
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.1 });

    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

/* ==========================================================================
   Contact Form Validation & Simulation
   ========================================================================== */
function handleContactSubmit(event) {
    event.preventDefault();
    const btn = document.getElementById('btnSubmitContact');
    const form = document.getElementById('contactForm');
    const success = document.getElementById('contactSuccess');

    // Simple visual loading state
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatching message...';

    setTimeout(() => {
        form.classList.add('hidden');
        success.classList.remove('hidden');
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    }, 1500);
}

function resetContactForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('contactSuccess');
    
    form.reset();
    form.classList.remove('hidden');
    success.classList.add('hidden');
}
