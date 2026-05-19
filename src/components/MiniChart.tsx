interface DataPoint {
  label: string;
  value: number;
}

interface MiniChartProps {
  data: DataPoint[];
  color?: string;
}

export function MiniChart({ data, color = "#6366f1" }: MiniChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="mini-chart" aria-label="Bar chart">
      {data.map(({ label, value }) => (
        <div key={label} className="mini-chart__bar-wrap" title={`${label}: ${value}`}>
          <div
            className="mini-chart__bar"
            style={{ height: `${(value / max) * 100}%`, backgroundColor: color }}
            role="img"
            aria-label={`${label}: ${value}`}
          />
          <span className="mini-chart__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
