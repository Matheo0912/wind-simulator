import WindGauge from "./WindGauge";
import WindSidebar from "./WindSidebar";
import dummyWindData from "../data/dummyWindData";

function WindDashboard() {
  return (
    <main className="dashboard">
      <header>
        <h1>WIND MONITORING</h1>
        <p>Live wind measurements</p>
      </header>

      <section className="dashboard-content">
        <div className="gauges">
          <WindGauge
            title="Runway 05"
            direction={dummyWindData.runway05.direction}
            speed={dummyWindData.runway05.speed}
          />

          <WindGauge
            title="Runway 23"
            direction={dummyWindData.runway23.direction}
            speed={dummyWindData.runway23.speed}
          />
        </div>

        <aside className="sidebars">
          <WindSidebar
            title="Runway 05"
            data={dummyWindData.runway05}
          />

          <WindSidebar
            title="Runway 23"
            data={dummyWindData.runway23}
          />
        </aside>
      </section>
    </main>
  );
}

export default WindDashboard;