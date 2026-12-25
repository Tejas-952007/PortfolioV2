// ==========================================================================
// TEJAS // SYSTEMS LAB — Application Controller
// ==========================================================================

import {
  PERSONAL_INFO,
  FEATURED_PROJECTS,
  FLAGSHIP_PROJECTS,
  OTHER_PROJECTS,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  SKILLS_DATA,
  HACKATHONS_AND_AWARDS,
  CERTIFICATES_DATA,
  BUILD_LOG
} from './data.js?v=20261226';

import { ProjectConstellation } from './constellation.js';
import {
  renderIconImg,
  renderSymbolChip,
  renderCategoryGlyph,
  renderIssuerBadge
} from './icons.js?v=20261226';

class SystemsLabApp {
  constructor() {
    this.currentTheme = 'aurora-glass';
    this.activeProjectFilter = 'all';
    this.activeCertFilter = 'all';
    this.searchQuery = '';
    this.githubRepoMap = {};

    this.initTheme();
    this.renderAll();
    this.setupEventListeners();
    this.initAmbientCanvas();
    this.fetchGitHubStats();
  }

  // ------------------------------------------------------------------------
  // THEME MANAGEMENT (5 Themes)
  // ------------------------------------------------------------------------
  initTheme() {
    document.body.setAttribute('data-theme', this.currentTheme);
    this.updateThemeMenuUI();
  }

  setTheme(themeName) {
    this.currentTheme = themeName;
    document.body.setAttribute('data-theme', themeName);
    localStorage.setItem('tejas_theme', themeName);
    this.updateThemeMenuUI();

    const themeMenu = document.getElementById('theme-menu');
    if (themeMenu) themeMenu.classList.remove('show');
  }

  updateThemeMenuUI() {
    const currentLabel = document.getElementById('current-theme-label');
    const themeNames = {
      'aurora-glass': 'Aurora Glass',
      'cinematic-noir': 'Cinematic Noir',
      'cyber-terminal': 'Cyber Terminal',
      'swiss-editorial': 'Swiss Editorial',
      'cosmic-explorer': 'Cosmic Explorer'
    };
    if (currentLabel) {
      currentLabel.textContent = themeNames[this.currentTheme] || 'Theme';
    }

    document.querySelectorAll('.theme-option').forEach(btn => {
      if (btn.dataset.theme === this.currentTheme) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });
  }

  // ------------------------------------------------------------------------
  // VIEW MODE MANAGEMENT (Explore vs Recruiter)
  // ------------------------------------------------------------------------
  initMode() {
    this.setMode(this.currentMode, false);
  }

