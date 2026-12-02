const ART: Record<string, JSX.Element> = {
  scada: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <rect x="24" y="30" width="112" height="74" rx="3" fill="rgba(37,99,235,0.07)" />
      <path d="M24 74h112M56 30v44M88 30v44M120 30v44" opacity=".45" />
      <circle cx="42" cy="52" r="6" stroke="#2563eb" />
      <circle cx="72" cy="52" r="6" stroke="#2563eb" opacity=".7" />
      <circle cx="104" cy="52" r="6" stroke="#2563eb" opacity=".4" />
      <path d="M42 94v14M72 94v10M104 94v16" />
      <rect x="52" y="112" width="56" height="18" rx="2" fill="rgba(11,14,20,0.05)" />
      <path d="M58 121h18M84 121h16" stroke="#2563eb" opacity=".8" />
    </g>
  ),
  data: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <path d="M26 112h108" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={34 + i * 26} y={86 - i * 12} width="16" height={26 + i * 12} fill="rgba(37,99,235,0.08)" />
          <path d={`M${42 + i * 26} ${86 - i * 12}v${26 + i * 12}`} stroke="#2563eb" opacity=".7" />
        </g>
      ))}
      <path d="M34 96 60 78 86 62 112 44 128 36" stroke="#c2362b" strokeDasharray="4 4" />
      <circle cx="128" cy="36" r="3" fill="#c2362b" stroke="none" />
    </g>
  ),
  torque: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <circle cx="80" cy="62" r="30" fill="rgba(37,99,235,0.06)" />
      <circle cx="80" cy="62" r="9" stroke="#2563eb" />
      <path d="M80 32v-12h26M80 92v14h-30" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={80 + Math.cos(a) * 30}
            cy={62 + Math.sin(a) * 30}
            r="2.2"
            fill="#2563eb"
            stroke="none"
          />
        );
      })}
      <path d="M110 62h26" strokeDasharray="3 3" />
      <rect x="96" y="112" width="52" height="16" rx="2" fill="rgba(11,14,20,0.05)" />
      <path d="M102 120h40" opacity=".5" />
    </g>
  ),
  rig: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <rect x="28" y="66" width="104" height="50" rx="3" fill="rgba(37,99,235,0.06)" />
      <path d="M28 66 48 44h104l-20 22M132 66l20 20v50l-20-20" fill="rgba(37,99,235,0.1)" />
      <path d="M48 44v50M152 64v50" opacity=".4" />
      <circle cx="80" cy="90" r="12" stroke="#2563eb" />
      <path d="M68 90h24M80 78v24" opacity=".5" />
      <path d="M110 90h16" stroke="#c2362b" />
      <path d="M118 82v16" stroke="#c2362b" />
    </g>
  ),
  andon: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <path d="M40 120V60h80v60" />
      <rect x="34" y="34" width="92" height="26" rx="13" fill="rgba(194,54,43,0.08)" stroke="#c2362b" />
      <circle cx="50" cy="47" r="4" fill="#c2362b" stroke="none" />
      <path d="M62 47h50" stroke="#c2362b" opacity=".5" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${70 + i * 12} 30c4-6 4-10 0-16`} stroke="#c2362b" opacity={0.6 - i * 0.15} />
      ))}
      <path d="M40 84h80M40 100h80" opacity=".35" />
      <rect x="56" y="92" width="20" height="16" fill="rgba(37,99,235,0.15)" stroke="#2563eb" />
      <path d="M100 92v8h16" stroke="#2563eb" />
    </g>
  ),
  coating: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <rect x="28" y="50" width="104" height="70" rx="3" fill="rgba(37,99,235,0.05)" />
      <path d="M28 50h104M28 120h104" opacity=".4" />
      <path d="M58 38v12M102 38v12" />
      <path d="M58 50V34h44v16" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${62 + i * 12} 60v6`} stroke="#2563eb" />
      ))}
      <rect x="58" y="88" width="44" height="22" fill="rgba(37,99,235,0.12)" />
      <path d="M64 99h32" stroke="#2563eb" opacity=".7" />
      <path d="M40 138h80" opacity=".4" />
    </g>
  ),
  twin: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <path d="M24 96 74 68l50 28-50 28z" fill="rgba(37,99,235,0.08)" />
      <path d="M24 96v-34l50-28 50 28v34" fill="rgba(37,99,235,0.05)" />
      <path d="M74 68v56" />
      <path d="M24 62l50 28 50-28" stroke="rgba(37,99,235,0.9)" />
      <circle cx="74" cy="68" r="3" fill="#2563eb" stroke="none" />
    </g>
  ),
  vision: (
    <g stroke="rgba(11,14,20,0.5)" strokeWidth="1.2" fill="none">
      <rect x="30" y="36" width="96" height="76" rx="3" />
      <circle cx="96" cy="76" r="16" stroke="#2563eb" strokeWidth="1.6" />
      <circle cx="96" cy="76" r="6" fill="rgba(37,99,235,0.25)" stroke="#2563eb" />
      <path d="M44 54h20M44 64h14M44 74h18" opacity=".5" />
    </g>
  ),
};

export default function ProjectArt({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      <g opacity="0.6">
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`v${i}`} x1={20 + i * 30} y1="16" x2={20 + i * 30} y2="144" stroke="rgba(11,14,20,0.06)" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="16" y1={20 + i * 30} x2="144" y2={20 + i * 30} stroke="rgba(11,14,20,0.06)" />
        ))}
      </g>
      {ART[kind] ?? ART.twin}
    </svg>
  );
}
