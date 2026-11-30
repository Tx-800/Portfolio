import { Beat, BottomZone, TopZone } from "@/components/core/Beat";
import { big, caption, ChapterTag, huge, sceneClass, struck } from "@/components/core/parts";
import type { StopId } from "@/components/core/timeline";
import { coreText, getChapter, metrics } from "@/data/content";
import { cn } from "@/lib/utils";

const metric = (id: string) => metrics.find((m) => m.id === id);

/**
 * 07 — The Impact: big typography around the Core. First beat: "MANY PEOPLE" (outline, struck
 * through) above, "ONE EMAIL" (huge, gradient) below, while the ring of people between them
 * collapses into one envelope. Then test reports, data freshness and websites as before → after statements.
 */
export function ImpactChapter() {
  const impact = getChapter("impact");
  const fields = metric("fields");
  const text = coreText.impactFields;
  const beats: { id: StopId; m: ReturnType<typeof metric> }[] = [
    { id: "impact.review", m: metric("review") },
    { id: "impact.freshness", m: metric("freshness") },
    { id: "impact.websites", m: metric("websites") },
  ];

  return (
    <section id="impact" aria-labelledby="core-impact" className={sceneClass}>
      <h2 id="core-impact" className="sr-only">
        {impact.heading}
      </h2>
      <Beat id="impact.fields">
        {fields && <p className="sr-only">{`${fields.label}: ${fields.before} → ${fields.after}`}</p>}
        <TopZone>
          <ChapterTag chapter={impact} />
          <p className="mt-2 label-mono text-body">{text.label}</p>
          <p aria-hidden="true" className={cn("mt-3", struck)}>
            {text.before}
          </p>
          <p aria-hidden="true" className="mt-1.5 label-mono text-muted">
            {text.beforeNote}
          </p>
        </TopZone>
        <BottomZone>
          <p aria-hidden="true" className={cn(huge, "text-signature")}>
            {text.after}
          </p>
          <p className={cn("mt-3", caption)}>{text.note}</p>
        </BottomZone>
      </Beat>
      {beats.map(({ id, m }) =>
        m ? (
          <Beat key={id} id={id}>
            <TopZone>
              <p className="label-mono text-gold">{m.label}</p>
              {m.before && <p className="mt-2 label-mono text-muted line-through decoration-muted/60">{m.before}</p>}
              <p className={cn("mt-2", big)}>{m.after}</p>
            </TopZone>
            <BottomZone>
              <p className={caption}>{m.note}</p>
            </BottomZone>
          </Beat>
        ) : null,
      )}
    </section>
  );
}
