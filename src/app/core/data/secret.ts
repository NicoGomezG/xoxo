import { AdventDay } from '../models/advent-day.model';
import { SECRET_PHRASE } from './advent.data';

export interface SecretLetter {
  /** true si a este día le toca un espacio de la frase (se marca el "·" del encabezado). */
  space: boolean;
  before: string;
  char: string;
  after: string;
}

/**
 * Cada día esconde un carácter de SECRET_PHRASE: la aparición de esa letra
 * más cercana al centro del mensaje.
 */
export function findSecret({ day, message }: AdventDay): SecretLetter | null {
  const char = SECRET_PHRASE[day - 1];
  if (!char) return null;
  if (char === ' ') return { space: true, before: '', char: '', after: '' };
  const hits: number[] = [];
  for (let i = 0; i < message.length; i++) {
    if (message[i].toLowerCase() === char) hits.push(i);
  }
  if (!hits.length) return null;
  const mid = message.length / 2;
  const at = hits.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  return {
    space: false,
    before: message.slice(0, at),
    char: message[at],
    after: message.slice(at + 1),
  };
}
