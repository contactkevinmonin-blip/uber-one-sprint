// Données des 4 personas validés (tarif unique transparent : 5,99 €/mois)
const PERSONAS = {
  curieux: {
    id: 'curieux',
    label: 'Le curieux one-shot',
    planName: 'Uber One Flex',
    price: 5.99,
    tagline: 'Commander librement sans engagement pesant.',
    perks: [
      '1 commande par mois SANS minimum d\'achat à 0 € de livraison',
      'Pause en 1 clic : gelez votre abonnement 1 mois sans perdre vos avantages',
      '0 € de livraison et 5 % en Uber Cash sur les trajets inclus'
    ],
    why: 'Lever le minimum d\'achat une fois par mois déclenche le réflexe d\'ouvrir l\'app même pour un café ou un snack.',
    notifs: [
      { type: 'Rappel d\'avantage', time: 'J+10', text: 'Votre livraison sans minimum d\'achat du mois est disponible. Un café ou un dessert livré à 0 € suffit pour en profiter.' },
      { type: 'Transparence', time: 'J-5', text: 'Mois calme ? Vous pouvez mettre votre abonnement à 5,99 €/mois en pause 1 mois en un clic depuis votre suivi.' }
    ],
    memoryReward: {
      title: '1 boisson chaude offerte chez Starbucks (dès 12 €)',
      desc: 'Combinable avec votre commande mensuelle sans minimum d\'achat Uber One Flex. Coût pour Uber : 0 €.'
    }
  },
  gros: {
    id: 'gros',
    label: 'Le gros mangeur',
    planName: 'Uber One Express / VIP',
    price: 5.99,
    tagline: 'Rapidité et confort aux heures de pointe.',
    perks: [
      'Livraison Prioritaire incluse entre 19h et 21h30 (valeur 1,99 € à 2,99 €/commande)',
      'Garantie Zéro Friction : retard > 15 min = crédit Uber Cash automatique',
      'Accès anticipé aux nouveaux restaurants et créneaux Courses'
    ],
    why: 'Le gain de temps et la tranquillité aux heures de pointe verrouillent la fidélité face à Deliveroo, au prix officiel de 5,99 €/mois.',
    notifs: [
      { type: 'Confort VIP', time: 'Ven. 19h15', text: 'Votre file prioritaire Express est active ce soir : passez en tête des livraisons sans supplément.' },
      { type: 'Zéro Friction', time: 'Après commande', text: 'Retard de 18 min constaté : 3,00 € d\'Uber Cash viennent d\'être crédités automatiquement.' }
    ],
    memoryReward: {
      title: '1 dessert offert chez Burger King (dès 15 €)',
      desc: 'Valable ce soir avec votre livraison prioritaire Express / VIP incluse. Co-financé par Burger King.'
    }
  },
  rationnel: {
    id: 'rationnel',
    label: 'Le rationnel',
    planName: 'Uber One Sérénité',
    price: 5.99,
    tagline: 'Mathématiquement impossible à perdre.',
    perks: [
      'Garantie 100 % Amorti ou Converti : si vous économisez moins de 5,99 €, la différence est créditée en Uber Cash',
      'Double crédit trajet (10 % au lieu de 5 %) sur 1 trajet clé par mois',
      'Bilan mensuel certifié dans votre suivi'
    ],
    why: 'Supprime l\'angoisse de payer à perte à 5,99 €/mois. L\'Uber Cash reversé reste chez Uber et déclenche une commande le mois suivant.',
    notifs: [
      { type: 'Bilan de valeur', time: 'J-5', text: 'Il vous manque 1,19 € pour amortir vos 5,99 €. Sinon, la différence vous sera créditée en Uber Cash le mois suivant.' },
      { type: 'Récap mensuel', time: 'Fin de mois', text: 'Bilan certifié : 12,40 € économisés pour 5,99 € payés, soit +6,41 € net.' }
    ],
    memoryReward: {
      title: '1 accompagnement offert chez Sushi Shop (dès 18 €)',
      desc: 'Une économie nette supplémentaire de 5,50 € qui accélère la rentabilité de votre mois. Financé par Sushi Shop.'
    }
  },
  trajet: {
    id: 'trajet',
    label: 'Le trajet-only',
    planName: 'Uber One Move+',
    price: 5.99,
    tagline: 'Protection VTC et passerelle vers Eats.',
    perks: [
      'Bouclier Majoration : 2 trajets/mois plafonnés aux heures de pointe ou sous la pluie',
      'Attente chauffeur +2 min gratuites et 1 annulation sans frais/mois',
      'Passerelle Retour à la maison : 1 livraison sans minimum après un trajet du soir'
    ],
    why: 'Éviter une majoration sous la pluie justifie largement les 5,99 €/mois. Le déblocage en fin de trajet crée le pont vers Eats.',
    notifs: [
      { type: 'Bouclier actif', time: 'Pluie / Pointe', text: 'Forte demande détectée : votre Bouclier Majoration Move+ plafonne votre prochain trajet.' },
      { type: 'Retour à la maison', time: '20h10', text: 'Vous rentrez ? Votre livraison Eats sans minimum est débloquée pour que votre dîner arrive avec vous.' }
    ],
    memoryReward: {
      title: '1 boisson ou dessert offert chez McDonald\'s (dès 12 €)',
      desc: 'Idéal dès votre prochain trajet retour grâce à votre passerelle sans minimum d\'achat.'
    }
  }
};

