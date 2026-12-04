import React, { useId } from 'react';
import {
  CourtType,
  DiagramActor,
  DiagramArrow,
  DiagramSpec,
  DiagramZone,
} from '../../data/ebook/types';

interface TacticalDiagramSVGProps {
  spec: DiagramSpec;
  className?: string;
  compact?: boolean;
  thumbnail?: boolean;
}

const ZONE_COLORS = {
  blue: { fill: '#DBEAFE', stroke: '#3347D6' },
  amber: { fill: '#FEF3C7', stroke: '#D97706' },
  rose: { fill: '#FFE4E6', stroke: '#E11D48' },
  emerald: { fill: '#D1FAE5', stroke: '#059669' },
};

function renderCourtBackground(court: CourtType) {
  switch (court) {
    case 'handball':
      return (
        <g stroke="#3347D6" strokeWidth="1.5" fill="none">
          <rect x="20" y="14" width="360" height="172" rx="2" fill="#F4F7FF" />
          <line x1="200" y1="14" x2="200" y2="186" />
          <circle cx="200" cy="100" r="16" strokeDasharray="3 3" />
          {/* Left 6m & 9m */}
          <path d="M 20 56 A 44 44 0 0 1 20 144" fill="#EEF1FF" />
          <path d="M 20 36 A 64 64 0 0 1 20 164" strokeDasharray="5 4" />
          <rect x="12" y="84" width="8" height="32" fill="#0E1633" stroke="#0E1633" />
          {/* Right 6m & 9m */}
          <path d="M 380 56 A 44 44 0 0 0 380 144" fill="#EEF1FF" />
          <path d="M 380 36 A 64 64 0 0 0 380 164" strokeDasharray="5 4" />
          <rect x="380" y="84" width="8" height="32" fill="#0E1633" stroke="#0E1633" />
        </g>
      );
    case 'basketball':
      return (
        <g stroke="#3347D6" strokeWidth="1.5" fill="none">
          <rect x="20" y="14" width="360" height="172" rx="2" fill="#FFFBF2" />
          <line x1="200" y1="14" x2="200" y2="186" />
          <circle cx="200" cy="100" r="22" />
          {/* Left key & 3pt */}
          <rect x="20" y="72" width="56" height="56" fill="#FFF3D6" />
          <circle cx="76" cy="100" r="20" strokeDasharray="3 3" />
          <path d="M 20 32 L 54 32 A 74 74 0 0 1 54 168 L 20 168" />
          <circle cx="30" cy="100" r="5" stroke="#D97706" strokeWidth="2" />
          {/* Right key & 3pt */}
          <rect x="324" y="72" width="56" height="56" fill="#FFF3D6" />
          <circle cx="324" cy="100" r="20" strokeDasharray="3 3" />
          <path d="M 380 32 L 346 32 A 74 74 0 0 0 346 168 L 380 168" />
          <circle cx="370" cy="100" r="5" stroke="#D97706" strokeWidth="2" />
        </g>
      );
    case 'volleyball':
      return (
        <g stroke="#3347D6" strokeWidth="1.5" fill="none">
          <rect x="30" y="18" width="340" height="164" fill="#F4F8FF" />
          {/* Attack zones 3m */}
          <rect x="145" y="18" width="110" height="164" fill="#FFF8E1" opacity="0.6" stroke="none" />
          <line x1="145" y1="18" x2="145" y2="182" strokeDasharray="4 3" />
          <line x1="255" y1="18" x2="255" y2="182" strokeDasharray="4 3" />
          {/* Net */}
          <line x1="200" y1="10" x2="200" y2="190" stroke="#0E1633" strokeWidth="3.5" />
          <line x1="200" y1="10" x2="200" y2="190" stroke="#FFB300" strokeWidth="1.5" strokeDasharray="4 4" />
        </g>
      );
    case 'football':
      return (
        <g stroke="#047857" strokeWidth="1.5" fill="none">
          <rect x="20" y="14" width="360" height="172" rx="2" fill="#F0FDF4" />
          <line x1="200" y1="14" x2="200" y2="186" />
          <circle cx="200" cy="100" r="26" />
          <circle cx="200" cy="100" r="2" fill="#047857" />
          {/* Penalty areas */}
          <rect x="20" y="48" width="54" height="104" />
          <rect x="20" y="74" width="20" height="52" />
          <rect x="326" y="48" width="54" height="104" />
          <rect x="360" y="74" width="20" height="52" />
          <rect x="12" y="84" width="8" height="32" fill="#0E1633" stroke="#0E1633" />
          <rect x="380" y="84" width="8" height="32" fill="#0E1633" stroke="#0E1633" />
        </g>
      );
    case 'rugby':
      return (
        <g stroke="#065F46" strokeWidth="1.5" fill="none">
          <rect x="20" y="16" width="360" height="168" fill="#ECFDF5" />
          {/* Try zones */}
          <rect x="20" y="16" width="36" height="168" fill="#D1FAE5" />
          <rect x="344" y="16" width="36" height="168" fill="#D1FAE5" />
          <line x1="56" y1="16" x2="56" y2="184" strokeWidth="2" />
          <line x1="344" y1="16" x2="344" y2="184" strokeWidth="2" />
          {/* 22m & halfway */}
          <line x1="120" y1="16" x2="120" y2="184" strokeDasharray="4 4" />
          <line x1="200" y1="16" x2="200" y2="184" />
          <line x1="280" y1="16" x2="280" y2="184" strokeDasharray="4 4" />
          <line x1="165" y1="16" x2="165" y2="184" strokeDasharray="2 5" opacity="0.6" />
          <line x1="235" y1="16" x2="235" y2="184" strokeDasharray="2 5" opacity="0.6" />
        </g>
      );
    case 'badminton':
      return (
        <g stroke="#0E7490" strokeWidth="1.4" fill="none">
          <rect x="32" y="18" width="336" height="164" fill="#ECFEFF" />
          {/* Singles/Doubles sidelines & service lines */}
          <line x1="32" y1="34" x2="368" y2="34" />
          <line x1="32" y1="166" x2="368" y2="166" />
          <line x1="56" y1="18" x2="56" y2="182" />
          <line x1="344" y1="18" x2="344" y2="182" />
          <line x1="148" y1="18" x2="148" y2="182" />
          <line x1="252" y1="18" x2="252" y2="182" />
          <line x1="32" y1="100" x2="148" y2="100" />
          <line x1="252" y1="100" x2="368" y2="100" />
          {/* Net */}
          <line x1="200" y1="12" x2="200" y2="188" stroke="#0E1633" strokeWidth="3" strokeDasharray="4 3" />
        </g>
      );
    case 'gymnastique':
      return (
        <g stroke="#3347D6" strokeWidth="1.5" fill="none">
          {/* 12x12m floor mat + tumbling strips */}
          <rect x="95" y="14" width="210" height="172" rx="4" fill="#F8FAFC" />
          <rect x="108" y="24" width="184" height="152" stroke="#94A3B8" strokeDasharray="5 4" />
          <line x1="108" y1="176" x2="292" y2="24" stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1="108" y1="100" x2="292" y2="100" stroke="#E2E8F0" />
          <rect x="87" y="6" width="226" height="188" rx="6" stroke="#CBD5E1" strokeDasharray="3 3" />
        </g>
      );
    case 'vitesse':
    case 'relais':
      return (
        <g stroke="#B45309" strokeWidth="1.3" fill="none">
          <rect x="20" y="22" width="360" height="156" rx="4" fill="#FFF7ED" />
          <line x1="20" y1="48" x2="380" y2="48" />
          <line x1="20" y1="74" x2="380" y2="74" />
          <line x1="20" y1="100" x2="380" y2="100" />
          <line x1="20" y1="126" x2="380" y2="126" />
          <line x1="20" y1="152" x2="380" y2="152" />
          <line x1="48" y1="22" x2="48" y2="178" stroke="#0E1633" strokeWidth="2.5" />
          <line x1="354" y1="22" x2="354" y2="178" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
          {court === 'relais' && (
            <>
              <rect x="170" y="22" width="90" height="156" fill="#FFB300" opacity="0.16" stroke="#D97706" strokeDasharray="4 3" />
              <text x="215" y="18" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E" stroke="none">
                ZONE TRANSMISSION 20m
              </text>
            </>
          )}
        </g>
      );
    case 'duree':
      return (
        <g stroke="#B45309" strokeWidth="1.5" fill="none">
          <rect x="24" y="16" width="352" height="168" rx="84" fill="#FFF7ED" />
          <rect x="44" y="36" width="312" height="128" rx="64" fill="#ECFDF5" stroke="#059669" />
          <rect x="34" y="26" width="332" height="148" rx="74" stroke="#F59E0B" strokeDasharray="5 4" />
          <line x1="200" y1="16" x2="200" y2="36" stroke="#0E1633" strokeWidth="2" />
          <line x1="200" y1="164" x2="200" y2="184" stroke="#0E1633" strokeWidth="2" />
        </g>
      );
    case 'longueur':
      return (
        <g stroke="#B45309" strokeWidth="1.4" fill="none">
          <rect x="18" y="68" width="214" height="64" fill="#FFF7ED" />
          <line x1="18" y1="84" x2="232" y2="84" strokeDasharray="4 4" opacity="0.6" />
          <line x1="18" y1="116" x2="232" y2="116" strokeDasharray="4 4" opacity="0.6" />
          <rect x="232" y="68" width="12" height="64" fill="#FFFFFF" stroke="#0E1633" strokeWidth="2" />
          <rect x="244" y="68" width="4" height="64" fill="#DC2626" stroke="none" />
          <rect x="256" y="42" width="126" height="116" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="319" y="36" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E" stroke="none">
            FOSSE DE RÉCEPTION
          </text>
        </g>
      );
    case 'hauteur':
      return (
        <g stroke="#3347D6" strokeWidth="1.4" fill="none">
          <rect x="18" y="14" width="364" height="172" rx="4" fill="#F8FAFC" />
          <path d="M 60 170 Q 190 160 226 95" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="242" y1="48" x2="242" y2="152" stroke="#DC2626" strokeWidth="2.5" />
          <circle cx="242" cy="48" r="4" fill="#0E1633" stroke="none" />
          <circle cx="242" cy="152" r="4" fill="#0E1633" stroke="none" />
          <rect x="250" y="34" width="110" height="132" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="305" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E40AF" stroke="none">
            TAPIS SAUT
          </text>
        </g>
      );
    case 'poids':
      return (
        <g stroke="#3347D6" strokeWidth="1.4" fill="none">
          <rect x="18" y="14" width="364" height="172" rx="4" fill="#F8FAFC" />
          <circle cx="74" cy="100" r="32" fill="#E2E8F0" stroke="#0E1633" strokeWidth="2" />
          <path d="M 103 82 A 32 32 0 0 1 103 118" stroke="#DC2626" strokeWidth="4" />
          <polygon points="74,100 374,20 374,180" fill="#FEF3C7" opacity="0.55" stroke="#D97706" strokeWidth="1.5" />
          <line x1="180" y1="68" x2="180" y2="132" stroke="#D97706" strokeDasharray="4 3" />
          <line x1="260" y1="48" x2="260" y2="152" stroke="#D97706" strokeDasharray="4 3" />
          <line x1="340" y1="28" x2="340" y2="172" stroke="#D97706" strokeDasharray="4 3" />
        </g>
      );
    case 'ppg':
    case 'jeux':
    default:
      return (
        <g stroke="#3347D6" strokeWidth="1.5" fill="none">
          <rect x="20" y="14" width="360" height="172" rx="6" fill={court === 'ppg' ? '#F5F7FF' : '#F0FDF4'} />
          <rect x="34" y="26" width="332" height="148" rx="4" strokeDasharray="5 4" opacity="0.55" />
          <line x1="200" y1="14" x2="200" y2="186" strokeDasharray="4 4" opacity="0.4" />
          <line x1="20" y1="100" x2="380" y2="100" strokeDasharray="4 4" opacity="0.4" />
        </g>
      );
  }
}

