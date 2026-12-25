import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  output,
  signal,
} from '@angular/core';
import { ADVENT_DAYS, SECRET_PHRASE } from '../../core/data/advent.data';
import { findSecret } from '../../core/data/secret';
import { Bow } from '../bow/bow';

type Phase = 'intro' | 'letras' | 'final';

const INTRO = [
  'Durante 24 días te dejé un mensaje en cada puertita…',
  '…pero en cada una también escondí una letra.',
  'Mira bien 👀',
];
const INTRO_MS = 3000;
/** Foto que acompaña a la pregunta final. */
const PHOTO = {
  src: 'fotos/dia-25.jpg',
  alt: 'Nuestras manos formando un corazón sobre una tarta de merengue',
  message:
    'Esta foto demuestra que juntos podemos hacer cosas excelentes. Somos un dúo increíble 💕',
};
/** Letras de contexto a cada lado de la letra escondida. */
const CONTEXT = 62;

/** Cada escena: aparece el texto, se enmarca la letra y vuela a su lugar. Parte lento y acelera. */
function timing(i: number) {
  const k = Math.max(0.5, 1 - i * 0.045);
  return { read: 900 * k, framed: 1300 * k, fly: 600 * Math.max(0.7, k) };
}

function clipStart(text: string): string {
  if (text.length <= CONTEXT) return text;
  const cut = text.slice(-CONTEXT);
  return '…' + cut.slice(cut.search(/\s/) + 1);
}

function clipEnd(text: string): string {
  if (text.length <= CONTEXT) return text;
  const cut = text.slice(0, CONTEXT);
  return cut.slice(0, cut.search(/\s\S*$/)) + '…';
}

const SCENES = ADVENT_DAYS.map((d) => {
  const s = findSecret(d);
  return {
    day: d.day,
    emoji: d.emoji,
    space: !s || s.space,
    before: clipStart((s?.before ?? '').replace(/\s+/g, ' ')),
    char: s?.char ?? '',
    after: clipEnd((s?.after ?? '').replace(/\s+/g, ' ')),
  };
});

/** La frase separada en palabras, recordando a qué día corresponde cada letra. */
const WORDS = SECRET_PHRASE.split(' ').reduce<{ char: string; day: number }[][]>((acc, word) => {
  const start = acc.flat().length + acc.length;
  return [...acc, [...word].map((char, i) => ({ char, day: start + i + 1 }))];
}, []);