// Questions du quizz d'onboarding
const QUIZ_QUESTIONS = [
  {
    question: 'Qu\'utilisez-vous le plus chez Uber aujourd\'hui ?',
    options: [
      { label: 'Surtout les trajets VTC (gare, soirées, déplacements)', persona: 'trajet' },
      { label: 'Les livraisons Uber Eats plusieurs fois par semaine', persona: 'gros' },
      { label: 'De temps en temps, pour tester ou dépanner', persona: 'curieux' },
      { label: 'Un peu des deux, quand je sais que c\'est rentable', persona: 'rationnel' }
    ]
  },
  {
    question: 'Qu\'est-ce qui pourrait vous faire hésiter à garder un abonnement ?',
    options: [
      { label: 'Payer 5,99 € un mois où je ne l\'utilise pas assez', persona: 'rationnel' },
      { label: 'Attendre trop longtemps aux heures de pointe', persona: 'gros' },
      { label: 'Être bloqué par un engagement si je commande peu', persona: 'curieux' },
      { label: 'Ne pas commander de repas et ne voir que les trajets', persona: 'trajet' }
    ]
  },
  {
    question: 'Quel avantage vous ferait choisir votre formule sur-mesure ?',
    options: [
      { label: 'La livraison prioritaire incluse aux heures de pointe', persona: 'gros' },
      { label: 'La différence rendue en Uber Cash si non rentabilisé', persona: 'rationnel' },
      { label: 'Un bouclier contre les majorations VTC', persona: 'trajet' },
      { label: 'Commander même un petit panier sans minimum', persona: 'curieux' }
    ]
  }
];

