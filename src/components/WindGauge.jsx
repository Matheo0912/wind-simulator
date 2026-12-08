
function WindGauge({ title, direction, speed }) {
  const center = 150;
  const radius = 110;

  function getPosition(degrees, distance) {
    const radians = (degrees - 90) * (Math.PI / 180);

    return {
      x: center + distance * Math.cos(radians),
      y: center + distance * Math.sin(radians)
    };
  }

  // Generate markings every 30 degrees.
  const markings = Array.from({ length: 12 }, (_, i) => {
    const degrees = (i + 1) * 30;

    return {
      degrees,
      inner: getPosition(degrees, radius - 12),
      outer: getPosition(degrees, radius),
      label: getPosition(degrees, radius - 34)
    };
  });

  // Arrowhead at the outer edge.
  const tip = getPosition(direction, radius - 5);
  const base = getPosition(direction, radius - 20);

  const radians = (direction - 90) * (Math.PI / 180);
  const width = 7;

  const arrow = [
    `${tip.x},${tip.y}`,
    `${base.x - width * Math.sin(radians)},${base.y + width * Math.cos(radians)}`,
    `${base.x + width * Math.sin(radians)},${base.y - width * Math.cos(radians)}`
  ].join(" ");

  return (
    <div className="gauge">
      <h2>{title}</h2>

      <svg viewBox="0 0 300 300">
        <circle
          cx={center}
          cy={center}
          r={radius}
          className="gauge-circle"
        />

        {markings.map((mark) => (
          <g key={mark.degrees}>
            <line
              x1={mark.inner.x}
              y1={mark.inner.y}
              x2={mark.outer.x}
              y2={mark.outer.y}
              className="gauge-tick"
            />

            <text
              x={mark.label.x}
              y={mark.label.y}
              className="gauge-label"
            >
              {String(mark.degrees / 10).padStart(2, "0")}
            </text>
          </g>
        ))}

        <polygon
          points={arrow}
          className="gauge-pointer"
        />

        <text
          x={center}
          y="145"
          className="gauge-value"
        >
          {direction}°
        </text>

        <text
          x={center}
          y="170"
          className="gauge-speed"
        >
          {speed} kn
        </text>
      </svg>
    </div>
  );
}

export default WindGauge;
