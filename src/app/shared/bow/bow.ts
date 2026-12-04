import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Moñito rosado de lunares blancos (estilo Minnie). */
@Component({
  selector: 'app-bow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 120 70" class="size-full overflow-visible">
      <defs>
        <pattern id="bow-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="3.2" fill="#fff" />
          <circle cx="12" cy="12" r="3.2" fill="#fff" />
        </pattern>
        <linearGradient id="bow-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ff8fb3" />
          <stop offset="1" stop-color="#e8467c" />
        </linearGradient>
      </defs>
      <g stroke="#9c1f4a" stroke-width="2.5" stroke-linejoin="round">
        <!-- lazo izquierdo -->
        <path d="M56 35 C40 8, 8 2, 6 20 C4 38, 14 62, 56 37 Z" fill="url(#bow-shade)" />
        <path d="M56 35 C40 8, 8 2, 6 20 C4 38, 14 62, 56 37 Z" fill="url(#bow-dots)" />
        <!-- lazo derecho -->
        <path d="M64 35 C80 8, 112 2, 114 20 C116 38, 106 62, 64 37 Z" fill="url(#bow-shade)" />
        <path d="M64 35 C80 8, 112 2, 114 20 C116 38, 106 62, 64 37 Z" fill="url(#bow-dots)" />
        <!-- nudo -->
        <rect x="50" y="24" width="20" height="24" rx="9" fill="#e8467c" />
      </g>
      <ellipse cx="57" cy="31" rx="4" ry="3" fill="#fff" opacity="0.7" />
    </svg>
  `,
})
export class Bow {}
