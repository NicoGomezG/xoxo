import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Flake {
  char: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

const CHARS = ['❤', '♥', '❄', '✦', '♡', '❄'];

@Component({
  selector: 'app-snow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (f of flakes; track $index) {
      <span
        class="flake"
        [style.left.%]="f.left"
        [style.font-size.px]="f.size"
        [style.animation-duration.s]="f.duration"
        [style.animation-delay.s]="f.delay"
        [style.opacity]="f.opacity"
        [style.--drift.px]="f.drift"
        >{{ f.char }}</span
      >
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }
    .flake {
      position: absolute;
      top: -40px;
      color: var(--color-blush-200);
      animation: fall linear infinite;
      will-change: transform;
    }
    @keyframes fall {
      to {
        transform: translate(var(--drift), 110vh) rotate(240deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .flake {
        display: none;
      }
    }
  `,
})
export class Snow {
  readonly flakes: Flake[] = Array.from({ length: 28 }, () => ({
    char: CHARS[Math.floor(Math.random() * CHARS.length)],
    left: Math.random() * 100,
    size: 8 + Math.random() * 14,
    duration: 12 + Math.random() * 16,
    delay: -Math.random() * 28,
    drift: (Math.random() - 0.5) * 160,
    opacity: 0.15 + Math.random() * 0.35,
  }));
}
