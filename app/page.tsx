export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          DevOps Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Match Incidents to Engineers<br />
          <span className="text-[#58a6ff]">by Expertise, Automatically</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          IncidentMatch analyzes code contributions and past incident resolutions to route every alert to the engineer most likely to fix it fast.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $28/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ["GitHub & GitLab", "Code ownership analysis"],
            ["PagerDuty & Opsgenie", "Incident history sync"],
            ["AI Skill Matching", "ML-powered routing"]
          ].map(([title, sub]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$28</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per team</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited engineers & incidents",
              "GitHub + GitLab integration",
              "PagerDuty + Opsgenie sync",
              "AI expertise scoring",
              "Slack alert routing",
              "Resolution analytics dashboard"
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the skill matching work?",
              "IncidentMatch scans your Git history to map code ownership, then correlates it with past incident resolutions. A lightweight ML model scores each engineer's domain expertise and predicts who will resolve a given incident fastest."
            ],
            [
              "Which integrations are supported?",
              "We support GitHub and GitLab for code analysis, and PagerDuty and Opsgenie for incident data. Slack notifications are included for routing alerts directly to the matched engineer."
            ],
            [
              "Is my code or incident data stored?",
              "No source code is stored. We only index metadata — file paths, commit authors, and incident tags — to build expertise profiles. All data is encrypted at rest and in transit."
            ]
          ].map(([q, a]) => (
            <details key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg">+</span>
              </summary>
              <p className="mt-3 text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs">
        &copy; {new Date().getFullYear()} IncidentMatch. All rights reserved.
      </footer>
    </main>
  )
}
