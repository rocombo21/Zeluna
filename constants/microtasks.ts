export const MICROTASKS: string[] = [
  'Beba um copo de água com calma.',
  'Respire profundamente por 3 ciclos.',
  'Escreva uma coisa pela qual você é grato hoje.',
  'Alongue os ombros por 30 segundos.',
  'Mande uma mensagem gentil para alguém.',
  'Fique 2 minutos sem olhar para uma tela.',
  'Observe 3 coisas ao seu redor com atenção plena.',
];

export function getTodayMicrotask(): string {
  const startOfYear = new Date(new Date().getFullYear(), 0, 0).getTime();
  const dayOfYear = Math.floor((Date.now() - startOfYear) / 86_400_000);
  return MICROTASKS[dayOfYear % MICROTASKS.length];
}
