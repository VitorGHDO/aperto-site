// "Personalize": um editor de mentirinha. Um cursor escolhe tema, estilo e forma sozinho
// e o celular muda na hora. Quando a pessoa clica numa opção, a demonstração para.
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ICONES } from '../icones';
import Icone from './Icone';
import './personalize.css';

// Os mesmos temas do app (public/temas.js): fundo, tecla, texto e destaque
const TEMAS = {
  grafite: { nome: 'Grafite', cores: ['#0f1115', '#1a1e25', '#e6eaf0', '#4f8cff'] },
  cabo: { nome: 'Cabo', cores: ['#0b1622', '#13233a', '#e8f1f8', '#19c39c'] },
  ameixa: { nome: 'Ameixa', cores: ['#120d1f', '#1e1633', '#f3efff', '#c6f432'] },
  lavanda: { nome: 'Lavanda', cores: ['#d9c9f5', '#efe6fc', '#2b1240', '#ff6b35'] },
  anos70: { nome: 'Anos 70', cores: ['#fff1d6', '#f9dfb0', '#4a2c1d', '#f28c28'] },
} as const;
const ESTILOS = { chip: 'Chip', cheio: 'Cheio', contorno: 'Contorno', vidro: 'Vidro', brilho: 'Brilho', minimo: 'Mínimo' } as const;
const FORMAS = { arredondado: 'Arredondado', quadrado: 'Quadrado', circulo: 'Círculo' } as const;

type Escolha = { tema: keyof typeof TEMAS; estilo: keyof typeof ESTILOS; forma: keyof typeof FORMAS };
type Grupo = keyof Escolha;

const TECLAS: [string, string, string][] = [
  ['Anterior', '#22c55e', 'M19 5v14L8 12z M5 5v14'],
  ['Play/Pause', '#22c55e', 'M5 5v14l8-7z M16 5v14 M20 5v14'],
  ['Próxima', '#22c55e', 'M5 5v14l11-7z M19 5v14'],
  ['Volume -', '#22d3ee', 'M4 9h4l5-4v14l-5-4H4z M17 12h4'],
  ['Volume +', '#22d3ee', 'M4 9h4l5-4v14l-5-4H4z M16 12h5 M18.5 9.5v5'],
  ['Mutar Discord', '#60a5fa', ICONES.microfone],
  ['Aplausos', '#a78bfa', ICONES.volume],
  ['YouTube', '#f87171', 'M3 5h18v14H3z M10 9v6l5-3z'],
  ['Salvar clipe', '#fb923c', 'M6 6a3 3 0 1 0 0 .01 M6 18a3 3 0 1 0 0 .01 M8.5 7.5L20 18 M8.5 16.5L20 6'],
  ['Docker', '#fbbf24', 'M3 4h18v16H3z M7 9l3 3-3 3 M12 15h5'],
];

