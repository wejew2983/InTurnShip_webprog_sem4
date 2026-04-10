// ===== DATA =====
const COMPANIES = [
    {
        name: "Google", logo: "google.jpg", color: "#34a853",
        role: "Software Engineer", city: "Bangalore",
        type: "MNC", setting: "Hybrid",
        stipend: 80000, duration: 6, cgpa: 8.0, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Internship",
        skills: ["Python", "DSA", "Java", "Machine Learning"],
        applyUrl: "https://careers.google.com/"
    },
    {
        name: "Amazon", logo: "amazon.png", color: "#ff9900",
        role: "Software Engineer", city: "Hyderabad",
        type: "MNC", setting: "On-site",
        stipend: 75000, duration: 6, cgpa: 7.5, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Full-time",
        skills: ["DSA", "Java", "C++", "SQL"],
        applyUrl: "https://amazon.jobs/"
    },
    {
        name: "Microsoft", logo: "microsoft.jpg", color: "#00a4ef",
        role: "Data Analyst", city: "Bangalore",
        type: "MNC", setting: "Hybrid",
        stipend: 70000, duration: 6, cgpa: 7.5, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Both",
        skills: ["SQL", "Python", "Machine Learning"],
        applyUrl: "https://careers.microsoft.com/"
    },
    {
        name: "Razorpay", logo: "razorpay.png", color: "#3395FF",
        role: "Web Developer", city: "Bangalore",
        type: "Startup", setting: "Remote",
        stipend: 40000, duration: 3, cgpa: 7.0, maxBacklogs: 1,
        nightshift: false, bond: "None", jobtype: "Internship",
        skills: ["JavaScript", "React", "Web Development", "SQL"],
        applyUrl: "https://razorpay.com/jobs/"
    },
    {
        name: "Swiggy", logo: "swiggy.jpg", color: "#fc8019",
        role: "Software Engineer", city: "Bangalore",
        type: "Startup", setting: "Hybrid",
        stipend: 55000, duration: 6, cgpa: 7.0, maxBacklogs: 0,
        nightshift: true, bond: "None", jobtype: "Full-time",
        skills: ["Python", "DSA", "SQL", "Java"],
        applyUrl: "https://careers.swiggy.com/"
    },
    {
        name: "Infosys", logo: "infosys.png", color: "#007cc3",
        role: "Software Engineer", city: "Pune",
        type: "MNC", setting: "On-site",
        stipend: 28000, duration: 12, cgpa: 6.5, maxBacklogs: 2,
        nightshift: false, bond: "1 Year", jobtype: "Full-time",
        skills: ["Java", "SQL", "C++"],
        applyUrl: "https://www.infosys.com/careers/"
    },
    {
        name: "TCS", logo: "tcs.jpg", color: "#00479d",
        role: "Software Engineer", city: "Mumbai",
        type: "MNC", setting: "On-site",
        stipend: 25000, duration: 12, cgpa: 6.0, maxBacklogs: 1,
        nightshift: false, bond: "2 Years", jobtype: "Full-time",
        skills: ["Java", "SQL", "C++"],
        applyUrl: "https://www.tcs.com/careers"
    },
    {
        name: "CRED", logo: "cred.png", color: "#1c1c1c",
        role: "Web Developer", city: "Bangalore",
        type: "Startup", setting: "Remote",
        stipend: 45000, duration: 4, cgpa: 7.5, maxBacklogs: 1,
        nightshift: false, bond: "None", jobtype: "Internship",
        skills: ["JavaScript", "React", "Web Development"],
        applyUrl: "https://careers.cred.club/"
    },
    {
        name: "Zoho", logo: "zoho.jpg", color: "#e42527",
        role: "Software Engineer", city: "Hyderabad",
        type: "Product", setting: "On-site",
        stipend: 30000, duration: 6, cgpa: 6.5, maxBacklogs: 0,
        nightshift: false, bond: "1 Year", jobtype: "Full-time",
        skills: ["Java", "Python", "SQL", "C++"],
        applyUrl: "https://careers.zohocorp.com/"
    },
    {
        name: "PhonePe", logo: "phonepe.png", color: "#5f259f",
        role: "Data Analyst", city: "Bangalore",
        type: "Startup", setting: "Hybrid",
        stipend: 50000, duration: 6, cgpa: 7.0, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Both",
        skills: ["SQL", "Python", "Machine Learning"],
        applyUrl: "https://phonepe.com/en-in/careers.html"
    },
    {
        name: "Wipro", logo: "wipro.jpg", color: "#9a2080",
        role: "Cloud Architect", city: "Delhi",
        type: "MNC", setting: "Hybrid",
        stipend: 32000, duration: 12, cgpa: 6.0, maxBacklogs: 1,
        nightshift: true, bond: "2 Years", jobtype: "Full-time",
        skills: ["Cloud", "Java", "SQL"],
        applyUrl: "https://careers.wipro.com/"
    },
    {
        name: "Meesho", logo: "Meesho_logo.png", color: "#f43397",
        role: "Software Engineer", city: "Bangalore",
        type: "Startup", setting: "Remote",
        stipend: 48000, duration: 6, cgpa: 7.0, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Internship",
        skills: ["Python", "DSA", "JavaScript", "React"],
        applyUrl: "https://meesho.io/careers"
    },
    {
        name: "HCL Tech", logo: "hcl.jpg", color: "#0076C0",
        role: "Cloud Architect", city: "Pune",
        type: "Service", setting: "On-site",
        stipend: 27000, duration: 12, cgpa: 6.0, maxBacklogs: 1,
        nightshift: true, bond: "2 Years", jobtype: "Full-time",
        skills: ["Cloud", "SQL", "Java"],
        applyUrl: "https://www.hcltech.com/careers"
    },
    {
        name: "Atlassian", logo: "atlassian.jpg", color: "#0052cc",
        role: "Web Developer", city: "Bangalore",
        type: "MNC", setting: "Remote",
        stipend: 60000, duration: 6, cgpa: 7.5, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Internship",
        skills: ["JavaScript", "React", "Web Development", "Python"],
        applyUrl: "https://www.atlassian.com/company/careers"
    },
    {
        name: "Freshworks", logo: "freshworks.jpg", color: "#ffcd41",
        role: "Software Engineer", city: "Hyderabad",
        type: "Product", setting: "Hybrid",
        stipend: 38000, duration: 6, cgpa: 7.0, maxBacklogs: 0,
        nightshift: false, bond: "None", jobtype: "Both",
        skills: ["Java", "Python", "JavaScript", "React"],
        applyUrl: "https://www.freshworks.com/company/careers/"
    }
];