function renderArrow(arrow: DiagramArrow, idx: number, uid: string) {
  const { x1, y1, x2, y2, type } = arrow;
  if (type === 'dribble') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const steps = Math.max(4, Math.floor(len / 14));
    let d = `M ${x1} ${y1}`;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const prevT = (i - 0.5) / steps;
      const amp = i % 2 === 0 ? 4.5 : -4.5;
      const cx = x1 + dx * prevT + nx * amp;
      const cy = y1 + dy * prevT + ny * amp;
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return (
      <path
        key={`arr-${idx}`}
        d={d}
        fill="none"
        stroke="#3347D6"
        strokeWidth="2.2"
        markerEnd={`url(#arrow-blue-${uid})`}
      />
    );
  }

  if (type === 'pass') {
    return (
      <line
        key={`arr-${idx}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#D97706"
        strokeWidth="2.3"
        strokeDasharray="5 3"
        markerEnd={`url(#arrow-amber-${uid})`}
      />
    );
  }

  if (type === 'shot') {
    return (
      <line
        key={`arr-${idx}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#DC2626"
        strokeWidth="2.6"
        strokeDasharray="6 2"
        markerEnd={`url(#arrow-red-${uid})`}
      />
    );
  }

  return (
    <line
      key={`arr-${idx}`}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="#0E1633"
      strokeWidth="2.2"
      markerEnd={`url(#arrow-ink-${uid})`}
    />
  );
}

function renderActor(actor: DiagramActor, idx: number) {
  const { x, y, role, label } = actor;
  switch (role) {
    case 'attacker':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <circle r="10.5" fill="#3347D6" stroke="#FFFFFF" strokeWidth="1.6" />
          <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">
            {label || 'A'}
          </text>
        </g>
      );
    case 'defender':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <polygon points="0,-11 10,8 -10,8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
            {label || 'D'}
          </text>
        </g>
      );
    case 'passer':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <rect x="-9" y="-9" width="18" height="18" rx="3" fill="#FFB300" stroke="#0E1633" strokeWidth="1.4" />
          <text y="3.4" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0E1633">
            {label || 'P'}
          </text>
        </g>
      );
    case 'gk':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <circle r="10" fill="#0E1633" stroke="#FFB300" strokeWidth="2" />
          <text y="3.4" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFB300">
            {label || 'G'}
          </text>
        </g>
      );
    case 'coach':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <polygon points="0,-10 10,0 0,10 -10,0" fill="#059669" stroke="#FFFFFF" strokeWidth="1.4" />
          <text y="3.2" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
            {label || 'C'}
          </text>
        </g>
      );
    case 'cone':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <polygon points="0,-7 7,6 -7,6" fill="#F59E0B" stroke="#92400E" strokeWidth="1.1" />
          {label && (
            <text y="16" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#78350F">
              {label}
            </text>
          )}
        </g>
      );
    case 'hurdle':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <rect x="-2.5" y="-13" width="5" height="26" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.9" />
          {label && (
            <text y="22" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#7F1D1D">
              {label}
            </text>
          )}
        </g>
      );
    case 'target':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <circle r="9" fill="none" stroke="#DC2626" strokeWidth="2" />
          <circle r="4" fill="#DC2626" />
          {label && (
            <text y="18" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#991B1B">
              {label}
            </text>
          )}
        </g>
      );
    case 'mat':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <rect x="-15" y="-10" width="30" height="20" rx="2" fill="#C7D2FE" stroke="#3347D6" strokeWidth="1.4" />
          {label && (
            <text y="3.2" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#1E3A8A">
              {label}
            </text>
          )}
        </g>
      );
    case 'ball':
      return (
        <g key={`act-${idx}`} transform={`translate(${x},${y})`}>
          <circle r="5.2" fill="#FFB300" stroke="#0E1633" strokeWidth="1.4" />
        </g>
      );
  }
}

