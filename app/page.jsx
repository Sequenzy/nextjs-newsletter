import { NewsletterSignup } from "./signup";

const SAMPLE_ISSUES = [
  {
    number: "Issue #42",
    date: "Dec 10, 2026",
    title: "Why onboarding emails beat in-app tours after day 3",
    summary: "How event-driven lifecycle sequences recover silent signups without spamming active users.",
  },
  {
    number: "Issue #41",
    date: "Dec 03, 2026",
    title: "Dunning copy that recovers failed renewals without sounding robotic",
    summary: "Three short templates triggered directly from Stripe invoice webhooks.",
  },
  {
    number: "Issue #40",
    date: "Nov 26, 2026",
    title: "Keeping deliverability clean when you migrate from an older ESP",
    summary: "Warming schedules, DMARC checks, and suppressing cold cohorts before your first send.",
  },
];

export default function HomePage() {
  const formId = process.env.SEQUENZY_FORM_ID?.trim() || "";
  const archiveUrl = process.env.SEQUENZY_ARCHIVE_URL?.trim() || "";

  return (
    <main className="page">
      <header className="topbar">
        <span className="brand">Dispatch</span>
        <span className="cadence">Weekly · Every Thursday</span>
      </header>

      <section className="hero">
        <p className="eyebrow">NEWSLETTER &amp; ARCHIVE</p>
        <h1>Practical notes on SaaS retention, lifecycle email, and shipping fast.</h1>
        <p className="lead">
          One concise teardown every week for founders and product engineers. No fluff, one-click unsubscribe.
        </p>
        <NewsletterSignup formId={formId} />
        <p className="hint">
          {formId
            ? "Subscriptions are handled directly by your Sequenzy form with built-in bot protection."
            : "Local demo mode: no email addresses are saved until SEQUENZY_FORM_ID is configured."}
        </p>
      </section>

      <section className="issues">
        <div className="issues-head">
          <h2>Recent issues</h2>
          {archiveUrl ? (
            <a href={archiveUrl} target="_blank" rel="noreferrer">
              Browse full archive ↗
            </a>
          ) : null}
        </div>
        <div className="issue-list">
          {SAMPLE_ISSUES.map((issue) => (
            <article key={issue.number} className="issue-card">
              <div className="issue-meta">
                <span>{issue.number}</span>
                <span>{issue.date}</span>
              </div>
              <h3>{issue.title}</h3>
              <p>{issue.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        Newsletter powered by{" "}
        <a href="https://www.sequenzy.com" target="_blank" rel="noreferrer">
          Sequenzy
        </a>
      </footer>
    </main>
  );
}
