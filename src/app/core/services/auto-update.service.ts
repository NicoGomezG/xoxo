import { Injectable } from '@angular/core';

/** Cada cuánto revisar si hay una versión nueva publicada. */
const CHECK_EVERY_MS = 5 * 60 * 1000;
const BUNDLE_RE = /main-[A-Za-z0-9]+\.js/;

/**
 * Recarga la página sola cuando se publica una versión nueva del sitio
 * (por ejemplo, cuando se agregan mensajes o fotos), así Deby no tiene
 * que recargar a mano.
 *
 * Compara el bundle `main-<hash>.js` que está corriendo con el que sirve
 * el index.html actual. Revisa cada 5 minutos y cada vez que la página
 * vuelve a estar visible (al volver a la pestaña o desbloquear el teléfono).
 * En `ng serve` no hay hash, así que no hace nada.
 */
@Injectable({ providedIn: 'root' })
export class AutoUpdateService {
  private readonly current = this.runningBundle();
  private canReload: () => boolean = () => true;
  private pending = false;

  start(canReload: () => boolean): void {
    if (!this.current) return;
    this.canReload = canReload;
    setInterval(() => this.check(), CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.check();
    });
  }

  /** Llamar cuando se cierra una tarjeta, por si quedó una recarga pendiente. */
  flush(): void {
    if (this.pending && this.canReload()) location.reload();
  }

  private async check(): Promise<void> {
    try {
      const res = await fetch(`/index.html?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const latest = (await res.text()).match(BUNDLE_RE)?.[0];
      if (latest && latest !== this.current) {
        this.pending = true;
        this.flush();
      }
    } catch {
      /* sin conexión: se intenta en la próxima revisión */
    }
  }

  private runningBundle(): string | null {
    for (const s of Array.from(document.scripts)) {
      const m = s.src.match(BUNDLE_RE);
      if (m) return m[0];
    }
    return null;
  }
}
