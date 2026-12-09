// Carrossel das páginas especiais: troca sozinho a cada 6 s (a pílula ativa enche como barra de tempo).
// Dá para clicar nas pílulas, nas setas ou arrastar a foto. Passar o mouse pausa.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Icone from './Icone';

export type Slide = { nome: string; texto: string; destaque: string; imagem: string; alt: string };

const TEMPO = 6; // segundos em cada página

export default function Carrossel({ slides }: { slides: Slide[] }) {
  const [atual, setAtual] = useState(0);
  const [direcao, setDirecao] = useState(1);
  const [pausado, setPausado] = useState(false);
  const semMovimento = useReducedMotion();

  const ir = (n: number, dir = n > atual ? 1 : -1) => {
    setDirecao(dir);
    setAtual((n + slides.length) % slides.length);
  };

  // pré-carrega as fotos para a troca não piscar
  useEffect(() => { slides.forEach((s) => { new Image().src = s.imagem; }); }, [slides]);

  const slide = slides[atual];
  const [antes, depois] = slide.texto.split(slide.destaque);

  return (
    <section
      className="mx-auto grid max-w-pagina items-center gap-16 px-6 pt-20 sm:pt-[120px] lg:grid-cols-[1.2fr_0.8fr]"
      aria-roledescription="carrossel" aria-label="Páginas especiais"
      onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}
    >
      <div className="lg:order-2" data-revelar>
        <p className="kicker">Páginas especiais</p>
        <h2>Não é só botão.</h2>
        <div className="mt-[18px] grid min-h-[5.5em]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p key={atual} className="col-start-1 row-start-1 text-lg text-tinta-2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              {antes}<b className="text-tinta">{slide.destaque}</b>{depois}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-[26px] flex flex-wrap gap-2" role="tablist" aria-label="Escolha a página">
          {slides.map((s, i) => (
            <button key={s.nome} type="button" role="tab" aria-selected={i === atual} onClick={() => ir(i)}
              className={`relative isolate cursor-pointer overflow-hidden rounded-full border px-4 py-[9px] text-[15px] leading-none font-semibold transition-colors ${
                i === atual ? 'border-tinta bg-tinta text-papel' : 'border-linha bg-cartao text-tinta hover:border-tinta-2'}`}>
              {i === atual && !semMovimento && (
                // barra de tempo: quando enche, passa para a próxima
                <motion.span key={`barra-${atual}`} className="absolute inset-0 -z-10 origin-left bg-[#3a362d]"
                  initial={{ scaleX: 0 }} animate={pausado ? undefined : { scaleX: 1 }}
                  transition={{ duration: TEMPO, ease: 'linear' }}
                  onAnimationComplete={() => ir(atual + 1, 1)} />
              )}
              {s.nome}
            </button>
          ))}
        </div>
      </div>

      <div className="group celular relative touch-pan-y" data-revelar>
        <div className="relative aspect-[1784/824] overflow-hidden rounded-[18px]">
          <AnimatePresence initial={false} custom={direcao}>
            <motion.img key={atual} src={slide.imagem} alt={slide.alt} draggable={false}
              className="absolute inset-0 size-full cursor-grab rounded-[18px] select-none active:cursor-grabbing"
              custom={direcao}
              variants={{
                entra: (d: number) => ({ x: semMovimento ? 0 : `${d * 100}%` }),
                centro: { x: 0 },
                sai: (d: number) => ({ x: semMovimento ? 0 : `${d * -100}%` }),
              }}
              initial="entra" animate="centro" exit="sai"
              transition={{ duration: 0.7, ease: [0.65, 0, 0.25, 1] }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 40) ir(atual + (info.offset.x < 0 ? 1 : -1), info.offset.x < 0 ? 1 : -1); }}
            />
          </AnimatePresence>
        </div>
        {[['seta-esquerda', -1, 'left-3.5', 'Página anterior'], ['seta-direita', 1, 'right-3.5', 'Próxima página']].map(([icone, passo, lado, rotulo]) => (
          <button key={icone as string} type="button" aria-label={rotulo as string} onClick={() => ir(atual + (passo as number), passo as number)}
            className={`absolute top-1/2 ${lado} z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-papel/90 text-tinta opacity-0 shadow-[0_6px_18px_rgb(0_0_0/0.35)] transition hover:scale-110 focus-visible:opacity-100 focus-visible:outline-3 focus-visible:outline-azul group-hover:opacity-100`}>
            <Icone nome={icone as string} className="size-5" />
          </button>
        ))}
      </div>
    </section>
  );
}
