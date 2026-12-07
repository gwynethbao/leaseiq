const features = [
  {
    title: "Lease abstraction",
    body: "Pull key terms out of lease PDFs into a structured record you can review and edit.",
  },
  {
    title: "Rent roll",
    body: "One current view of every tenant, suite, term and rent amount.",
  },
  {
    title: "CAM and escalation billing",
    body: "Calculate CAM charges and rent escalations, with each number traced back to the lease clause behind it.",
  },
  {
    title: "Tenant portal and maintenance requests",
    body: "Give tenants one place to see their charges and submit maintenance requests.",
  },
  {
    title: "QuickBooks and Xero sync",
    body: "Keep billing in step with the accounting system you already use.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <span className="logo">
          LeaseIQ <span className="logo-tag">CRE</span>
        </span>
        <span className="badge">In development</span>
      </header>

      <section className="hero">
        <p className="eyebrow">AI-first commercial property management</p>
        <h1>The intelligent platform for commercial property management.</h1>
        <p className="lede">
          LeaseIQ helps commercial landlords and property managers automate lease abstraction,
          rent billing and CAM reconciliations with AI, without the cost and complexity of Yardi
          or MRI.
        </p>
      </section>

      <section className="wedge">
        <h2>Where we start: CAM reconciliation</h2>
        <p>
          Our first focus is AI-driven CAM reconciliation for small commercial landlords who run
          their books on QuickBooks. The goal is correct CAM bills, with each number traced back to
          the lease clause behind it.
        </p>
      </section>

      <section className="features">
        <h2>Planned MVP</h2>
        <ul>
          {features.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="partners">
        <h2>Looking for design partners</h2>
        <p>
          We are talking with commercial property managers and small landlords to shape the
          product. If you manage commercial space and reconcile CAM by hand, we would like to hear
          from you.
        </p>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} LeaseIQ CRE. Working name; product in development.</span>
      </footer>
    </main>
  );
}