// ===== STATE =====
let currentStep = 1;
let selectedSkills = [];
let selectedCompanyTypes = ["Startup", "MNC"];
let workSetting = "Any";
let backlogCount = 0;

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initScrollReveal();
    initBacklogCounter();
    initCGPABar();
    initWorkSettingChips();
    initSkillChips();
    initCompanyCards();
    initDurationSlider();
    initStepNavigation();
    initSortSelect();
    initStartBtn();
    $('matchForm').addEventListener('submit', handleSubmit);
});

// ===== TYPEWRITER =====
function initTypewriter() {
    const el = $('typewriterTarget');
    const phrases = ['Perfect Fit.', 'Dream Role.', 'Career Path.', 'Next Chapter.'];
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function type() {
        const phrase = phrases[phraseIdx];
        if (!deleting) {
            el.textContent = phrase.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === phrase.length) {
                deleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            el.textContent = phrase.slice(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
            }
        }
        setTimeout(type, deleting ? 60 : 110);
    }
    setTimeout(type, 1200);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.animationPlayState = 'running';
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });
    $$('.float-card').forEach(el => {
        el.style.animationPlayState = 'paused';
        obs.observe(el);
    });
}

// ===== BACKLOG COUNTER =====
function initBacklogCounter() {
    $('backlogPlus').addEventListener('click', () => {
        backlogCount = Math.min(backlogCount + 1, 10);
        $('backlogVal').textContent = backlogCount;
        $('backlogs').value = backlogCount;
        $('backlogVal').style.transform = 'scale(1.3)';
        setTimeout(() => $('backlogVal').style.transform = 'scale(1)', 150);
    });
    $('backlogMinus').addEventListener('click', () => {
        backlogCount = Math.max(backlogCount - 1, 0);
        $('backlogVal').textContent = backlogCount;
        $('backlogs').value = backlogCount;
        $('backlogVal').style.transform = 'scale(1.3)';
        setTimeout(() => $('backlogVal').style.transform = 'scale(1)', 150);
    });
}

// ===== CGPA BAR =====
function initCGPABar() {
    $('cgpa').addEventListener('input', function () {
        const val = Math.min(Math.max(parseFloat(this.value) || 0, 0), 10);
        const pct = (val / 10) * 100;
        $('cgpaFill').style.width = pct + '%';
    });
}

