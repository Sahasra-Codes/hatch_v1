import { useState } from "react";
import { Activity, TrendingDown, TrendingUp } from "lucide-react";
import { activity } from "./data";

const periods = ["7D", "30D", "90D"] as const;
const labels = ["Profile views", "New matches", "Messages", "Post impressions"];
const emptyPoints = Array<number>(10).fill(0);

export function ActivityCard({ sample }: { sample: boolean }) {
  const [period, setPeriod] = useState<(typeof periods)[number]>("30D");
  const [active, setActive] = useState<number | null>(null);
  const { stats, points, dates } = activity[period];
  const series = sample ? points : emptyPoints.slice(0, dates.length);
  const positions = series.map((score, index) => ({
    x: 16 + (index / (series.length - 1)) * 628,
    y: 117 - score * 0.97,
  }));
  const path = positions.reduce((result, point, index) => {
    if (!index) return `M ${point.x} ${point.y}`;
    const previous = positions[index - 1];
    const middle = (previous.x + point.x) / 2;
    return `${result} C ${middle} ${previous.y}, ${middle} ${point.y}, ${point.x} ${point.y}`;
  }, "");

  return (
    <section
      className="dash-card dash-activity"
      aria-labelledby="dash-activity-title"
    >
      <div className="dash-card-heading">
        <h2 id="dash-activity-title">
          <Activity size={19} aria-hidden="true" /> Your activity
        </h2>
        <div className="dash-periods" role="group" aria-label="Activity period">
          {periods.map((range) => (
            <button
              key={range}
              type="button"
              aria-pressed={range === period}
              onClick={() => {
                setPeriod(range);
                setActive(null);
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      <dl className="dash-stats">
        {labels.map((label, index) => {
          const [total, change] = stats[index];
          const falling = change.startsWith("−");
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <strong>{(sample ? total : 0).toLocaleString("en-US")}</strong>
                {sample && (
                  <span
                    className={falling ? "dash-change down" : "dash-change"}
                  >
                    {falling ? (
                      <TrendingDown size={12} aria-hidden="true" />
                    ) : (
                      <TrendingUp size={12} aria-hidden="true" />
                    )}
                    {change}
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <figure
        className="dash-chart"
        aria-label={
          sample
            ? `Sample activity score over ${period}: from ${series[0]} to ${series.at(-1)} points.`
            : `No activity recorded over ${period}.`
        }
      >
        <svg
          viewBox="0 0 660 128"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dash-chart-line">
              <stop stopColor="#a787ff" />
              <stop offset="1" stopColor="#f8a8d3" />
            </linearGradient>
            <linearGradient id="dash-chart-area" x2="0" y2="1">
              <stop stopColor="#b68aff" stopOpacity=".33" />
              <stop offset="1" stopColor="#b68aff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[18, 51, 84, 117].map((y) => (
            <line
              key={y}
              x1="0"
              x2="660"
              y1={y}
              y2={y}
              stroke="#554669"
              strokeDasharray="4 5"
            />
          ))}
          <path
            d={`${path} L 644 127 L 16 127 Z`}
            fill="url(#dash-chart-area)"
          />
          <path
            d={path}
            stroke="url(#dash-chart-line)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          {active !== null && (
            <circle
              cx={positions[active].x}
              cy={positions[active].y}
              r="5"
              fill="#f8c1e0"
              stroke="#1e1433"
              strokeWidth="2"
            />
          )}
        </svg>
        {positions.map(({ x, y }, index) => (
          <button
            key={dates[index]}
            type="button"
            className="dash-chart-point"
            style={{ left: `${x / 6.6}%`, top: `${y / 1.28}%` }}
            aria-label={`${dates[index]}, ${series[index]} activity points`}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(index)}
          />
        ))}
        {active !== null && (
          <span
            className="dash-chart-tooltip"
            aria-hidden="true"
            style={{
              left: `clamp(58px, ${positions[active].x / 6.6}%, calc(100% - 58px))`,
              top: `${positions[active].y / 1.28}%`,
            }}
          >
            {dates[active]} · {series[active]} pts
          </span>
        )}
      </figure>
      <div className="dash-chart-dates" aria-hidden="true">
        {dates
          .filter(
            (_, index) =>
              index === 0 ||
              index === dates.length - 1 ||
              index % (dates.length > 7 ? 2 : 1) === 0,
          )
          .map((date) => (
            <span key={date}>{date}</span>
          ))}
      </div>
    </section>
  );
}
