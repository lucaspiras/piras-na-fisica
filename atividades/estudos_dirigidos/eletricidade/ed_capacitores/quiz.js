// quiz.js — Questões e motor de quiz dos Capacitores
// O motor (da linha "Expõe para geração de relatório" em diante) é o mesmo do ED de Circuitos.

(function () {
  'use strict';

  function stripHtmlLocal(str) {
    return str.replace(/<[^>]+>/g, '');
  }

  // ================================================================
  // BANCO DE QUESTÕES
  // ================================================================
  const QUIZZES = {

    // TÓPICO 1 — O que é um capacitor
    quiz1: [
      {
        type: 'objective',
        text: 'Do que é feito, basicamente, um capacitor?',
        options: [
          'De um fio enrolado em espiral.',
          'De dois condutores separados por um material isolante.',
          'De duas células eletroquímicas ligadas em série.',
          'De um único condutor de resistência muito alta.'
        ],
        correct: 1,
        explanation: 'Todo capacitor tem dois condutores, as placas ou armaduras, separados por um isolante, o dielétrico. A garrafa de Leyden, o primeiro capacitor, já tinha essa estrutura: revestimento metálico por dentro e por fora, com o vidro entre os dois. As células eletroquímicas da terceira alternativa descrevem uma bateria.'
      },
      {
        type: 'objective',
        text: 'Num esquema de circuito, como se distingue o símbolo do capacitor do símbolo da pilha?',
        options: [
          'No capacitor, as duas barras paralelas têm o mesmo tamanho; na pilha, uma é longa e a outra é curta.',
          'O capacitor é um círculo com um xis dentro.',
          'O capacitor é desenhado em zigue-zague.',
          'Não há diferença: os dois símbolos são iguais.'
        ],
        correct: 0,
        explanation: 'As duas barras iguais representam as duas placas do capacitor. Na pilha, a barra longa marca o polo positivo e a curta, o negativo. O círculo com xis é a lâmpada, e o zigue-zague é o resistor.'
      }
    ],

    // TÓPICO 2 — Carga e descarga
    quiz2: [
      {
        type: 'objective',
        text: 'Um capacitor é ligado a uma bateria e se carrega. Durante a carga, as cargas atravessam o isolante entre as placas?',
        options: [
          'Sim, e é por isso que há corrente no circuito.',
          'Sim, mas só no instante da ligação.',
          'Não. A bateria transfere elétrons de uma placa para a outra pelo circuito externo.',
          'Não, porque durante a carga não há corrente nenhuma.'
        ],
        correct: 2,
        explanation: 'O dielétrico é isolante, e nenhuma carga o atravessa. Há corrente nos fios enquanto a bateria retira elétrons de uma placa e os leva para a outra pelo lado de fora. Visto do circuito, parece que a corrente atravessa o capacitor, mas é só uma placa ganhando os elétrons que a outra perde.'
      },
      {
        type: 'objective',
        text: 'Um enunciado diz que um capacitor carregado "tem carga de 30 µC". Qual é a carga total do capacitor, somando as duas placas?',
        options: [
          '60 µC',
          '30 µC',
          '15 µC',
          'Zero'
        ],
        correct: 3,
        explanation: 'Os 30 µC do enunciado são a carga de uma das placas. A outra tem −30 µC, e a soma é zero. O capacitor não cria carga, apenas a separa: os elétrons que faltam numa placa são exatamente os que sobram na outra.'
      },
      {
        type: 'objective',
        text: 'Durante a carga de um capacitor ligado diretamente a uma bateria, por que a corrente acaba parando?',
        options: [
          'Porque a bateria se descarrega completamente.',
          'Porque a tensão entre as placas cresce até igualar a da bateria.',
          'Porque o isolante se rompe.',
          'Porque os elétrons se gastam no fio.'
        ],
        correct: 1,
        explanation: 'À medida que as placas acumulam carga, surge entre elas uma tensão que se opõe à da bateria. Quando as duas se igualam, a bateria não consegue mais empurrar elétrons, e a corrente cessa. A bateria continua carregada e o isolante continua inteiro.'
      }
    ],

    // TÓPICO 3 — Capacitância
    quiz3: [
      {
        type: 'numeric',
        text: 'Um capacitor de 20 µF é ligado a uma fonte de 6 V. Qual é a carga armazenada, em microcoulombs (µC)?',
        answer: 120,
        tolerance: 0.5,
        unit: 'µC',
        explanation: 'q = C · U = 20 µF · 6 V = 120 µC. Com a capacitância em µF e a tensão em volts, a carga sai direto em µC.'
      },
      {
        type: 'objective',
        text: 'A tensão aplicada a um capacitor é dobrada. O que acontece com a capacitância dele?',
        options: [
          'Dobra.',
          'Cai pela metade.',
          'Não muda: quem dobra é a carga.',
          'Quadruplica.'
        ],
        correct: 2,
        explanation: 'A capacitância depende do capacitor, isto é, da área das placas, da distância entre elas e do isolante. Dobrando a tensão, a carga dobra junto, e a razão C = q / U permanece a mesma. É o mesmo raciocínio que separa a resistência de um resistor ôhmico da corrente que passa por ele.'
      },
      {
        type: 'objective',
        text: 'Num capacitor de placas paralelas, a distância entre as placas é reduzida à metade, sem mudar mais nada. O que acontece com a capacitância?',
        options: [
          'Dobra.',
          'Cai pela metade.',
          'Não muda.',
          'Quadruplica.'
        ],
        correct: 0,
        explanation: 'Em C = ε · A / d, a distância entra dividindo. Com d pela metade, C dobra. Placas mais próximas atraem mais fortemente as cargas uma da outra, e cabe mais carga para cada volt de tensão.'
      },
      {
        type: 'objective',
        text: 'Um capacitor com ar entre as placas tem o ar substituído por papel, de constante dielétrica 3,5. O que acontece com a capacitância?',
        options: [
          'Fica 3,5 vezes menor.',
          'Fica 3,5 vezes maior.',
          'Não muda, porque a geometria é a mesma.',
          'Vai a zero, porque o papel é isolante.'
        ],
        correct: 1,
        explanation: 'O isolante multiplica a capacitância pela constante dielétrica. As moléculas do papel se polarizam e enfraquecem o campo entre as placas, de modo que a mesma carga produz uma tensão menor, e C = q / U aumenta. O ar já é isolante, e o capacitor continua funcionando com o papel; ele apenas guarda mais carga por volt.'
      }
    ],

    // TÓPICO 4 — Energia armazenada
    quiz4: [
      {
        type: 'numeric',
        text: 'Um capacitor de 50 µF está carregado a 100 V. Qual é a energia armazenada, em joules?',
        answer: 0.25,
        tolerance: 0.005,
        unit: 'J',
        explanation: 'E<sub>pe</sub> = C · U² / 2 = 50 × 10<sup>−6</sup> · 100² / 2 = 50 × 10<sup>−6</sup> · 10<sup>4</sup> / 2 = 0,25 J. A capacitância precisa estar em farads para a energia sair em joules.'
      },
      {
        type: 'objective',
        text: 'A tensão de um capacitor é dobrada. O que acontece com a energia armazenada?',
        options: [
          'Dobra.',
          'Quadruplica.',
          'Não muda.',
          'Cai pela metade.'
        ],
        correct: 1,
        explanation: 'Em E<sub>pe</sub> = C · U² / 2, a tensão entra ao quadrado, e a capacitância não muda. Dobrar U multiplica a energia por 2² = 4. Dito de outro modo: a carga dobra e a tensão dobra, e a energia, que é q · U / 2, fica quatro vezes maior.'
      },
      {
        type: 'objective',
        text: 'Por que o flash de uma câmera usa um capacitor, em vez de ligar a lâmpada direto na pilha?',
        options: [
          'Porque o capacitor guarda muito mais energia que a pilha.',
          'Porque o capacitor entrega a energia em cerca de um milésimo de segundo, com uma potência que a pilha não alcança.',
          'Porque a pilha não fornece corrente contínua.',
          'Porque o capacitor gera energia a partir da luz ambiente.'
        ],
        correct: 1,
        explanation: 'O capacitor guarda bem menos energia que a pilha, mas consegue devolvê-la quase de uma vez. Os poucos joules do flash, liberados em um milésimo de segundo, correspondem a milhares de watts. A pilha recarrega o capacitor devagar, ao longo de alguns segundos, e ele faz o resto.'
      }
    ],

    // TÓPICO 5 — Usos e funções
    quiz5: [
      {
        type: 'objective',
        text: 'Por que uma tela de celular sensível ao toque não responde a quem usa luva comum?',
        options: [
          'Porque a luva bloqueia a luz da tela.',
          'Porque a tela detecta a variação de capacitância causada por um condutor, e a luva é isolante.',
          'Porque a tela mede a temperatura do dedo.',
          'Porque a luva é macia demais para pressionar a tela.'
        ],
        correct: 1,
        explanation: 'A tela capacitiva percebe o toque pela mudança de capacitância que o dedo, condutor, provoca no ponto tocado. Uma luva comum é isolante e impede essa alteração. As luvas próprias para celular têm fios condutores costurados na ponta dos dedos.'
      },
      {
        type: 'objective',
        text: 'Qual das funções abaixo depende principalmente da capacidade do capacitor de suavizar variações de tensão?',
        options: [
          'O flash da câmera.',
          'O desfibrilador.',
          'O capacitor da fonte de um carregador.',
          'O microfone condensador.'
        ],
        correct: 2,
        explanation: 'Na fonte do carregador, o capacitor se carrega nos picos da tensão e se descarrega nos vales, entregando ao aparelho uma tensão quase contínua. O flash e o desfibrilador usam a descarga rápida, e o microfone usa a variação de capacitância com a distância entre as placas.'
      }
    ],

    // TÓPICO 6 — Com resistores
    quiz6: [
      {
        type: 'objective',
        text: 'Um capacitor descarregado é ligado a uma fonte através de um resistor. No primeiro instante, como o capacitor se comporta?',
        options: [
          'Como um circuito aberto: a corrente é zero.',
          'Como um fio: a tensão nele é zero e a corrente é a máxima.',
          'Como uma segunda fonte, de mesma tensão.',
          'Como um resistor de resistência igual à do outro resistor.'
        ],
        correct: 1,
        explanation: 'Sem carga nas placas, não há tensão entre elas. Toda a tensão da fonte fica no resistor, e a corrente inicial é i = U / R, como se o capacitor fosse um fio. À medida que ele se carrega, a corrente diminui, até parar.'
      },
      {
        type: 'numeric',
        text: 'Um resistor de 20 kΩ carrega um capacitor de 50 µF. Qual é a constante de tempo do circuito, em segundos?',
        answer: 1,
        tolerance: 0.01,
        unit: 's',
        explanation: 'τ = R · C = 20 × 10<sup>3</sup> · 50 × 10<sup>−6</sup> = 1000 × 10<sup>−3</sup> = 1 s. Depois de um segundo o capacitor tem cerca de 63% da carga final, e depois de uns cinco segundos está praticamente carregado.'
      },
      {
        type: 'numeric',
        text: 'Uma fonte de 9 V alimenta dois resistores em série, de 1 Ω e 2 Ω. Um capacitor de 5 µF está ligado em paralelo com o resistor de 2 Ω. Depois de carregado, qual é a carga do capacitor, em µC?',
        answer: 30,
        tolerance: 0.2,
        unit: 'µC',
        explanation: 'Carregado, o capacitor não conduz, e os resistores ficam em série: R<sub>eq</sub> = 3 Ω e i = 9 / 3 = 3 A. A tensão no resistor de 2 Ω é 2 · 3 = 6 V, e é a mesma do capacitor. A carga é q = C · U = 5 µF · 6 V = 30 µC.'
      },
      {
        type: 'objective',
        text: 'Um resistor e um capacitor estão em série com uma bateria de 12 V. Depois de carregado o capacitor, qual é a tensão no resistor?',
        options: [
          '12 V, porque o resistor está ligado à bateria.',
          '6 V, porque a tensão se divide igualmente.',
          'Zero, porque a corrente é zero e U = R · i = 0.',
          'Depende do valor da resistência.'
        ],
        correct: 2,
        explanation: 'Carregado, o capacitor interrompe a corrente. Com i = 0, a tensão no resistor é U = R · 0 = 0, seja qual for R. Os 12 V da bateria ficam inteiros no capacitor.'
      }
    ],

    // TÓPICO 7 — Problemas
    quiz7: [
      {
        type: 'numeric',
        text: 'Um capacitor de 1 000 µF é carregado a 12 V. Qual é a carga armazenada, em coulombs?',
        answer: 0.012,
        tolerance: 0.0002,
        unit: 'C',
        explanation: 'q = C · U = 1 000 µF · 12 V = 12 000 µC. Como 1 µC = 10<sup>−6</sup> C, isso dá 12 000 × 10<sup>−6</sup> = 0,012 C, ou 12 mC.'
      },
      {
        type: 'numeric',
        text: 'Um capacitor acumula 200 µC quando ligado a 40 V. Qual é a capacitância, em µF?',
        answer: 5,
        tolerance: 0.05,
        unit: 'µF',
        explanation: 'C = q / U = 200 µC / 40 V = 5 µF. Com a carga em µC, a capacitância sai direto em µF.'
      },
      {
        type: 'numeric',
        text: 'Um capacitor de 10 µF está carregado a 200 V. Qual é a energia armazenada, em joules?',
        answer: 0.2,
        tolerance: 0.005,
        unit: 'J',
        explanation: 'E<sub>pe</sub> = C · U² / 2 = 10 × 10<sup>−6</sup> · 200² / 2 = 10<sup>−5</sup> · 4 × 10<sup>4</sup> / 2 = 0,2 J.'
      },
      {
        type: 'numeric',
        text: 'Duas placas de 0,01 m² cada estão separadas por 1 mm de ar. Usando ε<sub>0</sub> = 8,85 × 10<sup>−12</sup> F/m, qual é a capacitância, em picofarads (pF)?',
        answer: 88.5,
        tolerance: 0.5,
        unit: 'pF',
        explanation: 'C = ε<sub>0</sub> · A / d = 8,85 × 10<sup>−12</sup> · 0,01 / 0,001 = 8,85 × 10<sup>−11</sup> F. Como 1 pF = 10<sup>−12</sup> F, isso dá 88,5 pF.'
      }
    ]
  };

  // Expõe para geração de relatório
  window.NLQuizData = QUIZZES;

  // ================================================================
  // ESTADO GLOBAL
  // ================================================================
  window.NLQuizState = {
    answered: {},
    total: 0,
    score: 0
  };

  // ================================================================
  // RENDERIZA QUESTÕES
  // ================================================================
  function renderQuiz(containerId, questions) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '<div class="quiz-title">✦ Questões de verificação</div>';

    questions.forEach((q, i) => {
      const qid = containerId + '_q' + i;
      html += '<div class="question-block" id="qblock_' + qid + '">';
      html += '<span class="question-num">Questão ' + ((_numBase[containerId] || 0) + i + 1) + '</span>';
      html += '<p class="question-text">' + q.text + '</p>';

      if (q.type === 'objective') {
        const letters = ['A', 'B', 'C', 'D', 'E'];
        html += '<div class="options-list" id="opts_' + qid + '">';
        q.options.forEach((opt, oi) => {
          html += '<button class="option-btn" data-qid="' + qid + '" data-oi="' + oi + '" data-correct="' + q.correct + '"'
            + ' aria-label="Opção ' + letters[oi] + ': ' + stripHtmlLocal(opt) + '">'
            + '<span class="opt-letter" aria-hidden="true">' + letters[oi] + '</span>' + opt
            + '</button>';
        });
        html += '</div>';
      } else {
        html += '<div class="numeric-row">'
          + '<input type="number" class="numeric-inp" id="inp_' + qid + '" placeholder="resposta" step="any"'
          + ' aria-label="Digite a resposta em ' + q.unit + '" />'
          + '<span class="numeric-unit" aria-hidden="true">' + q.unit + '</span>'
          + '<button class="submit-btn" data-qid="' + qid + '" data-answer="' + q.answer + '" data-tol="' + q.tolerance + '"'
          + ' aria-label="Verificar resposta">Verificar</button>'
          + '</div>';
      }

      html += '<div class="feedback" id="fb_' + qid + '" role="status" aria-live="polite" aria-atomic="true"></div>';
      html += '</div>';
    });

    container.innerHTML = html;
    window.NLQuizState.total += questions.length;
    updateScoreDisplay();
    bindEvents(container, questions, containerId);
  }

  // ================================================================
  // EVENTOS
  // ================================================================
  function bindEvents(container, questions, quizId) {
    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const qid = this.dataset.qid;
        if (window.NLQuizState.answered[qid]) return;

        const oi = parseInt(this.dataset.oi);
        const correct = parseInt(this.dataset.correct);

        container.querySelectorAll('[data-qid="' + qid + '"]').forEach(b => b.disabled = true);

        const isRight = oi === correct;
        this.classList.add(isRight ? 'correct' : 'wrong');
        if (!isRight) container.querySelectorAll('[data-qid="' + qid + '"]')[correct].classList.add('correct');

        const q = questions[parseInt(qid.split('_q')[1])];
        showFeedback(qid, isRight, q.explanation);
        registerAnswer(qid, isRight, { type: 'objective', chosenText: q.options[oi], correctText: q.options[correct] });
      });
    });

    container.querySelectorAll('.submit-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const qid = this.dataset.qid;
        if (window.NLQuizState.answered[qid]) return;

        const inp = document.getElementById('inp_' + qid);
        const val = parseFloat(inp.value);
        if (isNaN(val)) { showFeedback(qid, false, 'Por favor, digite um número.'); return; }

        const answer  = parseFloat(this.dataset.answer);
        const tol     = parseFloat(this.dataset.tol);
        const isRight = Math.abs(val - answer) <= tol;

        inp.disabled = true;
        this.disabled = true;

        const q = questions[parseInt(qid.split('_q')[1])];
        showFeedback(qid, isRight, q.explanation);
        registerAnswer(qid, isRight, { type: 'numeric', chosenValue: val, correctValue: answer, unit: q.unit || '' });
      });

      const qid = btn.dataset.qid;
      const inp = document.getElementById('inp_' + qid);
      if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') btn.click(); });
    });
  }

  // ================================================================
  // FEEDBACK
  // ================================================================
  function showFeedback(qid, isRight, explanation) {
    const fb = document.getElementById('fb_' + qid);
    if (!fb) return;
    fb.className = 'feedback show ' + (isRight ? 'correct' : 'wrong');
    fb.innerHTML = '<strong>' + (isRight ? '✓ Correto!' : '✗ Incorreto.') + '</strong> ' + explanation;
  }

  // ================================================================
  // PLACAR
  // ================================================================
  function registerAnswer(qid, isRight, extra) {
    window.NLQuizState.answered[qid] = Object.assign({ correct: isRight }, extra || {});
    if (isRight) window.NLQuizState.score++;
    updateScoreDisplay();
  }

  function updateScoreDisplay() {
    const numEl = document.getElementById('score-num');
    const totEl = document.getElementById('score-total');
    const msgEl = document.getElementById('score-msg');
    if (!numEl) return;

    numEl.textContent = window.NLQuizState.score;
    totEl.textContent = window.NLQuizState.total;

    const answered = Object.keys(window.NLQuizState.answered).length;
    const pct = window.NLQuizState.total > 0
      ? Math.round((window.NLQuizState.score / window.NLQuizState.total) * 100) : 0;

    if (answered === 0) {
      msgEl.textContent = 'Responda as questões para ver seu placar!';
    } else if (answered < window.NLQuizState.total) {
      msgEl.textContent = 'Você respondeu ' + answered + ' de ' + window.NLQuizState.total + ' questões. Continue!';
    } else {
      let msg = '';
      if (pct >= 90) msg = '🏆 Excelente! Tensão, corrente e resistência já estão no lugar.';
      else if (pct >= 70) msg = '👍 Muito bom! Revise os pontos em que errou.';
      else if (pct >= 50) msg = '📚 Razoável. Releia os tópicos com dificuldade.';
      else msg = '💪 Continue! Antes de calcular, pergunte o que está fixo: a tensão ou a corrente.';
      msgEl.textContent = 'Você acertou ' + pct + '% das questões. ' + msg;
    }
  }

  // ================================================================
  // RESET
  // ================================================================
  window.NLQuizReset = function () {
    window.NLQuizState.answered = {};
    window.NLQuizState.score = 0;
    window.NLQuizState.total = 0;
    initAllQuizzes();
    updateScoreDisplay();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ================================================================
  // NUMERAÇÃO SEQUENCIAL (segue a ordem no DOM, não a das chaves)
  // ================================================================
  let _numBase = {};
  function computeNumbering() {
    _numBase = {};
    const present = Object.keys(QUIZZES).filter(id => document.getElementById(id));
    present.sort((a, b) => {
      const ea = document.getElementById(a), eb = document.getElementById(b);
      return (ea.compareDocumentPosition(eb) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
    });
    let acc = 0;
    present.forEach(id => { _numBase[id] = acc; acc += QUIZZES[id].length; });
  }

  // ================================================================
  // DISTRIBUIÇÃO BALANCEADA DA ALTERNATIVA CORRETA ENTRE AS LETRAS
  // ================================================================
  function _seededShuffle(arr, seed) {
    let s = seed >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function _isPinnedOpt(opt) { return /nenhuma das|todas as alternativas|n\.d\.a\./i.test(opt); }
  let _answersArranged = false;
  function arrangeAnswers() {
    if (_answersArranged) return;
    _answersArranged = true;
    const objs = [];
    Object.keys(QUIZZES).forEach(id => QUIZZES[id].forEach(q => {
      if (q.type === 'objective' && Array.isArray(q.options)
          && !q.options.some(o => _isPinnedOpt(String(o)))) objs.push(q);
    }));
    const targets = objs.map((_, i) => i % 4);
    _seededShuffle(targets, 20260729);
    objs.forEach((q, i) => {
      const n = q.options.length;
      const target = targets[i] % n;
      const correctOpt = q.options[q.correct];
      const rest = q.options.filter((_, idx) => idx !== q.correct);
      const out = [];
      let r = 0;
      for (let p = 0; p < n; p++) out.push(p === target ? correctOpt : rest[r++]);
      q.options = out;
      q.correct = target;
    });
  }

  function initAllQuizzes() {
    arrangeAnswers();
    computeNumbering();
    Object.keys(QUIZZES).forEach(id => renderQuiz(id, QUIZZES[id]));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllQuizzes);
  } else {
    initAllQuizzes();
  }

})();
