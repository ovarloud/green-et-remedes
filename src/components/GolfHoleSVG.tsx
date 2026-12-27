import { useMemo } from 'react';
import type { HazardType, ParValue } from '../types/game';

interface GolfHoleSVGProps {
  holeNumber: number;
  par: ParValue;
  totalSteps: number;
  completedSteps: number;
  holedOut: boolean;
  lastHazard?: HazardType | null;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Illustration SVG provençale du trou en cours avec animation fluide de la balle.
 * 4 tracés distincts pour varier les plaisirs visuels entre les trous.
 */
export function GolfHoleSVG({
  holeNumber,
  par,
  totalSteps,
  completedSteps,
  holedOut,
  lastHazard,
}: GolfHoleSVGProps) {
  const layoutIndex = (holeNumber - 1) % 4;

  const layout = useMemo(() => {
    const configs = [
      {
        tee: { x: 42, y: 108 },
        mid1: { x: 138, y: 92 },
        mid2: { x: 230, y: 66 },
        cup: { x: 318, y: 54 },
        bunker: { cx: 256, cy: 106, rx: 28, ry: 13, rot: -12 },
        roughSpot: { x: 148, y: 36 },
        water: { cx: 196, cy: 118, rx: 32, ry: 14 },
        fairwayPath:
          'M 26 112 C 70 84, 118 68, 178 62 C 232 56, 266 36, 306 30 C 344 26, 360 52, 344 76 C 328 96, 294 86, 252 88 C 194 90, 146 118, 92 126 C 58 130, 20 128, 26 112 Z',
        green: { cx: 318, cy: 56, rx: 34, ry: 22 },
      },
      {
        tee: { x: 40, y: 54 },
        mid1: { x: 140, y: 74 },
        mid2: { x: 232, y: 96 },
        cup: { x: 320, y: 84 },
        bunker: { cx: 268, cy: 48, rx: 29, ry: 13, rot: 14 },
        roughSpot: { x: 158, y: 120 },
        water: { cx: 128, cy: 118, rx: 30, ry: 13 },
        fairwayPath:
          'M 22 46 C 68 32, 128 48, 186 64 C 242 78, 274 58, 314 58 C 350 58, 362 84, 344 106 C 324 126, 280 120, 232 114 C 172 106, 118 92, 66 78 C 34 70, 14 58, 22 46 Z',
        green: { cx: 318, cy: 84, rx: 34, ry: 22 },
      },
      {
        tee: { x: 44, y: 100 },
        mid1: { x: 144, y: 58 },
        mid2: { x: 238, y: 52 },
        cup: { x: 318, y: 76 },
        bunker: { cx: 214, cy: 108, rx: 30, ry: 14, rot: 6 },
        roughSpot: { x: 152, y: 118 },
        water: { cx: 288, cy: 120, rx: 28, ry: 13 },
        fairwayPath:
          'M 24 98 C 66 64, 124 38, 192 38 C 248 38, 288 46, 324 52 C 354 58, 358 92, 334 104 C 304 116, 274 88, 230 84 C 178 80, 128 102, 76 118 C 46 128, 16 114, 24 98 Z',
        green: { cx: 318, cy: 76, rx: 33, ry: 22 },
      },
      {
        tee: { x: 44, y: 78 },
        mid1: { x: 142, y: 104 },
        mid2: { x: 234, y: 74 },
        cup: { x: 320, y: 52 },
        bunker: { cx: 188, cy: 40, rx: 28, ry: 12, rot: -8 },
        roughSpot: { x: 122, y: 40 },
        water: { cx: 274, cy: 116, rx: 30, ry: 14 },
        fairwayPath:
          'M 24 72 C 74 70, 126 84, 174 80 C 226 76, 260 36, 308 30 C 344 26, 360 52, 344 74 C 324 98, 276 94, 230 108 C 174 126, 118 124, 62 104 C 30 94, 12 80, 24 72 Z',
        green: { cx: 318, cy: 52, rx: 34, ry: 21 },
      },
    ];
    return configs[layoutIndex];
  }, [layoutIndex]);

  const ballPos: Point = useMemo(() => {
    if (holedOut) return layout.cup;
    if (lastHazard === 'bunker') {
      return { x: layout.bunker.cx, y: layout.bunker.cy };
    }
    if (lastHazard === 'water') {
      return { x: layout.water.cx - 4, y: layout.water.cy - 2 };
    }
    if (lastHazard === 'rough') {
      return layout.roughSpot;
    }

    if (totalSteps === 1) {
      return completedSteps >= 1 ? layout.cup : layout.tee;
    }
    if (totalSteps === 2) {
      if (completedSteps === 0) return layout.tee;
      if (completedSteps === 1) return layout.mid2;
      return layout.cup;
    }
    // Par 5 (3 steps)
    if (completedSteps === 0) return layout.tee;
    if (completedSteps === 1) return layout.mid1;
    if (completedSteps === 2) return layout.mid2;
    return layout.cup;
  }, [completedSteps, holedOut, lastHazard, layout, totalSteps]);

  const guideLinePath = useMemo(() => {
    if (totalSteps === 1) {
      return `M ${layout.tee.x} ${layout.tee.y} Q ${(layout.tee.x + layout.cup.x) / 2} ${Math.min(layout.tee.y, layout.cup.y) - 18}, ${layout.cup.x} ${layout.cup.y}`;
    }
    return `M ${layout.tee.x} ${layout.tee.y} L ${layout.mid1.x} ${layout.mid1.y} L ${layout.mid2.x} ${layout.mid2.y} L ${layout.cup.x} ${layout.cup.y}`;
  }, [layout, totalSteps]);

  const hazardLabel =
    lastHazard === 'bunker'
      ? 'Balle dans le bunker !'
      : lastHazard === 'water'
        ? "Obstacle d'eau !"
        : lastHazard === 'rough'
          ? 'Balle dans le rough !'
          : holedOut
            ? 'Dans la coupe !'
            : null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-fairway/15 bg-fairway shadow-sm">
      <svg
        viewBox="0 0 380 150"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Plan du trou ${holeNumber}, Par ${par}`}
      >
        <defs>
          <linearGradient id={`bg-rough-${holeNumber}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D5543" />
            <stop offset="100%" stopColor="#164133" />
          </linearGradient>
          <pattern
            id={`fairway-stripes-${holeNumber}`}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(24)"
          >
            <rect width="9" height="18" fill="#3A7D5C" />
            <rect x="9" width="9" height="18" fill="#438965" />
          </pattern>
          <radialGradient id={`green-grad-${holeNumber}`} cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#72B68D" />
            <stop offset="100%" stopColor="#4F966F" />
          </radialGradient>
        </defs>

        {/* Rough background */}
        <rect width="380" height="150" fill={`url(#bg-rough-${holeNumber})`} />

        {/* Subtle Provence cypress / olive silhouettes */}
        <g opacity="0.28" fill="#0F2E24">
          <ellipse cx="36" cy="24" rx="11" ry="11" />
          <ellipse cx="52" cy="19" rx="9" ry="9" />
          <ellipse cx="290" cy="16" rx="10" ry="10" />
          <ellipse cx="358" cy="126" rx="12" ry="12" />
          <ellipse cx="338" cy="136" rx="9" ry="9" />
          <ellipse cx="86" cy="136" rx="10" ry="10" />
          <ellipse cx="24" cy="134" rx="11" ry="11" />
        </g>

        {/* Subtle topographic lines */}
        <path
          d="M 0 18 Q 100 4, 210 20 T 380 12"
          fill="none"
          stroke="#6FA384"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <path
          d="M 0 138 Q 120 124, 240 140 T 380 132"
          fill="none"
          stroke="#6FA384"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Fairway outline & mowed stripes */}
        <path
          d={layout.fairwayPath}
          fill={`url(#fairway-stripes-${holeNumber})`}
          stroke="#285F47"
          strokeWidth="3"
        />

