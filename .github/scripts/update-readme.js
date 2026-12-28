const fs = require('fs');
const path = require('path');

const USERNAME = 'Sadeep78';
const README_PATH = path.join(__dirname, '../../README.md');

// Cyber-Terminal / Matrix Hacker themed badges for auto-detected languages
const LANGUAGE_BADGES = {
  'Java': '<img src="https://img.shields.io/badge/Java-050805?style=flat-square&logo=openjdk&logoColor=ffb000" alt="Java" />',
  'Python': '<img src="https://img.shields.io/badge/Python-050805?style=flat-square&logo=python&logoColor=00ff41" alt="Python" />',
  'Kotlin': '<img src="https://img.shields.io/badge/Kotlin-050805?style=flat-square&logo=kotlin&logoColor=00e5ff" alt="Kotlin" />',
  'TypeScript': '<img src="https://img.shields.io/badge/TypeScript-050805?style=flat-square&logo=typescript&logoColor=00e5ff" alt="TypeScript" />',
  'JavaScript': '<img src="https://img.shields.io/badge/JavaScript-050805?style=flat-square&logo=javascript&logoColor=ffb000" alt="JavaScript" />',
  'C++': '<img src="https://img.shields.io/badge/C++-050805?style=flat-square&logo=c%2B%2B&logoColor=00ff41" alt="C++" />',
  'SQL': '<img src="https://img.shields.io/badge/SQL-050805?style=flat-square&logo=postgresql&logoColor=00ff41" alt="SQL" />',
  'HTML': '<img src="https://img.shields.io/badge/HTML5-050805?style=flat-square&logo=html5&logoColor=ff2a6d" alt="HTML5" />',
  'CSS': '<img src="https://img.shields.io/badge/CSS3-050805?style=flat-square&logo=css3&logoColor=00e5ff" alt="CSS3" />',
  'Go': '<img src="https://img.shields.io/badge/Go-050805?style=flat-square&logo=go&logoColor=00e5ff" alt="Go" />',
  'Rust': '<img src="https://img.shields.io/badge/Rust-050805?style=flat-square&logo=rust&logoColor=ffb000" alt="Rust" />',
  'C#': '<img src="https://img.shields.io/badge/C%23-050805?style=flat-square&logo=c-sharp&logoColor=00ff41" alt="C#" />',
  'Swift': '<img src="https://img.shields.io/badge/Swift-050805?style=flat-square&logo=swift&logoColor=ff2a6d" alt="Swift" />',
  'Dart': '<img src="https://img.shields.io/badge/Dart-050805?style=flat-square&logo=dart&logoColor=00e5ff" alt="Dart" />',
  'PHP': '<img src="https://img.shields.io/badge/PHP-050805?style=flat-square&logo=php&logoColor=00e5ff" alt="PHP" />'
};

