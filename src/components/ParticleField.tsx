import {useMemo} from 'react';

interface ParticleFieldProps {
  mode: 'float' | 'celebration';
}

interface ParticleConfig {
  id: number;
  symbol: string;
  left: string;
  fontSize: string;
  duration: string;
  delay: string;
  driftX: string;
  spin: string;
  opacity: string;
}

const FLOAT_SYMBOLS = ['❤️', '💕', '💖', '💗', '💘'];
const CELEBRATION_SYMBOLS = ['❤️', '💕', '💖', '💗', '💘', '🌹'];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function ParticleField({mode}: ParticleFieldProps) {
  const particles = useMemo<ParticleConfig[]>(() => {
    const count = mode === 'celebration' ? 32 : 20;
    const symbols = mode === 'celebration' ? CELEBRATION_SYMBOLS : FLOAT_SYMBOLS;

    return Array.from({length: count}, (_, index) => {
      const r1 = seededRandom(index + 1);
      const r2 = seededRandom(index + 101);
      const r3 = seededRandom(index + 211);
      const r4 = seededRandom(index + 313);
      const r5 = seededRandom(index + 419);

      const durationSeconds =
        mode === 'celebration' ? 3.8 + r3 * 3.8 : 6.5 + r3 * 5.5;
      const delaySeconds = -(r4 * durationSeconds);
      const sizePx = mode === 'celebration' ? 18 + r2 * 22 : 14 + r2 * 18;
      const driftPx = (r5 - 0.5) * 90;
      const spinDeg = (r2 > 0.5 ? 1 : -1) * (180 + r4 * 320);

      return {
        id: index,
        symbol: symbols[index % symbols.length],
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        fontSize: `${sizePx.toFixed(1)}px`,
        duration: `${durationSeconds.toFixed(2)}s`,
        delay: `${delaySeconds.toFixed(2)}s`,
        driftX: `${driftPx.toFixed(0)}px`,
        spin: `${spinDeg.toFixed(0)}deg`,
        opacity: mode === 'celebration' ? '0.88' : (0.35 + r5 * 0.35).toFixed(2),
      };
    });
  }, [mode]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <span
          key={`${mode}-${particle.id}`}
          className={
            mode === 'celebration'
              ? 'animate-fall-down absolute -top-12 select-none'
              : 'animate-float-up absolute -bottom-12 select-none'
          }
          style={
            {
              left: particle.left,
              fontSize: particle.fontSize,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
              '--drift-x': particle.driftX,
              '--spin': particle.spin,
              '--particle-opacity': particle.opacity,
            } as React.CSSProperties
          }
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  );
}
