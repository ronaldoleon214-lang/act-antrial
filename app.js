document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const scrollProgress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  });

  navToggle?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 1. Interactive 90-Day Horizon Chart (Section 01)
  const horizons = {
    m1: {
      title: 'Mes 1: Claridad y CV Maestro',
      note: 'Estructuras tu Fuente de Verdad y filtras tus primeras 10 vacantes con Match Antrial. Dejas de disparar a ciegas.',
      cx: 110,
      cy: 84,
    },
    m2: {
      title: 'Mes 2: Entrevistas calificadas',
      note: 'Con Kits dirigidos y networking directo a Hiring Managers, tu tasa de respuesta sube hasta 3.4× frente al envío masivo.',
      cx: 205,
      cy: 45,
    },
    m3: {
      title: 'Mes 3: Cierre de ofertas',
      note: 'Sistema ACT (34% tasa de entrevista) vs. Envío masivo (4%). En el tercer mes llegas con procesos finales y comparación de ofertas.',
      cx: 308,
      cy: 14,
    },
  };

  const chartTitle = document.getElementById('chartTitle');
  const chartNote = document.getElementById('chartNote');
  const chartDot = document.getElementById('chartDot');
  const horizonBtns = document.querySelectorAll('.horizon-btn');

  if (chartDot) {
    chartDot.style.transition = 'cx 0.45s cubic-bezier(0.22, 1, 0.36, 1), cy 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
  }

  horizonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const h = horizons[btn.dataset.horizon];
      if (!h) return;
      horizonBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      chartTitle.textContent = h.title;
      chartNote.textContent = h.note;
      chartDot?.setAttribute('cx', String(h.cx));
      chartDot?.setAttribute('cy', String(h.cy));
    });
  });

  // 2. Interactive RUTA Stepper (Section 02)
  const rutaOrder = ['r', 'u', 't', 'a'];
  const rutaData = {
    r: {
      code: 'ETAPA 01 DE 04 · REENCUADRA',
      title: 'Construye tu CV Maestro como Fuente de Verdad',
      desc: 'Antes de tocar una sola vacante, ordenamos tu trayectoria en logros cuantificados, competencias reales y narrativa ejecutiva. Todo lo que ACT genere después parte exclusivamente de aquí.',
      d1Label: 'Módulo 01 · Perfil Profesional',
      d1Val: 'Define rol objetivo, industria, rango salarial y propuesta de valor.',
      d2Label: 'Módulo 02 · CV Maestro',
      d2Val: 'Repositorio maestro verificado: 0 alucinaciones, 100% defendible.',
      nextLabel: 'Siguiente: U · Ubica →',
      nextKey: 'u',
    },
    u: {
      code: 'ETAPA 02 DE 04 · UBICA',
      title: 'Filtra oportunidades antes de invertir horas',
      desc: 'Pega cualquier vacante y deja que Match Antrial la contraste contra tu CV Maestro. Sabrás en segundos dónde tienes ventaja real y qué brechas conviene cubrir.',
      d1Label: 'Módulo 03 · Match Antrial',
      d1Val: 'Diagnóstico de compatibilidad estructural y lectura de requisitos críticos.',
      d2Label: 'Decisión de foco',
      d2Val: 'Ahorra hasta 65% del tiempo descartando vacantes de bajo encaje.',
      nextLabel: 'Siguiente: T · Traza →',
      nextKey: 't',
    },
    t: {
      code: 'ETAPA 03 DE 04 · TRAZA',
      title: 'Activa candidaturas dirigidas y contacto directo',
      desc: 'Genera tu Kit de Postulación por vacante y abre conversaciones estratégicas con quienes toman la decisión, sin sonar genérico.',
      d1Label: 'Módulo 04 · Kit de Postulación',
      d1Val: 'CV dirigido, carta ejecutiva y correo adaptados al reto del puesto.',
      d2Label: 'Módulo 05 · Networking',
      d2Val: 'Mensajes concretos para llegar a Hiring Managers y referidos.',
      nextLabel: 'Siguiente: A · Asegura →',
      nextKey: 'a',
    },
    a: {
      code: 'ETAPA 04 DE 04 · ASEGURA',
      title: 'Domina la entrevista y negocia con números',
      desc: 'Llega a las rondas finales con historias STAR probadas y compara tus ofertas lado a lado para cerrar un mejor paquete total.',
      d1Label: 'Módulo 06 · Entrevistas STAR',
      d1Val: 'Banco de casos reales de liderazgo y respuesta a objeciones.',
      d2Label: 'Módulos 07 y 08 · Oferta y Decisión',
      d2Val: 'Matriz comparativa de compensación y guion de negociación (+22% prom.).',
      nextLabel: 'Volver al inicio: R · Reencuadra ↺',
      nextKey: 'r',
    },
  };

  const rutaDetail = document.getElementById('rutaDetail');
  const rutaBtns = document.querySelectorAll('.ruta-step-btn');

  function renderRuta(key) {
    const r = rutaData[key];
    if (!r || !rutaDetail) return;
    rutaBtns.forEach((b) => {
      const isMatch = b.dataset.ruta === key;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });

    rutaDetail.innerHTML = `
      <div>
        <span class="kicker kicker--gold">${r.code}</span>
        <h3 class="font-display" style="font-size: 1.75rem; margin: 10px 0 12px;">${r.title}</h3>
        <p style="font-size: 0.96rem; color: rgba(255,255,255,0.82);">${r.desc}</p>
      </div>
      <div class="ruta-deliverables">
        <div class="deliv-item">
          <div class="deliv-item__label">${r.d1Label}</div>
          <div style="font-size: 0.88rem; color: rgba(255,255,255,0.86);">${r.d1Val}</div>
        </div>
        <div class="deliv-item">
          <div class="deliv-item__label">${r.d2Label}</div>
          <div style="font-size: 0.88rem; color: rgba(255,255,255,0.86);">${r.d2Val}</div>
        </div>
      </div>
      <button class="ruta-next-btn" data-next="${r.nextKey}">${r.nextLabel}</button>
    `;

    rutaDetail.querySelector('.ruta-next-btn')?.addEventListener('click', (e) => {
      renderRuta(e.currentTarget.dataset.next);
    });
  }

  rutaBtns.forEach((btn) => btn.addEventListener('click', () => renderRuta(btn.dataset.ruta)));
  renderRuta('r');

  // 3. Live Role Simulator (Independent Left Score + Distinct Right Output Views)
  const roles = {
    ops: {
      title: 'Director de Operaciones · Empresa SaaS B2B',
      score: 94,
      fitText: '11 de 12 criterios cubiertos sobre tu CV Maestro',
      skills: [
        { name: 'Liderazgo operativo (+35 personas)', pct: 98 },
        { name: 'Eficiencia de costos y margen P&L', pct: 94 },
        { name: 'Escalamiento multi-país', pct: 90 },
      ],
      kit: {
        headline: 'Extracto de CV Dirigido generado',
        quote: '"Lideré la operación regional de 35 personas en 3 países, reduciendo 18% el costo operativo anual sin afectar el SLA de entrega."',
        tags: ['✓ -18% OPEX verificado', '✓ 35 personas', '✓ 0 logros inventados'],
        footer: 'Listo en 45 seg · Adaptado al vocabulario exacto de la vacante.',
      },
      star: {
        headline: 'Caso STAR listo para tu entrevista',
        s: 'Retrasos del 14% en entregas Q2 por cuellos de botella.',
        t: 'Estabilizar SLA por encima del 98% en 90 días.',
        a: 'Tablero semanal de proveedores y reasignación de rutas.',
        r: '99.2% entregas a tiempo y -18% en costo operativo.',
        footer: 'Incluye 4 respuestas ante objeciones comunes de dirección.',
      },
      oferta: {
        headline: 'Calibración de compensación y palanca',
        rows: [
          { k: 'Base anual ofertado', v: 'USD 95,000' },
          { k: 'Palanca sugerida por ACT', v: '+ Bono OPEX 15% + Híbrido' },
          { k: 'Paquete total negociado', v: 'USD 115,900 (+22%)' },
        ],
        footer: 'Guion paso a paso para responder sin fricción.',
      },
    },
    pm: {
      title: 'Head of Product · Fintech Regional',
      score: 91,
      fitText: '10 de 11 criterios cubiertos sobre tu CV Maestro',
      skills: [
        { name: 'Lanzamiento de producto 0→1', pct: 96 },
        { name: 'Retención y métricas de crecimiento', pct: 92 },
        { name: 'Gobierno con C-Level y Tecnología', pct: 88 },
      ],
      kit: {
        headline: 'Extracto de CV Dirigido generado',
        quote: '"Lancé producto digital 0→1 superando 40K usuarios activos en 6 meses y elevando la retención neta en +24%."',
        tags: ['✓ +40K usuarios', '✓ +24% retención', '✓ 0 logros inventados'],
        footer: 'Listo en 45 seg · Adaptado a Fintech y métricas de producto.',
      },
      star: {
        headline: 'Caso STAR listo para tu entrevista',
        s: 'Recorte de 30% en presupuesto de ingeniería en Q1.',
        t: 'Mantener el lanzamiento clave sin sacrificar adopción.',
        a: 'Poda de 40% de features de bajo ROI con data de uso.',
        r: 'Time-to-market 2× más rápido y +24% retención.',
        footer: 'Incluye 4 respuestas ante objeciones de stakeholders.',
      },
      oferta: {
        headline: 'Calibración de compensación y palanca',
        rows: [
          { k: 'Base anual ofertado', v: 'USD 105,000' },
          { k: 'Palanca sugerida por ACT', v: '+ Equity 4 años + Revisión 6m' },
          { k: 'Paquete total negociado', v: 'USD 128,100 (+22%)' },
        ],
        footer: 'Guion paso a paso para negociar equity y revisión.',
      },
    },
    fin: {
      title: 'VP Finance · Consumo Masivo',
      score: 96,
      fitText: '12 de 12 criterios clave cubiertos sobre tu CV Maestro',
      skills: [
        { name: 'FP&A regional y control presupuestal', pct: 98 },
        { name: 'Reestructura de deuda y tesorería', pct: 96 },
        { name: 'Auditorías Big Four y compliance', pct: 94 },
      ],
      kit: {
        headline: 'Extracto de CV Dirigido generado',
        quote: '"Estructuré línea de crédito por USD 12M con banca corporativa y lideré auditorías regionales Big Four con cero salvedades."',
        tags: ['✓ USD 12M crédito', '✓ Big Four', '✓ 0 logros inventados'],
        footer: 'Listo en 45 seg · Enfoque en flujo de caja y gobierno.',
      },
      star: {
        headline: 'Caso STAR listo para tu entrevista',
        s: 'Vencimiento de deuda de corto plazo con tasa alta.',
        t: 'Refinanciar sin comprometer capital de trabajo.',
        a: 'Modelo de flujo a 36 meses y licitación con 4 bancos.',
        r: 'Línea de USD 12M aprobada y -210 bps en tasa.',
        footer: 'Incluye 4 respuestas ante comité directivo.',
      },
      oferta: {
        headline: 'Calibración de compensación y palanca',
        rows: [
          { k: 'Base anual ofertado', v: 'USD 120,000' },
          { k: 'Palanca sugerida por ACT', v: '+ Bono garantizado año 1' },
          { k: 'Paquete total negociado', v: 'USD 153,600 (+28%)' },
        ],
        footer: 'Guion paso a paso para comité de compensación.',
      },
    },
  };

  const simCanvas = document.getElementById('simCanvas');
  const rolePills = document.querySelectorAll('.role-pill');
  let currentRole = 'ops';
  let currentOutput = 'kit';

  function buildRightHTML(d) {
    let bodyHTML = '';
    let footerText = '';

    if (currentOutput === 'kit') {
      footerText = d.kit.footer;
      bodyHTML = `
        <div style="font-family: var(--font-display); font-size: 1.25rem; color: var(--navy);">${d.kit.headline}</div>
        <div class="sim-cv-preview">${d.kit.quote}</div>
        <div class="sim-tags">${d.kit.tags.map((t) => `<span class="sim-tag">${t}</span>`).join('')}</div>
      `;
    } else if (currentOutput === 'star') {
      footerText = d.star.footer;
      bodyHTML = `
        <div style="font-family: var(--font-display); font-size: 1.25rem; color: var(--navy);">${d.star.headline}</div>
        <div class="sim-star-list">
          <div class="sim-star-item"><strong>S:</strong>${d.star.s}</div>
          <div class="sim-star-item"><strong>T:</strong>${d.star.t}</div>
          <div class="sim-star-item"><strong>A:</strong>${d.star.a}</div>
          <div class="sim-star-item"><strong>R:</strong>${d.star.r}</div>
        </div>
      `;
    } else {
      footerText = d.oferta.footer;
      bodyHTML = `
        <div style="font-family: var(--font-display); font-size: 1.25rem; color: var(--navy);">${d.oferta.headline}</div>
        <div class="sim-offer-table">
          ${d.oferta.rows.map((r) => `<div class="sim-offer-row"><span>${r.k}</span><strong>${r.v}</strong></div>`).join('')}
        </div>
      `;
    }

    return `
      <div>
        <div class="sim-subtabs" role="tablist">
          <button class="sim-subtab ${currentOutput === 'kit' ? 'active' : ''}" data-out="kit" role="tab">01 · Kit Dirigido</button>
          <button class="sim-subtab ${currentOutput === 'star' ? 'active' : ''}" data-out="star" role="tab">02 · Entrevistas STAR</button>
          <button class="sim-subtab ${currentOutput === 'oferta' ? 'active' : ''}" data-out="oferta" role="tab">03 · Negociación</button>
        </div>
        ${bodyHTML}
      </div>
      <div style="font-size: 0.8rem; color: var(--teal); font-weight: 600; border-top: 1px solid var(--hairline); padding-top: 12px;">
        ${footerText}
      </div>
    `;
  }

  function bindSubtabs() {
    simCanvas.querySelectorAll('.sim-subtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentOutput = btn.dataset.out;
        const rightEl = simCanvas.querySelector('.sim-output');
        if (rightEl) {
          rightEl.innerHTML = buildRightHTML(roles[currentRole]);
          bindSubtabs();
        }
      });
    });
  }

  function renderSim() {
    const d = roles[currentRole];
    if (!d || !simCanvas) return;

    rolePills.forEach((p) => {
      const isMatch = p.dataset.role === currentRole;
      p.classList.toggle('active', isMatch);
      p.setAttribute('aria-selected', String(isMatch));
    });

    simCanvas.innerHTML = `
      <div class="sim-left">
        <div>
          <span class="kicker kicker--gold">DIAGNÓSTICO MATCH ANTRIAL</span>
          <h3 class="font-display" style="font-size: 1.55rem; color: var(--white); margin: 8px 0 6px;">${d.title}</h3>
          <div class="sim-gauge-wrap">
            <svg class="gauge-svg" viewBox="0 0 84 84" aria-hidden="true">
              <circle class="gauge-track" cx="42" cy="42" r="36" />
              <circle class="gauge-fill" cx="42" cy="42" r="36" />
            </svg>
            <div>
              <div class="gauge-label">${d.score}%</div>
              <div style="font-size: 0.84rem; font-weight: 600; color: var(--white);">Compatibilidad estructural</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.72); margin-top: 2px;">${d.fitText}</div>
            </div>
          </div>

          <div class="sim-skills">
            ${d.skills
              .map(
                (s) => `
              <div class="sim-skill-row">
                <div style="display: flex; justify-content: space-between;">
                  <span>${s.name}</span>
                  <strong style="color: var(--gold);">${s.pct}%</strong>
                </div>
                <div class="sim-skill-track">
                  <div class="sim-skill-fill" style="width: ${s.pct}%;"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="font-size: 0.82rem; font-weight: 700; color: var(--navy-deep); background: var(--gold); padding: 9px 14px; border-radius: 6px; width: fit-content;">
          ✓ Veredicto: Postular con Kit Dirigido
        </div>
      </div>

      <div class="sim-output">
        ${buildRightHTML(d)}
      </div>
    `;

    requestAnimationFrame(() => {
      const gauge = simCanvas.querySelector('.gauge-fill');
      if (gauge) {
        const circumference = 226;
        gauge.style.strokeDashoffset = String(circumference - (circumference * d.score) / 100);
      }
    });

    bindSubtabs();
  }

  rolePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      currentRole = pill.dataset.role;
      renderSim();
    });
  });
  renderSim();

  // 4. Case Spotlight Switcher (Section 04)
  const cases = [
    {
      quote: '"Con Match Antrial dejé de perder semanas en vacantes sin encaje y con el Kit dirigido pasé de cero respuestas a 4 procesos finales en 5 semanas."',
      author: 'Mariana G. · Gerente Sr. → Directora de Operaciones',
      outcome: 'Resultado: 2 ofertas cerradas · +24% compensación',
    },
    {
      quote: '"Lo que más valoro es que no inventa nada en tu CV. Ordena tus logros reales y te prepara con historias STAR que realmente puedes defender."',
      author: 'Carlos M. · Lead PM → Head of Product',
      outcome: 'Resultado: Rol directivo asegurado en 48 días',
    },
    {
      quote: '"El módulo de Oferta y Negociación me dio la claridad exacta para negociar bono y paquete base en lugar de aceptar la primera cifra."',
      author: 'Sofía R. · Finance Manager → VP Finance',
      outcome: 'Resultado: +28% paquete anual negociado',
    },
  ];

  const caseBtns = document.querySelectorAll('.case-btn');
  const caseQuote = document.getElementById('caseQuote');
  const caseAuthor = document.getElementById('caseAuthor');
  const caseOutcome = document.getElementById('caseOutcome');

  caseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = cases[Number(btn.dataset.case)];
      if (!c) return;
      caseBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      caseQuote.textContent = c.quote;
      caseAuthor.textContent = c.author;
      caseOutcome.textContent = c.outcome;
    });
  });

  // 5. Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal, #chartBox').forEach((el) => observer.observe(el));

  // 6. FAQ Accordion
  const faqBoxes = document.querySelectorAll('.faq-box');
  faqBoxes.forEach((box) => {
    const btn = box.querySelector('.faq-btn');
    btn?.addEventListener('click', () => {
      const isOpen = box.classList.contains('open');
      faqBoxes.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        box.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
