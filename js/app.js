/**
 * QuimbAI — Anti-AI Kinetic Editorial Motion Engine & Live Gemini Client
 * Differentiated motion physics per role (60 FPS GPU-composited transform / clip-path / opacity).
 * Zero generic fade-up clones · Shared layout indicators · Scroll-scrubbed kinetic band.
 */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_LOCAL_HOST = ['localhost', '127.0.0.1'].includes(window.location.hostname) ||
  /^192\.168\./.test(window.location.hostname) ||
  /^10\./.test(window.location.hostname);
const API_BASE = window.QUIMBAI_API_BASE || (IS_LOCAL_HOST ? '' : 'https://api.appstra.site');
let lenisInstance = null;
let recentDemoQueries = [];

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  initLiveClock();
  initSmoothScroll();
  initMastheadAndGauge();
  initMobileSheet();
  initCoverChoreography();
  initScrollNarrative();
  initSupportAgentLive();
  initPillarSpecSystem();
  initDynamicYear();
});

/* ==========================================================================
   1. Live Bogotá Editorial Clock
   ========================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  function renderClock() {
    try {
      const fmt = new Intl.DateTimeFormat('es-CO', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      clockEl.textContent = `COT ${fmt.format(new Date())}`;
    } catch (_e) {
      clockEl.textContent = 'COT 24/7';
    }
  }
  renderClock();
  setInterval(renderClock, 30000);
}

/* ==========================================================================
   2. Lenis Smooth Scroll Synced with GSAP ScrollTrigger
   ========================================================================== */
