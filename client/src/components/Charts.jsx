import { useState } from 'react';

// Lightweight charts built with SVG/CSS (no chart library needed). Both charts show tooltips on hover/focus.

const pct = (value, total) => (total > 0 ? Math.round((value / total) * 100) : 0);

export function DonutChart({ data, total }) {
  const [active, setActive] = useState(null);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const current = active !== null ? data[active] : null;

  return (
    <div className="donut-wrap">
      <div className="donut" onMouseLeave={() => setActive(null)}>
        <svg viewBox="0 0 140 140" role="img" aria-label="Bugs by status">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#eef0fb" strokeWidth="16" />
          {total > 0 &&
            data.map((item, index) => {
              const length = (item.value / total) * circumference;
              const circle =
                item.value > 0 ? (
                  <circle
                    key={item.label}
                    className={`donut-seg ${active === index ? 'is-active' : ''}`}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={item.color}
                    strokeWidth={active === index ? 21 : 16}
                    strokeDasharray={`${Math.max(length - 2, 0)} ${circumference - Math.max(length - 2, 0)}`}
                    strokeDashoffset={-offset}
                    transform="rotate(-90 70 70)"
                    tabIndex={0}
                    aria-label={`${item.label}: ${item.value} (${pct(item.value, total)}%)`}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                  />
                ) : null;
              offset += length;
              return circle;
            })}
        </svg>
        <div className="donut-center" aria-hidden="true">
          <strong>{current ? current.value : total}</strong>
          <span>{current ? current.label : 'total bugs'}</span>
          {current && <em>{pct(current.value, total)}%</em>}
        </div>
      </div>

      <ul className="legend">
        {data.map((item, index) => (
          <li
            key={item.label}
            className={active === index ? 'is-active' : ''}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
          >
            <span className="legend-dot" style={{ background: item.color }} />
            {item.label}
            <strong>{item.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarList({ data, colors }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <ul className="bar-list">
      {data.map((item) => {
        const color = colors?.[item.label] || '#6d4aff';
        return (
          <li
            key={item.label}
            className="bar-item"
            tabIndex={0}
            data-tip={`${item.label}: ${item.value} ${item.value === 1 ? 'bug' : 'bugs'} (${pct(item.value, total)}%)`}
          >
            <div className="bar-row">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  background: `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 55%, white))`,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
