function WindSidebar({ data, title }) {
  return (
    <div className="sidebar-panel">
      <h2>{title}</h2>

      <div className="reading">
        <span>Wind direction</span>
        <strong>{data.direction}°</strong>
        <small>
          Min: {data.minDirection}° | Max: {data.maxDirection}°
        </small>
      </div>

      <div className="reading">
        <span>Wind speed</span>
        <strong>{data.speed} kn</strong>
        <small>
          Min: {data.minSpeed} kn | Max: {data.maxSpeed} kn
        </small>
      </div>
    </div>
  );
}

export default WindSidebar;