        {/* Water hazard */}
        <g>
          <ellipse
            cx={layout.water.cx}
            cy={layout.water.cy}
            rx={layout.water.rx}
            ry={layout.water.ry}
            fill="#4A8FA3"
            stroke="#93C5D4"
            strokeWidth="1.5"
          />
          <ellipse
            cx={layout.water.cx - 5}
            cy={layout.water.cy - 2}
            rx={layout.water.rx * 0.55}
            ry={layout.water.ry * 0.45}
            fill="#69AEC1"
            opacity="0.55"
          />
          {lastHazard === 'water' && (
            <circle
              cx={ballPos.x}
              cy={ballPos.y}
              r="6"
              fill="none"
              stroke="#E5F2F6"
              strokeWidth="1.8"
              className="animate-ripple"
            />
          )}
        </g>

        {/* Sand Bunker */}
        <g
          transform={`rotate(${layout.bunker.rot} ${layout.bunker.cx} ${layout.bunker.cy})`}
        >
          <ellipse
            cx={layout.bunker.cx}
            cy={layout.bunker.cy}
            rx={layout.bunker.rx}
            ry={layout.bunker.ry}
            fill="#E6D5B8"
            stroke="#CCB58F"
            strokeWidth="1.6"
          />
          <ellipse
            cx={layout.bunker.cx + 3}
            cy={layout.bunker.cy + 2}
            rx={layout.bunker.rx * 0.65}
            ry={layout.bunker.ry * 0.5}
            fill="#F1E4CD"
            opacity="0.7"
          />
        </g>

