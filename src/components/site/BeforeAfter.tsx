import { ChevronsRight } from "lucide-react";
import { useState } from "react";
import { img } from "@/data/images";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./icons";
import { Reveal } from "./Reveal";
import { container, Eyebrow } from "./Sections";

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "bolt", title: "Lower Energy Costs", text: "Use up to 50–70% less energy." },
  { icon: "coins", title: "Reduced Maintenance", text: "Longer-lasting, more reliable lighting." },
  { icon: "leaf", title: "Improved Safety & Visibility", text: "Brighter, more consistent illumination." },
  { icon: "bars", title: "Greater ROI", text: "Lower operating costs and long-term savings." },
];

/** Light band on the lighting page: drag the slider to compare old lighting with an LED upgrade. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <section className="section-light py-10 sm:py-12">
      <div className={cn(container, "grid gap-8 lg:grid-cols-[0.9fr_1.4fr_1fr] lg:items-center")}>
        <Reveal>
          <Eyebrow tone="light">The Power of an Upgrade</Eyebrow>
          <h2 className="font-headline mt-2 text-3xl text-ink sm:text-4xl">
            Retrofit Today.
            <br />
            <span className="text-gold-deep">Greater Efficiency</span>
            <br />
            Tomorrow.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border-2 border-gold-deep shadow-lg">
            <img src={img.ledFixture} alt="Bright LED lighting after the upgrade" loading="lazy" width={900} height={675} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src={img.oldLighting} alt="Dim, outdated lighting before the upgrade" loading="lazy" width={900} height={675} className="absolute inset-0 size-full object-cover" />
            </div>
            <span className="absolute left-3 top-3 rounded-md bg-paper px-2.5 py-1 font-display text-xs font-bold text-ink">BEFORE</span>
            <span className="absolute right-3 top-3 rounded-md bg-(image:--gradient-gold) px-2.5 py-1 font-display text-xs font-bold text-ink">AFTER</span>
            <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-gold shadow-[0_0_12px_var(--gold)]" style={{ left: `${pos}%` }}>
              <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-(image:--gradient-gold) text-ink shadow-lg">
                <ChevronsRight className="size-5" strokeWidth={3} />
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Compare lighting before and after the upgrade"
              className="absolute inset-0 size-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-2 text-center text-xs text-ink-muted">Drag to compare before and after</p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-ink/20 lg:pl-6">
          {benefits.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={i * 80} className="group flex items-start gap-3">
                <Icon name={b.icon} className="size-7 shrink-0 text-gold-deep transition-transform duration-300 group-hover:scale-125" />
                <div>
                  <h3 className="font-display font-bold leading-tight text-ink">{b.title}</h3>
                  <p className="text-sm text-ink-muted">{b.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
