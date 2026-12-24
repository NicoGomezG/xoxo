import { Injectable, computed, signal } from '@angular/core';
import { ADVENT_DAYS } from '../data/advent.data';
import { AdventDay } from '../models/advent-day.model';

/** Año del calendario. */
export const ADVENT_YEAR = 2026;
/** Zona horaria en la que se desbloquean las puertas. */
const TIME_ZONE = 'America/Santiago';
/** `?preview=<clave>` desbloquea todo (para revisar el contenido sin esperar). */
const PREVIEW_KEY = 'nico';
const STORAGE_KEY = 'xoxo:opened';

interface ZonedNow {
  year: number;
  month: number;
  day: number;
  secondsIntoDay: number;
}

function zonedNow(date: Date): ZonedNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    secondsIntoDay: get('hour') * 3600 + get('minute') * 60 + get('second'),
  };
}

@Injectable({ providedIn: 'root' })
export class AdventService {
  readonly days = ADVENT_DAYS;
  readonly preview =
    typeof location !== 'undefined' &&
    new URLSearchParams(location.search).get('preview') === PREVIEW_KEY;

  private readonly now = signal(zonedNow(new Date()));
  private readonly opened = signal<Set<number>>(this.loadOpened());

  /** Último día de diciembre desbloqueado (0 si todavía no empieza). */
  readonly unlockedUpTo = computed(() => {
    if (this.preview) return 24;
    const n = this.now();
    if (n.year > ADVENT_YEAR) return 24;
    if (n.year < ADVENT_YEAR || n.month < 12) return 0;
    return Math.min(n.day, 24);
  });

  /** La puertita 25 es secreta: no existe para la página hasta el 25 de diciembre. */
  readonly finaleUnlocked = computed(() => {
    if (this.preview) return true;
    const n = this.now();
    return n.year > ADVENT_YEAR || (n.year === ADVENT_YEAR && n.month === 12 && n.day >= 25);
  });

  readonly openedCount = computed(() => [...this.opened()].filter((d) => d <= 24).length);
  readonly finished = computed(() => this.unlockedUpTo() >= 24);

  /** Segundos hasta que se abra la siguiente puerta (null si ya están todas). */
  readonly secondsToNext = computed(() => {
    if (this.finished()) return null;
    const n = this.now();
    let seconds = 86400 - n.secondsIntoDay;
    if (this.unlockedUpTo() === 0) {
      // Aún no es diciembre: contar los días hasta el 1.
      const target = Date.UTC(ADVENT_YEAR, 11, 1);
      const today = Date.UTC(n.year, n.month - 1, n.day);
      seconds += Math.max(0, (target - today) / 86400000 - 1) * 86400;
    }
    return seconds;
  });

  constructor() {
    setInterval(() => this.now.set(zonedNow(new Date())), 1000);
  }

  isUnlocked(day: AdventDay | number): boolean {
    const d = typeof day === 'number' ? day : day.day;
    return d <= this.unlockedUpTo();
  }

  isOpened(day: number): boolean {
    return this.opened().has(day);
  }

  isToday(day: number): boolean {
    const n = this.now();
    return n.year === ADVENT_YEAR && n.month === 12 && n.day === day;
  }

  markOpened(day: number): void {
    if (this.opened().has(day)) return;
    const next = new Set(this.opened()).add(day);
    this.opened.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* almacenamiento no disponible: no pasa nada */
    }
  }

  private loadOpened(): Set<number> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? (JSON.parse(raw) as number[]) : []);
    } catch {
      return new Set();
    }
  }
}