        {/* Putting Green */}
        <ellipse
          cx={layout.green.cx}
          cy={layout.green.cy}
          rx={layout.green.rx}
          ry={layout.green.ry}
          fill={`url(#green-grad-${holeNumber})`}
          stroke="#A8D5B9"
          strokeWidth="1.6"
        />

        {/* Dotted trajectory guide */}
        <path
          d={guideLinePath}
          fill="none"
          stroke="#F8F5EE"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeDasharray="4 5"
        />

        {/* Tee box */}
        <rect
          x={layout.tee.x - 10}
          y={layout.tee.y - 6}
          width="20"
          height="12"
          rx="3"
          fill="#63A87E"
          stroke="#F8F5EE"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle cx={layout.tee.x - 6} cy={layout.tee.y} r="1.8" fill="#C86D44" />
        <circle cx={layout.tee.x + 6} cy={layout.tee.y} r="1.8" fill="#C86D44" />

        {/* Step markers on fairway for Par 4/5 */}
        {totalSteps === 2 && (
          <circle
            cx={layout.mid2.x}
            cy={layout.mid2.y}
            r="3.2"
            fill={completedSteps >= 1 ? '#C9A24D' : '#F8F5EE'}
            opacity="0.85"
          />
        )}
        {totalSteps === 3 && (
          <>
            <circle
              cx={layout.mid1.x}
              cy={layout.mid1.y}
              r="3.2"
              fill={completedSteps >= 1 ? '#C9A24D' : '#F8F5EE'}
              opacity="0.85"
            />
            <circle
              cx={layout.mid2.x}
              cy={layout.mid2.y}
              r="3.2"
              fill={completedSteps >= 2 ? '#C9A24D' : '#F8F5EE'}
              opacity="0.85"
            />
          </>
        )}

        {/* Hole cup */}
        <circle cx={layout.cup.x} cy={layout.cup.y} r="4.8" fill="#13382D" />
        <circle
          cx={layout.cup.x}
          cy={layout.cup.y}
          r="5.6"
          fill="none"
          stroke="#F8F5EE"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Flag pole & golden pennant */}
        <g
          style={{
            transform: holedOut ? 'translateY(-11px)' : 'translateY(0px)',
            transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <line
            x1={layout.cup.x}
            y1={layout.cup.y}
            x2={layout.cup.x}
            y2={layout.cup.y - 34}
            stroke="#F8F5EE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g className="animate-flag-wave">
            <path
              d={`M ${layout.cup.x} ${layout.cup.y - 34} L ${layout.cup.x + 22} ${layout.cup.y - 26} L ${layout.cup.x} ${layout.cup.y - 18} Z`}
              fill="#C9A24D"
            />
            <text
              x={layout.cup.x + 7.5}
              y={layout.cup.y - 23}
              fill="#13382D"
              fontSize="8.5"
              fontWeight="800"
              textAnchor="middle"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {holeNumber}
            </text>
          </g>
        </g>

        {/* Animated Golf Ball */}
        <g
          style={{
            transform: `translate(${ballPos.x}px, ${ballPos.y}px)`,
            transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <circle cx="0" cy="2" r="5" fill="#0F2E24" opacity="0.32" />
          <circle
            cx="0"
            cy="0"
            r={holedOut ? 3.8 : 5.4}
            fill="#FFFFFF"
            stroke="#D6CEBC"
            strokeWidth="1"
          />
          <circle cx="-1.5" cy="-1.5" r="1.4" fill="#F8F5EE" />
        </g>
      </svg>

      {/* Bottom overlay pill for state */}
      <div className="pointer-events-none absolute left-3 bottom-2.5 flex items-center gap-1.5">
        <span className="rounded-full bg-fairway-deep/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-linen backdrop-blur-xs">
          Départ → Green
        </span>
      </div>

      {hazardLabel && (
        <div
          className={`pointer-events-none absolute right-3 bottom-2.5 rounded-full px-3 py-0.5 text-[11px] font-bold shadow-sm backdrop-blur-xs ${
            holedOut
              ? 'bg-gold text-fairway-deep'
              : 'bg-terracotta text-white'
          }`}
        >
          {hazardLabel}
        </div>
      )}
    </div>
  );
}