// Roteiro da demonstração automática
const ROTEIRO: [Grupo, string][] = [
  ['estilo', 'chip'], ['tema', 'cabo'], ['estilo', 'vidro'], ['forma', 'circulo'],
  ['tema', 'anos70'], ['estilo', 'contorno'], ['forma', 'quadrado'], ['tema', 'ameixa'],
  ['estilo', 'brilho'], ['tema', 'lavanda'], ['estilo', 'minimo'], ['forma', 'arredondado'],
  ['tema', 'grafite'], ['estilo', 'cheio'],
];

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Personalize() {
  const [escolha, setEscolha] = useState<Escolha>({ tema: 'grafite', estilo: 'cheio', forma: 'arredondado' });
  const [sozinha, setSozinha] = useState(true);
  const [cursor, setCursor] = useState<{ x: number; y: number; clique: boolean } | null>(null);
  const [clicado, setClicado] = useState('');
  const [apertada, setApertada] = useState(-1);
  const caixa = useRef<HTMLDivElement>(null);
  const naTela = useInView(caixa, { amount: 0.4 });
  const semMovimento = useReducedMotion();
  const naTelaRef = useRef(naTela);
  naTelaRef.current = naTela;

  // A demonstração roda só no PC (tela larga), sem "reduzir movimento", e só quando está visível
  useEffect(() => {
    if (!sozinha || semMovimento || !matchMedia('(min-width: 1024px)').matches) return;
    let ativo = true;
    (async () => {
      let passo = 0;
      while (ativo) {
        if (!naTelaRef.current || document.hidden) { await espera(500); continue; }
        const [grupo, valor] = ROTEIRO[passo++ % ROTEIRO.length];
        const botao = caixa.current?.querySelector<HTMLElement>(`[data-op="${grupo}-${valor}"]`);
        const fora = caixa.current?.getBoundingClientRect();
        if (!botao || !fora) break;
        const alvo = botao.getBoundingClientRect();
        setCursor({ x: alvo.left - fora.left + alvo.width * 0.55, y: alvo.top - fora.top + alvo.height * 0.5, clique: false });
        await espera(900);
        if (!ativo) break;
        setCursor((c) => c && { ...c, clique: true });
        setClicado(`${grupo}-${valor}`);
        await espera(130);
        setCursor((c) => c && { ...c, clique: false });
        setClicado('');
        setEscolha((e) => ({ ...e, [grupo]: valor }));
        // aperta um botão do celular para mostrar como ficou
        await espera(600);
        setApertada(Math.floor(Math.random() * TECLAS.length));
        await espera(140);
        setApertada(-1);
        await espera(1100);
      }
    })();
    return () => { ativo = false; };
  }, [sozinha, semMovimento]);

  // Clique de verdade: escolhe e desliga a demonstração
  const escolher = (grupo: Grupo, valor: string) => {
    setSozinha(false);
    setCursor(null);
    setEscolha((e) => ({ ...e, [grupo]: valor }));
  };

  const [fundo, tecla, texto, destaque] = TEMAS[escolha.tema].cores;

  const opcoes = (grupo: Grupo, lista: Record<string, string | { nome: string; cores: readonly string[] }>) => (
    <div className="flex flex-wrap gap-1.5">
      {Object.entries(lista).map(([valor, item]) => {
        const nome = typeof item === 'string' ? item : item.nome;
        const ativo = escolha[grupo] === valor;
        return (
          <button key={valor} type="button" data-op={`${grupo}-${valor}`} onClick={() => escolher(grupo, valor)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-2 text-[13px] leading-none font-semibold transition duration-200 ${
              ativo ? 'border-[#4f8cff] bg-[#1f2b44] text-white' : 'border-[#2b3039] bg-[#1c2027] text-[#c9cfd8] hover:border-[#4a515d] hover:text-white'
            } ${clicado === `${grupo}-${valor}` ? 'scale-95' : ''}`}>
            {typeof item !== 'string' && (
              <span className="size-[18px] rounded-full shadow-[0_0_0_1px_rgb(255_255_255/0.15)]"
                style={{ background: `linear-gradient(135deg, ${item.cores[0]} 50%, ${item.cores[3]} 50%)` }} />
            )}
            {nome}
          </button>
        );
      })}
    </div>
  );

  return (
    <div ref={caixa} data-revelar
      className="demo relative grid items-center gap-5 rounded-[22px] bg-papel-2 p-3.5 sm:p-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:rounded-[28px] lg:p-10"
      data-estilo={escolha.estilo} data-forma={escolha.forma}
      style={{ ['--fundo' as string]: fundo, ['--tecla' as string]: tecla, ['--texto' as string]: texto, ['--destaque' as string]: destaque }}>

      <div className="grid gap-[22px] rounded-[18px] bg-[#15181e] p-[26px] text-[#e6eaf0] shadow-[0_24px_50px_-24px_rgb(23_21_15/0.5)]" aria-label="Opções de aparência (demonstração)">
        <div><p className="mb-2.5 text-[13px] font-semibold text-[#98a0ad]">Tema</p>{opcoes('tema', TEMAS)}</div>
        <div><p className="mb-2.5 text-[13px] font-semibold text-[#98a0ad]">Estilo dos botões</p>{opcoes('estilo', ESTILOS)}</div>
        <div><p className="mb-2.5 text-[13px] font-semibold text-[#98a0ad]">Forma</p>{opcoes('forma', FORMAS)}</div>
        <p className="text-[13px] text-[#7d8592]">Na demonstração as opções trocam sozinhas. Clique em qualquer uma para assumir.</p>
      </div>

      <div className="max-lg:order-first rounded-[22px] bg-[#0b0c0f] p-[7px] shadow-[0_30px_60px_-20px_rgb(23_21_15/0.55)] sm:rounded-[30px] sm:p-2.5" aria-hidden="true">
        <div className="demo-tela">
          <div className="grid h-full grid-cols-5 grid-rows-2 gap-[4%] sm:gap-[3%]">
            {TECLAS.map(([nome, cor, caminho], i) => (
              <div key={nome} className={`d-tecla ${apertada === i ? 'scale-[0.93]' : ''}`} style={{ ['--cor' as string]: cor }}>
                <span className="d-chip"><Icone caminho={caminho} /></span>
                <span className="d-rotulo">{nome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* cursor de mentirinha */}
      <motion.svg viewBox="0 0 24 24" aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 size-[26px] fill-white stroke-tinta stroke-[1.5] drop-shadow-[0_3px_4px_rgb(0_0_0/0.35)] max-lg:hidden"
        style={{ strokeLinejoin: 'round' }}
        initial={false}
        animate={cursor ? { x: cursor.x, y: cursor.y, opacity: 1, scale: cursor.clique ? 0.85 : 1 } : { opacity: 0 }}
        transition={{ x: { duration: 0.8, ease: [0.5, 0, 0.2, 1] }, y: { duration: 0.8, ease: [0.5, 0, 0.2, 1] }, opacity: { duration: 0.3 }, scale: { duration: 0.1 } }}>
        <path d="M5 3l14 8-6 1.5L9.5 19z" />
      </motion.svg>
    </div>
  );
}