// ===== WORK SETTING CHIPS =====
function initWorkSettingChips() {
    $$('#workSettingChips .chip').forEach(chip => {
        chip.addEventListener('click', () => {
            $$('#workSettingChips .chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            workSetting = chip.dataset.val;
            $('worksetting').value = workSetting;
        });
    });
}

// ===== SKILL CHIPS =====
function initSkillChips() {
    $$('#skillChips .skill-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const skill = chip.dataset.skill;
            if (chip.classList.contains('active')) {
                chip.classList.remove('active');
                selectedSkills = selectedSkills.filter(s => s !== skill);
            } else {
                chip.classList.add('active');
                selectedSkills.push(skill);
            }
        });
    });
}

// ===== COMPANY CARDS =====
function initCompanyCards() {
    $$('#companyCards .company-card').forEach(card => {
        card.addEventListener('click', () => {
            const type = card.dataset.type;
            card.classList.toggle('selected');
            if (card.classList.contains('selected')) {
                selectedCompanyTypes.push(type);
            } else {
                selectedCompanyTypes = selectedCompanyTypes.filter(t => t !== type);
            }
        });
    });
}

// ===== DURATION SLIDER =====
function initDurationSlider() {
    const slider = $('minduration');
    function update() {
        const val = parseInt(slider.value);
        $('durationLabel').textContent = val + ' month' + (val === 1 ? '' : 's');
        const pct = ((val - 1) / 23) * 100;
        slider.style.setProperty('--slider-pct', pct + '%');
    }
    slider.addEventListener('input', update);
    update();
}

// ===== STEP NAVIGATION =====
function initStepNavigation() {
    $$('.next-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = parseInt(btn.dataset.next);
            if (!validateStep(currentStep)) return;
            goToStep(next);
        });
    });
    $$('.prev-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(parseInt(btn.dataset.prev));
        });
    });
}

function validateStep(step) {
    if (step === 1) {
        const cgpa = parseFloat($('cgpa').value);
        const income = parseFloat($('income').value);
        if (!cgpa || cgpa < 0 || cgpa > 10) {
            shakeField($('cgpa')); return false;
        }
        if (!income || income < 0) {
            shakeField($('income')); return false;
        }
    }
    return true;
}

function shakeField(el) {
    el.style.animation = 'none';
    el.parentElement.style.borderColor = 'var(--accent-2)';
    el.parentElement.style.boxShadow = '0 0 0 3px rgba(255,101,132,0.3)';
    el.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(-4px)' },
        { transform: 'translateX(0)' }
    ], { duration: 300, easing: 'ease' });
    setTimeout(() => {
        el.parentElement.style.borderColor = '';
        el.parentElement.style.boxShadow = '';
    }, 1500);
}

