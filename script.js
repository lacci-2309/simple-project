const strategies = [
  {
    systemId: "preventionSystem",
    typeClass: "prevention",
    plans: [
      {
        title: "1-Strong password policy",
        detail: "Passwords are set to be at least 12 characters long, with a mix of letters, numbers, and symbols. A policy of periodically changing passwords and not reusing them is implemented."
      },
      {
        title: "2-Two-factor authentication",
        detail: "In addition to username and password, the user also confirms via a phone code or authenticator app. This makes a stolen password useless on its own."
      },
      {
        title: "3-Role-based access control",
        detail: "Each employee is granted only the permissions needed for their role. Administrator, operator, and user rights are managed separately."
      },
      {
      title: "4-Firewall configuration",
        detail: "Incoming and outgoing traffic is filtered, and only necessary ports are opened. Suspicious connections from unknown addresses are blocked."
      },
      {
        title: "5-Antivirus monitoring",
        detail: "Real-time protection antivirus software is installed on all devices. Virus definitions are automatically updated and scheduled scans are enabled."
      },
      {
        title: "6-Software updates",
        detail: "Patch management is maintained for the operating system and applications. The practice of updating as quickly as possible after a vulnerability is discovered is applied."
      },
      {
        title: "7-Data encryption",
        detail: "Critical files and databases are encrypted at the disk or application level. Secure protocols such as HTTPS and TLS are used for data transmission."
      },
      {
        title: "8-Backup scheduling",
        detail: "Daily, weekly, and monthly backups are stored in a separate environment. Backup restoration testing is also conducted regularly."
         },
      {
        title: "9-USB and external device control",
        detail: "Connecting unknown flash drives and external disks is restricted or monitored. The autorun feature is disabled."
      },
      {
        title: "10-Email filtering",
        detail: "Spam filters, link scanning, and additional security rules are enabled to reduce phishing and malicious file delivery."
      },
      {
        title: "11-Employee training",
        detail: "Short trainings are conducted on identifying phishing emails, storing passwords, and avoiding suspicious files. Awareness is raised through practical examples."
      },
      {
        title: "12-Network segmentation",
        detail: "Instead of connecting all departments to a single network, critical servers are isolated in a separate segment. This slows the spread of an attack internally."
      },
      {
        title: "13-Web application protection",
        detail: "Validation, filter, and token mechanisms are applied at the server and application layer against vulnerabilities such as SQL injection, XSS, and CSRF."
      },
       {
        title: "14-Device inventory",
        detail: "A record is maintained of which computers, servers, and applications are connected to the system. If an unmonitored device is detected, it is immediately inspected."
      },
      {
        title: "15-Security policy approval",
        detail: "Written rules are developed regarding passwords, access, file sharing, and data storage. Each employee is familiarized with and adheres to this policy."
      }
    ]
  },
  {
    systemId: "responseSystem",
    typeClass: "response",
    plans: [
      {
        title: "1-Log centralization",
        detail: "Logs from servers, routers, firewalls, and applications are collected in one central location. This is necessary for quick incident analysis and preventing loss of traces."
      },
      {
        title: "2-Suspicious activity monitoring",
        detail: "If unusual login attempts, repeated password entries, or signs of an attack from the same IP are detected, the system automatically sends an alert."
      },
       {
        title: "3-Implementing IDS and IPS",
        detail: "IDS detects signs of an attack, while IPS blocks certain malicious traffic. This strengthens early warning at the network level."
      },
      {
        title: "4-Incident response team",
        detail: "Responsible personnel, their contact information, and roles are defined in advance. During an attack, everyone knows exactly what to do."
      },
      {
        title: "5-Isolation procedure",
        detail: "An infected computer or server is immediately disconnected from the network, but not fully formatted to preserve evidence. This limits the spread of the attack."
      },
      {
        title: "6-Evidence preservation",
        detail: "Logs, files, and timestamps related to the attack are copied. This is very important for later analysis, reporting, or official investigation."
      },
      {
        title: "7-Threat assessment",
        detail: "Which systems were damaged, which data was affected, and what business impact occurred is quickly determined."
      },
      {
        title: "8-Restore from backup",
        detail: "After the system is cleaned, data is restored from a trusted backup. Before restoring, it is confirmed that the backup itself was not compromised."
      },
      {
        title: "9-User notification",
        detail: "Affected employees or departments are informed of what happened, what temporary restrictions are in place, and what actions to take."
      },
      {
        title: "10-Emergency password reset",
        detail: "If accounts were compromised in the attack, the relevant users' passwords are immediately updated and sessions are invalidated."
      },
      {
        title: "11-Closing the vulnerability source",
        detail: "It is determined where the attack entered: a missing patch, misconfiguration, or phishing. The system is not fully restarted until the cause is resolved."
      },
      {
        title: "12-Report preparation",
        detail: "An official report is written covering the date, type, scope of impact, measures taken, and future recommendations for the attack. This serves as a basis for future improvements."
      },
       {
        title: "13-Audit and analysis",
        detail: "After the incident, the entire security process is reviewed. It is evaluated which measures worked and which areas were lacking."
      },
      {
        title: "14-Regular drills",
        detail: "Training and mini-simulations are conducted based on incident response scenarios. This improves team response speed during a real attack."
      },
      {
        title: "15-Continuity plan",
        detail: "If core services go down, an alternative server, communication channel, or manual workflow plan is activated. The goal is to keep services as uninterrupted as possible."
      }
    ]
  }
];

const radiusDesktop = 260;
const radiusMobile = 190;
const template = document.getElementById("planNodeTemplate");
function renderStrategy(strategy, index) {
  const system = document.getElementById(strategy.systemId);
  if (!system) return;

  if (strategy.typeClass) {
    system.classList.add(strategy.typeClass);
  }

  const angleStep = 360 / strategy.plans.length;
  const radius = window.innerWidth <= 700 ? radiusMobile : radiusDesktop;

  system.querySelectorAll(".plan-node").forEach((node) => node.remove());

  strategy.plans.forEach((plan, planIndex) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const angle = `${(planIndex * angleStep) - 90}deg`;

    node.style.setProperty("--angle", angle);
    node.style.setProperty("--radius", `${radius}px`);
    node.setAttribute("aria-label", `${plan.title}. View details`);
    node.querySelector(".plan-node__label").textContent = shortLabel(plan.title);
    node.querySelector(".plan-node__title").textContent = plan.title;
    node.querySelector(".plan-node__detail").textContent = plan.detail;
 system.appendChild(node);
  });
}

function shortLabel(title) {
  const words = title.split(" ");
  if (words.length <= 2) return title;
  return `${words[0]} ${words[1]}`;
}

function renderAll() {
  strategies.forEach(renderStrategy);
}

renderAll();
window.addEventListener("resize", renderAll);