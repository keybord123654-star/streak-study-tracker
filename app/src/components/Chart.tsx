// app/src/components/Chart.tsx
type Props = {
  series: { date: string; minutes: number }[]
}

export function Chart({ series }: Props) {
  const max = Math.max(1, ...series.map((s) => s.minutes))
  const barWidth = 100 / series.length

  return (
    <svg className="chart" viewBox="0 0 100 50" preserveAspectRatio="none">
      {series.map((s, i) => {
        const height = (s.minutes / max) * 45
        return (
          <rect
            key={s.date}
            x={i * barWidth + barWidth * 0.15}
            y={50 - height}
            width={barWidth * 0.7}
            height={height}
            className="chart-bar"
          >
            <title>{`${s.date}: ${s.minutes} min`}</title>
          </rect>
        )
      })}
    </svg>
  )
}
