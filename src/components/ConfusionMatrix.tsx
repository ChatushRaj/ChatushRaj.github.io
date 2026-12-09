import { oaConfusion } from '../data/profile'

/** The real confusion matrix from the published knee OA model, drawn as a heat grid. */
export default function ConfusionMatrix({ compact = false }: { compact?: boolean }) {
  const { labels, matrix } = oaConfusion
  const total = matrix.flat().reduce((a, b) => a + b, 0)
  const correct = matrix.reduce((a, row, i) => a + row[i], 0)
  const max = Math.max(...matrix.flat())

  return (
    <figure className="w-full">
      <div
        role="img"
        aria-label={`Confusion matrix of predicted versus true Kellgren–Lawrence grade on ${total.toLocaleString('en')} test X-rays; ${correct.toLocaleString('en')} correct.`}
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `${compact ? '' : 'minmax(4.5rem,auto) '}repeat(5, minmax(0, 1fr))` }}
      >
        {!compact && <div />}
        {!compact &&
          labels.map((l) => (
            <div key={l} className="label pb-1 text-center text-[0.6rem]">
              {l.slice(0, 3)}
            </div>
          ))}
        {matrix.map((row, i) => (
          <Row key={i} label={labels[i]} row={row} i={i} max={max} compact={compact} />
        ))}
      </div>
      {!compact && (
        <figcaption className="mt-4 text-sm leading-relaxed text-muted">
          Rows are the true grade, columns the predicted grade, for the published model on {total.toLocaleString('en')} test X-rays.
          Severe cases are almost never missed; most errors sit between the early grades, where radiologists disagree too.
        </figcaption>
      )}
    </figure>
  )
}

function Row({ label, row, i, max, compact }: { label: string; row: number[]; i: number; max: number; compact: boolean }) {
  return (
    <>
      {!compact && <div className="label flex items-center pr-2 text-[0.6rem]">{label}</div>}
      {row.map((v, j) => {
        const t = v / max
        const diag = i === j
        return (
          <div
            key={j}
            title={`True ${label}, predicted ${['Healthy', 'Doubtful', 'Minimal', 'Moderate', 'Severe'][j]}: ${v}`}
            className="grid aspect-square place-items-center rounded-[4px] font-mono text-[0.62rem] tabular-nums"
            style={{
              background: heat(t),
              color: t > 0.55 ? '#0a0b0d' : 'rgba(235,231,223,.7)',
              boxShadow: diag ? 'inset 0 0 0 1px rgba(242,182,109,.55)' : undefined,
            }}
          >
            {compact ? '' : v}
          </div>
        )
      })}
    </>
  )
}

/** Inferno-like ramp, matching the site's heat accent. */
export function heat(t: number) {
  const stops: [number, number[]][] = [
    [0, [22, 24, 30]],
    [0.15, [42, 17, 64]],
    [0.4, [138, 42, 82]],
    [0.7, [217, 100, 58]],
    [1, [242, 211, 109]],
  ]
  for (let k = 1; k < stops.length; k++) {
    const [p1, c1] = stops[k]
    const [p0, c0] = stops[k - 1]
    if (t <= p1) {
      const u = (t - p0) / (p1 - p0)
      const c = c0.map((a, n) => Math.round(a + (c1[n] - a) * u))
      return `rgb(${c.join(',')})`
    }
  }
  return 'rgb(242,211,109)'
}
