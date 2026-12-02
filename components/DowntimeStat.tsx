const SOURCE =
  "https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2024/2024-08/the-monthly-metric-unscheduled-downtime/";

export default function DowntimeStat() {
  return (
    <div className="downtime" id="downtime">
      <div className="downtime__grid">
        <div className="downtime__copy">
          <span className="eyebrow eyebrow--signal">The scale of the leak</span>
          <div className="downtime__stat" aria-label="11 percent">
            <span className="downtime__figure tnum">11</span>
            <span className="downtime__pct">%</span>
          </div>
          <p className="downtime__claim">
            of annual revenue is lost to unplanned downtime across the
            world&rsquo;s 500 largest companies.
          </p>
          <p className="downtime__attrib">
            Siemens, &ldquo;The True Cost of Downtime 2024&rdquo;. Source:{" "}
            <a href={SOURCE} target="_blank" rel="noopener noreferrer">
              Inside Supply Management, 27 August 2024
            </a>
            .
          </p>
          <p className="downtime__note">
            This is a Siemens estimate for the world&rsquo;s 500 largest
            companies. It is not a claim that every factory loses 11% of its
            revenue, and it is not an OMGX AI customer result. It is the reason
            we start by identifying which losses are actually present.
          </p>
        </div>

        <div className="downtime__visual" aria-hidden="true">
          <svg viewBox="0 0 520 320" className="downtime__svg">
            <defs>
              <linearGradient id="beltGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#1b2130" />
                <stop offset="1" stopColor="#0e1219" />
              </linearGradient>
              <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c2362b" stopOpacity="0" />
                <stop offset="0.5" stopColor="#c2362b" stopOpacity="0.8" />
                <stop offset="1" stopColor="#c2362b" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g stroke="rgba(237,239,242,0.14)" strokeWidth="1">
              <path d="M40 250h440" />
              <path d="M40 90h90M390 90h90" />
            </g>

            <rect
              x="60"
              y="192"
              width="400"
              height="34"
              rx="6"
              fill="url(#beltGrad)"
              stroke="rgba(237,239,242,0.18)"
            />
            {[80, 132, 184, 236, 288, 340, 392, 440].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="209"
                r="9"
                fill="none"
                stroke="rgba(237,239,242,0.28)"
                strokeWidth="1.4"
              />
            ))}

            {[92, 176, 260, 344, 424].map((x, i) => (
              <g key={x}>
                <rect
                  x={x}
                  y={i === 2 ? 148 : 160}
                  width="42"
                  height="32"
                  rx="3"
                  fill="#232b3a"
                  stroke="rgba(237,239,242,0.22)"
                />
                <path
                  d={`M${x + 8} ${i === 2 ? 158 : 170}h26`}
                  stroke="rgba(237,239,242,0.22)"
                  strokeWidth="1.4"
                />
              </g>
            ))}

            <g stroke="rgba(37,99,235,0.55)" strokeWidth="1.2" fill="none">
              <path d="M120 132V96h60" />
              <path d="M300 132V96h-52" />
            </g>
            <circle cx="120" cy="132" r="3" fill="#2563eb" />
            <circle cx="300" cy="132" r="3" fill="#c2362b" />

            <text
              x="120"
              y="84"
              fill="rgba(237,239,242,0.55)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              LOSS-01
            </text>
            <text
              x="252"
              y="84"
              fill="rgba(194,54,43,0.9)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              LOSS-06
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
