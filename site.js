// Landing do Apertô: ícones (os mesmos traços do app), link de download e troca de fotos.

// Ícones de traço 24x24 (copiados de public/icones.js, mais "baixar" e "cabo")
const ICONES = {
  'baixar': 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
  'cabo': 'M9 2v5 M15 2v5 M7 7h10v5a5 5 0 0 1-10 0z M12 17v5',
  'wifi': 'M2 9a15 15 0 0 1 20 0 M5 12.5a10 10 0 0 1 14 0 M8.5 16a5 5 0 0 1 7 0 M12 19.5h.01',
  'globo': 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  'cadeado': 'M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4',
  'area-de-trabalho': 'M3 4h18v12H3z M8 20h8 M12 16v4',
  'volume': 'M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11',
  'microfone': 'M9 3h6v10H9z M5 11a7 7 0 0 0 14 0 M12 18v3',
  'mixer': 'M6 4v16 M12 4v16 M18 4v16 M4 14h4 M10 8h4 M16 16h4',
  'mouse': 'M12 3a6 6 0 0 0-6 6v6a6 6 0 0 0 12 0V9a6 6 0 0 0-6-6z M12 7v4',
  'tela-pc': 'M3 4h18v12H3z M8 20h8 M12 16v4 M10 7.5l4.5 2.5-4.5 2.5z',
  'alto-falante': 'M6 3h12v18H6z M12 11a3 3 0 1 0 0 6a3 3 0 1 0 0-6z M12 7h.01',
  'copiar': 'M8 8h12v12H8z M4 16V4h12',
  'musica': 'M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0z M20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z',
  'relogio': 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7v5l3 2',
  'sol': 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  'tarefas': 'M4 4h16v16H4z M8 12l3 3 5-6',
  'cronometro': 'M12 7a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M12 10v4l2 1 M10 3h4 M12 3v4',
  'pasta': 'M3 6h6l2 2h10v11H3z',
  'escudo': 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
};

for (const el of document.querySelectorAll('[data-icone]')) {
  const d = ICONES[el.dataset.icone];
  if (!d) continue;
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}

// Todos os botões "Baixar" vão para o mesmo endereço (definido no index.html)
for (const link of document.querySelectorAll('[data-baixar]')) {
  if (window.LINK_DOWNLOAD) link.href = window.LINK_DOWNLOAD;
}
// O do topo só desce até a seção de download
document.querySelector('.topo [data-baixar]').href = '#download';

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Carrossel das páginas especiais ----------
// A pílula ativa enche em 6 s (animação do CSS); quando termina, passa para a próxima.
// Passar o mouse pausa (também pelo CSS). Dá para clicar nas pílulas, nas setas ou arrastar.
const carrossel = document.querySelector('.carrossel');
if (carrossel) {
  const trilho = carrossel.querySelector('.trilho');
  const pilulas = [...carrossel.querySelectorAll('.miniatura')];
  const textos = [...carrossel.querySelectorAll('.slide-texto')];
  let atual = 0;

  function mostrar(n) {
    atual = (n + pilulas.length) % pilulas.length;
    trilho.style.transform = `translateX(${-100 * atual}%)`;
    pilulas.forEach((p, i) => {
      p.classList.remove('ativa');
      p.setAttribute('aria-selected', String(i === atual));
    });
    void pilulas[atual].offsetWidth; // reinicia a barra de tempo
    pilulas[atual].classList.add('ativa');
    textos.forEach((t, i) => t.classList.toggle('ativo', i === atual));
  }

  pilulas.forEach((p, i) => {
    p.addEventListener('click', () => mostrar(i));
    p.addEventListener('animationend', () => mostrar(atual + 1));
  });
  carrossel.querySelector('.seta-voltar').addEventListener('click', () => mostrar(atual - 1));
  carrossel.querySelector('.seta-avancar').addEventListener('click', () => mostrar(atual + 1));

  // Arrastar (mouse ou dedo) para os lados
  const slides = carrossel.querySelector('.slides');
  let inicio = null;
  slides.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.seta')) return;
    inicio = e.clientX;
  });
  window.addEventListener('pointerup', (e) => {
    if (inicio === null) return;
    const andou = e.clientX - inicio;
    inicio = null;
    if (Math.abs(andou) > 40) mostrar(atual + (andou < 0 ? 1 : -1));
  });
}