// Restaurants partenaires pour le Memory
const RESTAURANTS = [
  {
    id: 'mcdo',
    name: 'McDonald\'s',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#DA291C"/><path d="M10.5 29V16.5C10.5 11.8 13.2 9.5 15.5 9.5C17.8 9.5 19.3 12 20 15.5C20.7 12 22.2 9.5 24.5 9.5C26.8 9.5 29.5 11.8 29.5 16.5V29" stroke="#FFC72C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  },
  {
    id: 'bk',
    name: 'Burger King',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#F5EBDC"/><path d="M9 15.5C9 11.5 13.5 9 20 9C26.5 9 31 11.5 31 15.5H9Z" fill="#FF8732"/><text x="20" y="23.5" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="9.5" fill="#D62300">BK</text><path d="M9 26.5H31C31 29.5 26.5 31 20 31C13.5 31 9 29.5 9 26.5Z" fill="#FF8732"/></svg>'
  },
  {
    id: 'kfc',
    name: 'KFC',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#FFFFFF" stroke="#E2E2E2"/><rect x="7" y="6" width="5" height="28" fill="#E4002B"/><rect x="17.5" y="6" width="5" height="28" fill="#E4002B"/><rect x="28" y="6" width="5" height="28" fill="#E4002B"/><rect x="5" y="13.5" width="30" height="13" rx="3" fill="#000000"/><text x="20" y="23" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="9.5" fill="#FFFFFF">KFC</text></svg>'
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="17" fill="#00704A"/><circle cx="20" cy="20" r="12.5" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M20 12L22 17H27L23 20.5L24.5 26L20 22.8L15.5 26L17 20.5L13 17H18L20 12Z" fill="#FFFFFF"/></svg>'
  },
  {
    id: 'dominos',
    name: 'Domino\'s',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><g transform="rotate(-12 20 20)"><rect x="11" y="6" width="18" height="14" rx="2.5" fill="#E31837"/><rect x="11" y="20" width="18" height="14" rx="2.5" fill="#006491"/><circle cx="20" cy="13" r="2.2" fill="#FFFFFF"/><circle cx="16.5" cy="24.5" r="2" fill="#FFFFFF"/><circle cx="23.5" cy="29.5" r="2" fill="#FFFFFF"/></g></svg>'
  },
  {
    id: 'sushishop',
    name: 'Sushi Shop',
    svg: '<svg width="38" height="38" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#111111"/><circle cx="20" cy="20" r="10" stroke="#C59B3B" stroke-width="2"/><text x="20" y="23.5" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10" fill="#FFFFFF">SS</text></svg>'
  }
];

const state = {
  activePersona: 'rationnel',
  activePrice: 5.99,
  quizStep: 0,
  quizScores: { curieux: 0, gros: 0, rationnel: 0, trajet: 0 },
  savings: 4.80,
  gameTokens: 1, // 1 jeton offert au depart pour tester, puis +1 par commande
  userBestMoves: 9,
  monthlyWinClaimed: false,
  leaderboard: [
    { name: 'Camille D.', moves: 7, isUser: false },
    { name: 'Lucas M.', moves: 8, isUser: false },
    { name: 'Vous', moves: 9, isUser: true },
    { name: 'Sarah K.', moves: 10, isUser: false },
    { name: 'Thomas R.', moves: 12, isUser: false }
  ],
  memory: { cards: [], flipped: [], matchedCount: 0, moves: 0, locked: false, active: true }
};

function switchView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${viewId}`).classList.add('active');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });

  const statusBar = document.getElementById('phone-status-bar');
  if (statusBar) {
    statusBar.classList.toggle('dark', viewId === 'offers' || viewId === 'dashboard' || viewId === 'assistant');
  }

  const scrollArea = document.querySelector('.app-scroll');
  if (scrollArea) scrollArea.scrollTop = 0;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

function renderEatsFeed() {
  const feedEl = document.getElementById('eats-feed');
  if (!feedEl) return;

  const times = ['15-25 min', '20-30 min', '15-20 min', '10-20 min', '25-35 min', '20-30 min'];
  const ratings = ['4,6', '4,5', '4,4', '4,7', '4,5', '4,8'];

  feedEl.innerHTML = RESTAURANTS.map((r, i) => `
    <div class="resto-row">
      ${r.svg}
      <div class="resto-meta">
        <h4>${r.name}</h4>
        <p>${times[i]} - <span style="color:#047840;font-weight:600;">0 € livraison Uber One</span></p>
      </div>
      <div class="rating-circle">${ratings[i]}</div>
    </div>
  `).join('');
}

function setPersona(personaKey) {
  state.activePersona = personaKey;
  const p = PERSONAS[personaKey];

  const pillSub = document.getElementById('dash-pill-sub');
  if (pillSub) pillSub.textContent = `Notifications adaptatives (${p.label})`;

  document.querySelectorAll('.persona-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.persona === personaKey);
  });

  renderCustomOffer();
  renderDashboard();
  if (state.memory.matchedCount === 6) {
    renderMemoryReward();
  }
}

document.querySelectorAll('.persona-btn').forEach(btn => {
  btn.addEventListener('click', () => setPersona(btn.dataset.persona));
});

function renderQuiz() {
  const container = document.getElementById('quiz-content');
  const segs = document.querySelectorAll('#quiz-steps .quiz-seg');

  segs.forEach((seg, idx) => {
    seg.classList.toggle('done', idx <= state.quizStep);
  });

  if (state.quizStep >= QUIZ_QUESTIONS.length) {
    const winner = Object.entries(state.quizScores).sort((a, b) => b[1] - a[1])[0][0];
    setPersona(winner);
    const p = PERSONAS[winner];

    container.innerHTML = `
      <span class="tag-gold" style="margin-bottom: 8px; display: inline-block;">Profil qualifié</span>
      <h3 class="quiz-question" style="margin-bottom: 4px;">${p.label} : ${p.planName}</h3>
      <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 12px;">Votre carte ci-dessous a été mise à jour automatiquement.</p>
      <button class="btn btn-subtle" style="padding: 9px; font-size: 0.8rem;" onclick="restartQuiz()">Refaire le quizz</button>
    `;
    return;
  }

  const q = QUIZ_QUESTIONS[state.quizStep];
  container.innerHTML = `
    <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">Question ${state.quizStep + 1} sur ${QUIZ_QUESTIONS.length}</span>
    <h3 class="quiz-question">${q.question}</h3>
    <div class="quiz-list">
      ${q.options.map(opt => `
        <button class="quiz-row-btn" onclick="answerQuiz('${opt.persona}')">
          <span>${opt.label}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C8C8C" stroke-width="2" style="flex-shrink:0;"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      `).join('')}
    </div>
  `;
}

function answerQuiz(personaKey) {
  state.quizScores[personaKey] += 1;
  state.quizStep += 1;
  renderQuiz();
}

function restartQuiz() {
  state.quizStep = 0;
  state.quizScores = { curieux: 0, gros: 0, rationnel: 0, trajet: 0 };
  renderQuiz();
}

function renderCustomOffer() {
  const p = PERSONAS[state.activePersona];
  const card = document.getElementById('custom-plan-card');

  card.innerHTML = `
    <div class="pass-header">
      <div>
        <span class="tag-gold">${p.label}</span>
        <h3 style="font-size: 1.2rem; margin-top: 8px;">${p.planName}</h3>
        <p style="font-size: 0.8rem; color: var(--text-muted-dark); margin-top: 2px;">${p.tagline}</p>
      </div>
      <div style="text-align: right;">
        <div class="plan-price">5,99 €</div>
        <span style="font-size: 0.72rem; color: var(--text-muted-dark);">par mois</span>
      </div>
    </div>

    <ul class="plan-list">
      ${p.perks.map(perk => `
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C59B3B" stroke-width="2.5" style="flex-shrink:0; margin-top:2px;"><path d="M5 12l5 5L20 7"/></svg>
          <span>${perk}</span>
        </li>
      `).join('')}
    </ul>

    <button class="btn btn-gold" onclick="selectPlan()">Démarrer ${p.planName} (5,99 €)</button>
  `;
}

function selectPlan() {
  state.activePrice = 5.99;
  renderDashboard();
  switchView('dashboard');
}

function renderDashboard() {
  const p = PERSONAS[state.activePersona];
  const targetPrice = 5.99;
  const planTitle = `${p.planName} (5,99 €/mois)`;

  document.getElementById('dash-plan-name').textContent = planTitle;
  document.getElementById('dash-savings').textContent = `${state.savings.toFixed(2).replace('.', ',')} € économisés`;

  const diff = state.savings - targetPrice;
  const pct = Math.min(100, Math.round((state.savings / targetPrice) * 100));
  document.getElementById('dash-roi-bar').style.width = `${pct}%`;

  const badge = document.getElementById('dash-status-badge');
  const msg = document.getElementById('dash-roi-message');

  if (diff >= 0) {
    badge.className = 'roi-pill positive';
    badge.textContent = `+${diff.toFixed(2).replace('.', ',')} € net`;
    msg.textContent = 'Abonnement 100 % rentabilisé ce mois-ci. Chaque usage suivant augmente votre gain net.';
  } else {
    const missing = Math.abs(diff).toFixed(2).replace('.', ',');
    badge.className = 'roi-pill pending';
    badge.textContent = `Manque ${missing} €`;
    msg.textContent = `Il vous manque ${missing} € pour amortir votre mois. Une commande ou un trajet suffit.`;
  }

  const notifsEl = document.getElementById('dash-notifs');
  notifsEl.innerHTML = p.notifs.map(n => `
    <div class="notif-row">
      <div class="notif-icon-box">
        <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="11.5" stroke="currentColor" stroke-width="2.8"/>
          <path d="M16 4.5V23.5" stroke="currentColor" stroke-width="3"/>
          <path d="M16 7.5C13.8 9.8 11.6 11.2 9.5 11.8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        </svg>
      </div>
      <div style="flex: 1;">
        <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-secondary); font-weight: 700; margin-bottom: 2px;">
          <span>${n.type}</span>
          <span>${n.time}</span>
        </div>
        <p style="font-size: 0.84rem;">${n.text}</p>
      </div>
    </div>
  `).join('');
}

function simulateAction(type) {
  if (type === 'eats') {
    state.savings += 3.20;
    state.gameTokens += 1;
    updateTokenUI();
  } else {
    state.savings += 1.90;
  }
  renderDashboard();
}

function resetSimulation() {
  state.savings = 4.80;
  state.activePrice = 5.99;
  state.gameTokens = 1;
  state.monthlyWinClaimed = false;
  const userRow = state.leaderboard.find(r => r.isUser);
  if (userRow) userRow.moves = 9;
  const btn = document.getElementById('sim-win-month-btn');
  const msg = document.getElementById('sim-win-msg');
  if (btn) {
    btn.textContent = 'Simuler victoire mensuelle (+5 € Uber Cash)';
    btn.disabled = false;
  }
  if (msg) msg.style.display = 'none';
  updateTokenUI();
  renderDashboard();
}

function updateTokenUI() {
  const badge = document.getElementById('memory-tokens-badge');
  const noTokenBox = document.getElementById('memory-no-token-box');
  if (badge) {
    badge.textContent = `${state.gameTokens} jeton${state.gameTokens > 1 ? 's' : ''} disponible${state.gameTokens > 1 ? 's' : ''}`;
  }
  if (noTokenBox && state.gameTokens > 0) {
    noTokenBox.classList.add('hidden');
  }
}

function playWithToken() {
  if (state.gameTokens <= 0) {
    document.getElementById('memory-no-token-box').classList.remove('hidden');
    return;
  }
  initMemory();
}

function initMemory() {
  const deck = [...RESTAURANTS, ...RESTAURANTS]
    .map((item, idx) => ({ ...item, uid: idx, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort);

  state.memory = { cards: deck, flipped: [], matchedCount: 0, moves: 0, locked: false, active: state.gameTokens > 0 };

  document.getElementById('memory-moves').textContent = '0 coups';
  document.getElementById('memory-pairs').textContent = '0 / 6 paires';
  document.getElementById('memory-reward-box').classList.add('hidden');
  document.getElementById('memory-reward-intro').textContent = 'Terminez la grille pour débloquer votre avantage ciblé (co-financé à 0 € pour Uber).';
  updateTokenUI();

  const grid = document.getElementById('memory-grid');
  grid.innerHTML = deck.map((card, index) => `
    <button class="memory-card" data-index="${index}" aria-label="Carte ${index + 1}" onclick="flipCard(${index})">
      <div class="memory-card-inner">
        <div class="memory-face memory-front">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="11.5" stroke="#C59B3B" stroke-width="2.8"/>
            <path d="M16 4.5V23.5" stroke="#C59B3B" stroke-width="3"/>
            <path d="M16 7.5C13.8 9.8 11.6 11.2 9.5 11.8" stroke="#C59B3B" stroke-width="2.8" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="memory-face memory-back">
          ${card.svg}
          <span class="resto-name">${card.name}</span>
        </div>
      </div>
    </button>
  `).join('');
}

function flipCard(index) {
  const m = state.memory;
  if (m.locked) return;
  if (state.gameTokens <= 0 && !m.active) {
    document.getElementById('memory-no-token-box').classList.remove('hidden');
    return;
  }

  const cardEl = document.querySelector(`.memory-card[data-index="${index}"]`);
  if (!cardEl || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

  cardEl.classList.add('flipped');
  m.flipped.push({ index, id: m.cards[index].id, el: cardEl });

  if (m.flipped.length === 2) {
    m.moves += 1;
    document.getElementById('memory-moves').textContent = `${m.moves} coup${m.moves > 1 ? 's' : ''}`;
    m.locked = true;

    const [first, second] = m.flipped;
    if (first.id === second.id) {
      first.el.classList.add('matched');
      second.el.classList.add('matched');
      m.matchedCount += 1;
      m.flipped = [];
      m.locked = false;
      document.getElementById('memory-pairs').textContent = `${m.matchedCount} / 6 paires`;

      if (m.matchedCount === 6) {
        state.gameTokens = Math.max(0, state.gameTokens - 1);
        m.active = false;
        updateUserScore(m.moves);
        updateTokenUI();
        renderMemoryReward();
      }
    } else {
      setTimeout(() => {
        first.el.classList.remove('flipped');
        second.el.classList.remove('flipped');
        m.flipped = [];
        m.locked = false;
      }, 650);
    }
  }
}

function renderMemoryReward() {
  const p = PERSONAS[state.activePersona];
  document.getElementById('memory-reward-intro').textContent = `Avantage débloqué pour votre profil (${p.label}) :`;
  document.getElementById('reward-title').textContent = p.memoryReward.title;
  document.getElementById('reward-desc').textContent = p.memoryReward.desc;
  document.getElementById('memory-reward-box').classList.remove('hidden');
}

// Classement mensuel du jeu Memory (1er = 5 € sur la prochaine commande)
function switchMemoryMode(mode) {
  const isPlay = mode === 'play';
  document.getElementById('mem-tab-play').classList.toggle('active', isPlay);
  document.getElementById('mem-tab-rank').classList.toggle('active', !isPlay);
  document.getElementById('memory-play-header').style.display = isPlay ? 'flex' : 'none';
  document.getElementById('memory-play-panel').style.display = isPlay ? 'block' : 'none';
  document.getElementById('memory-rank-panel').style.display = isPlay ? 'none' : 'block';
  if (!isPlay) renderLeaderboard();
}

function updateUserScore(moves) {
  const userRow = state.leaderboard.find(r => r.isUser);
  if (userRow && moves < userRow.moves) {
    userRow.moves = moves;
    state.userBestMoves = moves;
  }
  renderLeaderboard();
}

function renderLeaderboard() {
  const listEl = document.getElementById('memory-leaderboard-list');
  if (!listEl) return;

  const sorted = [...state.leaderboard].sort((a, b) => a.moves - b.moves);
  listEl.innerHTML = sorted.map((row, idx) => `
    <div class="agenda-row" style="${row.isUser ? 'background-color: #FAF5E8;' : ''}">
      <div style="display: flex; align-items: center; gap: 10px;">
        <strong style="font-family: var(--font-display); width: 22px; color: ${idx === 0 ? '#C59B3B' : '#5E5E5E'};">#${idx + 1}</strong>
        <strong style="font-size: 0.88rem;">${row.name}</strong>
      </div>
      <span style="font-size: 0.8rem; font-weight: 600; color: ${idx === 0 ? '#047840' : '#5E5E5E'};">
        ${row.moves} coups ${idx === 0 ? '(+5 €)' : ''}
      </span>
    </div>
  `).join('');
}

function simulateMonthlyWin() {
  const userRow = state.leaderboard.find(r => r.isUser);
  if (userRow) userRow.moves = 6;
  if (!state.monthlyWinClaimed) {
    state.monthlyWinClaimed = true;
    state.savings += 5.00;
    renderDashboard();
  }
  renderLeaderboard();

  const btn = document.getElementById('sim-win-month-btn');
  const msg = document.getElementById('sim-win-msg');
  if (btn) {
    btn.textContent = '1er du mois : 5,00 € crédités';
    btn.disabled = true;
  }
  if (msg) {
    msg.textContent = '5,00 € ajoutés sur votre prochaine commande (visible dans Suivi).';
    msg.style.display = 'block';
  }
}

// Uber One Assistant (Permission Calendrier iOS + Réglages + Import .ics + Commande 1 tap)
let calendarConnected = false;
let showingSettings = false;

function renderAssistantState() {
  const connectPanel = document.getElementById('assistant-connect-panel');
  const settingsPanel = document.getElementById('assistant-settings-panel');
  const activePanel = document.getElementById('assistant-active-panel');
  const badgeBtn = document.getElementById('calendar-toggle-btn');
  const iosSwitch = document.getElementById('ios-cal-switch');

  if (!connectPanel || !settingsPanel || !activePanel) return;

  connectPanel.style.display = !showingSettings && !calendarConnected ? 'block' : 'none';
  settingsPanel.style.display = showingSettings ? 'block' : 'none';
  activePanel.style.display = !showingSettings && calendarConnected ? 'block' : 'none';

  if (iosSwitch) iosSwitch.classList.toggle('on', calendarConnected);
  if (badgeBtn) {
    badgeBtn.textContent = calendarConnected ? 'Agenda connecté' : 'Réglages accès';
    badgeBtn.style.color = calendarConnected ? '#06C167' : '#A6A6A6';
  }
}

function requestCalendarPermission() {
  document.getElementById('ios-calendar-modal').classList.remove('hidden');
}

function handleCalendarDecision(allowed) {
  document.getElementById('ios-calendar-modal').classList.add('hidden');
  if (allowed) {
    calendarConnected = true;
    showingSettings = false;
    renderAssistantState();
  } else {
    openAssistantSettings();
  }
}

function openAssistantSettings() {
  showingSettings = true;
  renderAssistantState();
}

function closeAssistantSettings() {
  showingSettings = false;
  renderAssistantState();
}

function toggleCalendarSwitch() {
  calendarConnected = !calendarConnected;
  renderAssistantState();
}

function importIcsFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '');
    const summaries = [...text.matchAll(/SUMMARY:(.+)/g)].map(m => m[1].trim()).slice(0, 3);
    const listEl = document.getElementById('assistant-agenda-list');
    if (summaries.length > 0 && listEl) {
      listEl.innerHTML = summaries.map(title => `
        <div class="agenda-row">
          <div>
            <strong style="font-size: 0.84rem; display: block;">${title}</strong>
            <span style="font-size: 0.75rem; color: var(--text-secondary);">Importé depuis ${file.name}</span>
          </div>
          <button class="agenda-action-btn" onclick="bookAssistantRide()">Prévoir VTC</button>
        </div>
      `).join('');
    }
  };
  reader.readAsText(file);
}

function orderAssistantMeal(mealLabel) {
  state.savings += 3.20;
  state.gameTokens += 1;
  updateTokenUI();
  renderDashboard();

  const desc = document.getElementById('assistant-notif-desc');
  const choices = document.getElementById('assistant-meal-choices');
  const lunchStatus = document.getElementById('agenda-lunch-status');
  const lunchPill = document.getElementById('agenda-lunch-pill');

  if (desc) desc.textContent = `Commande validée : ${mealLabel}. Arrivée prévue à 12h30 (+3,20 € économisés, +1 jeton Memory).`;
  if (choices) {
    choices.innerHTML = `<button class="btn btn-primary" style="padding: 9px; font-size: 0.8rem;" onclick="switchView('memory')">Jouer au Memory (1 jeton gagné)</button>`;
  }
  if (lunchStatus) lunchStatus.textContent = `Livraison programmée : ${mealLabel}`;
  if (lunchPill) lunchPill.textContent = 'Confirmé';
}

function bookAssistantRide() {
  state.savings += 1.90;
  renderDashboard();

  const rideStatus = document.getElementById('agenda-ride-status');
  const rideBtn = document.getElementById('agenda-ride-btn');
  if (rideStatus) rideStatus.textContent = 'VTC réservé pour 14h05 (+1,90 € économisés)';
  if (rideBtn) {
    rideBtn.textContent = 'Réservé';
    rideBtn.disabled = true;
  }
}

function closeSplash() {
  const splash = document.getElementById('splash-screen');
  if (splash) splash.classList.add('hide');
}

if (new URLSearchParams(window.location.search).get('embed') === '1') {
  document.body.classList.add('embed-mode');
}

renderEatsFeed();
renderQuiz();
renderCustomOffer();
renderDashboard();
renderAssistantState();
initMemory();
