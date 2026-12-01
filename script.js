// ===================================
// AXBOROT TIZIMLARINI HIMOYA QILISH
// Interactive Features
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Strategy tab switching
    const strategyTabs = document.querySelectorAll('.strategy-tab');
    const sunContainers = document.querySelectorAll('.sun-container');
    
    strategyTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const strategy = this.getAttribute('data-strategy');
            
            // Update active tab
            strategyTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update active container
            sunContainers.forEach(container => {
                if (container.getAttribute('data-strategy') === strategy) {
                    container.classList.add('active');
                } else {
                    container.classList.remove('active');
                }
            });
        });
    });

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add click animation to plan cards
    const planCards = document.querySelectorAll('.plan-card');
    planCards.forEach(card => {
        card.addEventListener('click', function() {
            const planTitle = this.querySelector('h3').textContent.trim();
            showPlanDetails(planTitle);
        });

        // Add hover effect with tooltip
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });

    // Add hover for sun rays with tooltips
    const sunRays = document.querySelectorAll('.sun-ray');
    const tooltip = document.getElementById('plan-tooltip');
    
    sunRays.forEach(ray => {
        ray.addEventListener('mouseenter', function(e) {
            let planTitle = this.getAttribute('data-title');
            if (planTitle) {
                showTooltip(planTitle, e);
            }
        });

        ray.addEventListener('mouseleave', function() {
            hideTooltip();
        });

        ray.addEventListener('mousemove', function(e) {
            updateTooltipPosition(e);
        });
    });

    // Active navbar link indicator
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Add reading progress indicator
    addProgressBar();

    // Add information tooltips
    addTooltips();

    // Log page load
    console.log('✅ Axborot Tizimlarini Himoya Qilish - Sahifa yuklandi');
    console.log('📊 Strategiyalar: 2 ta');
    console.log('📋 Rejalalar: har bir strategiyada 15 ta');
});