function goToStep(n) {
    const current = $(`step-${currentStep}`);
    const target = $(`step-${n}`);
    current.classList.remove('active');
    current.style.animation = '';
    target.classList.add('active');

    // Update dots
    for (let i = 1; i <= 3; i++) {
        const dot = document.querySelector(`.step-dot[data-step="${i}"]`);
        dot.classList.remove('active', 'done');
        if (i < n) dot.classList.add('done');
        if (i === n) dot.classList.add('active');
    }

    // Update progress bar
    const fills = { 1: '33%', 2: '66%', 3: '100%' };
    $('progressFill').style.width = fills[n];

    currentStep = n;
    document.querySelector('#wizard').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== START BUTTON =====
function initStartBtn() {
    $('startBtn')?.addEventListener('click', () => {
        document.querySelector('#wizard').scrollIntoView({ behavior: 'smooth' });
    });
}

// ===== SUBMIT =====
function handleSubmit(e) {
    e.preventDefault();

    const btn = document.querySelector('.find-btn');
    btn.querySelector('.btn-text').textContent = 'Finding matches…';
    $('btnSpinner').classList.remove('hidden');
    btn.disabled = true;

    setTimeout(() => {
        const prefs = gatherPrefs();
        const results = matchCompanies(prefs);
        renderResults(prefs, results);
        btn.querySelector('.btn-text').textContent = 'Find My Matches';
        $('btnSpinner').classList.add('hidden');
        btn.disabled = false;
        $('resultsSection').classList.remove('hidden');
        $('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1200);
}

// ===== GATHER PREFS =====
function gatherPrefs() {
    const form = document.getElementById('matchForm');
    return {
        cgpa: parseFloat($('cgpa').value) || 0,
        backlogs: parseInt($('backlogs').value) || 0,
        income: parseInt($('income').value) || 0,
        city: $('city').value,
        role: $('role').value,
        relocation: document.querySelector('input[name="relocation"]:checked')?.value === 'true',
        nightshift: document.querySelector('input[name="nightshift"]:checked')?.value === 'true',
        degree: document.querySelector('input[name="degree"]:checked')?.value || 'B.Tech',
        jobtype: $('jobtype').value,
        bond: $('bond').value,
        worksetting: $('worksetting').value,
        minduration: parseInt($('minduration').value) || 6,
        skills: [...selectedSkills],
        comptypes: [...selectedCompanyTypes]
    };
}

// ===== MATCHING ENGINE =====
function matchCompanies(prefs) {
    return COMPANIES.map(c => {
        let score = 0, maxScore = 0, reasons = [], missedReasons = [];

        // ── Hard filters (instant disqualification) ──────────────────────────
        // CGPA: student's CGPA must meet company minimum
        if (prefs.cgpa < c.cgpa) {
            missedReasons.push(`Requires min. ${c.cgpa} CGPA (yours: ${prefs.cgpa})`);
        }
        // Backlogs: student's backlogs must not exceed company's allowed max
        if (prefs.backlogs > c.maxBacklogs) {
            missedReasons.push(`Allows max ${c.maxBacklogs} backlog(s) (yours: ${prefs.backlogs})`);
        }
        // Stipend: company offer must meet student's minimum expectation
        if (c.stipend < prefs.income) {
            missedReasons.push(`Offer ₹${c.stipend.toLocaleString()} is below your min ₹${prefs.income.toLocaleString()}`);
        }
        // Bond: user tolerance must cover company requirement
        if (c.bond === '2 Years' && prefs.bond !== '2 Years') {
            missedReasons.push('Requires 2-year bond commitment');
        }
        if (c.bond === '1 Year' && prefs.bond === 'None') {
            missedReasons.push('Requires 1-year bond commitment');
        }
        // Night shift: if company requires it and user said No
        if (c.nightshift && !prefs.nightshift) {
            missedReasons.push('Requires night shift readiness');
        }
        // Job type: both sides have to be compatible
        if (prefs.jobtype !== 'Both' && c.jobtype !== 'Both' && c.jobtype !== prefs.jobtype) {
            missedReasons.push(`Hiring for ${c.jobtype} only`);
        }
        // Duration: company duration must meet student's minimum
        if (c.duration < prefs.minduration) {
            missedReasons.push(`Duration ${c.duration}mo is less than your min ${prefs.minduration}mo`);
        }
        // Company type: student must have selected this type
        if (!prefs.comptypes.includes(c.type)) {
            missedReasons.push(`You didn't select ${c.type} as a preferred company type`);
        }

        // If any hard filter failed, skip this company
        if (missedReasons.length > 0) return null;

        // ── Soft scoring (explains ranking within eligible companies) ─────────
        maxScore += 20;
        if (prefs.city === 'Any' || prefs.city === c.city || prefs.relocation) {
            score += 20; reasons.push('City match');
        } else score += 10;

        maxScore += 20;
        if (prefs.role === 'Any' || prefs.role === c.role) {
            score += 20; reasons.push('Role match');
        }

        maxScore += 15;
        if (prefs.worksetting === 'Any' || prefs.worksetting === c.setting) {
            score += 15; reasons.push('Work setting match');
        }

        maxScore += 25;
        const matchedSkills = c.skills.filter(s => prefs.skills.includes(s));
        if (c.skills.length > 0) {
            const skillScore = Math.round((matchedSkills.length / c.skills.length) * 25);
            score += skillScore;
            if (matchedSkills.length > 0) reasons.push(`${matchedSkills.length} skill match`);
        } else score += 25;

        maxScore += 10;
        score += 10; // Already passed company-type hard filter, give full points

        maxScore += 10;
        if (prefs.cgpa >= c.cgpa + 0.5) { score += 10; reasons.push('Strong CGPA'); }
        else score += 5;

        const pct = Math.round((score / maxScore) * 100);
        return { ...c, matchPct: pct, matchedSkills, reasons };
    })
    .filter(Boolean)
    .sort((a, b) => b.matchPct - a.matchPct);
}

// ===== RENDER =====
function renderResults(prefs, results) {
    renderProfileCard(prefs);
    drawSkillGapChart(prefs, results);
    renderMatchCards(results, prefs);
    $('matchCount').textContent = results.length;
}

// ===== PROFILE CARD =====
function renderProfileCard(prefs) {
    $('pcDegree').textContent = prefs.degree;
    $('pcStipend').textContent = prefs.income > 0 ? '₹' + prefs.income.toLocaleString() : 'Any';
    $('pcCity').textContent = prefs.city;
    $('pcSetting').textContent = prefs.worksetting;

    // CGPA Ring
    drawRing('cgpaRingCanvas', prefs.cgpa / 10, '#6c63ff', '#43e8d8');
    $('ringLabel').textContent = prefs.cgpa;

    // Skills
    const wrap = $('pcSkills');
    wrap.innerHTML = '';
    if (prefs.skills.length === 0) {
        wrap.innerHTML = '<span style="color:var(--text-3);font-size:13px">No skills selected</span>';
    } else {
        prefs.skills.forEach((s, i) => {
            const tag = document.createElement('div');
            tag.className = 'pc-skill-tag';
            tag.textContent = s;
            tag.style.animationDelay = (i * 0.06) + 's';
            wrap.appendChild(tag);
        });
    }
}

// ===== CANVAS RING =====
function drawRing(canvasId, fraction, color1, color2, size = 70) {
    const canvas = $(canvasId);
    const ctx = canvas.getContext('2d');
    const cx = size / 2, cy = size / 2, r = size / 2 - 6;

    ctx.clearRect(0, 0, size, size);

    // BG
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Fill - animated
    let current = 0;
    const target = fraction;
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);

    function animate() {
        current += (target - current) * 0.08;
        ctx.clearRect(0, 0, size, size);

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + current * Math.PI * 2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (Math.abs(target - current) > 0.001) requestAnimationFrame(animate);
    }
    animate();
}

// ===== SKILL GAP CHART (Canvas bar chart) =====
function drawSkillGapChart(prefs, results) {
    const canvas = $('skillGapCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    // Count skill demand across top 5 results
    const top = results.slice(0, 5);
    const allSkills = ['JavaScript','Python','Java','DSA','SQL','React','Machine Learning','Cloud','C++','Web Development'];
    const demand = {};
    allSkills.forEach(s => { demand[s] = 0; });
    top.forEach(c => c.skills.forEach(s => { if (demand[s] !== undefined) demand[s]++; }));

    // Show top 6 demanded skills
    const sorted = Object.entries(demand).sort((a,b)=>b[1]-a[1]).slice(0,6);
    if (sorted.length === 0) return;

    ctx.clearRect(0, 0, W, H);

    const PAD_L = 110, PAD_R = 20, PAD_T = 20, PAD_B = 20;
    const chartW = W - PAD_L - PAD_R;
    const barH = (H - PAD_T - PAD_B) / sorted.length - 8;
    const maxDemand = 5;

    sorted.forEach(([skill, demand], i) => {
        const y = PAD_T + i * (barH + 8);
        const userHas = prefs.skills.includes(skill);
        const demandPct = demand / maxDemand;

        // Label
        ctx.fillStyle = userHas ? 'rgba(67,232,216,0.9)' : 'rgba(136,146,176,0.8)';
        ctx.font = '12px DM Sans, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(skill.length > 14 ? skill.slice(0,13)+'…' : skill, PAD_L - 8, y + barH / 2 + 4);

        // BG bar
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.beginPath();
        roundRect(ctx, PAD_L, y, chartW, barH, 4);
        ctx.fill();

        // Fill bar (animated)
        const targetW = chartW * demandPct;
        const barColor = userHas
            ? ctx.createLinearGradient(PAD_L, 0, PAD_L + targetW, 0)
            : ctx.createLinearGradient(PAD_L, 0, PAD_L + targetW, 0);

        if (userHas) {
            barColor.addColorStop(0, 'rgba(67,232,216,0.8)');
            barColor.addColorStop(1, 'rgba(108,99,255,0.9)');
        } else {
            barColor.addColorStop(0, 'rgba(255,101,132,0.5)');
            barColor.addColorStop(1, 'rgba(255,101,132,0.2)');
        }

        animateBar(ctx, PAD_L, y, targetW, barH, barColor, userHas);
    });

    // Legend
    ctx.textAlign = 'left';
    ctx.font = '11px DM Sans, sans-serif';
    ctx.fillStyle = 'rgba(67,232,216,0.8)';
    ctx.fillText('● You have it', PAD_L, H - 4);
    ctx.fillStyle = 'rgba(255,101,132,0.7)';
    ctx.fillText('   ● Missing', PAD_L + 80, H - 4);
}

function animateBar(ctx, x, y, targetW, h, color, userHas) {
    let w = 0;
    function frame() {
        w += (targetW - w) * 0.1;
        ctx.fillStyle = color;
        ctx.beginPath();
        roundRect(ctx, x, y, Math.max(w, 1), h, 4);
        ctx.fill();

        // Badge
        if (userHas && w > targetW - 2) {
            ctx.fillStyle = 'rgba(67,232,216,0.9)';
            ctx.font = 'bold 10px DM Sans, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('✓', x + w + 5, y + h / 2 + 4);
        }
        if (Math.abs(targetW - w) > 0.5) requestAnimationFrame(frame);
    }
    frame();
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

// ===== MATCH CARDS =====
let currentResults = [];
let currentPrefs = {};

function renderMatchCards(results, prefs) {
    currentResults = results;
    currentPrefs = prefs;
    displayCards(results, prefs);
}

function displayCards(results, prefs) {
    const container = $('resultsContainer');
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = `
            <div class="no-matches">
                <h3>No matches found</h3>
                <p>Try lowering your minimum stipend or relaxing some preferences.</p>
            </div>`;
        return;
    }

    results.forEach((c, i) => {
        const card = document.createElement('article');
        card.className = 'result-card';
        card.style.animationDelay = (i * 0.07) + 's';

        const skillHTML = c.skills.map(s => {
            const matched = prefs.skills.includes(s);
            return `<span class="rc-skill ${matched ? 'matched' : ''}">${s}</span>`;
        }).join('');

        const applyBtnHtml = c.applyUrl
            ? `<a href="${c.applyUrl}" target="_blank" rel="noopener noreferrer" class="rc-apply-btn">Apply Now →</a>`
            : '';

        card.innerHTML = `
            <div class="rc-top">
                <div class="rc-logo" style="background:#fff">
                    <img src="${c.logo}" alt="${c.name} logo" class="rc-logo-img">
                </div>
                <div>
                    <div class="rc-company">${c.name}</div>
                    <div class="rc-role">${c.role}</div>
                </div>
                <div class="rc-match">
                    <div class="match-ring-wrap">
                        <canvas class="match-ring-canvas" width="52" height="52" data-pct="${c.matchPct / 100}"></canvas>
                        <div class="ring-label" style="font-size:12px">${c.matchPct}%</div>
                    </div>
                    <div class="match-sub">match</div>
                </div>
            </div>
            <div class="rc-tags">
                <span class="rc-tag tag-city">📍 ${c.city}</span>
                <span class="rc-tag tag-type">${c.type}</span>
                <span class="rc-tag tag-setting">${c.setting}</span>
                <span class="rc-tag tag-duration">${c.duration}+ mo</span>
            </div>
            <div class="rc-stipend">₹${c.stipend.toLocaleString()}</div>
            <div class="rc-stipend-label">per month</div>
            <div class="rc-skills">${skillHTML}</div>
            ${applyBtnHtml}
        `;

        container.appendChild(card);

        // Draw mini ring
        const ringCanvas = card.querySelector('.match-ring-canvas');
        const pct = c.matchPct / 100;
        const color = pct >= 0.75 ? '#43e8d8' : pct >= 0.5 ? '#6c63ff' : '#ff6584';
        setTimeout(() => drawRingOnElement(ringCanvas, pct, color), 50);
    });
}

function drawRingOnElement(canvas, fraction, color1) {
    const ctx = canvas.getContext('2d');
    const size = 52;
    const cx = size/2, cy = size/2, r = size/2 - 5;
    let current = 0;
    const color2 = color1 === '#43e8d8' ? '#6c63ff' : '#ff6584';

    function animate() {
        current += (fraction - current) * 0.09;
        ctx.clearRect(0, 0, size, size);

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx.lineWidth = 5;
        ctx.stroke();

        const grad = ctx.createLinearGradient(0, 0, size, size);
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);

        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + current * Math.PI * 2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (Math.abs(fraction - current) > 0.005) requestAnimationFrame(animate);
    }
    animate();
}

// ===== SORT =====
function initSortSelect() {
    $('sortSelect').addEventListener('change', function () {
        let sorted = [...currentResults];
        if (this.value === 'stipend') {
            sorted.sort((a, b) => b.stipend - a.stipend);
        } else {
            sorted.sort((a, b) => b.matchPct - a.matchPct);
        }
        displayCards(sorted, currentPrefs);
    });
}
