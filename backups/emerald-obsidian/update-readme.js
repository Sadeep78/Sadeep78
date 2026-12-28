const fs = require('fs');
const path = require('path');

const USERNAME = 'Sadeep78';
const README_PATH = path.join(__dirname, '../../README.md');

// Emerald Obsidian themed badges for auto-detected programming languages
const LANGUAGE_BADGES = {
  'Java': '<img src="https://img.shields.io/badge/Java-161b22?style=flat-square&logo=openjdk&logoColor=f59e0b" alt="Java" />',
  'Python': '<img src="https://img.shields.io/badge/Python-161b22?style=flat-square&logo=python&logoColor=10b981" alt="Python" />',
  'Kotlin': '<img src="https://img.shields.io/badge/Kotlin-161b22?style=flat-square&logo=kotlin&logoColor=a78bfa" alt="Kotlin" />',
  'TypeScript': '<img src="https://img.shields.io/badge/TypeScript-161b22?style=flat-square&logo=typescript&logoColor=06b6d4" alt="TypeScript" />',
  'JavaScript': '<img src="https://img.shields.io/badge/JavaScript-161b22?style=flat-square&logo=javascript&logoColor=f59e0b" alt="JavaScript" />',
  'C++': '<img src="https://img.shields.io/badge/C++-161b22?style=flat-square&logo=c%2B%2B&logoColor=06b6d4" alt="C++" />',
  'SQL': '<img src="https://img.shields.io/badge/SQL-161b22?style=flat-square&logo=postgresql&logoColor=10b981" alt="SQL" />',
  'HTML': '<img src="https://img.shields.io/badge/HTML5-161b22?style=flat-square&logo=html5&logoColor=f97316" alt="HTML5" />',
  'CSS': '<img src="https://img.shields.io/badge/CSS3-161b22?style=flat-square&logo=css3&logoColor=06b6d4" alt="CSS3" />',
  'Go': '<img src="https://img.shields.io/badge/Go-161b22?style=flat-square&logo=go&logoColor=06b6d4" alt="Go" />',
  'Rust': '<img src="https://img.shields.io/badge/Rust-161b22?style=flat-square&logo=rust&logoColor=f59e0b" alt="Rust" />',
  'C#': '<img src="https://img.shields.io/badge/C%23-161b22?style=flat-square&logo=c-sharp&logoColor=10b981" alt="C#" />',
  'Swift': '<img src="https://img.shields.io/badge/Swift-161b22?style=flat-square&logo=swift&logoColor=f97316" alt="Swift" />',
  'Dart': '<img src="https://img.shields.io/badge/Dart-161b22?style=flat-square&logo=dart&logoColor=06b6d4" alt="Dart" />',
  'PHP': '<img src="https://img.shields.io/badge/PHP-161b22?style=flat-square&logo=php&logoColor=a78bfa" alt="PHP" />'
};

