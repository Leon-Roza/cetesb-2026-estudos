/* ============================================================
   CETESB 2026 - Motor do curso interativo
   ============================================================ */
(function () {
  'use strict';

  const CARGOS = window.COURSE_CARGOS || {};
  let CARGO = CARGOS.analista || Object.values(CARGOS)[0];
  let MODULES = [];
  let STUDY_PLAN = [];
  let EXAM_LINKS = [];
  let SOURCES = [];
  let EXAM_DATE = new Date('2027-02-21T08:00:00');
  const XP_PER_LEVEL = 600;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const byId = (id) => MODULES.find((m) => m.id === id);
  const escapeHtml = (s) =>
    String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const todayKey = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  /* ---------------- STATE ---------------- */
  function defaultState() {
    return {
      xp: 0,
      read: {},
      quiz: {},
      notes: {},
      sim: { best: 0, attempts: 0, last: 0, correct: 0, total: 0 },
      streak: { last: null, days: 0 },
      lastModule: null,
      answered: 0,
      correctTotal: 0
    };
  }

  function loadState(key) {
    try {
      const raw = localStorage.getItem(key || (CARGO && CARGO.storageKey) || 'cetesb2026_gas_v1');
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = defaultState();

  function saveState() {
    try {
      localStorage.setItem((CARGO && CARGO.storageKey) || 'cetesb2026_gas_v1', JSON.stringify(state));
    } catch (e) {
      /* storage cheio ou bloqueado */
    }
  }

  function applyCargo(id) {
    const next = CARGOS[id] || CARGOS.analista || Object.values(CARGOS)[0];
    if (!next) return false;
    const changed = !CARGO || CARGO.id !== next.id;
    CARGO = next;
    MODULES = (next.modules || []).slice();
    STUDY_PLAN = next.plan || [];
    EXAM_LINKS = next.links || [];
    SOURCES = next.sources || [];
    EXAM_DATE = new Date((next.exam && next.exam.date ? next.exam.date : '2027-02-21') + 'T08:00:00');
    if (changed) {
      state = loadState(next.storageKey);
      quizSession = null;
      simSession = null;
      stopSimTimer();
    }
    updateCargoChrome();
    paintXp();
    paintStreak();
    return true;
  }

  function updateCargoChrome() {
    const bc = $('#brandCargo');
    const bs = $('#brandSpec');
    const bm = $('#brandMark');
    if (bc) bc.textContent = CARGO.name;
    if (bs) bs.textContent = CARGO.specialty;
    if (bm) bm.textContent = CARGO.code || 'G';
    $$('.cargo-btn').forEach((b) => b.classList.toggle('active', b.dataset.cargo === CARGO.id));
    $$('.nav-link').forEach((a) => {
      a.setAttribute('href', '#/' + CARGO.id + '/' + a.dataset.nav);
    });
    const cp = $('#countdownPill');
    if (cp) cp.textContent = daysToExam() + ' dias';
    document.title = (CARGO.name || 'CETESB 2026') + ' | CETESB 2026';
  }

  function cargoHash(path) {
    return '#/' + CARGO.id + '/' + String(path || 'dashboard').replace(/^\/+/, '');
  }

  function withCargo(h) {
    const clean = String(h || '').replace(/^#?\/?/, '');
    if (!clean) return cargoHash('dashboard');
    const first = clean.split('/')[0];
    return CARGOS[first] ? '#/' + clean : '#/' + CARGO.id + '/' + clean;
  }

  function addXp(n) {
    if (!n) return;
    state.xp += n;
    touchStreak();
    saveState();
    paintXp();
  }

  function touchStreak() {
    const today = todayKey();
    const s = state.streak || { last: null, days: 0 };
    if (s.last === today) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yesterday = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    s.days = s.last === yesterday ? (s.days || 0) + 1 : 1;
    s.last = today;
    state.streak = s;
    saveState();
    paintStreak();
  }

  const levelInfo = () => {
    const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
    const inLevel = state.xp % XP_PER_LEVEL;
    return { level, inLevel, need: XP_PER_LEVEL, p: Math.round((inLevel / XP_PER_LEVEL) * 100) };
  };

  function paintXp() {
    const li = levelInfo();
    const sideLevel = $('#sideLevel');
    const sideXp = $('#sideXp');
    const bar = $('#sideXpBar');
    if (sideLevel) sideLevel.textContent = 'Nível ' + li.level;
    if (sideXp) sideXp.textContent = state.xp + ' XP';
    if (bar) bar.style.width = li.p + '%';
  }

  function paintStreak() {
    const el = $('#streakVal');
    if (el) el.textContent = (state.streak.days || 0) + (state.streak.days === 1 ? ' dia' : ' dias');
  }

  function daysToExam() {
    const now = new Date();
    const diff = EXAM_DATE - now;
    return Math.max(0, Math.ceil(diff / 86400000));
  }

  /* ---------------- UI HELPERS ---------------- */
  function toast(msg, kind) {
    const wrap = $('#toastWrap');
    if (!wrap) return;
    const div = document.createElement('div');
    div.className = 'toast' + (kind ? ' ' + kind : '');
    div.textContent = msg;
    wrap.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = '.3s';
      setTimeout(() => div.remove(), 320);
    }, 2600);
  }

  function moduleScore(id) {
    const q = state.quiz[id];
    return q && typeof q.best === 'number' ? q.best : 0;
  }

  function isComplete(id) {
    return moduleScore(id) >= 70;
  }

  const completedCount = () => MODULES.filter((m) => isComplete(m.id)).length;

  function allQuestions() {
    const out = [];
    MODULES.forEach((m) => {
      (m.quiz || []).forEach((q) => {
        out.push(Object.assign({}, q, { moduleId: m.id, moduleTitle: m.title, area: m.area, code: m.code }));
      });
    });
    return out;
  }

  function setTitle(t) {
    const el = $('#topbarTitle');
    if (el) el.textContent = t;
    document.title = t + ' | CETESB 2026 – ' + (CARGO.name || '');
  }

  function setActiveNav(name) {
    $$('.nav-link').forEach((a) => a.classList.toggle('active', a.dataset.nav === name));
  }

  /* ---------------- ROUTER ---------------- */
  const view = $('#view');
  let lastRoute = '';

  function prefixLinks(root) {
    const scope = root || view;
    if (!scope) return;
    const fix = (el, attr) => {
      const h = el.getAttribute(attr);
      if (!h || h.indexOf('#/') !== 0) return;
      const rest = h.slice(2);
      const first = rest.split('/')[0];
      if (CARGOS[first]) return;
      el.setAttribute(attr, '#/' + CARGO.id + '/' + rest);
    };
    $$('a[href^="#/"]', scope).forEach((a) => fix(a, 'href'));
    $$('[data-href^="#/"]', scope).forEach((el) => fix(el, 'data-href'));
  }

  const viewObserver = new MutationObserver(() => prefixLinks(view));
  viewObserver.observe(view, { childList: true, subtree: true });

  function router() {
    const hash = location.hash.replace(/^#\/?/, '') || 'dashboard';
    const parts = hash.split('/').filter(Boolean);
    const prefixed = !!CARGOS[parts[0]];
    const cargoId = prefixed ? parts[0] : 'analista';
    const route = prefixed ? parts[1] || 'dashboard' : parts[0] || 'dashboard';
    const p1 = prefixed ? parts[2] : parts[1];
    const p2 = prefixed ? parts[3] : parts[2];

    if (!applyCargo(cargoId)) return;
    if (!prefixed) {
      const cleanHash = '#/' + cargoId + '/' + hash.replace(/^\/+/, '');
      try {
        history.replaceState(null, '', location.pathname + location.search + cleanHash);
      } catch (e) {
        location.hash = cleanHash;
        return;
      }
    }

    lastRoute = route;
    if (route !== 'modulo' || p2 !== 'quiz' || (quizSession && quizSession.moduleId !== p1)) {
      quizSession = null;
    }
    if (route !== 'simulado') stopSimTimer();
    closeSlides();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

    if (route === 'dashboard') {
      setActiveNav('dashboard');
      setTitle('Painel');
      renderDashboard();
    } else if (route === 'trilha') {
      setActiveNav('trilha');
      setTitle('Trilha de estudo');
      renderTrilha();
    } else if (route === 'modulo') {
      setActiveNav('trilha');
      const m = byId(p1);
      if (!m) {
        location.hash = cargoHash('trilha');
        return;
      }
      setTitle(m.title);
      renderModule(m, p2 || 'resumo');
    } else if (route === 'simulado') {
      setActiveNav('simulado');
      setTitle('Simulados');
      renderSimulado();
    } else if (route === 'cronograma') {
      setActiveNav('cronograma');
      setTitle('Cronograma');
      renderCronograma();
    } else if (route === 'provas') {
      setActiveNav('provas');
      setTitle('Provas anteriores');
      renderProvas();
    } else if (route === 'sobre') {
      setActiveNav('sobre');
      setTitle('Fontes e método');
      renderSobre();
    } else {
      location.hash = cargoHash('dashboard');
    }
    prefixLinks(view);
  }

  /* ---------------- DASHBOARD ---------------- */
  function renderDashboard() {
    const done = completedCount();
    const progress = pct(done, MODULES.length);
    const li = levelInfo();
    const d = daysToExam();
    const last = state.lastModule ? byId(state.lastModule) : null;
    const next =
      (last && !isComplete(last.id) && last) ||
      MODULES.find((m) => m.area === 'Específico' && m.priority === 'Altíssima' && !isComplete(m.id)) ||
      MODULES.find((m) => m.area === 'Específico' && !isComplete(m.id)) ||
      MODULES.find((m) => !isComplete(m.id)) ||
      MODULES[0];
    const priority = MODULES.filter(
      (m) => m.area === 'Específico' && (m.priority === 'Altíssima' || m.priority === 'Alta')
    )
      .sort((a, b) => moduleScore(a.id) - moduleScore(b.id))
      .slice(0, 6);

    view.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">Concurso CETESB 2026 · ${escapeHtml(CARGO.edital)} · FCC</div>
          <h1>${escapeHtml(CARGO.headline)}</h1>
          <p>${escapeHtml(CARGO.intro)}</p>
          <div class="hero-actions">
            <button class="primary-btn" data-action="go" data-href="#/modulo/${next.id}">Continuar: ${escapeHtml(next.title)}</button>
            <button class="ghost-btn" data-action="go" data-href="#/simulado">Fazer simulado</button>
          </div>
        </div>
        <div class="countdown-card">
          <div>
            <div class="num">${d}</div>
            <div class="lbl">dias para a prova</div>
          </div>
          <div class="exam">
            <strong>${escapeHtml(CARGO.exam.dateLabel)}</strong><br>
            ${escapeHtml(CARGO.exam.qLabel)} · ${escapeHtml(CARGO.exam.durationLabel)}<br>
            ${escapeHtml(CARGO.exam.weights)}
          </div>
        </div>
      </section>

      <div class="grid grid-4" style="margin-top:16px">
        <div class="card stat">
          <div class="k">Progresso da trilha</div>
          <div class="v">${progress}%</div>
          <div class="progress" style="margin-top:10px"><i style="width:${progress}%"></i></div>
          <div class="s">${done} de ${MODULES.length} módulos concluídos</div>
        </div>
        <div class="card stat">
          <div class="k">Nível</div>
          <div class="v">${li.level}</div>
          <div class="progress" style="margin-top:10px"><i style="width:${li.p}%"></i></div>
          <div class="s">${li.inLevel}/${li.need} XP para o próximo nível</div>
        </div>
        <div class="card stat">
          <div class="k">Acertos totais</div>
          <div class="v">${state.correctTotal || 0}</div>
          <div class="s">${state.answered || 0} questões respondidas</div>
        </div>
        <div class="card stat">
          <div class="k">Melhor simulado</div>
          <div class="v">${state.sim.best || 0}%</div>
          <div class="s">${state.sim.attempts || 0} tentativas</div>
        </div>
      </div>

      <div class="section-head">
        <div><h2>Retomar de onde parou</h2><p>Seu próximo passo recomendado.</p></div>
        <button class="ghost-btn" data-action="go" data-href="#/trilha">Ver trilha completa</button>
      </div>

      <div class="card continue-card hover" data-action="go" data-href="#/modulo/${next.id}">
        <div class="continue-icon">${escapeHtml(next.code)}</div>
        <div class="meta">
          <h3>${escapeHtml(next.title)}</h3>
          <p>${escapeHtml(next.about)}</p>
        </div>
        <span class="tag green">${moduleScore(next.id) ? moduleScore(next.id) + '%' : 'Começar'}</span>
      </div>

      <div class="section-head">
        <div><h2>Prioridades do edital</h2><p>Assuntos com maior peso e maior incidência em provas.</p></div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="priority-list">
            ${priority
              .map(
                (m) => `
              <div class="priority-item">
                <span class="rank">${escapeHtml(m.code)}</span>
                <span class="name">${escapeHtml(m.title)}</span>
                <span class="score">${moduleScore(m.id) ? moduleScore(m.id) + '%' : '—'}</span>
                <button class="ghost-btn small" style="width:auto;margin:0;padding:5px 10px" data-action="go" data-href="#/modulo/${m.id}/quiz">Treinar</button>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div class="card">
          <h3 style="font-size:14px">Como funciona a pontuação</h3>
          <p class="small muted">Cada questão vale 10 XP. Acertar 80% ou mais no módulo rende bônus de 50 XP. Módulo concluído = 70% de acerto. O XP é salvo no seu navegador e não é perdido ao fechar a página.</p>
          <div class="keybox">
            <b>Meta semanal:</b> 2 módulos novos + 60 questões + 1 simulado rápido.<br>
            <b>Meta final:</b> 80%+ em todos os módulos e 75%+ no simulado completo.
          </div>
          <button class="primary-btn" style="margin-top:8px" data-action="go" data-href="#/cronograma">Abrir cronograma</button>
        </div>
      </div>
    `;
    paintXp();
    paintStreak();
  }

  /* ---------------- TRILHA ---------------- */
  let trailFilter = 'todos';

  function renderTrilha() {
    const filters = [
      { id: 'todos', label: 'Todos' },
      { id: 'especifico', label: 'Específicos' },
      { id: 'basico', label: 'Básicos' },
      { id: 'prioridade', label: 'Prioritários' },
      { id: 'pendente', label: 'Pendentes' },
      { id: 'concluido', label: 'Concluídos' }
    ];

    let list = MODULES.slice();
    if (trailFilter === 'especifico') list = list.filter((m) => m.area === 'Específico');
    if (trailFilter === 'basico') list = list.filter((m) => m.area === 'Básico');
    if (trailFilter === 'prioridade') list = list.filter((m) => m.priority === 'Altíssima' || m.priority === 'Alta');
    if (trailFilter === 'pendente') list = list.filter((m) => !isComplete(m.id));
    if (trailFilter === 'concluido') list = list.filter((m) => isComplete(m.id));

    view.innerHTML = `
      <div class="between wrap" style="align-items:flex-end">
        <div>
          <div class="eyebrow">Trilha de estudo</div>
          <h1>${MODULES.length} módulos, na ordem do edital</h1>

          <p class="muted" style="max-width:720px">Comece pelos módulos de prioridade altíssima, alterne teoria e questões e volte aos erros. Cada módulo tem resumo, slides, vídeos e quiz próprio.</p>
        </div>
        <div class="tag blue">${completedCount()}/${MODULES.length} concluídos</div>
      </div>

      <div class="filter-row" style="margin-top:20px">
        ${filters.map((f) => `<button class="chip ${trailFilter === f.id ? 'active' : ''}" data-action="filter" data-filter="${f.id}">${f.label}</button>`).join('')}
      </div>

      <div class="module-grid">
        ${list
          .map((m) => {
            const sc = moduleScore(m.id);
            const done = isComplete(m.id);
            return `
          <article class="module-card ${done ? 'complete' : ''}" data-action="go" data-href="#/modulo/${m.id}">
            <div class="mc-top">
              <div class="mc-code">${escapeHtml(m.code)}</div>
              <div class="mc-title">${escapeHtml(m.title)}</div>
            </div>
            <div class="mc-desc">${escapeHtml(m.about)}</div>
            <div class="row wrap" style="gap:6px">
              <span class="tag ${m.area === 'Básico' ? 'blue' : 'green'}">${m.area}</span>
              <span class="tag ${m.priority === 'Altíssima' ? 'red' : m.priority === 'Alta' ? 'amber' : ''}">${m.priority}</span>
              <span class="tag">${m.hours}h</span>
            </div>
            <div class="mc-foot">
              <span>${(m.quiz || []).length} questões · ${(m.videos || []).length} vídeos</span>
              <span class="score">${sc ? sc + '%' : done ? 'OK' : '—'}</span>
            </div>
          </article>`;
          })
          .join('')}
      </div>
    `;
  }

  /* ---------------- MODULE ---------------- */
  function renderModule(m, tab) {
    const sc = moduleScore(m.id);
    const qstate = state.quiz[m.id] || {};
    const tabs = [
      { id: 'resumo', label: 'Resumo' },
      { id: 'slides', label: 'Slides' },
      { id: 'videos', label: 'Vídeos' },
      { id: 'quiz', label: 'Quiz' },
      { id: 'notas', label: 'Anotações' }
    ];
    if (!tabs.find((t) => t.id === tab)) tab = 'resumo';

    let body = '';
    if (tab === 'resumo') body = renderResumo(m);
    else if (tab === 'slides') body = renderSlidesTab(m);
    else if (tab === 'videos') body = renderVideos(m);
    else if (tab === 'quiz') body = renderQuiz(m);
    else body = renderNotes(m);

    view.innerHTML = `
      <div class="row small muted" style="margin-bottom:14px;gap:8px">
        <a href="#/trilha" style="color:var(--muted)">Trilha</a>
        <span>/</span><span style="color:var(--text)">${escapeHtml(m.title)}</span>
      </div>

      <div class="mod-head">
        <div class="mod-badge">${escapeHtml(m.code)}</div>
        <div class="meta">
          <div class="eyebrow">${m.area} · prioridade ${escapeHtml(m.priority)}</div>
          <h1>${escapeHtml(m.title)}</h1>
          <p class="muted" style="margin:0">${escapeHtml(m.about)}</p>
          <div class="mod-stats">
            <span>Melhor nota: <b>${sc ? sc + '%' : '—'}</b></span>
            <span>Questões: <b>${(m.quiz || []).length}</b></span>
            <span>Vídeos: <b>${(m.videos || []).length}</b></span>
            <span>Carga sugerida: <b>${m.hours}h</b></span>
            <span>${state.read[m.id] ? '<b style="color:var(--green)">Resumo lido</b>' : 'Resumo pendente'}</span>
          </div>
        </div>
      </div>

      <div class="tabs">
        ${tabs.map((t) => `<button class="tab ${tab === t.id ? 'active' : ''}" data-action="tab" data-module="${m.id}" data-tab="${t.id}">${t.label}</button>`).join('')}
      </div>

      ${body}
    `;
  }

  function renderResumo(m) {
    const sections = (m.resumo || [])
      .map(
        (s, i) => `
      <div class="lesson">
        <h3><span class="n">${String(i + 1).padStart(2, '0')}</span>${escapeHtml(s.h)}</h3>
        ${s.p ? `<p>${s.p}</p>` : ''}
        ${s.list ? `<ul>${s.list.map((li) => `<li>${li}</li>`).join('')}</ul>` : ''}
        ${s.key ? `<div class="keybox">${s.key}</div>` : ''}
        ${s.note ? `<div class="note">${s.note}</div>` : ''}
      </div>`
      )
      .join('');

    return `
      <div class="content-grid">
        <div>
          ${sections}
          <div class="card" style="margin-top:6px;display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap">
            <div>
              <h3 style="margin-bottom:2px">Terminou a leitura?</h3>
              <p class="small muted" style="margin:0">Marque como lido e libere o quiz como próximo passo.</p>
            </div>
            <div class="row">
              <button class="ghost-btn" data-action="mark-read" data-module="${m.id}">${state.read[m.id] ? 'Lido ✓' : 'Marcar como lido'}</button>
              <button class="primary-btn" data-action="tab" data-module="${m.id}" data-tab="quiz">Ir para o quiz</button>
            </div>
          </div>
        </div>
        <aside class="side-stack">
          <div class="card">
            <div class="eyebrow">Ficha do módulo</div>
            <div class="priority-list">
              <div class="priority-item"><span class="rank">01</span><span class="name">Vídeos selecionados</span><span class="score">${(m.videos || []).length}</span></div>
              <div class="priority-item"><span class="rank">02</span><span class="name">Blocos de slides</span><span class="score">${(m.slides || []).length}</span></div>
              <div class="priority-item"><span class="rank">03</span><span class="name">Questões corrigidas</span><span class="score">${(m.quiz || []).length}</span></div>
            </div>
          </div>
          <div class="card">
            <div class="eyebrow">Dica de prova</div>
            <p class="small muted" style="margin:0">${escapeHtml(m.tip || 'Leia a legislação atualizada e treine a interpretação de casos concretos. A FCC costuma cobrar letra de lei aplicada a situações de licenciamento e fiscalização.')}</p>
          </div>
        </aside>
      </div>
    `;
  }

  function renderSlidesTab(m) {
    return `
      <div class="content-grid">
        <div class="card">
          <div class="between wrap" style="margin-bottom:14px">
            <div>
              <h3 style="margin:0">Apresentação do módulo</h3>
              <p class="small muted" style="margin:2px 0 0">${(m.slides || []).length} slides · navegue com as setas do teclado</p>
            </div>
            <button class="primary-btn" data-action="open-slides" data-module="${m.id}">Iniciar slides</button>
          </div>
          <div class="slide-list">
            ${(m.slides || [])
              .map(
                (s, i) => `
              <div class="slide-item" data-action="open-slides" data-module="${m.id}" data-slide="${i}">
                <span class="si-n">${String(i + 1).padStart(2, '0')}</span>
                <span class="si-t">${escapeHtml(s.t)}</span>
                <span class="tag">${(s.b || []).length} pontos</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <aside class="side-stack">
          <div class="card">
            <div class="eyebrow">Como usar</div>
            <p class="small muted">Assista aos vídeos, leia os slides e depois faça o quiz sem consultar. O erro é o melhor mapa do que revisar.</p>
            <button class="ghost-btn" style="width:100%" data-action="tab" data-module="${m.id}" data-tab="videos">Ver vídeos do módulo</button>
          </div>
        </aside>
      </div>
    `;
  }

  function renderVideos(m) {
    const cards = (m.videos || []).map((v, i) => {
      const hasId = !!v.id;
      const thumb = hasId ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : '';
      return `
        <article class="video-card">
          <div class="thumb" ${hasId ? `data-action="play-video" data-id="${v.id}"` : `data-action="open-search" data-q="${escapeHtml(v.search || v.t)}"`}>
            ${hasId ? `<img src="${thumb}" alt="Aula: ${escapeHtml(v.t)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : `<div style="height:100%;display:grid;place-items:center;color:var(--muted-2);font-size:11px;letter-spacing:1px;text-transform:uppercase">Buscar aula</div>`}
            <div class="play"><span>${hasId ? '▶' : '⌕'}</span></div>
            ${v.dur ? `<span class="dur">${escapeHtml(v.dur)}</span>` : ''}
          </div>
          <div class="video-body">
            <h4>${escapeHtml(v.t)}</h4>
            <p class="ch">${escapeHtml(v.ch || 'YouTube')}</p>
            <p class="why">${escapeHtml(v.why || '')}</p>
            <div class="row" style="margin-top:8px;gap:8px">
              ${hasId ? `<button class="ghost-btn small" style="width:auto;margin:0;padding:6px 10px" data-action="play-video" data-id="${v.id}">Assistir aqui</button><a class="tiny" style="color:var(--green)" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube ↗</a>` : `<button class="ghost-btn small" style="width:auto;margin:0;padding:6px 10px" data-action="open-search" data-q="${escapeHtml(v.search || v.t)}">Buscar no YouTube ↗</button>`}
            </div>
          </div>
        </article>`;
    });

    return `
      <div class="between wrap" style="margin-bottom:14px">
        <div>
          <h3 style="margin:0">Videoaulas selecionadas</h3>
          <p class="small muted" style="margin:2px 0 0">Curadoria por assunto. Alguns temas têm link de busca para você escolher a aula do professor de preferência.</p>
        </div>
        <span class="tag blue">${(m.videos || []).length} links</span>
      </div>
      <div class="video-grid">${cards.join('') || '<div class="card muted">Vídeos em curadoria para este módulo.</div>'}</div>
      <div class="note-box" style="margin-top:16px">Para o player funcionar dentro da página, abra o curso pelo atalho <b>Abrir curso.bat</b> (servidor local). O YouTube bloqueia incorporação quando a página é aberta como arquivo (<b>erro 153</b>); nesse caso, use o link “YouTube ↗”. Os vídeos são de canais independentes e podem ser alterados/removidos.</div>
    `;
  }

  /* ---------------- QUIZ ---------------- */
  let quizSession = null;

  function renderQuiz(m) {
    const q = state.quiz[m.id] || {};
    if (quizSession && quizSession.moduleId === m.id && !quizSession.done) {
      return renderQuizQuestion(m);
    }
    if (quizSession && quizSession.moduleId === m.id && quizSession.done) {
      return renderQuizResult(m, quizSession);
    }

    return `
      <div class="content-grid">
        <div class="quiz-shell">
          <div class="eyebrow">Quiz do módulo</div>
          <h2>${escapeHtml(m.title)}</h2>
          <p class="muted">${(m.quiz || []).length} questões no formato múltipla escolha, com correção imediata e explicação. A nota é salva automaticamente.</p>
          <div class="grid grid-3" style="margin:16px 0">
            <div class="card stat" style="padding:14px"><div class="k">Sua melhor nota</div><div class="v" style="font-size:22px">${q.best ? q.best + '%' : '—'}</div></div>
            <div class="card stat" style="padding:14px"><div class="k">Tentativas</div><div class="v" style="font-size:22px">${q.attempts || 0}</div></div>
            <div class="card stat" style="padding:14px"><div class="k">Meta</div><div class="v" style="font-size:22px">70%</div></div>
          </div>
          ${q.best ? `<div class="progress" style="margin-bottom:16px"><i style="width:${q.best}%"></i></div>` : ''}
          <button class="primary-btn" data-action="start-quiz" data-module="${m.id}">${q.attempts ? 'Refazer quiz' : 'Começar quiz'}</button>
          ${q.history && q.history.length ? `<p class="tiny muted" style="margin-top:12px">Última tentativa: ${q.last || 0}% em ${new Date(q.history[q.history.length - 1].d).toLocaleDateString('pt-BR')}</p>` : ''}
        </div>
        <aside class="side-stack">
          <div class="card">
            <div class="eyebrow">Regras</div>
            <ul class="small muted" style="padding-left:16px;margin:0">
              <li>10 XP por acerto.</li>
              <li>+50 XP de bônus com 80% ou mais.</li>
              <li>70% conclui o módulo.</li>
              <li>Você pode refazer quantas vezes quiser.</li>
            </ul>
          </div>
          <div class="card">
            <div class="eyebrow">Estratégia</div>
            <p class="small muted" style="margin:0">Responda sem consultar. Ao errar, leia a explicação e volte ao resumo antes de refazer.</p>
          </div>
        </aside>
      </div>
    `;
  }

  function renderQuizQuestion(m) {
    const s = quizSession;
    const q = s.qs[s.idx];
    const selected = s.answers[s.idx];
    const confirmed = s.confirmed[s.idx];
    const correct = q.a;
    const letters = ['A', 'B', 'C', 'D', 'E'];

    return `
      <div class="quiz-shell">
        <div class="quiz-top">
          <span>Questão ${s.idx + 1} de ${s.qs.length}</span>
          <span>${escapeHtml(m.title)}</span>
        </div>
        <div class="quiz-progress"><i style="width:${((s.idx + (confirmed ? 1 : 0)) / s.qs.length) * 100}%"></i></div>

        <p class="q-text">${escapeHtml(q.q)}</p>
        <div class="options">
          ${q.o
            .map((opt, i) => {
              let cls = 'option';
              if (selected === i) cls += ' selected';
              if (confirmed) {
                if (i === correct) cls += ' correct';
                else if (i === selected) cls += ' wrong';
              }
              return `<button class="${cls}" data-action="select-option" data-i="${i}" ${confirmed ? 'disabled' : ''}>
                <span class="letter">${letters[i]}</span><span>${escapeHtml(opt)}</span>
              </button>`;
            })
            .join('')}
        </div>

        ${confirmed
          ? `<div class="feedback ${selected === correct ? 'ok' : 'err'}">
              <strong>${selected === correct ? 'Correto.' : 'Incorreto.'}</strong>
              ${selected === correct ? '' : ` A resposta correta é <b>${letters[correct]}</b>.`}
              <br>${escapeHtml(q.e)}
            </div>`
          : ''}

        <div class="quiz-actions">
          ${!confirmed
            ? `<button class="primary-btn" data-action="confirm-answer" ${selected == null ? 'disabled' : ''}>Confirmar resposta</button>`
            : s.idx < s.qs.length - 1
            ? `<button class="primary-btn" data-action="next-question">Próxima questão</button>`
            : `<button class="primary-btn" data-action="finish-quiz">Ver resultado</button>`}
          <button class="ghost-btn" data-action="abandon-quiz">Sair</button>
        </div>
      </div>
    `;
  }

  function renderQuizResult(m, s) {
    const score = pct(s.correct, s.qs.length);
    const passed = score >= 70;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    return `
      <div class="quiz-shell">
        <div class="result-hero">
          <div class="result-ring" style="--pct:${score}%"><div class="val">${score}<small>%</small></div></div>
          <h2 style="margin-bottom:4px">${passed ? 'Módulo concluído' : 'Ainda não foi dessa vez'}</h2>
          <p class="muted" style="margin:0">${s.correct} de ${s.qs.length} acertos · ${passed ? 'Você atingiu a meta de 70%.' : 'A meta é 70%. Revise os erros e refaça.'}</p>
          <div class="row" style="justify-content:center;margin-top:14px;flex-wrap:wrap">
            <span class="tag green">+${s.xpEarned || 0} XP</span>
            <span class="tag ${passed ? 'green' : 'amber'}">${passed ? 'Concluído' : 'Em andamento'}</span>
            <span class="tag blue">Melhor: ${Math.max(moduleScore(m.id), score)}%</span>
          </div>
        </div>

        <div class="row" style="justify-content:center;margin:18px 0 6px;flex-wrap:wrap">
          <button class="primary-btn" data-action="start-quiz" data-module="${m.id}">Refazer quiz</button>
          <button class="ghost-btn" data-action="tab" data-module="${m.id}" data-tab="resumo">Rever resumo</button>
          <button class="ghost-btn" data-action="go" data-href="#/trilha">Voltar à trilha</button>
        </div>

        <div class="eyebrow" style="margin-top:18px">Revisão das questões</div>
        <div class="review-list">
          ${s.qs
            .map((q, i) => {
              const ok = s.answers[i] === q.a;
              return `<div class="review-item">
                <div class="rq">${i + 1}. ${escapeHtml(q.q)}</div>
                <div class="ra">Sua resposta: <span class="${ok ? '' : 'w'}">${letters[s.answers[i]] || '—'}${s.answers[i] != null ? ' · ' + escapeHtml(q.o[s.answers[i]]) : ''}</span><br>
                Correta: <b>${letters[q.a]} · ${escapeHtml(q.o[q.a])}</b><br>
                ${escapeHtml(q.e)}</div>
              </div>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function startQuiz(moduleId) {
    const m = byId(moduleId);
    if (!m || !m.quiz || !m.quiz.length) return;
    quizSession = {
      moduleId,
      qs: shuffle(m.quiz),
      idx: 0,
      answers: [],
      confirmed: [],
      correct: 0,
      xpEarned: 0,
      done: false
    };
    renderModule(m, 'quiz');
  }

  function finishQuiz() {
    const s = quizSession;
    if (!s) return;
    const m = byId(s.moduleId);
    s.correct = s.qs.reduce((acc, q, i) => acc + (s.answers[i] === q.a ? 1 : 0), 0);
    const score = pct(s.correct, s.qs.length);
    const prev = state.quiz[m.id] || { best: 0, attempts: 0, xp: 0, history: [] };
    const prevXp = prev.xp || 0;
    const sessionXp = s.correct * 10 + (score >= 80 ? 50 : 0);
    const newXp = Math.max(prevXp, sessionXp);
    const gained = Math.max(0, newXp - prevXp);
    s.xpEarned = gained;

    state.quiz[m.id] = {
      best: Math.max(prev.best || 0, score),
      last: score,
      attempts: (prev.attempts || 0) + 1,
      correct: s.correct,
      total: s.qs.length,
      xp: newXp,
      history: (prev.history || []).concat([{ score, d: Date.now() }]).slice(-12)
    };
    state.answered = (state.answered || 0) + s.qs.length;
    state.correctTotal = (state.correctTotal || 0) + s.correct;
    state.lastModule = m.id;
    s.done = true;

    if (gained) addXp(gained);
    else {
      touchStreak();
      paintStreak();
    }
    saveState();
    renderModule(m, 'quiz');
    toast(gained ? `+${gained} XP · ${score}% de acerto` : `${score}% de acerto`, score >= 70 ? '' : 'warn');
  }

  /* ---------------- NOTES ---------------- */
  function renderNotes(m) {
    const note = state.notes[m.id] || '';
    return `
      <div class="content-grid">
        <div class="card">
          <div class="between wrap" style="margin-bottom:12px">
            <div>
              <h3 style="margin:0">Suas anotações</h3>
              <p class="small muted" style="margin:2px 0 0">Salvas automaticamente neste navegador enquanto você digita.</p>
            </div>
            <span class="tag">${note.length} caracteres</span>
          </div>
          <textarea id="noteArea" data-module="${m.id}" placeholder="Palavras-chave, números de lei, pegadinhas, dúvidas para revisar..." style="width:100%;min-height:340px;background:#0a1410;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:14px;font-family:inherit;font-size:13px;line-height:1.6;resize:vertical;outline:none">${escapeHtml(note)}</textarea>
          <div class="row" style="justify-content:space-between;margin-top:10px">
            <span class="tiny muted" id="noteStatus">Salvo</span>
            <button class="ghost-btn small" style="width:auto;margin:0" data-action="clear-notes" data-module="${m.id}">Limpar anotações</button>
          </div>
        </div>
        <aside class="side-stack">
          <div class="card">
            <div class="eyebrow">Sugestão de estrutura</div>
            <ul class="small muted" style="padding-left:16px;margin:0">
              <li>Conceito em 1 frase</li>
              <li>Base legal (lei + artigo)</li>
              <li>Números e prazos</li>
              <li>Pegadinha de prova</li>
              <li>Dúvida para revisar</li>
            </ul>
          </div>
        </aside>
      </div>
    `;
  }

  /* ---------------- SLIDES MODAL ---------------- */
  let slideData = [];
  let slideIndex = 0;

  function openSlides(moduleId, index) {
    const m = byId(moduleId);
    if (!m || !m.slides || !m.slides.length) return;
    slideData = m.slides;
    slideIndex = Number(index) || 0;
    $('#slideKicker').textContent = m.title;
    $('#slideModal').classList.add('open');
    $('#slideModal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    paintSlide();
  }

  function closeSlides() {
    $('#slideModal').classList.remove('open');
    $('#slideModal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function paintSlide() {
    const s = slideData[slideIndex];
    if (!s) return;
    $('#slideTitle').textContent = s.t;
    $('#slideStage').innerHTML = `
      <h2>${escapeHtml(s.t)}</h2>
      <ul>${(s.b || []).map((b) => `<li>${b}</li>`).join('')}</ul>
      ${s.key ? `<div class="keybox">${s.key}</div>` : ''}
      ${s.note ? `<div class="slide-note">${s.note}</div>` : ''}
    `;
    $('#slideDots').innerHTML = slideData.map((_, i) => `<i class="${i === slideIndex ? 'on' : ''}"></i>`).join('');
    $('#slidePrev').disabled = slideIndex === 0;
    $('#slideNext').textContent = slideIndex === slideData.length - 1 ? 'Concluir' : 'Próximo';
  }

  function stepSlide(dir) {
    const next = slideIndex + dir;
    if (next < 0) return;
    if (next >= slideData.length) {
      closeSlides();
      return;
    }
    slideIndex = next;
    paintSlide();
  }

  /* ---------------- SIMULADO ---------------- */
  let simSession = null;
  let simTimer = null;

  function buildSim(type) {
    const all = allQuestions().filter((q) => q.moduleId !== 'discursiva');
    if (!all.length) return [];
    if (type === 'quick') {
      return shuffle(all).slice(0, Math.min(20, all.length));
    }
    const esp = shuffle(all.filter((q) => q.area === 'Específico'));
    const bas = shuffle(all.filter((q) => q.area === 'Básico'));
    const picked = esp.slice(0, 30).concat(bas.slice(0, 30));
    if (picked.length < 60) {
      const used = new Set(picked.map((q) => q.q));
      const rest = shuffle(all.filter((q) => !used.has(q.q)));
      picked.push(...rest.slice(0, 60 - picked.length));
    }
    return shuffle(picked);
  }

  function renderSimulado() {
    if (simSession && !simSession.submitted) {
      renderSimQuestion();
      return;
    }
    if (simSession && simSession.submitted) {
      renderSimResult();
      return;
    }

    view.innerHTML = `
      <div class="eyebrow">Simulados</div>
      <h1>Treine no formato da prova</h1>
      <p class="muted" style="max-width:760px">A prova da CETESB tem 60 questões objetivas (${escapeHtml(CARGO.exam.description)}) com peso 2 nas específicas${CARGO.exam.redacao ? ', mais uma redação' : ''}. O simulado usa questões do seu banco e cronometra o tempo.</p>

      <div class="sim-options" style="margin-top:22px">
        <div class="sim-card" data-action="start-sim" data-type="quick">
          <span class="tag green">Rápido</span>
          <h3 style="margin-top:10px">Simulado de 20 questões</h3>
          <p>Para encaixar na rotina e medir retenção sem cansar.</p>
          <ul>
            <li>20 questões aleatórias</li>
            <li>30 minutos</li>
            <li>Correção por área</li>
            <li>Revisão comentada</li>
          </ul>
          <button class="primary-btn" style="margin-top:14px">Começar rápido</button>
        </div>
        <div class="sim-card" data-action="start-sim" data-type="full">
          <span class="tag red">Completo</span>
          <h3 style="margin-top:10px">Simulado de 60 questões</h3>
          <p>Reproduz a estrutura da prova objetiva: 30 específicas + 30 básicas.</p>
          <ul>
            <li>60 questões</li>
            <li>${escapeHtml(CARGO.exam.durationLabel)} de duração</li>
            <li>Específicas com peso 2</li>
            <li>Nota ponderada e revisão</li>
          </ul>
          <button class="primary-btn" style="margin-top:14px">Começar completo</button>
        </div>
      </div>

      <div class="section-head"><div><h2>Seu histórico</h2><p>Resultados salvos neste navegador.</p></div></div>
      <div class="grid grid-3">
        <div class="card stat"><div class="k">Melhor nota</div><div class="v">${state.sim.best || 0}%</div><div class="s">em simulado</div></div>
        <div class="card stat"><div class="k">Tentativas</div><div class="v">${state.sim.attempts || 0}</div><div class="s">simulados concluídos</div></div>
        <div class="card stat"><div class="k">Último resultado</div><div class="v">${state.sim.last || 0}%</div><div class="s">${state.sim.correct || 0}/${state.sim.total || 0} acertos</div></div>
      </div>

      <div class="note-box" style="margin-top:18px">A nota de corte não é divulgada de forma simples: o concurso é habilitatório e classificatório. Mire 75%+ no geral e 80%+ nas específicas para ficar competitivo. ${CARGO.exam.redacao ? 'A redação é corrigida apenas para os habilitados e mais bem classificados.' : 'Nesta prova não há redação: a nota final considera apenas as provas objetivas.'}</div>
    `;
  }

  function startSim(type) {
    const qs = buildSim(type);
    if (!qs.length) {
      toast('Banco de questões vazio.', 'err');
      return;
    }
    const minutes = type === 'full' ? (CARGO.exam.minutes || 270) : 30;
    simSession = {
      type,
      qs,
      idx: 0,
      answers: new Array(qs.length).fill(null),
      marked: {},
      submitted: false,
      endAt: Date.now() + minutes * 60000,
      totalMinutes: minutes,
      startedAt: Date.now()
    };
    renderSimQuestion();
    startSimTimer();
  }

  function startSimTimer() {
    stopSimTimer();
    if (!simSession || simSession.submitted) return;
    simTimer = setInterval(() => {
      if (!simSession || simSession.submitted) {
        stopSimTimer();
        return;
      }
      const left = simSession.endAt - Date.now();
      const el = $('#simTimer');
      if (el) {
        el.textContent = fmtTime(Math.max(0, left));
        el.classList.toggle('warn', left < 10 * 60000 && left >= 5 * 60000);
        el.classList.toggle('danger', left < 5 * 60000);
      }
      if (left <= 0) {
        stopSimTimer();
        submitSim(true);
      }
    }, 1000);
    const el = $('#simTimer');
    if (el) el.textContent = fmtTime(Math.max(0, simSession.endAt - Date.now()));
  }

  function stopSimTimer() {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }
  }

  function fmtTime(ms) {
    const total = Math.ceil(ms / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return (h ? String(h).padStart(2, '0') + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderSimQuestion() {
    const s = simSession;
    const q = s.qs[s.idx];
    const selected = s.answers[s.idx];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const left = Math.max(0, s.endAt - Date.now());

    view.innerHTML = `
      <div class="between wrap" style="margin-bottom:16px">
        <div>
          <div class="eyebrow">${s.type === 'full' ? 'Simulado completo' : 'Simulado rápido'}</div>
          <h2 style="margin:0">Questão ${s.idx + 1} de ${s.qs.length}</h2>
        </div>
        <div class="row">
          <span class="sim-timer ${left < 300000 ? 'danger' : left < 600000 ? 'warn' : ''}" id="simTimer">${fmtTime(left)}</span>
          <button class="ghost-btn" data-action="submit-sim">Finalizar</button>
        </div>
      </div>

      <div class="sim-layout">
        <div class="quiz-shell">
          <div class="quiz-top">
            <span class="tag ${q.area === 'Básico' ? 'blue' : 'green'}">${escapeHtml(q.moduleTitle)}</span>
            <span>${q.area}</span>
          </div>
          <p class="q-text">${escapeHtml(q.q)}</p>
          <div class="options">
            ${q.o
              .map(
                (opt, i) =>
                  `<button class="option ${selected === i ? 'selected' : ''}" data-action="sim-select" data-i="${i}">
                    <span class="letter">${letters[i]}</span><span>${escapeHtml(opt)}</span>
                  </button>`
              )
              .join('')}
          </div>
          <div class="quiz-actions">
            <button class="ghost-btn" data-action="sim-prev" ${s.idx === 0 ? 'disabled' : ''}>Anterior</button>
            <button class="ghost-btn" data-action="sim-mark">${s.marked[s.idx] ? 'Desmarcar' : 'Marcar para revisar'}</button>
            ${s.idx < s.qs.length - 1
              ? `<button class="primary-btn" data-action="sim-next">Próxima</button>`
              : `<button class="primary-btn" data-action="submit-sim">Finalizar simulado</button>`}
          </div>
        </div>

        <aside class="sim-side">
          <div class="card">
            <div class="between"><span class="eyebrow" style="margin:0">Navegação</span><span class="tiny muted">${s.answers.filter((a) => a != null).length}/${s.qs.length}</span></div>
            <div class="navigator">
              ${s.qs
                .map(
                  (_, i) =>
                    `<button class="nav-q ${s.answers[i] != null ? 'answered' : ''} ${s.marked[i] ? 'marked' : ''} ${i === s.idx ? 'current' : ''}" data-action="sim-goto" data-i="${i}">${i + 1}</button>`
                )
                .join('')}
            </div>
            <div class="tiny muted" style="margin-top:12px;line-height:1.8">
              <span class="tag green" style="margin-right:4px">■</span> respondida<br>
              <span class="tag amber" style="margin-right:4px">■</span> marcada<br>
              <span class="tag" style="margin-right:4px">■</span> em branco
            </div>
          </div>
          <div class="card" style="margin-top:12px">
            <div class="eyebrow">Peso</div>
            <p class="small muted" style="margin:0">No simulado completo, específicas valem 2 e básicas valem 1, como no edital.</p>
          </div>
        </aside>
      </div>
    `;
  }

  function submitSim(auto) {
    if (!simSession || simSession.submitted) return;
    if (!auto) {
      const unanswered = simSession.answers.filter((a) => a == null).length;
      if (unanswered > 0 && !confirm(`Você deixou ${unanswered} questão(ões) em branco. Finalizar mesmo assim?`)) return;
    }
    stopSimTimer();
    simSession.submitted = true;
    simSession.timeUsed = Math.min(simSession.totalMinutes * 60000, Date.now() - simSession.startedAt);

    let correct = 0;
    let weighted = 0;
    let weightTotal = 0;
    simSession.qs.forEach((q, i) => {
      const w = q.area === 'Específico' ? 2 : 1;
      weightTotal += w;
      if (simSession.answers[i] === q.a) {
        correct++;
        weighted += w;
      }
    });
    const score = weightTotal ? Math.round((weighted / weightTotal) * 100) : 0;
    simSession.correct = correct;
    simSession.score = score;

    state.sim.attempts = (state.sim.attempts || 0) + 1;
    state.sim.last = score;
    state.sim.best = Math.max(state.sim.best || 0, score);
    state.sim.correct = correct;
    state.sim.total = simSession.qs.length;
    state.answered = (state.answered || 0) + simSession.qs.length;
    state.correctTotal = (state.correctTotal || 0) + correct;

    const gained = correct * 5 + (score >= 75 ? 100 : 0);
    addXp(gained);
    saveState();
    renderSimResult(gained);
  }

  function renderSimResult(gained) {
    const s = simSession;
    const score = s.score || 0;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const byArea = {};
    s.qs.forEach((q, i) => {
      if (!byArea[q.area]) byArea[q.area] = { correct: 0, total: 0 };
      byArea[q.area].total++;
      if (s.answers[i] === q.a) byArea[q.area].correct++;
    });

    view.innerHTML = `
      <div class="quiz-shell">
        <div class="result-hero">
          <div class="result-ring" style="--pct:${score}%"><div class="val">${score}<small>%</small></div></div>
          <h2 style="margin-bottom:4px">${score >= 75 ? 'Excelente desempenho' : score >= 60 ? 'No caminho certo' : 'Hora de revisar a base'}</h2>
          <p class="muted" style="margin:0">${s.correct} de ${s.qs.length} acertos · ${fmtTime(s.timeUsed || 0)} de ${s.totalMinutes} min utilizados</p>
          <div class="row" style="justify-content:center;margin-top:14px;flex-wrap:wrap">
            <span class="tag green">+${gained || 0} XP</span>
            <span class="tag blue">${s.type === 'full' ? 'Completo' : 'Rápido'}</span>
            <span class="tag ${score >= 75 ? 'green' : 'amber'}">${score >= 75 ? 'Meta batida' : 'Meta: 75%'}</span>
          </div>
        </div>

        <div class="grid grid-2" style="margin:18px 0">
          ${Object.keys(byArea)
            .map((a) => {
              const x = byArea[a];
              return `<div class="card" style="padding:16px">
                <div class="between"><strong style="font-size:13px">${a}</strong><span class="tag">${pct(x.correct, x.total)}%</span></div>
                <div class="progress" style="margin-top:10px"><i style="width:${pct(x.correct, x.total)}%"></i></div>
                <p class="tiny muted" style="margin:8px 0 0">${x.correct}/${x.total} acertos</p>
              </div>`;
            })
            .join('')}
        </div>

        <div class="row" style="justify-content:center;margin:6px 0 16px;flex-wrap:wrap">
          <button class="primary-btn" data-action="new-sim">Novo simulado</button>
          <button class="ghost-btn" data-action="go" data-href="#/trilha">Revisar módulos</button>
        </div>

        <div class="eyebrow">Revisão comentada</div>
        <div class="review-list">
          ${s.qs
            .map((q, i) => {
              const ok = s.answers[i] === q.a;
              return `<div class="review-item">
                <div class="rq">${i + 1}. ${escapeHtml(q.q)} <span class="tag ${q.area === 'Básico' ? 'blue' : 'green'}" style="margin-left:4px">${escapeHtml(q.moduleTitle)}</span></div>
                <div class="ra">Sua resposta: <span class="${ok ? '' : 'w'}">${letters[s.answers[i]] || '— em branco'}</span><br>
                Correta: <b>${letters[q.a]} · ${escapeHtml(q.o[q.a])}</b><br>${escapeHtml(q.e)}</div>
              </div>`;
            })
            .join('')}
        </div>
      </div>
    `;
    toast(`Simulado concluído: ${score}% (${gained} XP)`, score >= 75 ? '' : 'warn');
  }

  /* ---------------- CRONOGRAMA ---------------- */
  function renderCronograma() {
    view.innerHTML = `
      <div class="eyebrow">Plano de 12 semanas</div>
      <h1>De 03/12/2026 a 21/02/2027</h1>
      <p class="muted" style="max-width:780px">${escapeHtml(CARGO.planIntro || 'Cronograma enxuto: teoria direcionada, lei seca, questões e simulados. Ajuste as datas se começar depois; o importante é manter a ordem de prioridade.')}</p>

      <div class="grid grid-3" style="margin:18px 0">
        <div class="card stat"><div class="k">Dias até a prova</div><div class="v">${daysToExam()}</div><div class="s">a partir de hoje</div></div>
        <div class="card stat"><div class="k">Carga semanal sugerida</div><div class="v">${escapeHtml(CARGO.planHours || '10–14h')}</div><div class="s">5 a 6 dias por semana</div></div>
        <div class="card stat"><div class="k">Meta de questões</div><div class="v">${escapeHtml(CARGO.planQuestions || '600+')}</div><div class="s">até a véspera</div></div>
      </div>

      ${STUDY_PLAN.map(
        (w, i) => `
        <div class="week">
          <div class="week-num">
            <div class="w">Semana</div>
            <div class="n">${String(i + 1).padStart(2, '0')}</div>
            <div class="d">${escapeHtml(w.dates)}</div>
          </div>
          <div class="week-body">
            <h4>${escapeHtml(w.title)}</h4>
            <div class="focus">${escapeHtml(w.focus)}</div>
            <ul>${w.tasks.map((t) => `<li>${t}</li>`).join('')}</ul>
            <span class="week-target">${escapeHtml(w.target)}</span>
          </div>
        </div>`
      ).join('')}

      <div class="note-box">${CARGO.planNote || 'Se estiver atrasado, não tente “zerar” o conteúdo: reduza a teoria e aumente questões comentadas.'}</div>
    `;
  }

  /* ---------------- PROVAS ---------------- */
  function renderProvas() {
    view.innerHTML = `
      <div class="eyebrow">Material de treino</div>
      <h1>Provas anteriores e bancos de questões</h1>
      <p class="muted" style="max-width:780px">${escapeHtml(CARGO.provasIntro || 'A CETESB foi organizada pela VUNESP em 2009/2013 e pela FCC em 2024. A prova de 2024 é a mais próxima do formato atual.')}</p>

      <div class="section-head"><div><h2>Prioridade máxima</h2><p>Comece pela prova FCC 2024 e pelo simulado comentado.</p></div></div>
      <div class="grid grid-2">
        ${EXAM_LINKS.filter((l) => l.priority === 1)
          .map(linkCard)
          .join('')}
      </div>

      <div class="section-head"><div><h2>Outras provas e bancos</h2><p>Use como treino adicional e para mapear incidência.</p></div></div>
      <div class="grid grid-2">
        ${EXAM_LINKS.filter((l) => l.priority !== 1)
          .map(linkCard)
          .join('')}
      </div>

      <div class="section-head"><div><h2>Como treinar cada prova</h2><p>Método de uso, não é para “ler como gabarito”.</p></div></div>
      <div class="grid grid-3">
        <div class="card"><h3 style="font-size:14px">1. Simule sem consulta</h3><p class="small muted">Reserve o tempo real, marque as dúvidas e só depois corrija. Anote o motivo de cada erro: conceito, lei desatualizada ou interpretação.</p></div>
        <div class="card"><h3 style="font-size:14px">2. Volte ao módulo</h3><p class="small muted">Cada erro deve virar uma revisão de 10–15 min no módulo correspondente. Não avance sem entender a pegadinha.</p></div>
        <div class="card"><h3 style="font-size:14px">3. Refça em 7 dias</h3><p class="small muted">Refaça apenas as questões erradas uma semana depois. Se acertar de novo com explicação, o conteúdo fixou.</p></div>
      </div>
    `;
  }

  function linkCard(l) {
    return `<a class="link-card" href="${l.url}" target="_blank" rel="noopener">
      <div class="lc-ico">${escapeHtml(l.code || 'PDF')}</div>
      <div style="min-width:0">
        <h4>${escapeHtml(l.title)}</h4>
        <p>${escapeHtml(l.desc)}</p>
        <p class="tiny" style="color:var(--green);margin-top:6px">${escapeHtml(l.tag || 'Abrir')} ↗</p>
      </div>
      <span class="arrow">→</span>
    </a>`;
  }

  /* ---------------- SOBRE ---------------- */
  function renderSobre() {
    view.innerHTML = `
      <div class="eyebrow">Transparência</div>
      <h1>Fontes, método e limites</h1>
      <p class="muted" style="max-width:820px">Este curso foi montado a partir do ${escapeHtml(CARGO.edital)} da CETESB (${escapeHtml(CARGO.name)}${CARGO.specialty ? ' – ' + escapeHtml(CARGO.specialty) : ''}). O conteúdo programático foi convertido em módulos, com resumos autorais, slides, curadoria de vídeos e questões originais inspiradas no estilo FCC/VUNESP.</p>

      <div class="note-box" style="margin:18px 0">Não há vínculo com a CETESB, FCC ou com os canais de videoaula. O material é de estudo e não substitui a leitura do edital, da legislação vigente e das provas oficiais. A legislação deve ser considerada com as alterações vigentes até a publicação do edital (10/11/2026), conforme orientação do próprio certame.</div>

      <div class="section-head"><div><h2>Documentos e bases oficiais</h2><p>Confira sempre a fonte primária.</p></div></div>
      <div class="source-list card" style="padding:6px 18px">
        ${SOURCES.map(
          (s) => `<div class="source-row">
            <span class="tag ${s.kind === 'Lei' ? 'green' : s.kind === 'Prova' ? 'amber' : 'blue'}">${escapeHtml(s.kind)}</span>
            <div style="flex:1"><strong>${escapeHtml(s.title)}</strong><br><a href="${s.url}" target="_blank" rel="noopener">${escapeHtml(s.url.replace(/^https?:\/\//, '').slice(0, 80))}</a></div>
          </div>`
        ).join('')}
      </div>

      <div class="section-head"><div><h2>Como o curso está organizado</h2><p>${MODULES.length} módulos, ${MODULES.filter((m) => m.area === 'Básico').length} básicos e ${MODULES.filter((m) => m.area === 'Específico').length} específicos.</p></div></div>
      <div class="grid grid-3">
        <div class="card"><h3 style="font-size:14px">Resumo</h3><p class="small muted">Conceitos, base legal, números e pegadinhas. Leitura de 15–30 min por módulo.</p></div>
        <div class="card"><h3 style="font-size:14px">Slides</h3><p class="small muted">Apresentação enxuta para revisão rápida e véspera de prova.</p></div>
        <div class="card"><h3 style="font-size:14px">Vídeos</h3><p class="small muted">Aulas de canais públicos selecionadas por aderência ao tópico. Onde não há vídeo específico, há link de busca curada.</p></div>
        <div class="card"><h3 style="font-size:14px">Quiz</h3><p class="small muted">Questões com correção imediata, explicação e pontuação. Módulo concluído com 70%.</p></div>
        <div class="card"><h3 style="font-size:14px">Simulado</h3><p class="small muted">20 ou 60 questões, cronometrado, com nota ponderada por área e revisão comentada.</p></div>
        <div class="card"><h3 style="font-size:14px">Dados salvos</h3><p class="small muted">Progresso, notas e anotações ficam no localStorage do navegador. Limpar dados do site apaga o progresso.</p></div>
      </div>

      <div class="section-head"><div><h2>O que ainda vale fazer fora daqui</h2><p>Complementos essenciais.</p></div></div>
      <div class="card">
        <ul class="small muted" style="padding-left:18px;margin:0;line-height:1.9">
          ${(CARGO.extraList || [
            'Ler a lei seca dos diplomas listados no edital e grifar definições, prazos, classes e limites.',
            'Acompanhar o site da FCC para edital de convocação, cartão informativo e gabaritos.'
          ]).map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  /* ---------------- EVENTS ---------------- */
  function closeSidebar() {
    $('#sidebar').classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    const cargoBtn = e.target.closest('[data-cargo]');
    if (cargoBtn) {
      if (CARGOS[cargoBtn.dataset.cargo]) location.hash = '#/' + cargoBtn.dataset.cargo + '/dashboard';
      return;
    }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'go') {
      location.hash = withCargo(el.dataset.href);
      return;
    }
    if (action === 'filter') {
      trailFilter = el.dataset.filter;
      renderTrilha();
      return;
    }
    if (action === 'tab') {
      const m = byId(el.dataset.module);
      if (el.dataset.tab !== 'quiz') quizSession = null;
      if (m) renderModule(m, el.dataset.tab);
      return;
    }
    if (action === 'mark-read') {
      const id = el.dataset.module;
      state.read[id] = true;
      state.lastModule = id;
      touchStreak();
      saveState();
      const m = byId(id);
      if (m) renderModule(m, 'resumo');
      toast('Resumo marcado como lido.');
      return;
    }
    if (action === 'open-slides') {
      openSlides(el.dataset.module, el.dataset.slide || 0);
      return;
    }
    if (action === 'play-video') {
      const id = el.dataset.id;
      if (!id) return;
      if (location.protocol === 'file:') {
        window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(id), '_blank', 'noopener');
        toast('No modo arquivo o YouTube bloqueia o player (erro 153). Abra o curso pelo "Abrir curso.bat" para assistir aqui.', 'warn');
        return;
      }
      const thumb = el.closest('.thumb');
      if (thumb) {
        const origin = location.origin && location.origin !== 'null' ? '&origin=' + encodeURIComponent(location.origin) : '';
        thumb.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0${origin}" title="Videoaula" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
      }
      return;
    }
    if (action === 'open-search') {
      window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent(el.dataset.q || ''), '_blank', 'noopener');
      return;
    }
    if (action === 'start-quiz') {
      startQuiz(el.dataset.module);
      return;
    }
    if (action === 'select-option') {
      if (!quizSession) return;
      const i = Number(el.dataset.i);
      if (quizSession.confirmed[quizSession.idx]) return;
      quizSession.answers[quizSession.idx] = i;
      const m = byId(quizSession.moduleId);
      renderModule(m, 'quiz');
      return;
    }
    if (action === 'confirm-answer') {
      if (!quizSession) return;
      if (quizSession.answers[quizSession.idx] == null) return;
      quizSession.confirmed[quizSession.idx] = true;
      const m = byId(quizSession.moduleId);
      renderModule(m, 'quiz');
      return;
    }
    if (action === 'next-question') {
      if (!quizSession) return;
      quizSession.idx = Math.min(quizSession.idx + 1, quizSession.qs.length - 1);
      const m = byId(quizSession.moduleId);
      renderModule(m, 'quiz');
      return;
    }
    if (action === 'finish-quiz') {
      finishQuiz();
      return;
    }
    if (action === 'abandon-quiz') {
      const m = byId(quizSession.moduleId);
      quizSession = null;
      if (m) renderModule(m, 'quiz');
      return;
    }
    if (action === 'clear-notes') {
      const id = el.dataset.module;
      if (confirm('Limpar as anotações deste módulo?')) {
        state.notes[id] = '';
        saveState();
        const m = byId(id);
        if (m) renderModule(m, 'notas');
        toast('Anotações apagadas.', 'warn');
      }
      return;
    }
    if (action === 'start-sim') {
      startSim(el.dataset.type);
      return;
    }
    if (action === 'sim-select') {
      if (!simSession || simSession.submitted) return;
      simSession.answers[simSession.idx] = Number(el.dataset.i);
      renderSimQuestion();
      return;
    }
    if (action === 'sim-prev') {
      simSession.idx = Math.max(0, simSession.idx - 1);
      renderSimQuestion();
      return;
    }
    if (action === 'sim-next') {
      simSession.idx = Math.min(simSession.qs.length - 1, simSession.idx + 1);
      renderSimQuestion();
      return;
    }
    if (action === 'sim-goto') {
      simSession.idx = Number(el.dataset.i);
      renderSimQuestion();
      return;
    }
    if (action === 'sim-mark') {
      simSession.marked[simSession.idx] = !simSession.marked[simSession.idx];
      renderSimQuestion();
      return;
    }
    if (action === 'submit-sim') {
      submitSim(false);
      return;
    }
    if (action === 'new-sim') {
      simSession = null;
      renderSimulado();
      return;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'noteArea') {
      const id = e.target.dataset.module;
      state.notes[id] = e.target.value;
      saveState();
      const st = $('#noteStatus');
      if (st) st.textContent = 'Salvo';
    }
  });

  $('#slideClose').addEventListener('click', closeSlides);
  $('#slidePrev').addEventListener('click', () => stepSlide(-1));
  $('#slideNext').addEventListener('click', () => stepSlide(1));
  $('#slideModal').addEventListener('click', (e) => {
    if (e.target.id === 'slideModal') closeSlides();
  });
  document.addEventListener('keydown', (e) => {
    if ($('#slideModal').classList.contains('open')) {
      if (e.key === 'Escape') closeSlides();
      if (e.key === 'ArrowRight') stepSlide(1);
      if (e.key === 'ArrowLeft') stepSlide(-1);
    }
  });

  $('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
  $('#resetBtn').addEventListener('click', () => {
    if (confirm('Zerar todo o progresso, notas e pontuação? Esta ação não pode ser desfeita.')) {
      state = defaultState();
      saveState();
      quizSession = null;
      simSession = null;
      stopSimTimer();
      paintXp();
      paintStreak();
      location.hash = cargoHash('dashboard');
      router();
      toast('Progresso zerado.', 'warn');
    }
  });

  window.addEventListener('hashchange', router);

  /* ---------------- INIT ---------------- */
  applyCargo(CARGOS.analista ? 'analista' : Object.keys(CARGOS)[0]);
  paintXp();
  paintStreak();
  if (!location.hash) location.hash = cargoHash('dashboard');
  router();
})();
