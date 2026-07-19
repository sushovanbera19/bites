// A dependency-free bar chart built with plain SVG. Keeping this
// framework-free avoids pulling in a heavy charting library just to show a
// handful of bars, which keeps the bundle small and the code easy to swap
// out later if a real charting library is introduced.
const BarChart = ({ data, valueKey = "total", labelKey = "date", height = 220 }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">Not enough data yet.</p>;
  }

  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  const barWidth = 100 / data.length;

  return (
    <div className="bar-chart" style={{ height }}>
      {data.map((d, i) => {
        const barHeight = (d[valueKey] / max) * 100;
        return (
          <div
            className="bar-chart-col"
            key={i}
            style={{ width: `${barWidth}%` }}
          >
            <div className="bar-chart-value">${d[valueKey]}</div>
            <div className="bar-chart-bar-wrapper">
              <div
                className="bar-chart-bar"
                style={{ height: `${Math.max(barHeight, 4)}%` }}
              />
            </div>
            <div className="bar-chart-label">
              {d[labelKey]?.slice(5) /* MM-DD */}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BarChart;
