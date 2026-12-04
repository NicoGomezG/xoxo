import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { AdventDay } from '../../core/models/advent-day.model';

@Component({
  selector: 'app-door',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <button
      type="button"
      (click)="pick.emit(day())"
      [attr.aria-label]="
        unlocked() ? 'Abrir el día ' + day().day : 'El día ' + day().day + ' todavía está cerrado'
      "
      class="door group relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
      [class.locked]="!unlocked()"
      [class.ready]="unlocked() && !opened()"
      [class.opened]="opened()"
      [class.today]="today()"
    >
      @if (opened()) {
        <span class="text-[1.75rem] leading-none sm:text-4xl" aria-hidden="true">{{
          day().emoji
        }}</span>
        <span class="mt-1.5 font-display text-sm text-blush-200/80">
          {{ day().day }}
          @if (today()) {
            <span class="font-sans text-[10px] font-bold text-gold-300 uppercase">· hoy</span>
          }
        </span>
      } @else {
        <span class="font-display text-3xl font-semibold sm:text-4xl">{{ day().day }}</span>
        @if (unlocked()) {
          <span class="ribbon" aria-hidden="true"></span>
          <span class="mt-1 text-[11px] font-semibold tracking-wide uppercase opacity-90"
            >ábreme</span
          >
        } @else {
          <svg class="mt-1 size-4 opacity-60" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2" />
            <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" stroke-width="2" />
          </svg>
        }
      }
      @if (today() && !opened()) {
        <span
          class="badge absolute top-1.5 right-1.5 z-10 rounded-full bg-gold-300 px-1.5 py-0.5 text-[9px] font-bold text-wine-950 uppercase"
          >hoy</span
        >
      }
    </button>
  `,
  styles: `
    .door {
      cursor: pointer;
    }
    .locked {
      background: rgb(255 255 255 / 0.03);
      border-color: rgb(251 208 220 / 0.12);
      color: rgb(251 208 220 / 0.45);
    }
    .locked:hover {
      background: rgb(255 255 255 / 0.06);
    }
    .ready {
      background:
        radial-gradient(circle, rgb(255 255 255 / 0.32) 2.5px, transparent 3px) 0 0 / 16px 16px,
        radial-gradient(circle, rgb(255 255 255 / 0.32) 2.5px, transparent 3px) 8px 8px / 16px 16px,
        linear-gradient(145deg, var(--color-blush-400), var(--color-wine-700));
      border-color: rgb(245 214 138 / 0.6);
      color: white;
      box-shadow:
        0 0 0 1px rgb(245 214 138 / 0.2),
        0 10px 30px -8px rgb(240 122 154 / 0.6);
      animation: glow 2.6s ease-in-out infinite;
    }
    .ready:hover {
      transform: translateY(-3px) rotate(-1.5deg);
    }
    .ready .ribbon::before,
    .ready .ribbon::after {
      content: '';
      position: absolute;
      background: rgb(245 214 138 / 0.55);
    }
    .ready .ribbon::before {
      left: 50%;
      top: 0;
      bottom: 0;
      width: 6px;
      transform: translateX(-50%);
    }
    .ready .ribbon::after {
      top: 50%;
      left: 0;
      right: 0;
      height: 6px;
      transform: translateY(-50%);
    }
    .ready > span:not(.ribbon):not(.badge) {
      position: relative;
      z-index: 1;
      text-shadow: 0 2px 8px rgb(59 10 26 / 0.6);
    }
    .opened {
      background: rgb(253 232 238 / 0.08);
      border-color: rgb(247 168 189 / 0.3);
    }
    .opened:hover {
      background: rgb(253 232 238 / 0.14);
      transform: translateY(-2px);
    }
    .today.ready {
      outline: 2px solid var(--color-gold-300);
      outline-offset: 3px;
    }
    @keyframes glow {
      50% {
        box-shadow:
          0 0 0 1px rgb(245 214 138 / 0.35),
          0 12px 40px -6px rgb(240 122 154 / 0.9);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .ready {
        animation: none;
      }
    }
  `,
})
export class Door {
  readonly day = input.required<AdventDay>();
  readonly unlocked = input(false);
  readonly opened = input(false);
  readonly today = input(false);
  readonly pick = output<AdventDay>();
}
