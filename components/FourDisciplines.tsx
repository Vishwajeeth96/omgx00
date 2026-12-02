const ink = "rgba(13, 33, 60, 0.62)";
const soft = "rgba(13, 33, 60, 0.16)";
const accent = "#2563eb";
const signal = "#e0362f";

const DISCIPLINES = [
  {
    n: "01",
    title: "Software intelligence",
    copy: "Models trained on the plant's own history, deployed where an operator can act on them.",
    art: (
      <g fill="none" strokeLinecap="round">
        <path d="M0 112 H240 M0 74 H240 M0 36 H240" stroke={soft} strokeWidth="1" />
        <path d="M12 126 C48 126 54 92 78 92 S112 116 138 104 164 58 190 58 214 80 228 66" stroke={ink} strokeWidth="1.4" opacity="0.35" />
        <path
          d="M12 132 C52 128 58 78 86 74 S118 96 144 84 168 44 196 42 216 62 228 52"
          stroke={accent}
          strokeWidth="2.2"
        />
        <path
          d="M12 140 C52 136 58 60 86 52 S118 86 144 70 168 22 196 20 216 44 228 34"
          stroke={accent}
          strokeWidth="1"
          opacity="0.35"
        />
        {[
          [86, 74],
          [144, 84],
          [196, 42],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="8" fill="rgba(37, 99, 235, 0.12)" stroke="none" />
            <circle cx={x} cy={y} r="3.4" fill="#fff" stroke={accent} strokeWidth="1.8" />
          </g>
        ))}
        <path d="M196 42 V20 H228" stroke={signal} strokeWidth="1.2" strokeDasharray="3 3" />
      </g>
    ),
  },
  {
    n: "02",
    title: "Industrial automation",
    copy: "Control, SCADA and robotic cells integrated around the hardware a line already runs.",
    art: (
      <g fill="none" strokeLinecap="round">
        <rect x="14" y="26" width="58" height="118" rx="4" stroke={ink} strokeWidth="1.4" />
        {[38, 60, 82, 104, 126].map((y) => (
          <rect key={y} x="26" y={y - 6} width="34" height="12" rx="2" stroke={soft} strokeWidth="1.2" fill="rgba(37,99,235,0.05)" />
        ))}
        <path d="M72 56 H104 M72 100 H104" stroke={ink} strokeWidth="1.2" />
        <rect x="104" y="30" width="46" height="46" rx="3" stroke={accent} strokeWidth="1.8" fill="rgba(37,99,235,0.07)" />
        <path d="M112 40 h30 M112 50 h20 M112 60 h26" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        <path d="M150 53 H182" stroke={ink} strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="190" cy="53" r="9" stroke={ink} strokeWidth="1.2" />
        <circle cx="190" cy="53" r="3" fill={signal} stroke="none" />
        <path d="M150 100 H188 M162 92 h26 M162 108 h26" stroke={soft} strokeWidth="1.2" />
        <path d="M12 158 h216" stroke={soft} strokeWidth="1" />
      </g>
    ),
  },
  {
    n: "03",
    title: "Immersive interfaces",
    copy: "Spatial twins and live plant models that make state and flow readable at a glance.",
    art: (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke={soft} strokeWidth="1">
          <path d="M120 150 L120 78 M120 78 L62 46 M120 78 L178 46" />
          <ellipse cx="120" cy="104" rx="92" ry="26" opacity="0.35" />
          <ellipse cx="120" cy="104" rx="62" ry="17" opacity="0.35" />
        </g>
        <g stroke={ink} strokeWidth="1.3">
          <path d="M76 96 L120 72 L164 96 L120 120 Z" fill="rgba(37,99,235,0.06)" />
          <path d="M76 96 V70 L120 46 L164 70 V96" stroke={accent} strokeWidth="1.8" fill="rgba(37,99,235,0.08)" />
          <path d="M120 46 V72 M120 72 V120" />
        </g>
        {[
          [76, 70],
          [164, 70],
          [120, 46],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" fill="#fff" stroke={accent} strokeWidth="1.6" />
        ))}
        <circle cx="168" cy="112" r="15" stroke={signal} strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="168" cy="112" r="3" fill={signal} stroke="none" />
      </g>
    ),
  },
  {
    n: "04",
    title: "Embedded hardware",
    copy: "Sensor nodes and edge devices built for the temperature, vibration and access of the site.",
    art: (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="44" y="30" width="152" height="112" rx="6" stroke={ink} strokeWidth="1.4" fill="rgba(37,99,235,0.04)" />
        <rect x="86" y="58" width="68" height="56" rx="3" stroke={accent} strokeWidth="1.8" fill="rgba(37,99,235,0.08)" />
        <path d="M86 70 h-24 M86 88 h-24 M86 106 h-24 M154 70 h24 M154 88 h24 M154 106 h24" stroke={ink} strokeWidth="1.1" />
        {[70, 88, 106].map((y) => (
          <g key={y}>
            <circle cx="58" cy={y} r="2.6" fill={accent} stroke="none" />
            <circle cx="182" cy={y} r="2.6" fill={accent} stroke="none" />
          </g>
        ))}
        <path d="M100 78 h40 M100 90 h26 M100 102 h32" stroke={soft} strokeWidth="1.2" />
        <path d="M120 30 V14 M132 14 h-24" stroke={signal} strokeWidth="1.2" />
        <circle cx="120" cy="12" r="3" fill={signal} stroke="none" />
        <path d="M44 138 h152" stroke={soft} strokeWidth="1" />
      </g>
    ),
  },
];

export default function FourDisciplines() {
  return (
    <section className="section band-blue disc-section" id="disciplines">
      <div className="wrap">
        <div className="sec-head disc-head">
          <div>
            <span className="eyebrow">Disciplines</span>
            <h2 className="h2" style={{ marginTop: 16 }}>
              Four disciplines.
              <br />
              One engineering mindset.
            </h2>
          </div>
          <p className="lead">
            We combine software intelligence with physical engineering. Each
            discipline stands on its own — the strongest work happens where they
            meet.
          </p>
        </div>

        <div className="disc-grid">
          {DISCIPLINES.map((d) => (
            <article className="disc-card" key={d.n}>
              <div className="disc-fig">
                <svg viewBox="0 0 240 170" role="img" aria-label={`${d.title} diagram`}>
                  {d.art}
                </svg>
                <span className="disc-num">{d.n}</span>
              </div>
              <h3>{d.title}</h3>
              <p>{d.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
