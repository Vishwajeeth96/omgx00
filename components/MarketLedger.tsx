import Reveal from "@/components/Reveal";
import { COUNTRIES } from "@/lib/content";

const SHORT: Record<string, string> = {
  India: "IN",
  Vietnam: "VN",
  China: "CN",
  Singapore: "SG",
  Indonesia: "ID",
  Kenya: "KE",
};

export default function MarketLedger() {
  return (
    <div className="ledger">
      {COUNTRIES.map((c, i) => (
        <Reveal key={c.name} delay={i * 50}>
          <div className="ledger__row">
            <span className="ledger__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="ledger__code">{SHORT[c.name] ?? "—"}</span>
            <div className="ledger__body">
              <h3>{c.name}</h3>
              <p>{c.relation}</p>
            </div>
            <span className="ledger__role">{c.role}</span>
            <svg
              className="ledger__mark"
              viewBox="0 0 24 24"
              aria-hidden="true"
              width="16"
              height="16"
            >
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M3 12h18M12 3c3.2 3.4 3.2 14.6 0 18M12 3c-3.2 3.4-3.2 14.6 0 18" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