// Plan details data
const planDetails = {
    "1. Zugga ruxsat boshqaruvni amalga oshirish (IAM)": {
        goal: "Faqat ruxsat etilgan shaxslarning tizimga kirishini ta'minlash",
        implementation: [
            "Kuchli parol siyosati (minimum 12 ta belgi, katta/kichik harf, raqam, simvol)",
            "Ikki faktorli autentifikatsiya (2FA/MFA)",
            "Biometrik himoya (fingerprint, face recognition)",
            "Rol-asosiy ruxsat boshqaruvni (RBAC)",
            "Foydalanuvchi identifikatsiya va management"
        ],
        result: "99.5% xujumlar oldini olinadi",
        cost: "$5,000-10,000"
    },
    "2. Tarmoq segmentlashtirilishi": {
        goal: "Tarmoqni nozik zonalab bo'lish va har bir zona uchun alohida himoya",
        implementation: [
            "DMZ (demilitarizovannaya zona) yaratish",
            "Ichki tarmoq va chastuya tarmoq o'rtasida firewall",
            "VLAN (Virtual LAN) segmentatsiyasi",
            "Mikro-segmentatsiya texnologiyasi",
            "Tarmoq zonalari o'rtasida trafikni monitoring"
        ],
        result: "Xujumning tarqalishini 80% ga qisqartiradi",
        cost: "$8,000-15,000"
    },
    "3. Firewall va IPS o'rnatish": {
        goal: "Tarmoq chegarasida zararli trafikni blokirovka qilish",
        implementation: [
            "Next-Generation Firewall (NGFW)",
            "Hardware va Software firewall kombinatsiyasi",
            "Anomaliya aniqlash (Anomaly Detection)",
            "Signature-based va Behavior-based detection",
            "Real-time threat intelligence integratsiyasi"
        ],
        result: "90% ma'lum xujumlarni blokirovka qiladi",
        cost: "$10,000-20,000"
    },
    "4. Encrypt qilish (Shifrlash) siyosati": {
        goal: "Ma'lumotlarni shifrlash orqali himoya qilish",
        implementation: [
            "AES-256 shifrlash algoritmi",
            "TLS 1.3 protokoli",
            "End-to-End Encryption",
            "Database encryption",
            "Saqlangan ma'lumotlarni shifrlash (data at rest)",
            "Transmissiyada ma'lumotlarni shifrlash (data in transit)"
        ],
        result: "Shifrlangan ma'lumotlarni o'qish imkoni yo'q",
        cost: "$3,000-7,000"
    },
    "5. Antivirus va Antimalware himoyasi": {
        goal: "Virus, malware va zararli dasturlardan himoya",
        implementation: [
            "Enterprise-level antivirus",
            "Real-time file scanning",
            "Heuristic analysis",
            "Karantin funktsiyalari (Quarantine)",
            "Ransomware protection",
            "USB va removable media scanning"
        ],
        result: "95% ma'lum malwarelari aniqlash va yo'q qilish",
        cost: "$2,000-5,000"
    },
    "6. Patch Management dasturi": {
        goal: "Tizim va ilova zararlanishlarini o'z vaqtida yopish",
        implementation: [
            "Avtomatik yangilash siyosati",
            "Patch testing va validation",
            "Rollback mexanizmi",
            "Kritik va non-kritik patchlarni prioritizatsiya",
            "Patch compliance dashboard"
        ],
        result: "Zararlanish orqali xujumlar 70% ga qisqaradi",
        cost: "$1,500-3,000"
    },
    "7. Email security (Emailni himoya qilish)": {
        goal: "Spam, phishing va zararli attachmentlardan himoya",
        implementation: [
            "SPAM filter",
            "Phishing detection",
            "Malware scanning",
            "Email encryption",
            "DLP (Data Loss Prevention) for email",
            "Sandboxing zararli attachments uchun"
        ],
        result: "Phishing hadisalarini 85% ga kamaytirib beradi",
        cost: "$1,000-3,000"
    },
    "8. VPN va Secure Remote Access": {
        goal: "Uzoq masofadagi xodimlar uchun xavfsiz ulanish",
        implementation: [
            "IPSec yoki OpenVPN protokoli",
            "Multi-factor authentication for VPN",
            "VPN monitoring va logging",
            "Geofencing cheklovlari",
            "Device compliance checks"
        ],
        result: "Uzoq kirishdagi xujumlarni 90% ga qisqartiradi",
        cost: "$2,000-5,000"
    },
    "9. Web Application Firewall (WAF)": {
        goal: "Web-ilovalar va API larni xujumlardan himoya",
        implementation: [
            "SQL Injection himoyasi",
            "Cross-Site Scripting (XSS) prevention",
            "DDoS mitigation",
            "Bot mitigation",
            "OWASP Top 10 protection",
            "Rate limiting"
        ],
        result: "Web-ilovalar xujumlarini 88% ga qisqartiradi",
        cost: "$2,500-6,000"
    },
    "10. Secure Development Lifecycle (SDLC)": {
        goal: "Ilovalarni xavfsiz ishlab chiqish jarayonidir",
        implementation: [
            "Code review va static analysis",
            "Dependency scanning",
            "SAST (Static Application Security Testing)",
            "DAST (Dynamic Application Security Testing)",
            "Security training for developers",
            "Secure coding standards"
        ],
        result: "Ilovalar zararlanishi 75% ga kamayadi",
        cost: "$3,000-8,000"
    },
    "11. Data Loss Prevention (DLP)": {
        goal: "Muhim ma'lumotlarning tashqaryga chiqishini oldini olish",
        implementation: [
            "USB va removable media blokirovkasi",
            "Email attachment scanning",
            "Cloud upload monitoring",
            "Screenshot prevention",
            "Clipboard monitoring",
            "Printing restrictions"
        ],
        result: "Ma'lumot o'g'rlashini 80% ga kamaytirib beradi",
        cost: "$2,000-5,000"
    },
    "12. Endpoint Protection (EPP)": {
        goal: "Barcha terminal qurilmalarini (laptoplar, ish stoli) himoya qilish",
        implementation: [
            "Endpoint Detection and Response (EDR)",
            "Mobile Device Management (MDM)",
            "Application whitelisting",
            "USB device control",
            "Privileged Access Management (PAM)"
        ],
        result: "Endpoint xujumlarini 85% ga oldini oladi",
        cost: "$4,000-10,000"
    },
    "13. Xavfsizlik olamiga oitish va treningleri": {
        goal: "Xodimlarni xavfsizlik bo'yicha tarbiyalash",
        implementation: [
            "Muntazam security treninglari",
            "Phishing simulations",
            "Social engineering tests",
            "Security awareness campaigns",
            "Incident reporting trainings",
            "Compliance training"
        ],
        result: "Xodimlardan kelib chiqadigan xujumlarni 60% ga kamaytirib beradi",
        cost: "$1,000-3,000"
    },
    "14. Mabsugalar boshqaruvini amalga oshirish": {
        goal: "Ketgan xodimlarning kirishini to'xtating",
        implementation: [
            "Avtomatik account deactivation",
            "System access revocation",
            "Data transfer va archiving",
            "Equipment return procedures",
            "Digital asset recovery",
            "Account monitoring"
        ],
        result: "Ichki xujumlarni 100% ga oldini oladi",
        cost: "$500-1,000"
    },
    "15. Fizik xavfsizlik va environmental control": {
        goal: "Server va kritikal qurilmalar uchun fizik himoya",
        implementation: [
            "CCTV monitoring",
            "Biometric access control",
            "Badge readers",
            "Temperature va humidity monitoring",
            "Power backup systems (UPS)",
            "Fire suppression systems"
        ],
        result: "Fizik xujumlarni 95% ga oldini oladi",
        cost: "$15,000-50,000"
    },
    // Strategy 2 plans
    "1. Security Information and Event Management (SIEM)": {
        goal: "Barcha tizim hodisalarini markaziy joyda toplanish va tahlil",
        implementation: [
            "Log collection va aggregation",
            "Real-time alert generation",
            "Correlation rules",
            "Machine learning algoritmlari",
            "Dashboard va reporting"
        ],
        result: "Xujumlarni 60% tezroq aniqlash",
        cost: "$20,000-50,000"
    },
    "2. Intrusion Detection System (IDS) o'rnatish": {
        goal: "Tarmoq va tizimlarda xujum harakatlarini aniqlash",
        implementation: [
            "Network-based IDS (NIDS)",
            "Host-based IDS (HIDS)",
            "Signature-based detection",
            "Anomaly-based detection",
            "Real-time monitoring"
        ],
        result: "Xujum harakatlarini 75% aniqlash",
        cost: "$5,000-15,000"
    },
    "3. Behavioral Analysis va Anomaly Detection": {
        goal: "Odatdagi harakatlardan chetga chiqishlarni aniqlash",
        implementation: [
            "User behavior analytics (UBA)",
            "Machine learning models",
            "Baseline establishment",
            "Real-time anomaly scoring",
            "Automated response actions"
        ],
        result: "Noma'lum xujumlarni 70% aniqlash",
        cost: "$10,000-25,000"
    },
    "4. Log Management va Analysis": {
        goal: "Barcha loglarni saqlash va tahlil qilish",
        implementation: [
            "Centralized log storage",
            "Log parsing va normalization",
            "Search va correlation",
            "Retention policies",
            "Compliance reporting"
        ],
        result: "Tahlil qobiliyatini 80% oshiradi",
        cost: "$3,000-8,000"
    },
    "5. Incident Response Team (SOC) tashkil etish": {
        goal: "Xujumlar uchun tezkor javob berish jamoasi",
        implementation: [
            "24/7 monitoring",
            "Tiered response structure",
            "Incident classification",
            "Escalation procedures",
            "Post-incident review"
        ],
        result: "Javob vaqtini 50% qisqartiradi",
        cost: "$50,000-100,000"
    },
    "6. Monitoring va Alert Management": {
        goal: "Doimiy monitoring va o'z vaqtida ogohlantirish",
        implementation: [
            "Real-time dashboards",
            "Custom alert rules",
            "Alert prioritization",
            "Noise reduction",
            "Integration with ticketing systems"
        ],
        result: "Ogohlantirish aniqligini 85% oshiradi",
        cost: "$5,000-12,000"
    },
    "7. Forensik tahlil qobiliyati": {
        goal: "Xujumdan keyin dalillarni to'plash va tahlil",
        implementation: [
            "Digital forensics tools",
            "Evidence preservation",
            "Chain of custody",
            "Timeline reconstruction",
            "Legal compliance"
        ],
        result: "Xujum sabablarini 90% aniqlash",
        cost: "$10,000-20,000"
    },
    "8. Threat Intelligence va Threat Hunting": {
        goal: "Xujum tendensiyalarini kuzatish va faol qidirish",
        implementation: [
            "Threat intelligence feeds",
            "Indicator of Compromise (IOC) sharing",
            "Proactive threat hunting",
            "Intelligence analysis",
            "Threat actor profiling"
        ],
        result: "Kelajak xujumlarni 65% oldini oladi",
        cost: "$15,000-30,000"
    },
    "9. Incident Response Plan va Playbooks": {
        goal: "Xujumlar uchun aniq harakat rejalari",
        implementation: [
            "Standard operating procedures",
            "Communication plans",
            "Recovery procedures",
            "Testing va updating",
            "Integration with business continuity"
        ],
        result: "Javob samaradorligini 70% oshiradi",
        cost: "$2,000-5,000"
    },
    "10. Communication va Escalation Prosthetics": {
        goal: "Xujum vaqtida to'g'ri kommunikatsiya",
        implementation: [
            "Stakeholder notification templates",
            "Escalation matrix",
            "Public relations protocols",
            "Regulatory reporting",
            "Internal communication channels"
        ],
        result: "Kommunikatsiya xatolarini 80% kamaytiradi",
        cost: "$1,000-3,000"
    },
    "11. Recovery at Restoration Processes": {
        goal: "Xujumdan keyin tizimlarni tiklash",
        implementation: [
            "Backup va recovery testing",
            "Disaster recovery plans",
            "System restoration procedures",
            "Data integrity checks",
            "Business continuity integration"
        ],
        result: "Tiklash vaqtini 60% qisqartiradi",
        cost: "$5,000-15,000"
    },
    "12. Post-Incident Review va Lessons Learned": {
        goal: "Xujumdan saboq olish va yaxshilash",
        implementation: [
            "Incident debriefing",
            "Root cause analysis",
            "Process improvements",
            "Documentation updates",
            "Training enhancements"
        ],
        result: "Kelajak xujumlarga tayyorgarlikni 75% oshiradi",
        cost: "$1,000-2,000"
    },
    "13. Vulnerability Scanning va Management": {
        goal: "Zaif joylarni aniqlash va tuzatish",
        implementation: [
            "Automated vulnerability scanners",
            "Risk assessment",
            "Patch management integration",
            "Compliance scanning",
            "Remediation tracking"
        ],
        result: "Zaif joylarni 85% kamaytiradi",
        cost: "$3,000-8,000"
    },
    "14. Penetration Testing va Red Team Exercises": {
        goal: "Tizimlarning xujumga chidamliligini sinash",
        implementation: [
            "Ethical hacking simulations",
            "Red team vs blue team exercises",
            "Regular testing schedules",
            "Findings reporting",
            "Remediation validation"
        ],
        result: "Xujumga chidamlilikni 80% oshiradi",
        cost: "$10,000-25,000"
    },
    "15. Compliance Monitoring va Audit": {
        goal: "Qonun va standartlarga rioya qilish",
        implementation: [
            "Regulatory compliance checks",
            "Audit trail maintenance",
            "Automated reporting",
            "Policy enforcement",
            "Gap analysis"
        ],
        result: "Compliance xavfini 90% kamaytiradi",
        cost: "$2,000-5,000"
    }
};