  setMode(mode, scroll = true) {
    this.currentMode = mode;
    localStorage.setItem('tejas_view_mode', mode);

    const exploreBtn = document.getElementById('mode-btn-explore');
    const recruiterBtn = document.getElementById('mode-btn-recruiter');

    if (mode === 'recruiter') {
      document.body.classList.add('recruiter-mode');
      if (recruiterBtn) recruiterBtn.classList.add('active');
      if (exploreBtn) exploreBtn.classList.remove('active');
      if (scroll) {
        const recruiterView = document.getElementById('recruiter-view');
        if (recruiterView) recruiterView.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      document.body.classList.remove('recruiter-mode');
      if (exploreBtn) exploreBtn.classList.add('active');
      if (recruiterBtn) recruiterBtn.classList.remove('active');
      if (scroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  // ------------------------------------------------------------------------
  // DYNAMIC RENDERING
  // ------------------------------------------------------------------------
  renderAll() {
    this.renderFeaturedProjects();
    this.renderProjectExplorer();
    this.renderEducation();
    this.renderSkills();
    this.renderHackathons();
    this.renderBuildLog();
  }

  renderProjectPreview(p) {
    if (p.previewType === 'image' && p.previewImage) {
      return `
        <div class="featured-preview">
          <img src="${p.previewImage}" alt="${p.title} Architecture &amp; UI" class="featured-preview-img" loading="lazy">
        </div>
      `;
    }

    const PREVIEWS = {
      vaultai: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>VaultAI // Air-Gapped Workbench</span><span class="ui-dot-ok">100% LOCAL</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box"><div class="ui-lbl">KNOWLEDGE BASE</div><div class="ui-row-item">SOP_Refinery_v4.pdf</div><div class="ui-row-item">ChromaDB · 1,420 chunks</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">AGENTS &amp; SANDBOX</div><div class="ui-bar-fill" style="width:88%"></div><div class="ui-meta">Ollama · Qwen · LangGraph</div></div>
          </div>
        </div>`,
      bhasha2code: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>Bhasha2Code IDE</span><span class="ui-dot-blue">MR / HI / EN</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box"><div class="ui-lbl">PROMPT (MARATHI)</div><div class="ui-code">"डेटा sort करण्यासाठी Python function लिहा"</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">QWEN2.5-CODER OUTPUT</div><div class="ui-code">def sort_records(rows):<br>&nbsp;&nbsp;return sorted(rows)</div></div>
          </div>
        </div>`,
      steelsight: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>SteelSight // ResNet18 + Grad-CAM</span><span class="ui-dot-amber">6 DEFECTS</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box ui-heatmap"><div class="ui-heat-blob"></div><div class="ui-lbl">GRAD-CAM LOCALIZATION</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">INSPECTION LEDGER</div><div class="ui-row-item">PatchCore Anomaly: 0.91</div><div class="ui-row-item">PDF Report Ready</div></div>
          </div>
        </div>`,
      docledger: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>DocLedger // RapidOCR + ONNX</span><span class="ui-dot-ok">CONFIDENCE 96%</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box"><div class="ui-lbl">SOURCE SCAN</div><div class="ui-row-item">Admission_Form.pdf</div><div class="ui-row-item">PyMuPDF · OpenCV</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">EXTRACTED FIELDS</div><div class="ui-row-item">Name: Verified (0.98)</div><div class="ui-row-item">Audit Trail Logged</div></div>
          </div>
        </div>`,
      vyaparsaathi: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>VyaparSaathi AI // FSSAI Guide</span><span class="ui-dot-amber">VOICE Q&amp;A</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box"><div class="ui-lbl">ELIGIBILITY TIER</div><div class="ui-row-item">State License · MSME</div><div class="ui-row-item">SHA-256 Verified KB</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">DOCUMENT CHECKLIST</div><div class="ui-row-item">FoSCoS Draft Ready</div><div class="ui-row-item">Mitra Escalation</div></div>
          </div>
        </div>`,
      briefready: `
        <div class="ui-mock ui-mock--dark">
          <div class="ui-mock-bar"><span>BriefReady // Scope Intelligence</span><span class="ui-dot-blue">QUALITY 88/100</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box"><div class="ui-lbl">CLIENT REQUIREMENTS</div><div class="ui-row-item">Classified · Evidence-Backed</div><div class="ui-row-item">Zod + Gemini API</div></div>
            <div class="ui-mock-box"><div class="ui-lbl">DELIVERABLES</div><div class="ui-row-item">Checklist + Clarifications</div><div class="ui-row-item">PDF / DOCX / MD</div></div>
          </div>
        </div>`,
      kavachpay: `
        <div class="ui-mock ui-mock--dark" style="background: radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.14), transparent 60%), #090d14;">
          <div class="ui-mock-bar"><span>KAVACHPAY // UPI FRAUD SHIELD</span><span style="color:#ef4444; font-weight:700;">FRAUD BLOCKED</span></div>
          <div class="ui-mock-cols">
            <div class="ui-mock-box" style="border-color: rgba(239, 68, 68, 0.35);">
              <div class="ui-lbl">REAL-TIME QR &amp; HANDLE SCAN</div>
              <div class="ui-row-item" style="color:#fca5a5;">⚠ Spoofed Handle Flagged</div>
              <div class="ui-row-item">On-Device TFLite · CameraX</div>
            </div>
            <div class="ui-mock-box" style="border-color: rgba(52, 211, 153, 0.3);">
              <div class="ui-lbl">REGIONAL VOICE ALERT</div>
              <div class="ui-row-item" style="color:#6ee7b7;">🔊 Marathi / Hindi Alert</div>
              <div class="ui-row-item">Pre-Transaction Shield ✓</div>
            </div>
          </div>
        </div>`
    };

    return `<div class="featured-preview">${PREVIEWS[p.previewType] || ''}</div>`;
  }

  renderFeaturedProjects() {
    const container = document.getElementById('featured-projects-grid');
    if (!container) return;

    container.innerHTML = FEATURED_PROJECTS.map(p => {
      const repoInfo = this.githubRepoMap[p.repoName?.toLowerCase()];
      const starsBadge = repoInfo && repoInfo.stargazers_count > 0 ? `<span class="featured-cat">★ ${repoInfo.stargazers_count}</span>` : '';
      return `
      <article class="featured-card featured-card--clickable" id="project-${p.id}" data-project-id="${p.id}">
        ${this.renderProjectPreview(p)}
        <div class="featured-body">
          <div class="featured-meta">
            <span class="featured-num">${p.num}</span>
            <span class="featured-badge">${p.badge}</span>
            <span class="featured-cat">${p.category}</span>
            ${starsBadge}
          </div>

          <h3 class="featured-title">${p.title}</h3>
          <p class="featured-tagline">${p.tagline}</p>

          <div class="featured-details">
            <p><strong>Problem:</strong> ${p.problem}</p>
            <p><strong>Built:</strong> ${p.built}</p>
          </div>

          <div class="tech-tag-row">
            ${p.primaryStack.slice(0, 5).map(t => renderSymbolChip(t)).join('')}
            ${p.primaryStack.length > 5 ? `<span class="tech-tag">+${p.primaryStack.length - 5}</span>` : ''}
          </div>

          <div class="featured-actions">
            <button type="button" class="btn btn-primary btn-sm view-case-study-btn" data-project-id="${p.id}">
              <span>Case Study</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              <span>GitHub</span>
            </a>
            ${p.demoUrl ? `
              <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                <span>${p.demoLabel || 'Demo'}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
            ` : ''}
          </div>
        </div>
      </article>
    `;
    }).join('');

    this.bindCaseStudyTriggers();
  }

  renderProjectExplorer() {
    const grid = document.getElementById('project-explorer-grid');
    if (!grid) return;

    const filtered = OTHER_PROJECTS.filter(p => {
      let matchesCat = true;
      const cat = p.category.toLowerCase();
      if (this.activeProjectFilter === 'ai-agents') matchesCat = cat.includes('agent');
      else if (this.activeProjectFilter === 'data-ml') matchesCat = cat.includes('data') || cat.includes('learning');
      else if (this.activeProjectFilter === 'audio-docs') matchesCat = cat.includes('audio');
      else if (this.activeProjectFilter === 'web') matchesCat = cat.includes('web');

      let matchesSearch = true;
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        const fullText = (p.title + ' ' + p.problem + ' ' + p.built + ' ' + (p.stack || []).join(' ')).toLowerCase();
        matchesSearch = fullText.includes(q);
      }

      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted); background: var(--surface-card); border-radius: var(--radius-md); border: 1px dashed var(--border-subtle);">
          <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No projects match your query.</p>
          <button class="btn btn-outline btn-sm" id="reset-filter-btn">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.activeProjectFilter = 'all';
          this.searchQuery = '';
          const searchInput = document.getElementById('project-search-input');
          if (searchInput) searchInput.value = '';
          document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
          this.renderProjectExplorer();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const stack = p.stack || [];
      return `
      <article class="project-card">
        <div>
          <div class="project-card-header">
            <div class="project-card-category">${p.num} · ${p.category}</div>
            <h4 class="project-card-title">${p.title}</h4>
          </div>
          <p class="project-card-desc">${p.problem}</p>
          <div class="tech-tag-row" style="margin-bottom: 1rem;">
            ${stack.slice(0, 4).map(s => renderSymbolChip(s)).join('')}
            ${stack.length > 4 ? `<span class="tech-tag">+${stack.length - 4}</span>` : ''}
          </div>
        </div>

        <div class="project-card-footer">
          <div class="card-links">
            ${p.githubUrl ? `
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="social-link" title="Source Code">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                <span>GitHub</span>
              </a>
            ` : ''}
            ${p.liveDemoUrl ? `
              <a href="${p.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="social-link" style="color: var(--accent-secondary);" title="Live Demo / Walkthrough">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                <span>Live / Demo</span>
              </a>
            ` : ''}
          </div>
          <button type="button" class="btn btn-outline btn-sm view-case-study-btn" data-project-id="${p.id}" style="padding: 0.28rem 0.65rem; font-size: 0.76rem;">
            Case Study
          </button>
        </div>
      </article>
    `;
    }).join('');

    this.bindCaseStudyTriggers();
  }

  renderEducation() {
    const container = document.getElementById('education-container');
    if (!container) return;

    const [be, ...schooling] = EDUCATION_DATA;
    const courseworkList = Array.isArray(be.coursework)
      ? be.coursework
      : (be.coursework || '').split(',').map(s => s.trim()).filter(Boolean);

    container.innerHTML = `
      <article class="edu-clean-card">
        <div class="edu-clean-header">
          <div>
            <div class="edu-affil-tag">${be.affiliation}</div>
            <h3 class="edu-main-title">${be.degree}</h3>
            <p class="edu-main-inst">${be.institution}</p>
          </div>
          <div class="edu-year-badge">2024 – 2028 · T.E. Sem 6 Ongoing</div>
        </div>

        <div class="edu-clean-sems">
          ${be.semesters.map(s => `
            <div class="edu-clean-sem-row">
              <span class="edu-clean-sem-label">${s.sem}</span>
              <span class="edu-clean-sem-val ${s.status === 'Ongoing' ? 'is-live' : s.status === 'Awaited' ? 'is-wait' : ''}">
                ${s.status === 'Completed' ? `SGPA ${s.sgpa}` : s.sgpa}
              </span>
            </div>
          `).join('')}
        </div>

        <div class="edu-coursework-pills">
          ${courseworkList.map(c => `<span class="tech-tag">${c}</span>`).join('')}
        </div>
      </article>

      <div class="edu-school-row">
        ${schooling.map(s => {
          const match = s.score.match(/^([\d.]+%)\s*\((\d+)\s*\/\s*(\d+)\)$/);
          const scoreHtml = match
            ? `<span>${match[1]}</span><span class="edu-frac" aria-label="${match[2]} out of ${match[3]}"><span class="edu-frac-num">${match[2]}</span><span class="edu-frac-den">${match[3]}</span></span>`
            : s.score;
          return `
          <article class="edu-school-item">
            <div class="edu-school-meta">
              <span class="edu-affil-tag">${s.affiliation}</span>
              <span class="edu-school-date">${s.period}</span>
            </div>
            <div class="edu-school-body">
              <div>
                <h4 class="edu-school-name">${s.degree}</h4>
                <div class="edu-school-inst">${s.institution}</div>
              </div>
              <div class="edu-school-score">${scoreHtml}</div>
            </div>
          </article>
        `;
        }).join('')}
      </div>
    `;
  }

  renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = Object.entries(SKILLS_DATA).map(([category, items]) => `
      <div class="skill-category-card">
        <h4 class="skill-category-title">
          ${renderCategoryGlyph(category)}
          <span>${category}</span>
        </h4>
        <div class="skill-tags-flex">
          ${items.map(skill => {
            const icon = renderIconImg(skill, 'ic-16');
            return `<span class="skill-pill">${icon}<span>${skill}</span></span>`;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  renderHackathons() {
    const container = document.getElementById('hackathons-container');
    if (!container) return;

    container.innerHTML = HACKATHONS_AND_AWARDS.map(h => `
      <div class="skill-category-card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem;">
            <span class="grade-badge" style="background: var(--badge-bg); color: var(--badge-text);">${h.badge}</span>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">${h.date}</span>
          </div>
          <h4 style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.25rem;">${h.title}</h4>
          <div style="font-size: 0.82rem; font-family: var(--font-mono); color: var(--accent-primary); margin-bottom: 0.75rem;">${h.organizer}</div>
          <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;">${h.summary}</p>
        </div>
      </div>
    `).join('');
  }

  renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    if (!grid) return;

    const filtered = CERTIFICATES_DATA.filter(c => {
      if (this.activeCertFilter === 'all') return true;
      if (this.activeCertFilter === 'hackathons') return c.category.includes('Hackathon');
      if (this.activeCertFilter === 'internships') return c.category.includes('Internship');
      if (this.activeCertFilter === 'ml-data') return c.category.includes('ML') || c.category.includes('Data');
      if (this.activeCertFilter === 'genai') return c.category.includes('GenAI') || c.category.includes('Cloud');
      return true;
    });

    grid.innerHTML = filtered.map(c => `
      <article class="cert-card" data-cert-img="${c.image}" data-cert-title="${c.title}" data-cert-issuer="${c.issuer}">
        <div class="cert-thumbnail-wrap">
          <img src="${c.image}" alt="${c.title}" class="cert-thumbnail" loading="lazy">
        </div>
        <div class="cert-info">
          <div>
            <div class="cert-issuer-row">
              ${renderIssuerBadge(c.issuerKey, c.issuer)}
              <div class="cert-issuer">${c.issuer}</div>
            </div>
            <h4 class="cert-title">${c.title}</h4>
            ${c.skillsUsed && c.skillsUsed.length ? `
              <div class="cert-skills-row" aria-label="Skills and tools covered">
                ${c.skillsUsed.map(s => renderSymbolChip(s)).join('')}
              </div>
            ` : ''}
          </div>
          <div class="cert-footer">
            <span>${c.date}</span>
            <span style="color: var(--accent-primary); font-weight: 500;">Preview</span>
          </div>
        </div>
      </article>
    `).join('');

    this.bindCertificateLightbox();
  }

  renderBuildLog() {
    const container = document.getElementById('build-log-container');
    if (!container) return;

    container.innerHTML = BUILD_LOG.map(entry => `
      <div class="log-entry">
        <div class="log-date">${entry.date} · <span style="color: var(--accent-primary);">${entry.tag}</span></div>
        <h4 class="log-title">${entry.title}</h4>
        <p class="log-summary">${entry.summary}</p>
        ${entry.link ? `
          <div style="margin-top: 0.5rem;">
            <a href="${entry.link}" target="_blank" rel="noopener noreferrer" class="social-link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              <span>View Source / Deployment</span>
            </a>
          </div>
        ` : ''}
      </div>
    `).join('');
  }

  renderRecruiterView() {
    const container = document.getElementById('recruiter-view-content');
    if (!container) return;

    container.innerHTML = `
      <div class="recruiter-card">
        <div class="recruiter-header">
          <div class="recruiter-profile-summary">
            <h2>${PERSONAL_INFO.name}</h2>
            <div class="recruiter-target-role">AI & Data Science Engineering Candidate · SPPU / NMIET Pune</div>
            <p style="color: var(--text-secondary); max-width: 60ch; line-height: 1.55;">
              Undergraduate engineer specializing in machine learning, privacy-preserving database systems, and sovereign agentic architectures. Winner of Codeutsava X.0 at NIT Raipur and Smart India Hackathon qualifier.
            </p>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem; min-width: 200px;">
            <a href="${PERSONAL_INFO.resumePdf}" download class="btn btn-primary" style="width: 100%;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              <span>Download Résumé (PDF)</span>
            </a>
            <a href="${PERSONAL_INFO.resumeHtml}" target="_blank" class="btn btn-outline" style="width: 100%;">
              <span>View Web Résumé</span>
            </a>
            <a href="#contact" class="btn btn-outline" style="width: 100%; border-color: var(--accent-primary);" onclick="window.app.setMode('explore', false);">
              <span>Direct Contact</span>
            </a>
          </div>
        </div>

        <div class="recruiter-quick-stats">
          <div class="quick-stat-box">
            <div class="quick-stat-label">Academic Record</div>
            <div class="quick-stat-val">B.E. AI&DS (2024–28)</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">Sem 1–4 SGPA: 8.68, 8.59, 7.91, 8.14</div>
          </div>
          <div class="quick-stat-box">
            <div class="quick-stat-label">National Distinction</div>
            <div class="quick-stat-val">1st Place — NIT Raipur</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">Codeutsava X.0 Problem Winner</div>
          </div>
          <div class="quick-stat-box">
            <div class="quick-stat-label">Hackathons</div>
            <div class="quick-stat-val">SIH 2026 Qualifier</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">Team Fearless (VaultAI)</div>
          </div>
          <div class="quick-stat-box">
            <div class="quick-stat-label">Verified Certifications</div>
            <div class="quick-stat-val">17+ Credentials</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">EduSkills, Google, IBM, L&T, Microsoft</div>
          </div>
        </div>

        <h3 style="font-family: var(--font-display); font-size: 1.4rem; margin-bottom: 1rem; color: var(--text-primary);">
          Three Flagship Engineering Projects
        </h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; margin-bottom: 2rem;">
          ${FLAGSHIP_PROJECTS.map(f => `
            <div style="background: var(--surface-raised); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
              <span class="flagship-badge" style="font-size: 0.72rem; margin-bottom: 0.5rem;">${f.badge}</span>
              <h4 style="font-size: 1.15rem; color: var(--text-primary); margin: 0.35rem 0;">${f.title}</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 1rem;">${f.overview}</p>
              <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <button class="btn btn-outline btn-sm view-case-study-btn" data-project-id="${f.id}" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;">
                  Detailed Case Study
                </button>
                ${f.githubUrl ? `
                  <a href="${f.githubUrl}" target="_blank" rel="noopener noreferrer" class="social-link" style="font-size: 0.78rem;">
                    GitHub Repo →
                  </a>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <h3 style="font-family: var(--font-display); font-size: 1.4rem; margin-bottom: 1rem; color: var(--text-primary);">
          Core Competencies Matrix
        </h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
          ${[
            "Python", "C++", "PostgreSQL", "Machine Learning", "LangChain & LangGraph",
            "Retrieval Augmented Generation (RAG)", "Scikit-Learn", "FastAPI & Flask",
            "Deep Learning", "Discrete RL / Q-Learning", "Data Preprocessing", "Git / GitHub"
          ].map(s => `<span class="skill-pill">${s}</span>`).join('')}
        </div>
      </div>
    `;

    this.bindCaseStudyTriggers();
  }

  // ------------------------------------------------------------------------
  // EVENT LISTENERS & MODALS
  // ------------------------------------------------------------------------
  setupEventListeners() {
    // Mode Switcher Buttons
    const exploreBtn = document.getElementById('mode-btn-explore');
    const recruiterBtn = document.getElementById('mode-btn-recruiter');
    if (exploreBtn) exploreBtn.addEventListener('click', () => this.setMode('explore'));
    if (recruiterBtn) recruiterBtn.addEventListener('click', () => this.setMode('recruiter'));

    // Theme Selector Dropdown Toggle
    const themeBtn = document.getElementById('theme-dropdown-btn');
    const themeMenu = document.getElementById('theme-menu');
    if (themeBtn && themeMenu) {
      themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeMenu.classList.toggle('show');
      });
      document.addEventListener('click', (e) => {
        if (!themeMenu.contains(e.target) && !themeBtn.contains(e.target)) {
          themeMenu.classList.remove('show');
        }
      });
    }

    // Theme Option Selection
    document.querySelectorAll('.theme-option').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const theme = btn.dataset.theme;
        if (theme) {
          this.setTheme(theme);
          if (themeMenu) themeMenu.classList.remove('show');
        }
      });
    });

    // Mobile Hamburger
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
      });
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('open'));
      });
    }

    // Project Explorer Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeProjectFilter = btn.dataset.filter || 'all';
        this.renderProjectExplorer();
      });
    });

    // Project Search Input (Debounced)
    const searchInput = document.getElementById('project-search-input');
    if (searchInput) {
      let debounceTimer = null;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          this.searchQuery = e.target.value.trim();
          this.renderProjectExplorer();
        }, 180);
      });
    }

    // Certificate Category Filters
    document.querySelectorAll('.cert-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cert-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCertFilter = btn.dataset.certFilter || 'all';
        this.renderCertificates();
      });
    });

    // Case Study Dialog Close
    const caseDialog = document.getElementById('case-study-dialog');
    const closeCaseBtn = document.getElementById('close-case-study-btn');
    if (caseDialog && closeCaseBtn) {
      closeCaseBtn.addEventListener('click', () => caseDialog.close());
      caseDialog.addEventListener('click', (e) => {
        if (e.target === caseDialog) caseDialog.close();
      });
    }

    // Lightbox Dialog Close
    const lightboxDialog = document.getElementById('lightbox-dialog');
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');
    if (lightboxDialog && closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', () => lightboxDialog.close());
      lightboxDialog.addEventListener('click', (e) => {
        if (e.target === lightboxDialog) lightboxDialog.close();
      });
    }

    // Slider arrow controls
    const bindSlider = (prevId, nextId, containerId) => {
      const container = document.getElementById(containerId);
      const prev = document.getElementById(prevId);
      const next = document.getElementById(nextId);
      if (!container || !prev || !next) return;
      const step = () => Math.max(320, container.clientWidth * 0.82);
      prev.addEventListener('click', () => container.scrollBy({ left: -step(), behavior: 'smooth' }));
      next.addEventListener('click', () => container.scrollBy({ left: step(), behavior: 'smooth' }));
    };
    bindSlider('featured-prev-btn', 'featured-next-btn', 'featured-projects-grid');
    bindSlider('catalog-prev-btn', 'catalog-next-btn', 'project-explorer-grid');

    // Command Palette
    this.setupCommandPalette();

    // Contact Form
    this.setupContactForm();

    // Scroll Spy for Nav links
    window.addEventListener('scroll', () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;
      sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { passive: true });
  }

  // ------------------------------------------------------------------------
  // CASE STUDY DRAWER
  // ------------------------------------------------------------------------
  bindCaseStudyTriggers() {
    document.querySelectorAll('.view-case-study-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCaseStudy(btn.dataset.projectId);
      });
    });

    document.querySelectorAll('.featured-card--clickable .featured-preview').forEach(preview => {
      preview.style.cursor = 'pointer';
      preview.addEventListener('click', () => {
        const card = preview.closest('.featured-card');
        if (card?.dataset.projectId) this.openCaseStudy(card.dataset.projectId);
      });
    });
  }

  openCaseStudy(projectId) {
    const project = FEATURED_PROJECTS.find(p => p.id === projectId) || OTHER_PROJECTS.find(p => p.id === projectId);
    const dialog = document.getElementById('case-study-dialog');
    const content = document.getElementById('case-study-modal-content');
    if (!project || !dialog || !content) return;

    const stack = project.primaryStack || project.stack || [];
    const demoUrl = project.demoUrl || project.liveDemoUrl || '';
    const demoLabel = project.demoLabel || (demoUrl ? 'Live Demo' : '');
    const overview = project.overview || project.built;
    const solution = project.built;
    const archLayers = project.architectureLayers || [
      { layer: 'Core Stack', detail: stack.join(', ') },
      { layer: 'Execution & Delivery', detail: project.runs || 'Local setup documented in repository.' }
    ];
    const keyFeatures = project.keyFeatures || [project.built];
    const challenges = project.challenges || project.runs || 'Engineered for reliable execution and clean data boundaries.';
    const repoInfo = project.repoName ? this.githubRepoMap[project.repoName.toLowerCase()] : null;

    content.innerHTML = `
      <div class="case-study-hero-badge">${project.badge || project.category}${repoInfo ? ` · ★ ${repoInfo.stargazers_count} · ${repoInfo.language || 'Code'}` : ''}</div>
      <h3 class="case-study-title" id="case-study-title">${project.title}</h3>
      <p class="case-study-tagline">${project.tagline || project.category}</p>

      <div class="case-study-block">
        <h4>01 · Overview</h4>
        <p>${overview}</p>
      </div>

      <div class="case-study-block">
        <h4>02 · Problem &amp; Why It Matters</h4>
        <p>${project.problem}</p>
        ${project.whyItMatters ? `<p style="margin-top: 0.6rem; color: var(--text-primary);">${project.whyItMatters}</p>` : ''}
      </div>

      <div class="case-study-block">
        <h4>03 · Solution &amp; Implementation</h4>
        <p>${solution}</p>
      </div>

      <div class="case-study-block">
        <h4>04 · System Architecture</h4>
        <div class="flagship-architecture-flow">
          ${archLayers.map(a => `
            <div class="arch-flow-node">
              <div class="arch-node-title">${a.layer}</div>
              <div class="arch-node-desc">${a.detail}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="case-study-block">
        <h4>05 · Key Features</h4>
        <ul style="padding-left: 1.25rem; color: var(--text-secondary); line-height: 1.7;">
          ${keyFeatures.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>

      <div class="case-study-block">
        <h4>06 · Tech Stack</h4>
        <div class="tech-tag-row">
          ${stack.map(s => renderSymbolChip(s)).join('')}
        </div>
      </div>

      ${(project.previewImage || project.extraScreenshot) ? `
        <div class="case-study-block">
          <h4>07 · Screenshots &amp; Visuals</h4>
          ${project.previewImage ? `<img src="${project.previewImage}" alt="${project.title} Preview" class="case-study-arch-img" style="margin-bottom: 1rem;">` : ''}
          ${project.extraScreenshot ? `<img src="${project.extraScreenshot}" alt="${project.title} Architecture" class="case-study-arch-img">` : ''}
        </div>
      ` : ''}

      <div class="case-study-block">
        <h4>08 · Engineering Challenges, Verification &amp; Learnings</h4>
        <p>${challenges}</p>
        ${project.evaluation ? `<p style="margin-top: 0.6rem;"><strong>Verification:</strong> ${project.evaluation}</p>` : ''}
        ${project.lessonsLearned ? `<p style="margin-top: 0.6rem;"><strong>Key Learning:</strong> ${project.lessonsLearned}</p>` : ''}
        ${project.runs ? `<p style="margin-top: 0.6rem; font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">${project.runs}</p>` : ''}
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle);">
        ${project.githubUrl ? `
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <span>GitHub Repository</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        ` : ''}
        ${demoUrl ? `
          <a href="${demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <span>${demoLabel}</span>
          </a>
        ` : `<span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">Demo screenshots &amp; runbook available in repository</span>`}
      </div>
    `;

    dialog.showModal();
  }

  // ------------------------------------------------------------------------
  // CERTIFICATE LIGHTBOX
  // ------------------------------------------------------------------------
  bindCertificateLightbox() {
    document.querySelectorAll('.cert-card').forEach(card => {
      card.addEventListener('click', () => {
        const img = card.dataset.certImg;
        const title = card.dataset.certTitle;
        const issuer = card.dataset.certIssuer;

        const dialog = document.getElementById('lightbox-dialog');
        const imgEl = document.getElementById('lightbox-img');
        const captionEl = document.getElementById('lightbox-caption');

        if (dialog && imgEl && captionEl) {
          imgEl.src = img;
          imgEl.alt = title;
          captionEl.textContent = `${title} — Issued by ${issuer}`;
          dialog.showModal();
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // COMMAND PALETTE (Ctrl+K / Cmd+K)
  // ------------------------------------------------------------------------
  setupCommandPalette() {
    const cmdDialog = document.getElementById('command-palette-dialog');
    const cmdInput = document.getElementById('cmd-input');
    const cmdList = document.getElementById('cmd-list');
    const openBtns = document.querySelectorAll('.open-cmd-palette-btn');

    const commands = [
      { name: "View QueryGuard AI Case Study", action: () => this.openCaseStudy('queryguard-ai') },
      { name: "View VaultAI Case Study", action: () => this.openCaseStudy('vaultai') },
      { name: "View CivicResolve AI Case Study", action: () => this.openCaseStudy('civicresolve-ai') },
      { name: "Switch View Mode: Recruiter Mode", action: () => this.setMode('recruiter') },
      { name: "Switch View Mode: Explore Mode", action: () => this.setMode('explore') },
      { name: "Switch Theme: Aurora Glass", action: () => this.setTheme('aurora-glass') },
      { name: "Switch Theme: Cinematic Noir", action: () => this.setTheme('cinematic-noir') },
      { name: "Switch Theme: Cyber Terminal", action: () => this.setTheme('cyber-terminal') },
      { name: "Switch Theme: Swiss Editorial", action: () => this.setTheme('swiss-editorial') },
      { name: "Switch Theme: Cosmic Explorer", action: () => this.setTheme('cosmic-explorer') },
      { name: "Download Résumé (PDF)", action: () => { window.location.href = PERSONAL_INFO.resumePdf; } },
      { name: "Open GitHub Profile", action: () => window.open(PERSONAL_INFO.github, '_blank') },
      { name: "Open LinkedIn Profile", action: () => window.open(PERSONAL_INFO.linkedin, '_blank') },
      { name: "Open LeetCode Profile", action: () => window.open(PERSONAL_INFO.leetcode, '_blank') },
      { name: "Jump to Projects Explorer", action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { name: "Jump to Education & Grades Table", action: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }) },
      { name: "Jump to Contact Form", action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
    ];

    const renderCmds = (filter = '') => {
      if (!cmdList) return;
      const filtered = commands.filter(c => c.name.toLowerCase().includes(filter.toLowerCase()));
      cmdList.innerHTML = filtered.map((c, i) => `
        <li class="cmd-item ${i === 0 ? 'selected' : ''}" data-idx="${i}">
          <span>${c.name}</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted);">↵ Select</span>
        </li>
      `).join('');

      document.querySelectorAll('.cmd-item').forEach((item, idx) => {
        item.addEventListener('click', () => {
          filtered[idx]?.action();
          cmdDialog?.close();
        });
      });
    };

    const openPalette = () => {
      if (cmdDialog) {
        cmdDialog.showModal();
        if (cmdInput) {
          cmdInput.value = '';
          cmdInput.focus();
        }
        renderCmds();
      }
    };

    openBtns.forEach(b => b.addEventListener('click', openPalette));

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openPalette();
      }
    });

    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => {
        renderCmds(e.target.value);
      });
    }

    if (cmdDialog) {
      cmdDialog.addEventListener('click', (e) => {
        if (e.target === cmdDialog) cmdDialog.close();
      });
    }
  }

  // ------------------------------------------------------------------------
  // CONSTELLATION GRAPH INIT
  // ------------------------------------------------------------------------
  initConstellation() {
    const canvas = document.getElementById('constellation-canvas');
    if (canvas) {
      this.constellationInstance = new ProjectConstellation(canvas, (projectId) => {
        this.openCaseStudy(projectId);
      });
    }
  }

  // ------------------------------------------------------------------------
  // CONTACT FORM HANDLER
  // ------------------------------------------------------------------------
  setupContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('contact-status-box');
    const submitBtn = document.getElementById('contact-submit-btn');

    if (!form || !statusBox || !submitBtn) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Anti-spam honeypot
      const honeypot = document.getElementById('contact-hp');
      if (honeypot && honeypot.value) {
        statusBox.textContent = "Submission rejected.";
        statusBox.className = "contact-status-box show error";
        return;
      }

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject')?.value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        statusBox.textContent = "Please fill in all required fields.";
        statusBox.className = "contact-status-box show error";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Transmitting message...</span>`;
      statusBox.className = "contact-status-box show";
      statusBox.style.color = "var(--text-secondary)";
      statusBox.textContent = "Routing transmission through secure mail service...";

      try {
        // Attempt local backend first if server is running on localhost, else formsubmit.co
        const isLocalServer = window.location.port === '3000' || window.location.hostname === 'localhost';
        const targetUrl = isLocalServer
          ? '/api/contact'
          : `https://formsubmit.co/ajax/${encodeURIComponent(PERSONAL_INFO.email)}`;

        const res = await fetch(targetUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });

        const data = await res.json();
        if (res.ok && (data.success || data.ok || data.message)) {
          statusBox.textContent = "✓ Message sent successfully! I will reply to your email shortly.";
          statusBox.className = "contact-status-box show success";
          form.reset();
        } else {
          throw new Error(data.error || "Delivery error");
        }
      } catch (err) {
        statusBox.innerHTML = `
          Could not reach automated delivery service. 
          Please write directly to <a href="mailto:${PERSONAL_INFO.email}" style="color: inherit; text-decoration: underline;">${PERSONAL_INFO.email}</a>.
        `;
        statusBox.className = "contact-status-box show error";
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Send Message</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        `;
      }
    });
  }

  // ------------------------------------------------------------------------
  // BLACKBOARD SKETCH CANVAS — Data Analysis, ML, GenAI & Agentic AI
  // Structured, non-overlapping chalk/blueprint sketches on dark slate
  // ------------------------------------------------------------------------
  initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let t = 240;

    // Deterministic hand-drawn chalk stroke
    const sketchLine = (x1, y1, x2, y2, prog = 1, seed = 1) => {
      if (prog <= 0) return;
      const p = Math.min(1, prog);
      const ex = x1 + (x2 - x1) * p;
      const ey = y1 + (y2 - y1) * p;
      const mx = (x1 + ex) * 0.5 + Math.sin(seed * 7.3) * 1.4;
      const my = (y1 + ey) * 0.5 + Math.cos(seed * 5.1) * 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();
    };

    const sketchRect = (x, y, w, h, prog = 1, seed = 1) => {
      const p = Math.min(1, prog);
      sketchLine(x, y, x + w, y, p * 4, seed);
      sketchLine(x + w, y, x + w, y + h, (p - 0.25) * 4, seed + 1);
      sketchLine(x + w, y + h, x, y + h, (p - 0.5) * 4, seed + 2);
      sketchLine(x, y + h, x, y, (p - 0.75) * 4, seed + 3);
    };

    const sketchArrow = (x1, y1, x2, y2, prog = 1, seed = 1) => {
      if (prog <= 0) return;
      sketchLine(x1, y1, x2, y2, prog, seed);
      if (prog > 0.85) {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const head = 7;
        sketchLine(x2, y2, x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45), 1, seed + 4);
        sketchLine(x2, y2, x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45), 1, seed + 5);
      }
    };

    const EQUATIONS = [
      'Attention(Q,K,V) = softmax(QKᵀ / √dₖ)V',
      'Q(s,a) ← Q(s,a) + α[r + γ max Q(s′,a′) - Q(s,a)]',
      '∇θ J(θ) = -1/n ∑ (yᵢ - ŷᵢ) xᵢ',
      'P(A|B) = P(B|A)·P(A) / P(B)',
      'cos(q, d) = (q · d) / (‖q‖ ‖d‖)',
      'R² = 1 - SS_res / SS_tot'
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    window.addEventListener('resize', resize, { passive: true });
    resize();

    // Draw Zone 1: Data Analysis (Bell Curve + Correlation Heatmap)
    const drawDataSketch = (x, y, scale, prog, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const chalk = `rgba(226, 232, 240, ${alpha})`;
      const cyan = `rgba(56, 189, 248, ${alpha * 1.15})`;
      const amber = `rgba(251, 191, 36, ${alpha})`;

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.lineWidth = 1.35;
      ctx.fillStyle = chalk;
      ctx.fillText('01 · DATA ANALYSIS & EDA', 0, 0);

      // Axes + Bell Curve
      ctx.strokeStyle = chalk;
      sketchLine(0, 18, 0, 88, prog * 2, 1);
      sketchLine(0, 88, 150, 88, prog * 2, 2);

      ctx.strokeStyle = cyan;
      ctx.beginPath();
      const maxDx = 136 * Math.min(1, prog * 1.3);
      for (let dx = 0; dx <= maxDx; dx += 3) {
        const z = (dx - 68) / 22;
        const py = 86 - Math.exp(-0.5 * z * z) * 56;
        if (dx === 0) ctx.moveTo(6 + dx, py);
        else ctx.lineTo(6 + dx, py);
      }
      ctx.stroke();

      // 3x3 Correlation Heatmap next to Bell Curve
      if (prog > 0.35) {
        const hx = 172;
        const hy = 24;
        const cell = 19;
        const opacities = [0.95, 0.35, 0.15, 0.35, 0.95, 0.6, 0.15, 0.6, 0.95];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const v = opacities[r * 3 + c];
            ctx.fillStyle = `rgba(56, 189, 248, ${alpha * v * 0.85})`;
            ctx.fillRect(hx + c * cell, hy + r * cell, cell - 2, cell - 2);
          }
        }
        ctx.fillStyle = amber;
        ctx.fillText('μ ± 2σ  |  R² = 0.94', 0, 106);
      }
      ctx.restore();
    };

    // Draw Zone 2: Agentic AI (ReAct Loop + Memory + Tools)
    const drawAgenticSketch = (x, y, scale, prog, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const chalk = `rgba(226, 232, 240, ${alpha})`;
      const cyan = `rgba(56, 189, 248, ${alpha * 1.15})`;
      const amber = `rgba(251, 191, 36, ${alpha})`;

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.lineWidth = 1.35;
      ctx.fillStyle = chalk;
      ctx.fillText('02 · AGENTIC AI (ReAct + TOOLS)', 0, 0);

      ctx.strokeStyle = cyan;
      sketchRect(0, 18, 66, 34, prog * 2, 10);
      sketchRect(90, 18, 76, 34, (prog - 0.15) * 2, 14);
      sketchRect(190, 18, 70, 34, (prog - 0.3) * 2, 18);

      ctx.strokeStyle = chalk;
      sketchArrow(66, 35, 90, 35, (prog - 0.25) * 3, 21);
      sketchArrow(166, 35, 190, 35, (prog - 0.4) * 3, 23);

      if (prog > 0.45) {
        ctx.strokeStyle = amber;
        ctx.beginPath();
        const arcP = Math.min(1, (prog - 0.45) * 2);
        ctx.ellipse(130, 52, 66, 24, 0, 0, Math.PI * arcP);
        ctx.stroke();

        ctx.fillStyle = cyan;
        ctx.fillText('State', 15, 39);
        ctx.fillText('Planner', 103, 39);
        ctx.fillText('Tools', 207, 39);
        ctx.fillStyle = amber;
        ctx.fillText('↻ observe · reason · act', 48, 92);
      }
      ctx.restore();
    };

    // Draw Zone 3: ML Loss Contours & Gradient Descent
    const drawMLSketch = (x, y, scale, prog, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const chalk = `rgba(226, 232, 240, ${alpha})`;
      const cyan = `rgba(56, 189, 248, ${alpha * 1.15})`;
      const amber = `rgba(251, 191, 36, ${alpha})`;

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.lineWidth = 1.3;
      ctx.fillStyle = chalk;
      ctx.fillText('03 · ML GRADIENT DESCENT J(θ)', 0, 0);

      // Contour ellipses
      const cx = 128;
      const cy = 58;
      [1, 0.72, 0.45, 0.22].forEach((r, idx) => {
        if (prog < idx * 0.12) return;
        ctx.strokeStyle = idx === 3 ? amber : `rgba(56, 189, 248, ${alpha * (0.55 + idx * 0.12)})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 86 * r, 38 * r, -0.2, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Descent trajectory steps toward minimum
      const path = [[42, 34], [68, 52], [92, 46], [112, 56], [126, 58]];
      ctx.strokeStyle = amber;
      for (let i = 0; i < path.length - 1; i++) {
        const sp = (prog - 0.3 - i * 0.12) * 5;
        sketchArrow(path[i][0], path[i][1], path[i + 1][0], path[i + 1][1], sp, 30 + i);
      }

      if (prog > 0.7) {
        ctx.fillStyle = amber;
        ctx.fillText('θ* min', 136, 62);
        ctx.fillStyle = chalk;
        ctx.fillText('θₜ₊₁ = θₜ - η∇J(θₜ)', 10, 110);
      }
      ctx.restore();
    };

    // Draw Zone 4: GenAI Transformer Attention & Embeddings
    const drawGenAISketch = (x, y, scale, prog, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const chalk = `rgba(226, 232, 240, ${alpha})`;
      const cyan = `rgba(56, 189, 248, ${alpha * 1.15})`;
      const amber = `rgba(251, 191, 36, ${alpha})`;

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.lineWidth = 1.3;
      ctx.fillStyle = chalk;
      ctx.fillText('04 · GEN-AI SELF-ATTENTION', 0, 0);

      // Q, K, V blocks
      ctx.strokeStyle = cyan;
      sketchRect(0, 20, 38, 28, prog * 2, 40);
      sketchRect(52, 20, 38, 28, (prog - 0.1) * 2, 42);
      sketchRect(104, 20, 38, 28, (prog - 0.2) * 2, 44);

      ctx.strokeStyle = amber;
      sketchRect(166, 20, 78, 28, (prog - 0.35) * 2, 46);

      ctx.strokeStyle = chalk;
      sketchArrow(142, 34, 166, 34, (prog - 0.45) * 3, 48);

      // Attention arc connections
      if (prog > 0.5) {
        ctx.strokeStyle = cyan;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(19 + i * 52, 48);
          ctx.quadraticCurveTo(70 + i * 30, 82, 205, 48);
          ctx.stroke();
        }
        ctx.fillStyle = cyan;
        ctx.fillText('Q', 15, 38);
        ctx.fillText('Kᵀ', 65, 38);
        ctx.fillText('V', 119, 38);
        ctx.fillStyle = amber;
        ctx.fillText('Softmax', 180, 38);
        ctx.fillStyle = chalk;
        ctx.fillText('softmax(QKᵀ / √dₖ) · V', 18, 92);
      }
      ctx.restore();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle blackboard chalk-grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.03)';
      ctx.lineWidth = 1;
      const step = 72;
      for (let gx = 0; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Cycle progress smoothly (draw in -> hold -> fade -> redraw)
      const cycle = (t % 720) / 720;
      const drawProg = Math.min(1, cycle / 0.35);
      const fadeAlpha = cycle < 0.08 ? (cycle / 0.08) : cycle > 0.88 ? ((1 - cycle) / 0.12) : 1;
      const alpha = 0.36 * fadeAlpha;
      const driftY = Math.sin(t * 0.008) * 6;

      if (width >= 1024) {
        // Structured 4-corner blackboard layout — zero collision with hero text
        drawDataSketch(44, 104 + driftY, 0.95, drawProg, alpha);
        drawAgenticSketch(width - 330, 104 - driftY, 0.95, drawProg, alpha);
        drawMLSketch(44, height - 155 - driftY, 0.95, drawProg, alpha);
        drawGenAISketch(width - 320, height - 145 + driftY, 0.95, drawProg, alpha);

        // Two clean floating equations in open vertical margins
        const eqIdx = Math.floor(t / 720) % EQUATIONS.length;
        const eqText = EQUATIONS[eqIdx];
        const eqChars = Math.max(1, Math.floor(eqText.length * Math.min(1, cycle / 0.25)));
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha * 0.85})`;
        ctx.fillText(eqText.slice(0, eqChars), width * 0.36, 112);
      } else {
        // Subtle top-margin sketch on mobile so hero text stays spotless
        drawAgenticSketch(24, 82 + driftY * 0.4, 0.72, drawProg, alpha * 0.4);
      }
    };

    const render = () => {
      drawFrame();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      t += 1;
      requestAnimationFrame(render);
    };

    render();
  }

  // ------------------------------------------------------------------------
  // HYBRID GITHUB SYSTEM (Live Repo Metadata + Curated Case Studies)
  // ------------------------------------------------------------------------
  async fetchGitHubStats() {
    try {
      const res = await fetch('https://api.github.com/users/Tejas-952007/repos?per_page=100');
      if (res.ok) {
        const repos = await res.json();
        if (Array.isArray(repos)) {
          repos.forEach(r => {
            if (r.name) this.githubRepoMap[r.name.toLowerCase()] = r;
          });
          this.renderFeaturedProjects();
        }
      }
    } catch {
      // Offline / rate-limit fallback: curated project store remains intact
    }
  }
}

// Instantiate on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
  window.app = new SystemsLabApp();
});
