import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { AdventService } from './core/services/advent.service';
import { AdventDay } from './core/models/advent-day.model';
import { Door } from './shared/door/door';
import { DayModal } from './shared/day-modal/day-modal';
import { Snow } from './shared/snow/snow';
import { Bow } from './shared/bow/bow';
import { Recap } from './shared/recap/recap';
import { AutoUpdateService } from './core/services/auto-update.service';

const LOCKED_TEASES = [
  'Paciencia, amor 🙈 todavía no se puede abrir.',
  'Nada de trampas 😌 esta puertita abre el {d} de diciembre.',
  'Shhh… lo que hay aquí es sorpresa hasta el {d} 🤫',
  'Ya falta poquito para el {d}, te prometo que vale la pena 💕',
  'Esa todavía no 😜 vuelve el {d} de diciembre.',
];

@Component({
  selector: 'app-root',
  imports: [Door, DayModal, Snow, Bow, Recap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  protected readonly advent = inject(AdventService);
  protected readonly selected = signal<AdventDay | null>(null);
  protected readonly recapOpen = signal(false);
  protected readonly tease = signal<string | null>(null);
  private readonly updates = inject(AutoUpdateService);
  private teaseTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Evita que el fondo se desplace mientras una tarjeta está abierta (clave en el teléfono).
    effect(() => {
      document.body.style.overflow = this.selected() || this.recapOpen() ? 'hidden' : '';
    });
    // Si se publica una versión nueva, recarga sola (pero nunca con una tarjeta abierta).
    this.updates.start(() => !this.selected() && !this.recapOpen());
  }

  protected closeModal(): void {
    this.selected.set(null);
    this.updates.flush();
  }

  protected openRecap(): void {
    this.advent.markOpened(25);
    this.recapOpen.set(true);
  }

  protected closeRecap(): void {
    this.recapOpen.set(false);
    this.updates.flush();
  }

  protected readonly progress = computed(() => (this.advent.openedCount() / 24) * 100);

  protected readonly countdown = computed(() => {
    const s = this.advent.secondsToNext();
    if (s === null) return null;
    const days = Math.floor(s / 86400);
    const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return days > 0 ? `${days}d ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`;
  });

  protected readonly pendingToday = computed(() =>
    this.advent.days.filter((d) => this.advent.isUnlocked(d) && !this.advent.isOpened(d.day))
      .length,
  );

  protected pick(day: AdventDay): void {
    if (!this.advent.isUnlocked(day)) {
      const msg = LOCKED_TEASES[Math.floor(Math.random() * LOCKED_TEASES.length)];
      this.tease.set(msg.replace('{d}', String(day.day)));
      clearTimeout(this.teaseTimer);
      this.teaseTimer = setTimeout(() => this.tease.set(null), 2800);
      return;
    }
    this.advent.markOpened(day.day);
    this.selected.set(day);
  }
}