/** Puertita 25: recap animado, a pantalla completa, de las letras escondidas. */
@Component({
  selector: 'app-recap',
  imports: [Bow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close.emit()' },
  template: `
    <div class="stage" role="dialog" aria-modal="true" aria-label="La última sorpresa">
      <div class="bar" aria-hidden="true"><i [style.transform]="'scaleX(' + progress() + ')'"></i></div>

      <button type="button" class="x" (click)="close.emit()" aria-label="Cerrar">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>

      @switch (phase()) {
        @case ('intro') {
          @for (line of [introLine()]; track line) {
            <p class="intro font-display">{{ line }}</p>
          }
        }
        @case ('letras') {
          <div class="scene" aria-hidden="true">
            @for (s of [scene()]; track s.day) {
              <div class="slide" [class.framed]="framed()">
                <p class="head">
                  <span class="text-4xl">{{ s.emoji }}</span>
                  <span>{{ s.day }} de diciembre</span>
                  @if (s.space) {
                    <span class="hit">·</span>
                  }
                </p>
                @if (s.space) {
                  <p class="text font-display">Aquí iba un espacio, para tomar aire…</p>
                } @else {
                  <p class="text font-display">
                    <span class="dim">{{ s.before }}</span
                    ><span class="hit">{{ s.char }}</span
                    ><span class="dim">{{ s.after }}</span>
                  </p>
                }
              </div>
            }
          </div>
          <div class="phrase tray" aria-hidden="true">
            @for (word of words; track $index) {
              <div class="word">
                @for (l of word; track l.day) {
                  <span class="slot" [attr.data-day]="l.day" [class.on]="l.day <= landed()">{{
                    l.day <= landed() ? l.char : ''
                  }}</span>
                }
              </div>
            }
          </div>
        }
        @case ('final') {
          <div class="hearts" aria-hidden="true">
            @for (h of hearts; track $index) {
              <span
                [style.left.%]="h.left"
                [style.font-size.px]="h.size"
                [style.animation-duration.s]="h.duration"
                [style.animation-delay.s]="h.delay"
                >{{ h.char }}</span
              >
            }
          </div>
          <div class="finale">
            <app-bow class="w-24 sm:w-32" />
            <h2 class="sr-only">¿Quieres pololear conmigo?</h2>
            <div class="phrase big" aria-hidden="true">
              @for (word of words; track $index; let first = $first; let last = $last) {
                <div class="word">
                  @if (first) {
                    <span class="mark">¿</span>
                  }
                  @for (l of word; track l.day) {
                    <span class="slot on" [style.animation-delay.ms]="l.day * 90">{{ l.char }}</span>
                  }
                  @if (last) {
                    <span class="mark">?</span>
                  }
                </div>
              }
            </div>
            <figure class="photo">
              <img [src]="photo.src" [alt]="photo.alt" />
              <figcaption class="font-display">{{ photo.message }}</figcaption>
            </figure>
            <button type="button" class="again" (click)="play()">↺ Ver de nuevo</button>
          </div>
        }
      }
    </div>
  `,
  styles: `
    .stage {
      position: fixed;
      inset: 0;
      z-index: 40;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 64px 16px max(28px, env(safe-area-inset-bottom));
      background: radial-gradient(circle at 50% 30%, var(--color-wine-800), var(--color-wine-950) 70%);
      color: var(--color-blush-100);
      animation: fade 0.6s ease-out;
    }
    .bar {
      position: absolute;
      top: max(14px, env(safe-area-inset-top));
      left: 16px;
      right: 16px;
      height: 3px;
      overflow: hidden;
      border-radius: 9px;
      background: rgb(255 255 255 / 0.15);
    }
    .bar i {
      display: block;
      height: 100%;
      background: var(--color-gold-300);
      transform-origin: left;
      transition: transform 0.8s linear;
    }
    .x {
      position: absolute;
      top: calc(max(14px, env(safe-area-inset-top)) + 10px);
      right: 10px;
      z-index: 3;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      opacity: 0.6;
      cursor: pointer;
    }
    .intro {
      max-width: 24ch;
      text-align: center;
      text-wrap: balance;
      font-size: clamp(28px, 7.5vw, 46px);
      line-height: 1.25;
      animation: breathe 3s ease-in-out both;
    }
    .scene {
      flex: 1;
      display: flex;
      align-items: center;
      width: 100%;
      max-width: 560px;
    }
    .slide {
      width: 100%;
      animation: rise 0.4s ease-out;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 700;
      color: var(--color-blush-300);
    }
    .text {
      margin-top: 16px;
      font-size: clamp(22px, 5.8vw, 32px);
      line-height: 1.5;
    }
    .dim {
      transition: opacity 0.35s;
    }
    .framed .dim {
      opacity: 0.35;
    }
    /* Va inline (no inline-block) para no partir la palabra donde está la letra. */
    .hit {
      position: relative;
      transition: color 0.3s;
    }
    .hit::after {
      content: '';
      position: absolute;
      inset: 0 -0.1em;
      border: 2px solid var(--color-gold-300);
      border-radius: 0.28em;
      box-shadow: 0 0 22px rgb(245 214 138 / 0.55);
      opacity: 0;
      transform: scale(2.4);
      transition:
        opacity 0.25s,
        transform 0.4s cubic-bezier(0.2, 1.4, 0.4, 1);
    }
    .framed .hit {
      color: var(--color-gold-300);
    }
    .framed .hit::after {
      opacity: 1;
      transform: none;
    }
    .phrase {
      --s: min(7vw, 34px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: calc(var(--s) * 0.22);
    }
    .phrase.big {
      --s: min(9.4vw, 5.4dvh, 66px);
      gap: calc(var(--s) * 0.35);
    }
    .word {
      display: flex;
      align-items: center;
      gap: calc(var(--s) * 0.12);
    }
    .slot {
      display: grid;
      place-items: center;
      width: var(--s);
      height: calc(var(--s) * 1.2);
      border: 1.5px solid rgb(251 208 220 / 0.18);
      border-radius: calc(var(--s) * 0.22);
      font-family: Fraunces, serif;
      font-size: calc(var(--s) * 0.68);
      font-weight: 600;
      line-height: 1;
      text-transform: uppercase;
    }
    .slot.on {
      border-color: var(--color-gold-300);
      background: rgb(245 214 138 / 0.12);
      color: var(--color-gold-300);
      animation: land 0.45s cubic-bezier(0.2, 1.4, 0.4, 1) backwards;
    }
    .big .slot.on {
      box-shadow: 0 0 24px rgb(245 214 138 / 0.25);
    }
    .mark {
      font-family: Fraunces, serif;
      font-size: calc(var(--s) * 1.05);
      line-height: 1;
      color: var(--color-blush-300);
    }
    .finale {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      width: 100%;
      max-height: 100%;
      padding: 8px 0;
      overflow: hidden auto;
    }
    .finale > * {
      flex-shrink: 0;
    }
    /* Entra cuando ya aterrizaron todas las letras de la pregunta. */
    .photo {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      animation: rise 0.9s 3.2s ease-out backwards;
    }
    .photo img {
      width: min(68vw, 28dvh, 340px);
      aspect-ratio: 1;
      object-fit: cover;
      object-position: 50% 55%;
      border: 8px solid #fff;
      border-radius: 12px;
      box-shadow: 0 18px 40px -12px rgb(0 0 0 / 0.6);
      transform: rotate(-1.5deg);
    }
    .photo figcaption {
      max-width: 32ch;
      text-align: center;
      text-wrap: balance;
      font-size: clamp(17px, 4.6vw, 21px);
      line-height: 1.4;
    }
    .again {
      min-height: 44px;
      padding: 0 16px;
      font-size: 14px;
      color: rgb(253 232 238 / 0.6);
      cursor: pointer;
      animation: fade 1s 4s backwards;
    }
    .hearts span {
      position: absolute;
      bottom: -50px;
      color: var(--color-blush-400);
      animation: float linear infinite backwards;
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes rise {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
    }
    @keyframes breathe {
      0%,
      100% {
        opacity: 0;
        transform: scale(0.96);
      }
      20%,
      82% {
        opacity: 1;
        transform: none;
      }
    }
    @keyframes land {
      from {
        opacity: 0;
        transform: scale(1.7);
      }
    }
    @keyframes float {
      0% {
        opacity: 0;
      }
      15% {
        opacity: 0.7;
      }
      100% {
        opacity: 0;
        transform: translateY(-105vh) rotate(25deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .slide,
      .photo,
      .slot.on {
        animation: none;
      }
      .hit::after {
        transform: none;
      }
      .hearts {
        display: none;
      }
    }
  `,
})
export class Recap {
  readonly close = output<void>();

  protected readonly words = WORDS;
  protected readonly photo = PHOTO;
  protected readonly phase = signal<Phase>('intro');
  protected readonly introLine = signal(INTRO[0]);
  protected readonly index = signal(0);
  protected readonly scene = computed(() => SCENES[this.index()]);
  protected readonly framed = signal(false);
  /** Último día cuya letra ya llegó a su lugar en la frase. */
  protected readonly landed = signal(0);
  protected readonly progress = computed(() =>
    this.phase() === 'final' ? 1 : this.landed() / SCENES.length,
  );

  protected readonly hearts = Array.from({ length: 26 }, (_, i) => ({
    char: ['❤', '♥', '♡', '💕'][i % 4],
    left: Math.random() * 100,
    size: 14 + Math.random() * 22,
    duration: 6 + Math.random() * 6,
    delay: Math.random() * 6,
  }));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Identifica la reproducción en curso: si cambia, la anterior se detiene. */
  private run = 0;

  constructor() {
    afterNextRender(() => {
      // Se descarga durante el recap para que esté lista al final.
      new Image().src = PHOTO.src;
      this.play();
    });
    inject(DestroyRef).onDestroy(() => this.run++);
  }

  protected async play(): Promise<void> {
    const run = ++this.run;
    /** Espera y avisa si esta reproducción sigue vigente. */
    const wait = (ms: number) =>
      new Promise<boolean>((ok) => setTimeout(() => ok(run === this.run), ms));

    this.landed.set(0);
    this.framed.set(false);
    this.index.set(0);
    this.phase.set('intro');
    for (const line of INTRO) {
      this.introLine.set(line);
      if (!(await wait(INTRO_MS))) return;
    }

    this.phase.set('letras');
    for (let i = 0; i < SCENES.length; i++) {
      const t = timing(i);
      this.framed.set(false);
      this.index.set(i);
      if (!(await wait(t.read))) return;
      this.framed.set(true);
      if (!(await wait(t.framed))) return;
      if (!SCENES[i].space) {
        this.fly(SCENES[i].day, SCENES[i].char, t.fly);
        if (!(await wait(t.fly))) return;
      }
      this.landed.set(SCENES[i].day);
    }

    if (!(await wait(1400))) return;
    this.phase.set('final');
  }

  /** Lleva una copia de la letra enmarcada desde el texto hasta su casillero. */
  private fly(day: number, char: string, duration: number): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = this.host.nativeElement;
    const from = root.querySelector('.hit')?.getBoundingClientRect();
    const slot = root.querySelector(`[data-day="${day}"]`);
    if (!from || !slot) return;
    const to = slot.getBoundingClientRect();
    const ghost = document.createElement('span');
    ghost.textContent = char.toUpperCase();
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.cssText = `position:fixed;z-index:50;left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px;display:grid;place-items:center;pointer-events:none;font:600 ${to.width * 0.68}px/1 Fraunces,serif;color:var(--color-gold-300)`;
    root.append(ghost);
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    ghost.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(1.2)` },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.6 - 30}px) scale(2)`, offset: 0.45 },
        { transform: 'none' },
      ],
      { duration, easing: 'ease-in-out' },
    ).onfinish = () => ghost.remove();
  }
}