// Curated mission metadata for flagship projects (Cyber-Terminal Hacker palette)
const PROJECT_METADATA = {
  'pdpa-audit-mcp': {
    title: '🛡️ PDPA Audit MCP Server',
    tag: '🔐 [COMPLIANCE · MCP]',
    desc: "Open-source compliance & technical hygiene audit toolkit aligned with Sri Lanka's Personal Data Protection Act (PDPA No. 9 of 2022). Exposes 9 specialized MCP tools with 240+ passing tests.",
    badges: [
      '<img src="https://img.shields.io/badge/Python-050805?style=flat-square&logo=python&logoColor=00ff41" alt="Python" />',
      '<img src="https://img.shields.io/badge/FastMCP-050805?style=flat-square&logo=anthropic&logoColor=00e5ff" alt="FastMCP" />',
      '<img src="https://img.shields.io/badge/PDPA_AUDIT-003b00?style=flat-square" alt="PDPA Audit" />'
    ]
  },
  'peregrine-geo': {
    title: '🦅 Peregrine Geo',
    tag: '🛰️ [MOBILE · KINEMATICS]',
    desc: 'Enterprise-grade Android mock-location client, kinematic simulation engine & cloud fleet management console built with clean MVI architecture, API 29+ compatibility, and security hardening.',
    badges: [
      '<img src="https://img.shields.io/badge/Kotlin-050805?style=flat-square&logo=kotlin&logoColor=00e5ff" alt="Kotlin" />',
      '<img src="https://img.shields.io/badge/Android-050805?style=flat-square&logo=android&logoColor=00ff41" alt="Android" />',
      '<img src="https://img.shields.io/badge/HARDENED-003b00?style=flat-square" alt="Hardened" />'
    ]
  },
  'learn-arduino-pro': {
    title: '⚡ Learn Arduino Pro',
    tag: '🤖 [EDTECH · 3D TWIN]',
    desc: 'Interactive physical computing & Arduino learning web platform featuring real-time electronic circuit simulation, 3D digital twins, and cycle-accurate AVR emulation.',
    badges: [
      '<img src="https://img.shields.io/badge/React_18-050805?style=flat-square&logo=react&logoColor=00e5ff" alt="React 18" />',
      '<img src="https://img.shields.io/badge/TypeScript-050805?style=flat-square&logo=typescript&logoColor=00e5ff" alt="TypeScript" />',
      '<img src="https://img.shields.io/badge/Three.js-050805?style=flat-square&logo=threedotjs&logoColor=ffb000" alt="Three.js" />',
      '<img src="https://img.shields.io/badge/AVR_SIM-003b00?style=flat-square&logo=arduino&logoColor=00ff41" alt="AVR Sim" />'
    ]
  },
  'foodsense': {
    title: '🥗 FoodSense',
    tag: '🧠 [SAAS · AI FORECAST]',
    desc: 'AI-powered demand forecasting and perishable food waste analytics SaaS dashboard engineered for restaurants, commercial kitchens, and supermarket chains in Sri Lanka.',
    badges: [
      '<img src="https://img.shields.io/badge/TypeScript-050805?style=flat-square&logo=typescript&logoColor=00e5ff" alt="TypeScript" />',
      '<img src="https://img.shields.io/badge/Next.js-050805?style=flat-square&logo=nextdotjs&logoColor=00ff41" alt="Next.js" />',
      '<img src="https://img.shields.io/badge/AI_ENGINE-3b2500?style=flat-square" alt="AI Engine" />'
    ]
  },
  'travel-website': {
    title: '🌍 Travel Partner Platform',
    tag: '🌐 [WEB · FULL-STACK]',
    desc: 'Full-stack travel management web application featuring interactive destination discovery, tour booking, user authentication, and an administrative control center.',
    badges: [
      '<img src="https://img.shields.io/badge/Node.js-050805?style=flat-square&logo=nodedotjs&logoColor=00ff41" alt="Node.js" />',
      '<img src="https://img.shields.io/badge/Express.js-050805?style=flat-square&logo=express&logoColor=00e5ff" alt="Express.js" />',
      '<img src="https://img.shields.io/badge/MySQL-050805?style=flat-square&logo=mysql&logoColor=ffb000" alt="MySQL" />',
      '<img src="https://img.shields.io/badge/REST_API-003b00?style=flat-square" alt="REST API" />'
    ]
  },
  'bakery-dashboard': {
    title: '🎂 Bakery & Cake Booking System',
    tag: '🏛️ [ENTERPRISE · OOP]',
    desc: 'Enterprise bakery ordering platform engineered with clean OOP principles, dynamic cake customizer, real-time inventory management, and role-based access control.',
    badges: [
      '<img src="https://img.shields.io/badge/Java-050805?style=flat-square&logo=openjdk&logoColor=ffb000" alt="Java" />',
      '<img src="https://img.shields.io/badge/Spring_Boot-050805?style=flat-square&logo=springboot&logoColor=00ff41" alt="Spring Boot" />',
      '<img src="https://img.shields.io/badge/MySQL-050805?style=flat-square&logo=mysql&logoColor=00e5ff" alt="MySQL" />',
      '<img src="https://img.shields.io/badge/RBAC-003b00?style=flat-square" alt="RBAC" />'
    ]
  },
  'vulnpulse': {
    title: '💀 VulnPulse',
    tag: '🚨 [APPSEC · SCANNER]',
    desc: 'Vulnerability assessment and automated security audit utility built to scan and track software dependencies and vulnerabilities with real-time insight.',
    badges: [
      '<img src="https://img.shields.io/badge/Python-050805?style=flat-square&logo=python&logoColor=00ff41" alt="Python" />',
      '<img src="https://img.shields.io/badge/VULN_SCAN-450a1b?style=flat-square" alt="Vuln Scan" />',
      '<img src="https://img.shields.io/badge/AUTOMATION-003b00?style=flat-square" alt="Automation" />'
    ]
  },
  'OneManArmy.exe': {
    title: '👾 OneManArmy.exe',
    tag: '🔥 [HACKATHON · SOLO]',
    desc: 'Rapidly engineered hackathon solo project for CodeFuse 3.0 — high-velocity prototyping, end-to-end execution, and algorithmic problem solving under pressure.',
    badges: [
      '<img src="https://img.shields.io/badge/CodeFuse_3.0-003344?style=flat-square" alt="CodeFuse 3.0" />',
      '<img src="https://img.shields.io/badge/SPEED_RUN-3b2500?style=flat-square" alt="Speed Run" />',
      '<img src="https://img.shields.io/badge/SOLO_OPS-050805?style=flat-square" alt="Solo Ops" />'
    ]
  },
  'SerendibSuite': {
    title: '📸 SerendibSuite',
    tag: '🤖 [AI · WORKFLOW]',
    desc: 'AI-assisted workflow platform tailored for solo and small-team event photographers in Sri Lanka, combining automated booking management with intelligent photo curation.',
    badges: [
      '<img src="https://img.shields.io/badge/JavaScript-050805?style=flat-square&logo=javascript&logoColor=ffb000" alt="JavaScript" />',
      '<img src="https://img.shields.io/badge/Node.js-050805?style=flat-square&logo=nodedotjs&logoColor=00ff41" alt="Node.js" />',
      '<img src="https://img.shields.io/badge/AI_CURATION-003b00?style=flat-square" alt="AI Curation" />'
    ]
  },
  'avenza-clothing-website': {
    title: '🛍️ Avenza Clothing Website',
    tag: '🌐 [E-COMMERCE · WEB]',
    desc: 'Modern responsive e-commerce web application crafted for fashion and apparel browsing.',
    badges: [
      '<img src="https://img.shields.io/badge/JavaScript-050805?style=flat-square&logo=javascript&logoColor=ffb000" alt="JavaScript" />'
    ]
  }
};

