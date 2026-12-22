import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AdventDay, KIND_LABEL } from '../../core/models/advent-day.model';
import { SECRET_PHRASE } from '../../core/data/advent.data';
import { Bow } from '../bow/bow';

interface Burst {
  x: number;
  y: number;
  r: number;
  delay: number;
  char: string;
}

@Component({
  selector: 'app-day-modal',
  imports: [Bow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close.emit()' },
  template: `
    <div
      class="backdrop fixed inset-0 z-40 flex items-end justify-center bg-wine-950/75 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      (click)="close.emit()"
    >
      <div class="burst pointer-events-none fixed top-1/2 left-1/2" aria-hidden="true">
        @for (b of burst; track $index) {
          <span
            [style.--x.px]="b.x"
            [style.--y.px]="b.y"
            [style.--r.deg]="b.r"
            [style.animation-delay.ms]="b.delay"
            >{{ b.char }}</span
          >
        }
      </div>

      <article
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'title-' + day().day"
        class="card relative z-10 max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-3xl"
        [class.coupon]="day().kind === 'vale'"
        (click)="$event.stopPropagation()"
      >
        <button
          type="button"
          (click)="close.emit()"
          class="absolute top-3 right-3 grid size-9 place-items-center rounded-full text-wine-800/60 transition hover:bg-wine-900/10 hover:text-wine-900"
          aria-label="Cerrar"
        >
          <svg viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>

        <div class="px-6 pt-8 pb-7 sm:px-9">
          <p class="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-wine-700/70 uppercase">
            <span>{{ day().day }} de diciembre</span>
            <span aria-hidden="true" [class.secreto]="secret()?.space">·</span>
            <span>{{ kindLabel() }}</span>
          </p>

          <div class="mt-4 flex items-end gap-3">
            <span class="text-5xl" aria-hidden="true">{{ day().emoji }}</span>
            <app-bow class="mb-1 w-12 -rotate-12" />
          </div>
          <h2
            [id]="'title-' + day().day"
            class="mt-3 font-display text-3xl leading-tight font-semibold text-wine-900"
          >
            {{ day().title }}
          </h2>

          @if (day().image) {
            <img
              [src]="day().image"
              alt=""
              class="mx-auto mt-5 block max-h-[52dvh] w-auto max-w-full rotate-[-1.5deg] rounded-xl border-8 border-white shadow-lg"
            />
          }

          <p class="mt-4 text-[17px] leading-relaxed whitespace-pre-line text-wine-900/85">
            @if (secret(); as s) {
              @if (s.space) {
                {{ day().message }}
              } @else {
                {{ s.before }}<span class="secreto">{{ s.char }}</span>{{ s.after }}
              }
            } @else {
              {{ day().message }}
            }
          </p>

          @if (day().kind === 'vale') {
            <div
              class="mt-6 flex items-center justify-between rounded-xl border-2 border-dashed border-wine-700/30 px-4 py-3 text-sm text-wine-800"
            >
              <span class="font-semibold">Para Deby, con amor 💕</span>
              <span class="font-mono text-xs opacity-70">N.º {{ couponCode() }}</span>
            </div>
          }

          @if (day().link; as link) {
            <a
              [href]="link.url"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex items-center gap-2 rounded-full bg-wine-800 px-5 py-2.5 text-sm font-semibold text-blush-100 transition hover:bg-wine-700"
            >
              {{ link.label }}
              <span aria-hidden="true">↗</span>
            </a>
          }

          @if (day().signature) {
            <p class="mt-6 text-right font-hand text-3xl text-wine-700">{{ day().signature }} ❤</p>
          }
        </div>
      </article>
    </div>
  `,
  styles: `
    /* Letra escondida del mensaje secreto: un tono apenas distinto al del texto. */
    .secreto {
      color: #c23b66;
    }
    .backdrop {
      animation: fade 0.25s ease-out;
    }
    .card {
      background:
        radial-gradient(circle at 100% 0%, rgb(247 168 189 / 0.35), transparent 45%),
        #fff8f5;
      box-shadow: 0 30px 80px -20px rgb(0 0 0 / 0.6);
      animation: pop 0.45s cubic-bezier(0.2, 1.4, 0.4, 1);
    }
    .coupon {
      background:
        radial-gradient(circle at 0 50%, transparent 14px, #fff8f5 15px) left / 51% 100% no-repeat,
        radial-gradient(circle at 100% 50%, transparent 14px, #fff8f5 15px) right / 51% 100%
          no-repeat;
    }
    .burst span {
      position: absolute;
      font-size: 20px;
      color: var(--color-blush-300);
      opacity: 0;
      animation: burst 1.1s ease-out forwards;
    }
    @keyframes burst {
      0% {
        transform: translate(0, 0) scale(0.3);
        opacity: 1;
      }
      100% {
        transform: translate(var(--x), var(--y)) rotate(var(--r)) scale(1);
        opacity: 0;
      }
    }
    @keyframes pop {
      from {
        transform: translateY(24px) scale(0.92);
        opacity: 0;
      }
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .card,
      .backdrop {
        animation: none;
      }
      .burst {
        display: none;
      }
    }
  `,
})
export class DayModal {
  readonly day = input.required<AdventDay>();
  readonly close = output<void>();

  readonly kindLabel = computed(() => KIND_LABEL[this.day().kind]);
  /**
   * Cada día esconde un carácter de SECRET_PHRASE: se tiñe la aparición de esa letra
   * más cercana al centro del mensaje. Si toca un espacio, se tiñe el "·" del encabezado.
   */
  readonly secret = computed(() => {
    const { day, message } = this.day();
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
  });

  readonly couponCode = computed(() => `XO-${String(this.day().day).padStart(2, '0')}-1224`);

  readonly burst: Burst[] = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2;
    const dist = 140 + Math.random() * 160;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r: (Math.random() - 0.5) * 120,
      delay: Math.random() * 120,
      char: ['❤', '♥', '✦', '💕'][i % 4],
    };
  });
}
