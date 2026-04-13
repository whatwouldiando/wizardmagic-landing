export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <nav className="flex items-center justify-between px-6 md:px-12 py-6 max-w-7xl mx-auto w-full">
        <div className="text-xl font-semibold tracking-tight">
          <span className="gradient-text">Wizard</span>
          <span>Magic</span>
          <span className="sparkle ml-1 text-[color:var(--accent)]">✦</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-[color:var(--text-muted)]">
          <a href="#how" className="hover:text-white transition">How it works</a>
          <a href="#services" className="hover:text-white transition">Services</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full bg-[color:var(--accent)] text-black text-sm font-medium px-4 py-2 hover:brightness-110 transition"
        >
          Book a call
        </a>
      </nav>

      <section className="relative px-6 md:px-12 pt-16 md:pt-28 pb-20 max-w-7xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/60 px-3 py-1 text-xs text-[color:var(--text-muted)] mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
          Now taking on 3 pilot clients
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
          AI that runs the back of the shop{" "}
          <span className="gradient-text">while you stay on the job.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-[color:var(--text-muted)] leading-relaxed">
          WizardMagic builds the automations small service businesses don&apos;t have time to build themselves — answering the phone at 9pm, replying to reviews, chasing leads — so nothing falls through the cracks.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] text-black font-medium px-6 py-3 glow-ring hover:brightness-110 transition"
          >
            Book a 20-minute intro
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/60 text-white px-6 py-3 hover:border-[color:var(--primary-glow)] transition"
          >
            See what we automate →
          </a>
        </div>
      </section>

      <section id="services" className="px-6 md:px-12 py-20 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-xl">
            Three automations to start.<br />
            <span className="text-[color:var(--text-muted)]">Add more when the first ones pay for themselves.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Voice Receptionist",
              sparkle: "✦",
              body:
                "An AI answers the phone when you can't. It books, it qualifies, it texts you the details. No more voicemails going to the void.",
              tag: "Vapi · Twilio",
            },
            {
              title: "Review Whisperer",
              sparkle: "✧",
              body:
                "Every Google review gets a thoughtful, on-brand reply within an hour. Tone matched to your voice, not a generic template.",
              tag: "Google Business Profile",
            },
            {
              title: "Lead Catcher",
              sparkle: "✶",
              body:
                "Website form, Facebook message, missed call — all roads lead to one inbox with context, priority, and a suggested reply.",
              tag: "Custom pipeline",
            },
          ].map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/40 p-6 hover:border-[color:var(--primary-glow)] transition"
            >
              <div className="text-[color:var(--accent)] text-2xl mb-4 sparkle">{s.sparkle}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-[color:var(--text-muted)] leading-relaxed mb-6">{s.body}</p>
              <div className="text-xs text-[color:var(--text-muted)] uppercase tracking-wider">
                {s.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="px-6 md:px-12 py-20 max-w-7xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12 max-w-2xl">
          How it works.
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["01", "A 20-minute call", "Tell us where leads slip through the cracks. We tell you which automation pays for itself fastest."],
            ["02", "We build it — fast", "Two weeks, flat fee. You review, we ship. No six-month rollouts."],
            ["03", "It runs forever", "Monthly keep-it-running fee covers the infrastructure, tweaks, and a real human to call."],
          ].map(([num, title, body]) => (
            <div key={num}>
              <div className="text-sm text-[color:var(--accent)] font-mono mb-3">{num}</div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-[color:var(--text-muted)] leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 md:px-12 py-24 max-w-5xl mx-auto w-full">
        <div className="rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-[color:var(--bg-elevated)] to-[color:var(--bg)] p-10 md:p-16 text-center glow-ring">
          <div className="text-4xl mb-6 sparkle text-[color:var(--accent)]">✦</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
            Ready to see the <span className="gradient-text">magic</span>?
          </h2>
          <p className="text-[color:var(--text-muted)] max-w-xl mx-auto mb-8 text-lg">
            Pilot slots are limited to three businesses this quarter. First come, first automated.
          </p>
          <a
            href="mailto:hello@wizardmagic.example"
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] text-black font-medium px-8 py-4 glow-ring hover:brightness-110 transition"
          >
            hello@wizardmagic.example
          </a>
        </div>
      </section>

      <footer className="px-6 md:px-12 py-10 border-t border-[color:var(--border)] mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[color:var(--text-muted)]">
          <div>
            <span className="gradient-text font-semibold">Wizard</span>
            <span className="font-semibold">Magic</span>
            <span className="ml-2">— a mockup. The real brand is TBD.</span>
          </div>
          <div>© {new Date().getFullYear()}</div>
        </div>
      </footer>
    </main>
  );
}