// Curated metadata for flagship projects (Emerald Obsidian palette)
const PROJECT_METADATA = {
  'pdpa-audit-mcp': {
    title: '🛡️ PDPA Audit MCP Server',
    tag: 'COMPLIANCE · MCP',
    desc: "Open-source compliance & technical hygiene audit toolkit aligned with Sri Lanka's Personal Data Protection Act (PDPA No. 9 of 2022). Exposes 9 specialized MCP tools with 240+ passing tests.",
    badges: [
      '<img src="https://img.shields.io/badge/Python-161b22?style=flat-square&logo=python&logoColor=10b981" alt="Python" />',
      '<img src="https://img.shields.io/badge/FastMCP-161b22?style=flat-square&logo=anthropic&logoColor=a78bfa" alt="FastMCP" />',
      '<img src="https://img.shields.io/badge/PDPA_Audit-0f766e?style=flat-square" alt="PDPA Audit" />'
    ]
  },
  'peregrine-geo': {
    title: '🦅 Peregrine Geo',
    tag: 'MOBILE · ARCHITECTURE',
    desc: 'Enterprise-grade Android mock-location client, kinematic simulation engine & cloud fleet management console built with clean MVI architecture, API 29+ compatibility, and security hardening.',
    badges: [
      '<img src="https://img.shields.io/badge/Kotlin-161b22?style=flat-square&logo=kotlin&logoColor=a78bfa" alt="Kotlin" />',
      '<img src="https://img.shields.io/badge/Android-161b22?style=flat-square&logo=android&logoColor=10b981" alt="Android" />',
      '<img src="https://img.shields.io/badge/Clean_MVI-0e7490?style=flat-square" alt="Clean MVI" />'
    ]
  },
  'learn-arduino-pro': {
    title: '⚡ Learn Arduino Pro',
    tag: 'EDTECH · 3D SIMULATION',
    desc: 'Interactive physical computing & Arduino learning web platform featuring real-time electronic circuit simulation, 3D digital twins, and cycle-accurate AVR emulation.',
    badges: [
      '<img src="https://img.shields.io/badge/React_18-161b22?style=flat-square&logo=react&logoColor=06b6d4" alt="React 18" />',
      '<img src="https://img.shields.io/badge/TypeScript-161b22?style=flat-square&logo=typescript&logoColor=06b6d4" alt="TypeScript" />',
      '<img src="https://img.shields.io/badge/Three.js-161b22?style=flat-square&logo=threedotjs&logoColor=f59e0b" alt="Three.js" />',
      '<img src="https://img.shields.io/badge/AVR_Sim-0f766e?style=flat-square&logo=arduino&logoColor=white" alt="AVR Simulation" />'
    ]
  },
  'foodsense': {
    title: '🥗 FoodSense',
    tag: 'SAAS · AI ANALYTICS',
    desc: 'AI-powered demand forecasting and perishable food waste analytics SaaS dashboard engineered for restaurants, commercial kitchens, and supermarket chains in Sri Lanka.',
    badges: [
      '<img src="https://img.shields.io/badge/TypeScript-161b22?style=flat-square&logo=typescript&logoColor=06b6d4" alt="TypeScript" />',
      '<img src="https://img.shields.io/badge/Next.js-161b22?style=flat-square&logo=nextdotjs&logoColor=e6edf3" alt="Next.js" />',
      '<img src="https://img.shields.io/badge/AI_Forecasting-b45309?style=flat-square" alt="AI Forecasting" />'
    ]
  },
  'travel-website': {
    title: '🌍 Travel Partner Platform',
    tag: 'FULL-STACK · WEB',
    desc: 'Full-stack travel management web application featuring interactive destination discovery, tour booking, user authentication, and an administrative control center.',
    badges: [
      '<img src="https://img.shields.io/badge/Node.js-161b22?style=flat-square&logo=nodedotjs&logoColor=10b981" alt="Node.js" />',
      '<img src="https://img.shields.io/badge/Express.js-161b22?style=flat-square&logo=express&logoColor=e6edf3" alt="Express.js" />',
      '<img src="https://img.shields.io/badge/MySQL-161b22?style=flat-square&logo=mysql&logoColor=06b6d4" alt="MySQL" />',
      '<img src="https://img.shields.io/badge/REST_API-0f766e?style=flat-square" alt="REST API" />'
    ]
  },
  'bakery-dashboard': {
    title: '🎂 Bakery & Cake Booking System',
    tag: 'ENTERPRISE · OOP',
    desc: 'Enterprise bakery ordering platform engineered with clean OOP principles, dynamic cake customizer, real-time inventory management, and role-based access control.',
    badges: [
      '<img src="https://img.shields.io/badge/Java-161b22?style=flat-square&logo=openjdk&logoColor=f59e0b" alt="Java" />',
      '<img src="https://img.shields.io/badge/Spring_Boot-161b22?style=flat-square&logo=springboot&logoColor=10b981" alt="Spring Boot" />',
      '<img src="https://img.shields.io/badge/MySQL-161b22?style=flat-square&logo=mysql&logoColor=06b6d4" alt="MySQL" />',
      '<img src="https://img.shields.io/badge/OOP-0e7490?style=flat-square" alt="OOP" />'
    ]
  },
  'vulnpulse': {
    title: '🔐 VulnPulse',
    tag: 'SECURITY · AUTOMATION',
    desc: 'Vulnerability assessment and automated security audit utility built to scan and track software dependencies and vulnerabilities with real-time insight.',
    badges: [
      '<img src="https://img.shields.io/badge/Python-161b22?style=flat-square&logo=python&logoColor=10b981" alt="Python" />',
      '<img src="https://img.shields.io/badge/AppSec-991b1b?style=flat-square" alt="Security" />',
      '<img src="https://img.shields.io/badge/Automation-0f766e?style=flat-square" alt="Automation" />'
    ]
  },
  'OneManArmy.exe': {
    title: '🚀 OneManArmy.exe',
    tag: 'HACKATHON · SOLO BUILD',
    desc: 'Rapidly engineered hackathon solo project for CodeFuse 3.0 — high-velocity prototyping, end-to-end execution, and algorithmic problem solving under pressure.',
    badges: [
      '<img src="https://img.shields.io/badge/CodeFuse_3.0-0e7490?style=flat-square" alt="CodeFuse 3.0" />',
      '<img src="https://img.shields.io/badge/Rapid_Build-b45309?style=flat-square" alt="Rapid Build" />',
      '<img src="https://img.shields.io/badge/Solo_Run-161b22?style=flat-square" alt="Solo Build" />'
    ]
  },
  'SerendibSuite': {
    title: '📸 SerendibSuite',
    tag: 'AI · WORKFLOW',
    desc: 'AI-assisted workflow platform tailored for solo and small-team event photographers in Sri Lanka, combining automated booking management with intelligent photo curation.',
    badges: [
      '<img src="https://img.shields.io/badge/JavaScript-161b22?style=flat-square&logo=javascript&logoColor=f59e0b" alt="JavaScript" />',
      '<img src="https://img.shields.io/badge/Node.js-161b22?style=flat-square&logo=nodedotjs&logoColor=10b981" alt="Node.js" />',
      '<img src="https://img.shields.io/badge/Workflow_AI-0f766e?style=flat-square" alt="Workflow AI" />'
    ]
  },
  'avenza-clothing-website': {
    title: '🛍️ Avenza Clothing Website',
    tag: 'E-COMMERCE · WEB',
    desc: 'Modern responsive e-commerce web application crafted for fashion and apparel browsing.',
    badges: [
      '<img src="https://img.shields.io/badge/JavaScript-161b22?style=flat-square&logo=javascript&logoColor=f59e0b" alt="JavaScript" />'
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
  return str
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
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
  console.log(`Starting Emerald Obsidian sync for ${USERNAME}...`);
  const headers = await getHeaders();

  // 1. Fetch user data
  let publicRepos = 17;
  try {
    const userRes = await fetch(`https://api.github.com/users/${USERNAME}`, { headers });
    if (userRes.ok) {
      const userData = await userRes.json();
      publicRepos = userData.public_repos || publicRepos;
    }
  } catch (err) {
    console.warn('Could not fetch user profile:', err.message);
  }

  // 2. Fetch all public repos
  const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, { headers });
  if (!reposRes.ok) {
    console.error(`Failed to fetch repos: ${reposRes.status} ${reposRes.statusText}`);
    return;
  }
  const repos = await reposRes.json();
  if (!Array.isArray(repos)) {
    console.error('Invalid response format:', repos);
    return;
  }

  const validRepos = repos.filter(r => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase());

  // 3. Auto-detect languages across repos
  const detectedLanguages = new Set(['Java', 'Python', 'Kotlin', 'TypeScript', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS']);
  validRepos.forEach(r => {
    if (r.language) detectedLanguages.add(r.language);
  });

  const languageBadgesHtml = Array.from(detectedLanguages)
    .map(lang => LANGUAGE_BADGES[lang] || `<img src="https://img.shields.io/badge/${encodeURIComponent(lang)}-161b22?style=flat-square&logoColor=10b981" alt="${lang}" />`)
    .join(' ');

  // 4. Select Featured Projects ('featured' topic first, then defaults)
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
        const tag = meta.tag || (repo.language ? repo.language.toUpperCase() : 'PROJECT');
        const rawDesc = meta.desc || repo.description || 'Engineering solution & open-source project by Sadeep78.';
        const desc = escapeHtml(rawDesc);

        let badgesHtml = '';
        if (meta.badges && meta.badges.length > 0) {
          badgesHtml = meta.badges.join('\n        ');
        } else {
          const lang = repo.language
            ? `<img src="https://img.shields.io/badge/${encodeURIComponent(repo.language)}-161b22?style=flat-square&logoColor=10b981" alt="${repo.language}" />`
            : '';
          badgesHtml = lang;
        }
        const starBadge = `<img src="https://img.shields.io/github/stars/${USERNAME}/${repo.name}?style=flat-square&labelColor=161b22&color=f59e0b" alt="Stars" />`;

        featuredHtml += `    <td width="50%" valign="top">\n`;
        featuredHtml += `      <sub><b><code>${tag}</code></b></sub>\n`;
        featuredHtml += `      <h3><a href="${repo.html_url}">${title}</a></h3>\n`;
        featuredHtml += `      <p>${desc}</p>\n`;
        featuredHtml += `      <p>\n        ${badgesHtml}\n        ${starBadge}\n      </p>\n`;
        featuredHtml += `      <a href="${repo.html_url}"><b>Explore Repository ⟶</b></a>\n`;
        featuredHtml += `    </td>\n`;
      } else {
        featuredHtml += `    <td width="50%" valign="top"></td>\n`;
      }
    }
    featuredHtml += '  </tr>\n';
  }
  featuredHtml += '</table>\n';

  // 5. Select 6 Latest Active Repositories
  const sortedByPush = [...validRepos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
  const recentList = sortedByPush.slice(0, 6);

  let recentHtml = '\n| Repository | Summary | Stack | Stars | Updated |\n';
  recentHtml += '| :--- | :--- | :---: | :---: | :---: |\n';
  recentList.forEach(repo => {
    const name = escapeHtml(repo.name);
    const meta = PROJECT_METADATA[repo.name] || {};
    let rawDesc = meta.desc || repo.description || 'Open-source engineering project by Sadeep78.';
    if (rawDesc.length > 88) rawDesc = rawDesc.slice(0, 85) + '...';
    const desc = escapeMarkdownCell(rawDesc);
    const lang = repo.language
      ? `<img src="https://img.shields.io/badge/${encodeURIComponent(repo.language)}-161b22?style=flat-square&logoColor=10b981" alt="${repo.language}" />`
      : '`—`';
    const stars = `<img src="https://img.shields.io/github/stars/${USERNAME}/${repo.name}?style=flat-square&label=&labelColor=161b22&color=f59e0b" alt="Stars" />`;
    const updatedDate = new Date(repo.pushed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    recentHtml += `| **[${name}](${repo.html_url})** | ${desc} | ${lang} | ${stars} | \`${updatedDate}\` |\n`;
  });

  // 6. Update README.md
  if (!fs.existsSync(README_PATH)) {
    console.error(`README not found at: ${README_PATH}`);
    return;
  }

  let readme = fs.readFileSync(README_PATH, 'utf8');

  // Update Public Repos Count Badge (supports emerald and legacy blue)
  readme = readme.replace(/badge\/Repositories-\d+-([0-9a-fA-F]+|blue)/g, `badge/Repositories-${publicRepos}-10b981`);

  // Update Dynamic Languages Row
  const langStart = '<!-- DYNAMIC_LANGUAGES:START -->';
  const langEnd = '<!-- DYNAMIC_LANGUAGES:END -->';
  const langIdxStart = readme.indexOf(langStart);
  const langIdxEnd = readme.indexOf(langEnd);
  if (langIdxStart !== -1 && langIdxEnd !== -1) {
    readme = readme.slice(0, langIdxStart + langStart.length) + ' ' + languageBadgesHtml + ' ' + readme.slice(langIdxEnd);
  }

  // Update Featured Projects Section
  const featStart = '<!-- FEATURED_PROJECTS:START -->';
  const featEnd = '<!-- FEATURED_PROJECTS:END -->';
  const featIdxStart = readme.indexOf(featStart);
  const featIdxEnd = readme.indexOf(featEnd);
  if (featIdxStart !== -1 && featIdxEnd !== -1) {
    readme = readme.slice(0, featIdxStart + featStart.length) + featuredHtml + readme.slice(featIdxEnd);
  }

  // Update Recent Repos Section
  const recStart = '<!-- RECENT_REPOS:START -->';
  const recEnd = '<!-- RECENT_REPOS:END -->';
  const recIdxStart = readme.indexOf(recStart);
  const recIdxEnd = readme.indexOf(recEnd);
  if (recIdxStart !== -1 && recIdxEnd !== -1) {
    readme = readme.slice(0, recIdxStart + recStart.length) + recentHtml + readme.slice(recIdxEnd);
  }

  fs.writeFileSync(README_PATH, readme, 'utf8');
  console.log('Emerald Obsidian profile sync completed successfully!');
}

run().catch(err => {
  console.error('Fatal sync error:', err);
  process.exit(1);
});