// Function to show tooltip
function showTooltip(planTitle, event) {
    const tooltip = document.getElementById('plan-tooltip');
    const details = planDetails[planTitle];
    
    if (details) {
        tooltip.innerHTML = `
            <strong>${planTitle}</strong>
            <div><strong>Maqsad:</strong> ${details.goal}</div>
            <div><strong>Texnik Implementatsiya:</strong></div>
            <ul>
                ${details.implementation.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <div><strong>Natija:</strong> ${details.result}</div>
            <div><strong>Xarajat:</strong> ${details.cost}</div>
        `;
        tooltip.classList.add('show');
        updateTooltipPosition(event);
    }
}

// Function to hide tooltip
function hideTooltip() {
    const tooltip = document.getElementById('plan-tooltip');
    tooltip.classList.remove('show');
}

// Function to update tooltip position
function updateTooltipPosition(event) {
    const tooltip = document.getElementById('plan-tooltip');
    const tooltipWidth = tooltip.offsetWidth;
    const tooltipHeight = tooltip.offsetHeight;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    let left = event.pageX + 15;
    let top = event.pageY + 15;
    
    // Adjust if tooltip goes off screen
    if (left + tooltipWidth > windowWidth) {
        left = event.pageX - tooltipWidth - 15;
    }
    
    if (top + tooltipHeight > windowHeight) {
        top = event.pageY - tooltipHeight - 15;
    }
    
    // Ensure tooltip doesn't go off left or top edges
    if (left < 10) left = 10;
    if (top < 10) top = 10;
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

// Reading progress bar
function addProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    const style = document.createElement('style');
    style.textContent = `
        .progress-bar {
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: linear-gradient(90deg, #0ea5e9, #f97316);
            z-index: 1000;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
}

// Add tooltips to cards
function addTooltips() {
    const cards = document.querySelectorAll('.plan-card');
    cards.forEach((card, index) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'card-tooltip';
        tooltip.textContent = `Rejani ko'rish: ${index + 1}`;
        card.appendChild(tooltip);
    });

    const tooltipStyle = document.createElement('style');
    tooltipStyle.textContent = `
        .card-tooltip {
            position: absolute;
            background-color: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 0.8rem;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            white-space: nowrap;
            z-index: 10;
        }

        .plan-card {
            position: relative;
        }

        .plan-card:hover .card-tooltip {
            opacity: 1;
        }
    `;
    document.head.appendChild(tooltipStyle);
}

// Performance monitoring
function logPerformanceMetrics() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⏱️ Sahifa yuklash vaqti: ${pageLoadTime}ms`);
    }
}

window.addEventListener('load', logPerformanceMetrics);

// Print friendly styles
window.addEventListener('beforeprint', function() {
    console.log('🖨️ Sahifa printga tayyorlandi');
});

// Detection of dark mode preference
function detectDarkMode() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('🌙 Dark mode aniqlandi');
    }
}

detectDarkMode();
