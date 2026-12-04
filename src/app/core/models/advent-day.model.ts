export type AdventKind = 'carta' | 'vale' | 'razon' | 'cancion' | 'plan' | 'recuerdo';

export interface AdventDay {
  /** Día de diciembre (1–24). */
  day: number;
  kind: AdventKind;
  emoji: string;
  title: string;
  /** Texto principal. Los saltos de línea (\n) se respetan. */
  message: string;
  /** Firma o remate opcional, se muestra en letra manuscrita. */
  signature?: string;
  /** Enlace opcional (canción, playlist, lugar…). */
  link?: { label: string; url: string };
  /** Imagen opcional, ruta bajo /public (ej: "fotos/dia-5.jpg"). */
  image?: string;
}

export const KIND_LABEL: Record<AdventKind, string> = {
  carta: 'Cartita',
  vale: 'Vale canjeable',
  razon: 'Una razón',
  cancion: 'Canción',
  plan: 'Plan juntos',
  recuerdo: 'Recuerdo',
};