function initSmoothScroll() {
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (!REDUCED_MOTION && typeof window.Lenis !== 'undefined') {
    lenisInstance = new window.Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    if (hasGSAP) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -76 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ==========================================================================
   3. Masthead Scroll State & Thin Top Gauge
   ========================================================================== */
function initMastheadAndGauge() {
  const masthead = document.getElementById('main-header');
  const gauge = document.getElementById('scroll-progress');
  let ticking = false;

  function update() {
    const y = window.scrollY || window.pageYOffset;
    if (masthead) masthead.classList.toggle('is-scrolled', y > 24);
    if (gauge) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      gauge.style.transform = `scaleX(${pct})`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ==========================================================================
   4. Mobile Editorial Index Sheet
   ========================================================================== */
function initMobileSheet() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const sheet = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!toggleBtn || !sheet) return;

  function setOpen(open) {
    sheet.classList.toggle('is-open', open);
    sheet.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (icon && window.lucide) {
      icon.setAttribute('data-lucide', open ? 'x' : 'menu');
      window.lucide.createIcons();
    }
  }

  toggleBtn.addEventListener('click', () => setOpen(!sheet.classList.contains('is-open')));
  sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

/* ==========================================================================
   5. Hero Cover Choreography (Line Masks + Architectural Rules + Ink Wipe)
   ========================================================================== */
function initCoverChoreography() {
  if (REDUCED_MOTION || typeof window.gsap === 'undefined') return;
  const gsap = window.gsap;

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  tl.from('.cover-folio', { opacity: 0, duration: 0.45 })
    .from('.cover-section .draw-rule', {
      scaleX: 0,
      duration: 0.75,
      stagger: 0.14,
    }, '-=0.25')
    .from('#hero-headline .line-inner', {
      yPercent: 108,
      duration: 0.85,
      stagger: 0.09,
    }, '-=0.6')
    .from('#hero-margin-note', {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0,
      duration: 0.8,
    }, '-=0.55')
    .from('.cover-ledger .ledger-cell', {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.65,
      stagger: 0.08,
    }, '-=0.5');
}

/* ==========================================================================
   6. Scroll-Driven Narrative (Scrubbed Kinetic Band + Clip Reveals + Ruler)
   ========================================================================== */
function initScrollNarrative() {
  if (REDUCED_MOTION || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
    return;
  }

  const gsap = window.gsap;

  // A. Opposite-Direction Kinetic Typography Band (scrubbed to scroll)
  const row1 = document.getElementById('kinetic-row-1');
  const row2 = document.getElementById('kinetic-row-2');
  const band = document.querySelector('.kinetic-band');

  if (band && row1 && row2) {
    gsap.to(row1, {
      xPercent: -14,
      ease: 'none',
      scrollTrigger: {
        trigger: band,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
    gsap.to(row2, {
      xPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: band,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }

  // B. Editorial Headline Clip-Path Masks (clean print reveal, not fade-up clone)
  gsap.utils.toArray('.clip-heading').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.75,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // C. Architectural Hairline Trace on Scroll
  gsap.utils.toArray('.draw-rule-scroll').forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      duration: 0.85,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: line,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // D. Methodology Scrubbed Ruler + Staggered Chapter Top Bars
  const rulerFill = document.getElementById('timeline-progress');
  const chaptersSec = document.getElementById('capitulos');
  if (rulerFill && chaptersSec) {
    gsap.to(rulerFill, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: chaptersSec,
        start: 'top 72%',
        end: 'bottom 78%',
        scrub: 0.5,
      },
    });
  }

  gsap.utils.toArray('.chapter-rule').forEach((bar, i) => {
    gsap.from(bar, {
      scaleX: 0,
      duration: 0.65,
      delay: i * 0.06,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: bar,
        start: 'top 92%',
        once: true,
      },
    });
  });
}

/* ==========================================================================
   7. Shared Layout Indicator Helper (FLIP-style layoutId movement)
   ========================================================================== */
function moveVerticalIndicator(listEl, indicatorEl, activeRow) {
  if (!listEl || !indicatorEl || !activeRow) return;
  const top = activeRow.offsetTop;
  const height = activeRow.offsetHeight;
  indicatorEl.style.transform = `translate3d(0, ${top}px, 0)`;
  indicatorEl.style.height = `${height}px`;
}

function moveHorizontalIndicator(tabsEl, indicatorEl, activeTab) {
  if (!tabsEl || !indicatorEl || !activeTab) return;
  const left = activeTab.offsetLeft;
  const width = activeTab.offsetWidth;
  indicatorEl.style.transform = `translate3d(${left}px, 0, 0)`;
  indicatorEl.style.width = `${width}px`;
}

/* ==========================================================================
   8. Live End-User Sales Agent Demo (Sofía · Kova Store, 4 Messages)
   ========================================================================== */
function getDemoSessionId() {
  let sid = localStorage.getItem('quimbai_demo_session');
  if (!sid) {
    sid = 'qai_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
    localStorage.setItem('quimbai_demo_session', sid);
  }
  return sid;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, (tag) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  }[tag] || tag));
}

function renderSimpleMarkdown(text) {
  let safe = escapeHTML(text || '');
  safe = safe.replace(
    /`([^`\n]+)`/g,
    '<code style="background:rgba(17,19,21,0.08);padding:0.1rem 0.35rem;font-family:\'IBM Plex Mono\',monospace;font-size:0.82em;">$1</code>'
  );
  safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)/g, '<em>$1</em>');

  const lines = safe.split('\n');
  let html = '';
  let inList = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      continue;
    }
    const bulletMatch = line.match(/^[-•*]\s+(.+)$/);
    if (bulletMatch) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }
      html += `<li>${bulletMatch[1]}</li>`;
    } else {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += `<p>${line}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

function initSupportAgentLive() {
  const chatStream = document.getElementById('chat-stream');
  const typingBox = document.getElementById('typing-box');
  const userInput = document.getElementById('agent-user-input');
  const charCounter = document.getElementById('char-counter');
  const sendBtn = document.getElementById('agent-send-btn');

  const latencyEl = document.getElementById('chat-latency-val');
  const modelEl = document.getElementById('chat-model-val');
  const quotaEl = document.getElementById('chat-quota-val');
  const quotaPill = document.getElementById('chat-quota-pill');

  if (!chatStream) return;

  let isWaiting = false;
  let limitReached = false;
  let maxChars = 280;

  if (userInput && charCounter) {
    userInput.addEventListener('input', () => {
      charCounter.textContent = `${userInput.value.length}/${maxChars}`;
    });
  }

  function scrollToBottom() {
    chatStream.scrollTop = chatStream.scrollHeight;
  }

  function setQuickButtonsDisabled(disabled) {
    document.querySelectorAll('.quick-opt-btn').forEach((b) => {
      b.disabled = disabled;
    });
  }

  function updateQuotaUI(remaining, limit) {
    if (quotaEl && typeof remaining === 'number' && typeof limit === 'number') {
      quotaEl.textContent = `${remaining} / ${limit}`;
    }
    if (quotaPill && typeof remaining === 'number' && typeof limit === 'number') {
      quotaPill.textContent = remaining === 0 ? 'DEMO COMPLETADA' : `${remaining} / ${limit} MENSAJES`;
      quotaPill.classList.toggle('sales-demo-pill--done', remaining === 0);
    }
    if (remaining === 0) {
      limitReached = true;
      setQuickButtonsDisabled(true);
      if (userInput) {
        userInput.disabled = true;
        userInput.placeholder = 'Demo de 4 mensajes completada — Solicite el suyo abajo';
      }
      if (charCounter) charCounter.classList.add('hidden');
      if (sendBtn) {
        sendBtn.disabled = false;
        sendBtn.className = 'ink-btn ink-btn--solid sales-send-btn';
        sendBtn.innerHTML = '<span>Ir al Formulario</span><i data-lucide="arrow-down-right" class="icon-xs"></i>';
        if (window.lucide) window.lucide.createIcons();
      }
    }
  }

  function appendBotMessage(htmlBody, meta = {}, showHandoff = false) {
    const row = document.createElement('div');
    row.className = 'chat-row chat-row--bot';

    const traceHtml = (meta.badge || meta.ragSource)
      ? `<div class="chat-action-trace">
           ${meta.badge ? `<span class="trace-pill trace-pill--ok">✓ ${escapeHTML(meta.badge)}</span>` : ''}
           ${meta.ragSource ? `<span class="trace-pill">${escapeHTML(meta.ragSource)}</span>` : ''}
           ${meta.latency ? `<span class="trace-pill">${escapeHTML(meta.latency)}</span>` : ''}
         </div>`
      : '';

    const handoffHtml = showHandoff
      ? `<div class="sales-handoff-box">
           <div class="sales-handoff-text">
             <strong>¿Le gustaría este mismo agente vendiendo 24/7 en su negocio y WhatsApp?</strong>
             Lo conectamos a su catálogo, precios y agenda real.
           </div>
           <button type="button" class="ink-btn ink-btn--brass" style="min-height:40px;padding:0.55rem 0.95rem;font-size:0.72rem;"
             onclick="window.goToContactWithSummary('chatbots')">
             <span>Quiero este Agente</span>
             <i data-lucide="arrow-down-right" class="icon-xs"></i>
           </button>
         </div>`
      : '';

    row.innerHTML = `
      <div class="chat-msg chat-msg--bot">
        ${htmlBody}
        ${traceHtml}
        ${handoffHtml}
      </div>
    `;

    if (typingBox) {
      chatStream.insertBefore(row, typingBox);
    } else {
      chatStream.appendChild(row);
    }
    scrollToBottom();
    if (window.lucide) window.lucide.createIcons();
  }

  window.goToContactWithSummary = function (interestVal = 'chatbots') {
    window.presetContactSolution(interestVal);
    const notesEl = document.getElementById('notes');
    if (notesEl && !notesEl.value.trim()) {
      const extra = recentDemoQueries.length > 0
        ? ` Probé el agente de ventas demo consultando: ${recentDemoQueries.slice(-3).join(' | ')}.`
        : '';
      notesEl.value = `Quiero implementar un agente de ventas con IA similar al demo de Kova Store en mi negocio (Web / WhatsApp).${extra}`;
    }
  };

  fetch(`${API_BASE}/api/demo/status`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      if (typeof data.max_chars === 'number') {
        maxChars = data.max_chars;
        if (userInput) userInput.setAttribute('maxlength', String(maxChars));
        if (charCounter) charCounter.textContent = `0/${maxChars}`;
      }
      updateQuotaUI(data.remaining, data.limit);
    })
    .catch(() => {});

  window.submitSalesPrompt = async function (overrideText = null) {
    if (isWaiting) return;

    if (limitReached) {
      window.goToContactWithSummary('chatbots');
      return;
    }

    const rawText = overrideText || (userInput ? userInput.value.trim() : '');
    const text = rawText.slice(0, maxChars).trim();
    if (!text) return;

    if (userInput) {
      userInput.value = '';
      if (charCounter) charCounter.textContent = `0/${maxChars}`;
    }
    recentDemoQueries.push(text);

    // Render user bubble
    const userRow = document.createElement('div');
    userRow.className = 'chat-row chat-row--user';
    userRow.innerHTML = `<div class="chat-msg chat-msg--user"><p>${escapeHTML(text)}</p></div>`;
    if (typingBox) {
      chatStream.insertBefore(userRow, typingBox);
      typingBox.classList.add('active');
    } else {
      chatStream.appendChild(userRow);
    }
    scrollToBottom();

    isWaiting = true;
    setQuickButtonsDisabled(true);
    if (sendBtn) sendBtn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/api/demo/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          session_id: getDemoSessionId(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (typingBox) typingBox.classList.remove('active');

      if (res.status === 429) {
        if (typeof data.remaining === 'number' && typeof data.limit === 'number') {
          updateQuotaUI(data.remaining, data.limit);
        }
        appendBotMessage(
          `<p>${escapeHTML(data.message || 'Has completado los 4 mensajes de demostración.')}</p>`,
          { badge: data.limit_reached ? 'Demo Finalizada' : 'Espera breve' },
          Boolean(data.limit_reached)
        );
        return;
      }

      if (!res.ok) {
        appendBotMessage(
          `<p>${escapeHTML(data.detail || 'No pudimos conectar con Sofía en este momento. Intenta de nuevo en unos segundos.')}</p>`,
          { badge: 'Reintentar' },
          false
        );
        return;
      }

      if (latencyEl && data.latency) latencyEl.textContent = data.latency;
      if (modelEl && data.model) modelEl.textContent = data.model;
      if (typeof data.remaining === 'number' && typeof data.limit === 'number') {
        updateQuotaUI(data.remaining, data.limit);
      }

      appendBotMessage(
        renderSimpleMarkdown(data.reply),
        {
          badge: data.badge,
          ragSource: data.rag_source,
          latency: data.latency,
        },
        Boolean(data.limit_reached || data.suggest_contact)
      );
    } catch (_err) {
      if (typingBox) typingBox.classList.remove('active');
      appendBotMessage(
        '<p>Error de conexión temporal. Intenta enviar tu mensaje nuevamente.</p>',
        { badge: 'Sin conexión' },
        false
      );
    } finally {
      isWaiting = false;
      if (!limitReached) {
        setQuickButtonsDisabled(false);
        if (sendBtn) sendBtn.disabled = false;
      }
    }
  };
}

/* ==========================================================================
   9. Five Pillars Spec Sheet + Shared Sliding Tab Background
   ========================================================================== */
const PILLARS_DATA = {
  chatbots: {
    id: 'chatbots',
    code: 'PILAR 01 / AGENTES AUTÓNOMOS',
    title: 'Chatbots & Agentes de IA con RAG Corporativo',
    tagline: 'Del bot que repite "marque 1 o 2" al agente que lee su documentación y ejecuta tareas reales.',
    description: 'Desplegamos agentes de IA fundamentados en arquitectura RAG conectados a SharePoint, Confluence, Jira, WhatsApp y Telegram. Responden con citas verificables y resuelven hasta el 85% de solicitudes Nivel 1 en segundos.',
    tradicional: {
      title: 'Chatbots Tradicionales',
      points: [
        'Árboles rígidos de opciones que frustran al usuario sin resolver el problema.',
        'Respuestas genéricas desconectadas de sus políticas, manuales y APIs.',
        'Derivan el 100% de las solicitudes a ingenieros humanos.',
      ],
    },
    quimbai: {
      title: 'Arquitectura QuimbAI',
      points: [
        'Conexión directa a SharePoint, Confluence y bases internas con citas trazables.',
        'Auto-resolución real de tickets Nivel 1 (VPN, Entra ID, accesos y consultas operativas).',
        'Operación omnicanal 24/7 en Web, WhatsApp, Telegram, Teams y Slack.',
      ],
    },
    metric: { value: '85%', label: 'Tickets Nivel 1 resueltos sin intervención de técnico humano' },
    interestValue: 'chatbots',
  },
  itsm: {
    id: 'itsm',
    code: 'PILAR 02 / GESTIÓN DE SERVICIOS TI',
    title: 'Automatización ITSM & Mesas de Ayuda Ágiles',
    tagline: 'Triaje inmediato, playbooks automáticos y cumplimiento estricto de SLAs bajo ITIL v4.',
    description: 'Modernizamos mesas de servicio sobre Jira Service Management, ServiceNow y Zendesk. Automatizamos clasificación por impacto/urgencia, enrutamiento inteligente y remediación de incidencias estándar.',
    tradicional: {
      title: 'Mesas Humanas Tradicionales',
      points: [
        'Bolsas de horas mensuales costosas que crecen con cada cuello de botella.',
        'Ingenieros calificados atrapados en reseteos de claves y tareas repetitivas.',
        'Colas acumuladas sin priorización automática por impacto al negocio.',
      ],
    },
    quimbai: {
      title: 'Arquitectura QuimbAI',
      points: [
        'Clasificación P1–P4 y creación/enrutamiento automático en Jira o ServiceNow.',
        'Disparadores de auto-cierre con validación de identidad corporativa.',
        'Equipo de TI liberado para proyectos estratégicos e innovación.',
      ],
    },
    metric: { value: '-85%', label: 'Reducción en tiempo promedio de resolución (MTTR)' },
    interestValue: 'itsm',
  },
  itam: {
    id: 'itam',
    code: 'PILAR 03 / CONTROL DE ACTIVOS',
    title: 'Gestión y Auditoría de Activos TI (ITAM)',
    tagline: 'Trazabilidad total del parque tecnológico y recuperación directa de presupuesto Cloud.',
    description: 'Inventario centralizado del ciclo de vida de hardware y auditoría continua de suscripciones (Microsoft 365, Adobe, Salesforce, Power BI) para revocar licencias ociosas y cuentas inactivas.',
    tradicional: {
      title: 'Renting y Hojas de Cálculo',
      points: [
        'Equipos en inventario sin responsable claro ni control de garantías.',
        'Licencias M365 y SaaS pagadas mes a mes a personal ya desvinculado.',
        'Exposición a sanciones en auditorías de fabricantes de software.',
      ],
    },
    quimbai: {
      title: 'Arquitectura QuimbAI',
      points: [
        'Inventario vivo y automatizado de equipos, contratos y software instalado.',
        'Detección de cuentas sin uso (>60 días) para revocación inmediata.',
        'Ahorro financiero medible y auditable desde el primer mes.',
      ],
    },
    metric: { value: '32%', label: 'Ahorro anual directo en licenciamiento y software ocioso' },
    interestValue: 'itam',
  },
  datos: {
    id: 'datos',
    code: 'PILAR 04 / INTELIGENCIA OPERATIVA',
    title: 'Análisis de Datos & Business Intelligence (BI)',
    tagline: 'De reportes mensuales manuales en Excel a telemetría viva conectada a su operación.',
    description: 'Tableros ejecutivos en Power BI sincronizados por API con Jira, ServiceNow, M365 y bases internas para monitorear SLAs minuto a minuto, detectar fallas recurrentes y cruzar costos con desempeño.',
    tradicional: {
      title: 'Reportes Estáticos',
      points: [
        'Consolidaciones manuales entregadas cuando el problema ya impactó.',
        'Datos fragmentados entre mesa de ayuda, licencias y presupuesto.',
        'Decisiones directivas basadas en percepciones y no en datos vivos.',
      ],
    },
    quimbai: {
      title: 'Arquitectura QuimbAI',
      points: [
        'Dashboards en Power BI actualizados en tiempo real desde sus APIs.',
        'Alertas predictivas ante desviaciones de SLA y cuellos de botella.',
        'Visibilidad gerencial consolidada para tomar decisiones rápidas.',
      ],
    },
    metric: { value: '-40%', label: 'Tiempo gerencial ahorrado en preparación de reportes' },
    interestValue: 'datos',
  },
  auditoria: {
    id: 'auditoria',
    code: 'PILAR 05 / GOBIERNO & SEGURIDAD',
    title: 'Auditoría Continua, Seguridad & Cumplimiento',
    tagline: 'Gobierno permanente y registro forense de cada acceso y cada acción automatizada.',
    description: 'Supervisión continua de accesos privilegiados, bitácora inmutable de ejecuciones de agentes y cumplimiento permanente alineado a estándares ITIL v4 e ISO 27001.',
    tradicional: {
      title: 'Auditorías de Papel',
      points: [
        'Recolección manual de evidencias a último minuto antes de la auditoría anual.',
        'Accesos de personal desvinculado activos por desconexión RRHH–TI.',
        'Poca trazabilidad de cambios críticos en credenciales o infraestructura.',
      ],
    },
    quimbai: {
      title: 'Arquitectura QuimbAI',
      points: [
        'Monitoreo automatizado de permisos en Active Directory y Microsoft Entra ID.',
        'Registro auditable de cada consulta RAG, ticket y automatización ejecutada.',
        'Evidencia ejecutiva lista para inspección normativa 24/7.',
      ],
    },
    metric: { value: '100%', label: 'Trazabilidad forense y cumplimiento continuo ITIL / ISO' },
    interestValue: 'integral',
  },
};

let currentPillarId = null;

function initPillarSpecSystem() {
  const tabsEl = document.getElementById('pillar-tabs');
  const indicatorEl = document.getElementById('pillar-indicator');

  const syncTabIndicator = () => {
    const activeTab = tabsEl?.querySelector('.pillar-tab.active');
    moveHorizontalIndicator(tabsEl, indicatorEl, activeTab);
  };

  window.selectPuzzlePiece = function (pieceId, isInitial = false) {
    if (pieceId === currentPillarId && !isInitial) return;
    const data = PILLARS_DATA[pieceId];
    if (!data) return;
    currentPillarId = pieceId;

    document.querySelectorAll('.pillar-tab').forEach((tab) => {
      const active = tab.getAttribute('data-piece') === pieceId;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    syncTabIndicator();

    const viewer = document.getElementById('puzzle-detail-card');
    if (!viewer) return;

    viewer.innerHTML = `
      <div class="spec-inner">
        <div class="spec-header-band">
          <div class="spec-title-cell">
            <span class="mono-kicker">${escapeHTML(data.code)}</span>
            <h3 class="spec-title">${escapeHTML(data.title)}</h3>
            <p class="spec-tagline">${escapeHTML(data.tagline)}</p>
          </div>
          <div class="spec-metric-cell">
            <div class="spec-metric-val">${escapeHTML(data.metric.value)}</div>
            <div class="spec-metric-lbl">${escapeHTML(data.metric.label)}</div>
          </div>
        </div>

        <p class="spec-summary-band">${escapeHTML(data.description)}</p>

        <div class="spec-compare-grid">
          <div class="spec-col">
            <h4 class="spec-col-title spec-col-title--trad">✕ ${escapeHTML(data.tradicional.title)}</h4>
            <ul class="spec-points">
              ${data.tradicional.points.map((pt) => `
                <li><span class="point-mark point-mark--no">—</span><span>${escapeHTML(pt)}</span></li>
              `).join('')}
            </ul>
          </div>

          <div class="spec-col">
            <h4 class="spec-col-title spec-col-title--quimb">✓ ${escapeHTML(data.quimbai.title)}</h4>
            <ul class="spec-points">
              ${data.quimbai.points.map((pt) => `
                <li><span class="point-mark point-mark--yes">+</span><span>${escapeHTML(pt)}</span></li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="spec-footer-band">
          <span>¿Quiere implementar <strong>${escapeHTML(data.title)}</strong> en su organización?</span>
          <button type="button" class="ink-btn ink-btn--solid" onclick="presetContactSolution('${data.interestValue}')">
            <span>Solicitar Asesoría</span>
            <i data-lucide="arrow-up-right" class="icon-xs"></i>
          </button>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  };

  window.addEventListener('resize', syncTabIndicator, { passive: true });
  window.selectPuzzlePiece('chatbots', true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(syncTabIndicator));
  }
}

window.presetContactSolution = function (val) {
  const select = document.getElementById('interest');
  if (select) select.value = val;
  const contactSec = document.getElementById('contacto');
  if (!contactSec) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(contactSec, { offset: -76 });
  } else {
    contactSec.scrollIntoView({ behavior: 'smooth' });
  }
};

/* ==========================================================================
   10. Real Contact Form Submission (/api/contact)
   ========================================================================== */
window.handleFormSubmit = async function () {
  const submitBtn = document.getElementById('submit-btn');
  const msgEl = document.getElementById('form-msg');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneCodeInput = document.getElementById('phone-code');
  const phoneInput = document.getElementById('phone');
  const interestInput = document.getElementById('interest');
  const notesInput = document.getElementById('notes');

  const rawPhone = phoneInput ? phoneInput.value.trim() : '';
  const phoneCode = phoneCodeInput ? phoneCodeInput.value.trim() : '+57';
  const fullPhone = rawPhone
    ? (rawPhone.startsWith('+') ? rawPhone : `${phoneCode} ${rawPhone}`)
    : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Enviando Solicitud...</span>';
  }

  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nameInput ? nameInput.value.trim() : '',
        email: emailInput ? emailInput.value.trim() : '',
        phone: fullPhone,
        interest: interestInput ? interestInput.value : 'integral',
        notes: notesInput ? notesInput.value.trim() : '',
        chat_summary: recentDemoQueries.slice(-5).join(' | '),
      }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Solicitud Registrada</span><i data-lucide="check" class="icon-sm"></i>';
      }
      if (msgEl) {
        msgEl.textContent = data.message || '¡Gracias! Hemos recibido tu solicitud.';
        msgEl.classList.remove('hidden');
      }
      document.getElementById('contact-form')?.reset();
      if (window.lucide) window.lucide.createIcons();
    } else {
      throw new Error(data.detail || 'Error al registrar la solicitud.');
    }
  } catch (_err) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Solicitar Diagnóstico y Demo</span><i data-lucide="arrow-up-right" class="icon-sm"></i>';
      if (window.lucide) window.lucide.createIcons();
    }
    if (msgEl) {
      msgEl.textContent = 'No se pudo enviar la solicitud en este momento. Intenta de nuevo.';
      msgEl.classList.remove('hidden');
    }
  }
};

/* ==========================================================================
   11. Dynamic Year
   ========================================================================== */
function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
