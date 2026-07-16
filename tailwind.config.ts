import type { Config } from 'tailwindcss';

// Every color/radius/font below resolves to a CSS variable defined once in
// src/styles/tokens.css. Tailwind never hardcodes a hex value directly —
// this is deliberate: it's the mechanism that keeps "one signature move,
// quiet everywhere else" enforceable, because there's exactly one place
// (tokens.css) to check or change the palette, instead of hex values
// drifting across component files over time.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--color-ink)',
        'ink-raised': 'var(--color-ink-raised)',
        paper: 'var(--color-paper)',
        line: 'var(--color-line)',
        text: 'var(--color-text)',
        'text-dim': 'var(--color-text-dim)',
        ok: 'var(--color-ok)',
        review: 'var(--color-review)',
        reject: 'var(--color-reject)',
        evidence: 'var(--color-evidence)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius-default)', // 2-4px — a ledger has corners, not bubbles
        sm: 'var(--radius-sm)',
      },
      transitionTimingFunction: {
        // Matches lib/motion.ts EASE_OUT exactly — snappy, no overshoot/bounce.
        // Kept in both places intentionally: Tailwind utility classes for
        // CSS-only transitions, lib/motion.ts for Framer Motion/GSAP calls.
        'ease-out-snap': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