// ---------- Aparecer ao rolar ----------
// Títulos, cartões e seções sobem devagar quando entram na tela; os de uma grade vêm em cascata.
if (!semMovimento && 'IntersectionObserver' in window) {
  const alvos = document.querySelectorAll(
    '.titulo-secao, .funcao, .mais-funcoes, .vitrine-texto, .vitrine-imagem, .passos li, .seguranca, .download, .perguntas details, .faixa li'
  );
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  for (const el of alvos) {
    const irmaos = [...el.parentElement.children].filter((c) => c.tagName === el.tagName);
    el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el), 6) * 0.07}s`);
    el.classList.add('revelar');
    observador.observe(el);
  }
}

// ---------- Cabeçalho com sombra ao rolar ----------
const topo = document.querySelector('.topo');
const marcarTopo = () => topo.classList.toggle('rolou', window.scrollY > 8);
window.addEventListener('scroll', marcarTopo, { passive: true });
marcarTopo();

// ---------- Toques no celular do topo ----------
// De tempos em tempos um botão da foto "é apertado" (um brilho onde o dedo encostaria).
const celularTopo = document.querySelector('.hero-visual .celular');
if (celularTopo && !semMovimento) {
  const camada = document.createElement('div');
  camada.className = 'toques';
  celularTopo.appendChild(camada);
  // centro de cada botão na foto (grade 5 x 2), em % da imagem
  const colunas = [10.4, 29.6, 48.8, 67.9, 87.2];
  const linhas = [25.8, 74.2];
  setInterval(() => {
    if (document.hidden) return;
    const toque = document.createElement('span');
    toque.className = 'toque';
    toque.style.left = colunas[Math.floor(Math.random() * 5)] + '%';
    toque.style.top = linhas[Math.floor(Math.random() * 2)] + '%';
    camada.appendChild(toque);
    toque.addEventListener('animationend', () => toque.remove());
  }, 1400);
}


// ---------- Personalize: editor de mentirinha ----------
// O cursor escolhe opções sozinho; quando a pessoa clica numa opção, a demonstração para.
const demo = document.querySelector('.demo');
if (demo) {
  const TECLAS = [
    ['Anterior', '#22c55e', 'M19 5v14L8 12z M5 5v14'],
    ['Play/Pause', '#22c55e', 'M5 5v14l8-7z M16 5v14 M20 5v14'],
    ['Próxima', '#22c55e', 'M5 5v14l11-7z M19 5v14'],
    ['Volume -', '#22d3ee', 'M4 9h4l5-4v14l-5-4H4z M17 12h4'],
    ['Volume +', '#22d3ee', 'M4 9h4l5-4v14l-5-4H4z M16 12h5 M18.5 9.5v5'],
    ['Mutar Discord', '#60a5fa', ICONES['microfone']],
    ['Aplausos', '#a78bfa', ICONES['volume']],
    ['YouTube', '#f87171', 'M3 5h18v14H3z M10 9v6l5-3z'],
    ['Salvar clipe', '#fb923c', 'M6 6a3 3 0 1 0 0 .01 M6 18a3 3 0 1 0 0 .01 M8.5 7.5L20 18 M8.5 16.5L20 6'],
    ['Docker', '#fbbf24', 'M3 4h18v16H3z M7 9l3 3-3 3 M12 15h5'],
  ];
  const grade = demo.querySelector('.demo-grade');
  for (const [nome, cor, caminho] of TECLAS) {
    const tecla = document.createElement('div');
    tecla.className = 'd-tecla';
    tecla.style.setProperty('--cor', cor);
    tecla.innerHTML = `<span class="d-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${caminho}"/></svg></span><span class="d-rotulo"></span>`;
    tecla.querySelector('.d-rotulo').textContent = nome;
    grade.appendChild(tecla);
  }

  function escolher(botao) {
    const grupo = botao.parentElement;
    grupo.querySelector('.ativo')?.classList.remove('ativo');
    botao.classList.add('ativo');
    demo.dataset[grupo.dataset.grupo] = botao.dataset.valor;
  }

  // Clique de verdade: escolhe e desliga a demonstração automática
  let sozinha = !semMovimento && window.matchMedia('(min-width: 981px)').matches;
  for (const botao of demo.querySelectorAll('.demo-opcoes button')) {
    botao.addEventListener('click', (e) => {
      if (e.isTrusted) {
        sozinha = false;
        cursor.classList.remove('visivel');
      }
      escolher(botao);
    });
  }

  // Roteiro da demonstração: [grupo, valor]
  const ROTEIRO = [
    ['estilo', 'chip'], ['tema', 'cabo'], ['estilo', 'vidro'], ['forma', 'circulo'],
    ['tema', 'anos70'], ['estilo', 'contorno'], ['forma', 'quadrado'], ['tema', 'ameixa'],
    ['estilo', 'brilho'], ['tema', 'lavanda'], ['estilo', 'minimo'], ['forma', 'arredondado'],
    ['tema', 'grafite'], ['estilo', 'cheio'],
  ];
  const cursor = demo.querySelector('.demo-cursor');
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  let naTela = false;
  new IntersectionObserver(([e]) => { naTela = e.isIntersecting; }, { threshold: 0.4 }).observe(demo);

  async function rodar() {
    let passo = 0;
    while (sozinha) {
      if (!naTela || document.hidden) { await espera(500); continue; }
      const [grupo, valor] = ROTEIRO[passo++ % ROTEIRO.length];
      const botao = demo.querySelector(`[data-grupo="${grupo}"] [data-valor="${valor}"]`);
      const caixa = demo.getBoundingClientRect();
      const alvo = botao.getBoundingClientRect();
      cursor.classList.add('visivel');
      cursor.style.left = `${alvo.left - caixa.left + alvo.width * 0.55}px`;
      cursor.style.top = `${alvo.top - caixa.top + alvo.height * 0.5}px`;
      await espera(900);
      if (!sozinha) break;
      cursor.classList.add('clique');
      botao.classList.add('clicado');
      await espera(130);
      cursor.classList.remove('clique');
      botao.classList.remove('clicado');
      escolher(botao);
      // aperta um botão do celular para mostrar como ficou
      const teclas = grade.children;
      const t = teclas[Math.floor(Math.random() * teclas.length)];
      await espera(600);
      t.classList.add('apertada');
      await espera(140);
      t.classList.remove('apertada');
      await espera(1100);
    }
  }
  if (sozinha) rodar();
}

// ---------- Vídeo do editor: só toca quando está na tela ----------
const videoEditor = document.querySelector('.video-editor');
if (videoEditor) {
  if (semMovimento) {
    videoEditor.controls = true; // quem pediu menos movimento dá o play quando quiser
  } else {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        videoEditor.preload = 'auto';
        videoEditor.play().catch(() => {});
      } else {
        videoEditor.pause();
      }
    }, { threshold: 0.35 }).observe(videoEditor);
  }
}
