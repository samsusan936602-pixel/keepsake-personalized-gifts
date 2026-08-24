import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function SizeGuidePage() {
  const ringSizes = [
    { us: "5", diameter: "15.7mm", circumference: "49.3mm" },
    { us: "6", diameter: "16.5mm", circumference: "51.9mm" },
    { us: "7", diameter: "17.3mm", circumference: "54.4mm" },
    { us: "8", diameter: "18.1mm", circumference: "56.9mm" },
    { us: "9", diameter: "18.9mm", circumference: "59.5mm" },
    { us: "10", diameter: "19.7mm", circumference: "62.1mm" },
    { us: "11", diameter: "20.5mm", circumference: "64.6mm" },
    { us: "12", diameter: "21.3mm", circumference: "67.2mm" },
  ];
  const necklaceLengths = [
    { length: '14"', desc: "Sits high on the neck — collarbone" },
    { length: '16"', desc: "Sits at the collarbone — most popular" },
    { length: '18"', desc: "Sits just below the collarbone" },
    { length: '20"', desc: "Sits at the top of the bust line" },
    { length: '22"', desc: "Sits below the bust line" },
    { length: '24"', desc: "Sits at the center of the chest" },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Size Guide</h1>
        <p className="text-[var(--text-secondary)] mb-12">Find the right fit for personalized jewelry and accessories.</p>
      </RevealOnScroll>

      <RevealOnScroll>
        <h2 className="font-display text-2xl font-semibold text-[var(--text)] mb-4">Ring Sizes</h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-sm rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            <thead style={{ background: 'var(--surface)' }}>
              <tr><th className="text-left p-3 text-[var(--text)]">US Size</th><th className="text-left p-3 text-[var(--text)]">Diameter</th><th className="text-left p-3 text-[var(--text)]">Circumference</th></tr>
            </thead>
            <tbody>
              {ringSizes.map((s, i) => (
                <tr key={s.us} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--surface-elevated)' }}>
                  <td className="p-3 text-[var(--text)] font-medium">{s.us}</td><td className="p-3 text-[var(--text-secondary)]">{s.diameter}</td><td className="p-3 text-[var(--text-secondary)]">{s.circumference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <h2 className="font-display text-2xl font-semibold text-[var(--text)] mb-4">Necklace Lengths</h2>
        <div className="space-y-3 mb-12">
          {necklaceLengths.map((n) => (
            <div key={n.length} className="flex items-center gap-4 p-4 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <span className="font-display text-lg font-bold text-[var(--accent)] w-16">{n.length}</span>
              <span className="text-sm text-[var(--text-secondary)]">{n.desc}</span>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="rounded-lg p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-3">How to Measure</h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li><strong className="text-[var(--text)]">Ring:</strong> Wrap a thin strip of paper around your finger, mark where it overlaps, and measure the length in millimeters. Match to the circumference column above.</li>
            <li><strong className="text-[var(--text)]">Necklace:</strong> Use a string to measure from the back of your neck to the desired length on your chest.</li>
            <li><strong className="text-[var(--text)]">Bracelet:</strong> Measure your wrist and add 0.5-1 inch for comfort.</li>
          </ul>
          <p className="mt-4 text-xs text-[var(--text-muted)]">Need help? <a href="/contact" className="text-[var(--accent)] link-underline">Contact us</a> for personalized sizing advice.</p>
        </div>
      </RevealOnScroll>
    </main>
  );
}