const DEFAULT_FEATURED_ORDER = [
  'pdpa-audit-mcp',
  'peregrine-geo',
  'learn-arduino-pro',
  'foodsense',
  'travel-website',
  'bakery-dashboard',
  'vulnpulse',
  'OneManArmy.exe'
];

async function getHeaders() {
  const headers = {
    'User-Agent': 'GitHub-Profile-Auto-Updater',
    'Accept': 'application/vnd.github.v3+json'
  };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function escapeMarkdownCell(str) {
  if (!str) return '';
  return str.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function run() {
  console.log(`[*] Initializing Cyber-Terminal sync for ${USERNAME}...`);
  const headers = await getHeaders();

  // 1. Fetch user profile
  let publicRepos = 17;
  try {
    const userRes = await fetch(`https://api.github.com/users/${USERNAME}`, { headers });
    if (userRes.ok) {
      const userData = await userRes.json();
      publicRepos = userData.public_repos || publicRepos;
    }
  } catch (err) {
    console.warn('[!] Profile fetch failed:', err.message);
  }

  // 2. Fetch public repos
  const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, { headers });
  if (!reposRes.ok) {
    console.error(`[X] Failed to fetch repos: ${reposRes.status} ${reposRes.statusText}`);
    return;
  }
  const repos = await reposRes.json();
  if (!Array.isArray(repos)) {
    console.error('[X] Invalid response format:', repos);
    return;
  }

  const validRepos = repos.filter(r => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase());

  // 3. Auto-detect languages
  const detectedLanguages = new Set(['Java', 'Python', 'Kotlin', 'TypeScript', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS']);
  validRepos.forEach(r => {
    if (r.language) detectedLanguages.add(r.language);
  });

  const languageBadgesHtml = Array.from(detectedLanguages)
    .map(lang => LANGUAGE_BADGES[lang] || `<img src="https://img.shields.io/badge/${encodeURIComponent(lang)}-050805?style=flat-square&logoColor=00ff41" alt="${lang}" />`)
    .join(' ');

  // 4. Featured missions ('featured' topic first, then defaults)
  const featuredReposMap = new Map();
  validRepos.forEach(r => {
    if (Array.isArray(r.topics) && r.topics.includes('featured')) {
      featuredReposMap.set(r.name, r);
    }
  });
  DEFAULT_FEATURED_ORDER.forEach(name => {
    if (!featuredReposMap.has(name)) {
      const match = validRepos.find(r => r.name.toLowerCase() === name.toLowerCase());
      if (match) featuredReposMap.set(match.name, match);
    }
  });

  const featuredList = Array.from(featuredReposMap.values()).slice(0, 8);

  let featuredHtml = '\n<table>\n';
  for (let i = 0; i < featuredList.length; i += 2) {
    featuredHtml += '  <tr>\n';
    for (let j = 0; j < 2; j++) {
      const repo = featuredList[i + j];
      if (repo) {
        const meta = PROJECT_METADATA[repo.name] || {};
        const title = meta.title || `⚡ ${repo.name}`;
        const tag = meta.tag || (repo.language ? `💻 [${repo.language.toUpperCase()}]` : '📁 [PROJECT]');
        const rawDesc = meta.desc || repo.description || 'Engineering solution & open-source project by Sadeep78.';
        const desc = escapeHtml(rawDesc);

        let badgesHtml = '';
        if (meta.badges && meta.badges.length > 0) {
          badgesHtml = meta.badges.join('\n        ');
        } else {
          badgesHtml = repo.language
            ? `<img src="https://img.shields.io/badge/${encodeURIComponent(repo.language)}-050805?style=flat-square&logoColor=00ff41" alt="${repo.language}" />`
            : '';
        }
        const starBadge = `<img src="https://img.shields.io/github/stars/${USERNAME}/${repo.name}?style=flat-square&label=stars&labelColor=050805&color=ffb000" alt="Stars" />`;

        featuredHtml += `    <td width="50%" valign="top">\n`;
        featuredHtml += `      <sub><b><code>${tag}</code></b></sub>\n`;
        featuredHtml += `      <h3><a href="${repo.html_url}">${title}</a></h3>\n`;
        featuredHtml += `      <p>${desc}</p>\n`;
        featuredHtml += `      <p>\n        ${badgesHtml}\n        ${starBadge}\n      </p>\n`;
        featuredHtml += `      <a href="${repo.html_url}"><b><code>$ open --repo ⟶</code></b></a>\n`;
        featuredHtml += `    </td>\n`;
      } else {
        featuredHtml += `    <td width="50%" valign="top"></td>\n`;
      }
    }
    featuredHtml += '  </tr>\n';
  }
  featuredHtml += '</table>\n';

  // 5. Latest 6 active repositories
  const sortedByPush = [...validRepos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
  const recentList = sortedByPush.slice(0, 6);

  let recentHtml = '\n| 📂 Target | 📝 Brief | ⚙️ Stack | ⭐ Stars | 🕒 Last Ping |\n';
  recentHtml += '| :--- | :--- | :---: | :---: | :---: |\n';
  recentList.forEach(repo => {
    const name = escapeHtml(repo.name);
    const meta = PROJECT_METADATA[repo.name] || {};
    let rawDesc = meta.desc || repo.description || 'Open-source engineering project by Sadeep78.';
    if (rawDesc.length > 86) rawDesc = rawDesc.slice(0, 83) + '...';
    const desc = escapeMarkdownCell(rawDesc);
    const lang = repo.language
      ? `<img src="https://img.shields.io/badge/${encodeURIComponent(repo.language)}-050805?style=flat-square&logoColor=00ff41" alt="${repo.language}" />`
      : '`—`';
    const stars = `<img src="https://img.shields.io/github/stars/${USERNAME}/${repo.name}?style=flat-square&label=&labelColor=050805&color=ffb000" alt="Stars" />`;
    const updatedDate = new Date(repo.pushed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    recentHtml += `| **🟢 [${name}](${repo.html_url})** | ${desc} | ${lang} | ${stars} | \`${updatedDate}\` |\n`;
  });

  // 6. Write updates into README.md
  if (!fs.existsSync(README_PATH)) {
    console.error(`[X] README not found at: ${README_PATH}`);
    return;
  }

  let readme = fs.readFileSync(README_PATH, 'utf8');

  // Update REPOS count badge (supports multiple colors)
  readme = readme.replace(/badge\/(REPOS|Repositories)-\d+-([0-9a-fA-F]+|blue)/gi, `badge/$1-${publicRepos}-00aa30`);

  const replaceBlock = (startTag, endTag, payload) => {
    const startIdx = readme.indexOf(startTag);
    const endIdx = readme.indexOf(endTag);
    if (startIdx !== -1 && endIdx !== -1) {
      readme = readme.slice(0, startIdx + startTag.length) + payload + readme.slice(endIdx);
    }
  };

  replaceBlock('<!-- DYNAMIC_LANGUAGES:START -->', '<!-- DYNAMIC_LANGUAGES:END -->', ' ' + languageBadgesHtml + ' ');
  replaceBlock('<!-- FEATURED_PROJECTS:START -->', '<!-- FEATURED_PROJECTS:END -->', featuredHtml);
  replaceBlock('<!-- RECENT_REPOS:START -->', '<!-- RECENT_REPOS:END -->', recentHtml);

  fs.writeFileSync(README_PATH, readme, 'utf8');
  console.log('[OK] Cyber-Terminal profile sync completed!');
}

run().catch(err => {
  console.error('[X] Fatal sync error:', err);
  process.exit(1);
});