const SingleCourtCanvas: React.FC<{
  court: CourtType;
  actors: DiagramActor[];
  arrows: DiagramArrow[];
  zones?: DiagramZone[];
  ariaLabel: string;
  className?: string;
}> = ({ court, actors, arrows, zones, ariaLabel, className = 'w-full h-36 block' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 400 200" className={className} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={`arrow-ink-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E1633" />
        </marker>
        <marker id={`arrow-blue-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#3347D6" />
        </marker>
        <marker id={`arrow-amber-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
        </marker>
        <marker id={`arrow-red-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
        </marker>
      </defs>

      {renderCourtBackground(court)}

      {zones?.map((z, i) => {
        const palette = ZONE_COLORS[z.tone || 'amber'];
        return (
          <g key={`zone-${i}`}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx="3"
              fill={palette.fill}
              fillOpacity="0.45"
              stroke={palette.stroke}
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            {z.label && (
              <text
                x={z.x + z.w / 2}
                y={z.y + 11}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="#0E1633"
              >
                {z.label}
              </text>
            )}
          </g>
        );
      })}

      {arrows.map((a, i) => renderArrow(a, i, uid))}
      {actors.map((act, i) => renderActor(act, i))}
    </svg>
  );
};

export const TacticalDiagramSVG: React.FC<TacticalDiagramSVGProps> = ({
  spec,
  className = '',
  compact = false,
  thumbnail = false,
}) => {
  if (thumbnail) {
    return (
      <div className={`w-full rounded border border-[#CBD5E1] bg-white p-1 ${className}`}>
        <SingleCourtCanvas
          court={spec.court}
          actors={spec.actors}
          arrows={spec.arrows}
          zones={spec.zones}
          ariaLabel={spec.caption}
          className="w-full h-auto block"
        />
      </div>
    );
  }

  const hasSteps = Boolean(spec.steps && spec.steps.length === 3);

  return (
    <div className={`w-full rounded-lg border border-[#CBD5E1] bg-white p-2 flex flex-col justify-between ${className}`}>
      {/* Header Caption + Dimensions/Timing Tag */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2DA] pb-1 mb-1.5">
        <span className="text-[10px] font-bold text-[#0E1633] leading-tight">
          {spec.caption}
        </span>
        {spec.dimensionsLabel && (
          <span className="font-mono text-[8.8px] font-semibold text-[#3347D6] bg-[#F4F7FF] border border-[#DBEAFE] rounded px-1.5 py-0.5 whitespace-nowrap">
            {spec.dimensionsLabel}
          </span>
        )}
      </div>

      {hasSteps && spec.steps ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {spec.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-1.5 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#0E1633] text-white font-mono text-[8px] font-bold shrink-0">
                  Étape {step.stepNumber}
                </span>
                <span className="text-[9px] font-extrabold text-[#0E1633] leading-tight">
                  {step.title.replace(/^\d+\.\s*/, '')}
                </span>
              </div>
              <div className="rounded border border-[#E4E2DA] bg-white overflow-hidden">
                <SingleCourtCanvas
                  court={spec.court}
                  actors={step.actors}
                  arrows={step.arrows}
                  zones={step.zones ?? spec.zones}
                  ariaLabel={`${step.title} - ${step.summary}`}
                  className={`w-full ${compact ? 'h-24' : 'h-[31mm]'} block`}
                />
              </div>
              <p className="mt-1 text-[8.5px] leading-snug text-[#1E293B] font-medium">
                {step.summary}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <SingleCourtCanvas
          court={spec.court}
          actors={spec.actors}
          arrows={spec.arrows}
          zones={spec.zones}
          ariaLabel={spec.caption}
          className={`w-full ${compact ? 'h-36' : 'h-[48mm]'} block`}
        />
      )}

      {/* Single Unified Legend */}
      <div className="mt-1.5 border-t border-[#E4E2DA] pt-1 text-[8.2px] text-[#475569] font-mono flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
        <span>● Att. · ▲ Déf. · ■ Passeur · G Gardien · ◈ Coach · △ Plot · ● Ballon</span>
        <span>──▶ Course · - -▶ Passe/Tir · ~~~▶ Dribble</span>
      </div>
    </div>
  );
};
