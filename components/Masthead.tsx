export default function Masthead({
  eyebrow,
  title,
  lead,
  meta,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  meta?: string[];
  children?: React.ReactNode;
}) {
  return (
    <header className="masthead">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {meta && (
          <div className="masthead-meta">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
