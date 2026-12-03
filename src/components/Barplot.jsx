import { scaleLinear, scaleBand, range } from "d3";

export default function Barplot({ data }) {
  const width = 700;
  const height = 425;

  const sortedData = [...data].sort((a, b) => b.count - a.count);

  const xScale = scaleLinear().domain([0, 55]).range([0, width]);

  const yScale = scaleBand()
    .domain(sortedData.map((d) => d.name))
    .range([25, height])
    .paddingInner(0.4)
    .paddingOuter(0.1);

  const ticks = range(0, 56, 5);

  return (
    <svg viewBox={`-10 0 ${width + 20} ${height}`}>
      {/* Grid lines and axis labels */}

      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={xScale(tick)}
            x2={xScale(tick)}
            y1={25}
            y2={height}
            stroke={tick === 0 ? "#666" : "#dddddd"}
          />

          <text
            x={xScale(tick)}
            y={15}
            textAnchor="middle"
            className="axis-label"
          >
            {tick}
          </text>
        </g>
      ))}

      {/* Bars and labels */}

      {sortedData.map((d) => {
        const barWidth = xScale(d.count);
        const inside = d.count >= 9;

        return (
          <g key={d.name}>
            <rect
              x={0}
              y={yScale(d.name)}
              width={barWidth}
              height={yScale.bandwidth()}
              fill="#08739e"
            />

            <text
              x={inside ? 7 : barWidth + 5}
              y={yScale(d.name) + yScale.bandwidth() / 2}
              dominantBaseline="middle"
              fill={inside ? "#ffffff" : "#08739e"}
              className="bar-label"
            >
              {d.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
