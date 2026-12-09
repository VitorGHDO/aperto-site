// Mesmo ícone do Icone.astro, para os componentes React
import { ICONES } from '../icones';

export default function Icone({ nome, caminho, className }: { nome?: string; caminho?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={caminho ?? ICONES[nome ?? '']} />
    </svg>
  );
}
