// quiz.js — Questões e motor de quiz da Associação de Resistores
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

    // TÓPICO 1 — Antes de associar
    quiz1: [
      {
        type: 'objective',
        text: 'O que significa dizer que um conjunto de resistores tem resistência equivalente de 10 Ω?',
        options: [
          'Que cada resistor do conjunto tem 10 Ω.',
          'Que um único resistor de 10 Ω, posto no lugar do conjunto, faria a fonte fornecer a mesma corrente.',
          'Que a soma das correntes nos resistores é 10 A.',
          'Que o conjunto dissipa 10 W de potência.'
        ],
        correct: 1,
        explanation: 'O equivalente é o resistor único que a fonte "enxerga". Ele reproduz a corrente total fornecida pela fonte, e só isso: para saber a corrente ou a tensão de cada resistor do conjunto, é preciso voltar aos resistores originais.'
      },
      {
        type: 'objective',
        text: 'Uma corrente de 2 A entra num resistor. Quanto sai dele?',
        options: [
          'Menos de 2 A, porque o resistor consome parte da corrente.',
          'Mais de 2 A, porque o resistor acelera as cargas.',
          'Exatamente 2 A: o resistor consome energia, não carga.',
          'Depende do valor da resistência.'
        ],
        correct: 2,
        explanation: 'A carga que entra no resistor sai dele inteira. O que fica no resistor, convertido em calor, é a energia que as cargas receberam da fonte. Essa ideia é a base das duas regras de associação: na série ela garante que a corrente é a mesma em todos, e no paralelo ela vira a lei dos nós.'
      }
    ],

    // TÓPICO 2 — Série
    quiz2: [
      {
        type: 'numeric',
        text: 'Três resistores de 5 Ω, 10 Ω e 15 Ω são ligados em série. Qual é a resistência equivalente, em ohms?',
        answer: 30,
        tolerance: 0.1,
        unit: 'Ω',
        explanation: 'Na série, as resistências se somam: R<sub>eq</sub> = 5 + 10 + 15 = 30 Ω. O equivalente é maior que o maior dos resistores, como sempre acontece na série.'
      },
      {
        type: 'numeric',
        text: 'Uma fonte de 24 V alimenta dois resistores em série, de 2 Ω e 6 Ω. Qual é a tensão sobre o resistor de 6 Ω, em volts?',
        answer: 18,
        tolerance: 0.1,
        unit: 'V',
        explanation: 'R<sub>eq</sub> = 2 + 6 = 8 Ω e i = 24 / 8 = 3 A, a mesma nos dois. A tensão no resistor de 6 Ω é U = 6 · 3 = 18 V, e no de 2 Ω, 2 · 3 = 6 V. A soma dá os 24 V da fonte, e o maior resistor ficou com a maior parte, na proporção das resistências.'
      },
      {
        type: 'objective',
        text: 'Num circuito em série com três lâmpadas, uma delas queima e o filamento se rompe. O que acontece com as outras duas?',
        options: [
          'Continuam acesas, com o mesmo brilho.',
          'Continuam acesas e brilham mais, porque a corrente se redistribui.',
          'Apagam, porque o único caminho da corrente foi interrompido.',
          'Uma apaga e a outra continua acesa.'
        ],
        correct: 2,
        explanation: 'Na série existe um caminho só. O filamento rompido abre o circuito, e com o circuito aberto a corrente é nula em todos os pontos, inclusive nas lâmpadas que estão inteiras. É o problema dos pisca-piscas antigos.'
      },
      {
        type: 'objective',
        text: 'Acrescenta-se um quarto resistor em série a um circuito que já tinha três, mantendo a mesma fonte. O que acontece com a corrente?',
        options: [
          'Diminui, porque a resistência equivalente aumenta.',
          'Aumenta, porque há mais resistores conduzindo.',
          'Permanece a mesma, porque a fonte é a mesma.',
          'Divide-se entre os quatro resistores.'
        ],
        correct: 0,
        explanation: 'Na série, cada resistor novo soma a sua resistência à das outras. Com a tensão da fonte fixa e R<sub>eq</sub> maior, i = U / R<sub>eq</sub> diminui. A corrente não se divide na série: ela é a mesma nos quatro, só que menor que antes.'
      }
    ],

    // TÓPICO 3 — Paralelo
    quiz3: [
      {
        type: 'numeric',
        text: 'Dois resistores, de 6 Ω e 12 Ω, são ligados em paralelo. Qual é a resistência equivalente, em ohms?',
        answer: 4,
        tolerance: 0.05,
        unit: 'Ω',
        explanation: 'Para dois resistores, R<sub>eq</sub> = (6 · 12) / (6 + 12) = 72 / 18 = 4 Ω. Pela soma dos inversos dá o mesmo: 1/6 + 1/12 = 3/12, e o inverso de 3/12 é 4. O resultado é menor que o menor dos dois, como sempre no paralelo.'
      },
      {
        type: 'numeric',
        text: 'Quatro resistores iguais, de 20 Ω cada, são ligados em paralelo. Qual é a resistência equivalente, em ohms?',
        answer: 5,
        tolerance: 0.05,
        unit: 'Ω',
        explanation: 'Com n resistores iguais em paralelo, R<sub>eq</sub> = R / n = 20 / 4 = 5 Ω. Cada ramo novo é um caminho a mais para a corrente, e por isso o equivalente cai à medida que os ramos aumentam.'
      },
      {
        type: 'numeric',
        text: 'Uma fonte de 12 V alimenta dois resistores em paralelo, de 3 Ω e 4 Ω. Qual é a corrente total fornecida pela fonte, em ampères?',
        answer: 7,
        tolerance: 0.05,
        unit: 'A',
        explanation: 'Os dois ramos recebem os 12 V da fonte. i<sub>1</sub> = 12 / 3 = 4 A e i<sub>2</sub> = 12 / 4 = 3 A, e a corrente total é a soma: 7 A. Pelo equivalente, R<sub>eq</sub> = 12 / 7 ≈ 1,71 Ω e i = 12 / (12/7) = 7 A, que confere.'
      },
      {
        type: 'objective',
        text: 'Por que a instalação elétrica de uma casa é feita em paralelo?',
        options: [
          'Porque assim a corrente total da casa fica menor.',
          'Porque assim cada aparelho recebe a tensão da rede e funciona independentemente dos outros.',
          'Porque o paralelo aumenta a resistência equivalente e economiza energia.',
          'Porque na série os aparelhos receberiam corrente alternada.'
        ],
        correct: 1,
        explanation: 'No paralelo, todo aparelho fica ligado diretamente aos dois fios da rede e recebe os 127 V ou 220 V para os quais foi feito. Ligar ou desligar um deles não afeta os outros. A corrente total, ao contrário do que diz a primeira alternativa, aumenta a cada aparelho ligado, porque a R<sub>eq</sub> diminui.'
      }
    ],

    // TÓPICO 4 — Quem dissipa mais
    quiz4: [
      {
        type: 'objective',
        text: 'Dois resistores, de 10 Ω e 20 Ω, são ligados em série a uma fonte. Qual deles dissipa mais potência?',
        options: [
          'O de 10 Ω, porque deixa passar mais corrente.',
          'O de 20 Ω, porque a corrente é a mesma e P = R · i² cresce com R.',
          'Os dois dissipam a mesma potência, porque estão na mesma fonte.',
          'Não é possível saber sem conhecer a tensão da fonte.'
        ],
        correct: 1,
        explanation: 'Na série, o que é comum aos dois é a corrente. Com i igual, P = R · i² é proporcional à resistência, e o de 20 Ω dissipa o dobro do de 10 Ω, seja qual for a tensão da fonte. A primeira alternativa erra porque na série não há "mais corrente" num do que no outro.'
      },
      {
        type: 'objective',
        text: 'Os mesmos dois resistores, de 10 Ω e 20 Ω, agora em paralelo. Qual dissipa mais potência?',
        options: [
          'O de 10 Ω, porque a tensão é a mesma e P = U² / R cresce quando R diminui.',
          'O de 20 Ω, porque tem mais resistência.',
          'Os dois dissipam a mesma potência.',
          'Depende da ordem em que estão ligados.'
        ],
        correct: 0,
        explanation: 'No paralelo, o que é comum é a tensão. Com U igual, P = U² / R é inversamente proporcional à resistência, e o de 10 Ω dissipa o dobro do de 20 Ω. É o oposto do que acontece na série, e a diferença está toda no que é fixo em cada associação.'
      },
      {
        type: 'numeric',
        text: 'Uma fonte de 12 V alimenta dois resistores de 4 Ω e 2 Ω em série. Qual é a potência total fornecida pela fonte, em watts?',
        answer: 24,
        tolerance: 0.1,
        unit: 'W',
        explanation: 'R<sub>eq</sub> = 6 Ω e i = 12 / 6 = 2 A. A potência total é P = U · i = 12 · 2 = 24 W. Conferindo pelas partes: o de 4 Ω dissipa 4 · 2² = 16 W e o de 2 Ω, 2 · 2² = 8 W, e a soma dá os mesmos 24 W.'
      }
    ],

    // TÓPICO 5 — Mista
    quiz5: [
      {
        type: 'numeric',
        text: 'No circuito da figura, um resistor de 5 Ω está em série com um par de resistores de 10 Ω em paralelo. Qual é a resistência equivalente do conjunto, em ohms?',
        image: '../../../../img/animacoes/associacao-resistores/21-ed-q14-mista-5-10-10.svg',
        imageAlt: 'Circuito com uma fonte de 20 volts, um resistor de 5 ohms no fio de cima e, em seguida, dois resistores de 10 ohms ligados em paralelo entre os mesmos dois nós.',
        answer: 10,
        tolerance: 0.05,
        unit: 'Ω',
        explanation: 'Primeiro o paralelo: dois resistores iguais de 10 Ω dão 10 / 2 = 5 Ω. Depois a série com o de 5 Ω: R<sub>eq</sub> = 5 + 5 = 10 Ω.'
      },
      {
        type: 'numeric',
        text: 'No mesmo circuito da questão anterior, com a fonte de 20 V, qual é a corrente em cada um dos resistores de 10 Ω, em ampères?',
        answer: 1,
        tolerance: 0.05,
        unit: 'A',
        explanation: 'A corrente total é i = 20 / 10 = 2 A. Ela passa inteira pelo resistor de 5 Ω e pelo equivalente do paralelo, também de 5 Ω, que fica com U = 5 · 2 = 10 V. Cada resistor de 10 Ω recebe esses 10 V e conduz 10 / 10 = 1 A. A soma dos dois ramos devolve os 2 A da corrente total.'
      },
      {
        type: 'objective',
        text: 'Na figura, R<sub>1</sub> e R<sub>2</sub> estão desenhados lado a lado, na mesma linha, mas entre eles sai um fio que leva a R<sub>3</sub>. R<sub>1</sub> e R<sub>2</sub> estão em série?',
        image: '../../../../img/animacoes/associacao-resistores/22-ed-q16-no-entre-resistores.svg',
        imageAlt: 'Circuito com uma fonte e dois resistores, R1 e R2, desenhados lado a lado no fio de cima. Entre os dois há um nó, de onde sai um fio que desce por um terceiro resistor, R3, até o fio de baixo.',
        options: [
          'Sim, porque estão alinhados no desenho.',
          'Não, porque há um nó entre eles, e a corrente de um não é obrigatoriamente a do outro.',
          'Sim, desde que tenham a mesma resistência.',
          'Não, porque estão em paralelo.'
        ],
        correct: 1,
        explanation: 'O critério da série é não haver nó entre os resistores. Com um fio saindo entre os dois, parte da corrente que atravessou o primeiro pode seguir por esse fio, e o segundo deixa de receber obrigatoriamente a mesma corrente. Também não estão em paralelo, porque não estão ligados aos mesmos dois nós. Quem está em paralelo nessa figura é R<sub>2</sub> com R<sub>3</sub>, que ligam o mesmo nó ao fio de baixo, e o conjunto dos dois fica em série com R<sub>1</sub>. O desenho engana; a ligação, não.'
      }
    ],

    // TÓPICO 6 — Medidores e curto
    quiz6: [
      {
        type: 'objective',
        text: 'Para medir a corrente que atravessa uma lâmpada, como o amperímetro deve ser ligado?',
        options: [
          'Em paralelo com a lâmpada, com uma ponta em cada terminal.',
          'Em série com a lâmpada, de modo que a corrente dela o atravesse.',
          'Em paralelo com a fonte.',
          'Tanto faz, desde que o aparelho seja ideal.'
        ],
        correct: 1,
        explanation: 'O amperímetro precisa ser atravessado pela corrente que mede, e por isso vai em série. Por ter resistência quase nula, ligá-lo em paralelo com a lâmpada criaria um curto nela, e ligá-lo em paralelo com a fonte criaria um curto na fonte.'
      },
      {
        type: 'objective',
        text: 'Qual é a resistência de um voltímetro ideal, e por quê?',
        options: [
          'Nula, para não atrapalhar a passagem da corrente.',
          'Infinita, para não desviar corrente do circuito em que está ligado em paralelo.',
          'Igual à do resistor cuja tensão ele mede.',
          'Igual à resistência equivalente do circuito.'
        ],
        correct: 1,
        explanation: 'O voltímetro é ligado em paralelo, e todo ramo em paralelo leva uma parte da corrente. Para medir sem alterar o que mede, ele não pode levar parte nenhuma, e isso exige resistência infinita. Os voltímetros reais têm resistência muito alta, da ordem de milhões de ohms.'
      },
      {
        type: 'numeric',
        text: 'Uma fonte de 18 V alimenta três resistores de 3 Ω em série. Um fio ideal é ligado entre os terminais de um deles. Qual passa a ser a corrente no circuito, em ampères?',
        answer: 3,
        tolerance: 0.05,
        unit: 'A',
        explanation: 'O resistor em curto sai do cálculo, e sobram dois de 3 Ω em série: R<sub>eq</sub> = 6 Ω e i = 18 / 6 = 3 A. Antes do fio, com os três, a corrente era 18 / 9 = 2 A. O curto de um resistor só já aumentou a corrente em 50%.'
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
      // Figura da questão: um .svg avulso de img/animacoes/, que é a fonte (não sai do script de extração).
      if (q.image) {
        html += '<img class="question-fig" src="' + q.image + '" alt="' + (q.imageAlt || '') + '" loading="lazy" />';
      }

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
