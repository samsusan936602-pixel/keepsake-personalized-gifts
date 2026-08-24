import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function CareGuidePage() {
  const materials = [
    { name: "Sterling Silver", icon: "✦", care: ["Store in an airtight bag to prevent tarnishing", "Clean with a silver polishing cloth", "Avoid contact with chlorine, salt water, and chemicals", "Remove before swimming or showering"] },
    { name: "Gold Vermeil", icon: "✧", care: ["Gold vermeil is a thick layer of gold over sterling silver", "Avoid abrasive cleaners — use a soft cloth", "Keep dry — remove before swimming or exercising", "Store separately to prevent scratching"] },
    { name: "Leather", icon: "❖", care: ["Keep dry — water can cause discoloration and warping", "Condition periodically with leather conditioner", "Store in a cool, dry place away from direct sunlight", "Avoid prolonged contact with oils and perfumes"] },
    { name: "Paper & Stationery", icon: "❀", care: ["Store in a dry environment to prevent warping", "Keep away from direct sunlight to prevent fading", "Use archival-quality pens for writing", "Store flat in a protective sleeve when not in use"] },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Care Guide</h1>
        <p className="text-[var(--text-secondary)] mb-12">Keep your personalized gifts looking beautiful for years to come.</p>
      </RevealOnScroll>

      {materials.map((m, i) => (
        <RevealOnScroll key={m.name} delay={i * 0.1}>
          <div className="rounded-lg p-6 mb-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <h2 className="font-display text-xl font-semibold text-[var(--text)] mb-4 flex items-center gap-3">
              <span className="text-[var(--accent)] text-2xl">{m.icon}</span> {m.name}
            </h2>
            <ul className="space-y-2">
              {m.care.map((c, ci) => (
                <li key={ci} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--accent)] mt-0.5">•</span> {c}
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>
      ))}

      <RevealOnScroll>
        <div className="rounded-lg p-6 text-center" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-2">Need a Repair?</h2>
          <p className="text-sm text-[var(--text-secondary)] mb-4">If your personalized item needs repair or refinishing, contact us for our repair services.</p>
          <a href="/contact" className="btn-primary px-6 py-3 rounded-lg text-sm uppercase tracking-wider inline-block">Contact Support</a>
        </div>
      </RevealOnScroll>
    </main>
  );
}