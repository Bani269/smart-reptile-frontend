import {
  FaThermometerHalf,
  FaTint,
  FaFan,
  FaLightbulb,
  FaClock
} from "react-icons/fa";

import { GiWaterSplash } from "react-icons/gi";

function CageCard({ name, cage = {} }) {
  const formatTime = (timestamp) => {
    if (!timestamp || timestamp === 0) {
      return "-";
    }
    return new Date(timestamp).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const operationLabel = cage.mode === "AUTO" ? "Otomatis" : "Manual";

  return (
    <div className="col-xl-3 col-lg-6 col-md-6 mb-4">
      <div className="card cage-card h-100">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
            <div>
              <h4 className="cage-title mb-1">{name.replace("cage", "KANDANG ")}</h4>
              <p className="text-muted small mb-0">Pantau kondisi kandang secara ringkas.</p>
            </div>
            <span className={cage.mode === "AUTO" ? "badge bg-primary" : "badge bg-warning text-dark"}>
              {operationLabel}
            </span>
          </div>

          <div className="sensor-row">
            <span className="sensor-label">
              <FaThermometerHalf className="me-2 text-danger" /> Suhu
            </span>
            <span className="sensor-value">{cage.temperature ?? "-"}°C</span>
          </div>

          <div className="sensor-row">
            <span className="sensor-label">
              <FaTint className="me-2 text-primary" /> Kelembaban
            </span>
            <span className="sensor-value">{cage.humidity ?? "-"}%</span>
          </div>

          <div className="sensor-row">
            <span className="sensor-label">
              <FaFan className="me-2 text-info" /> Kipas
            </span>
            <span className={cage.fan ? "badge bg-success" : "badge bg-secondary"}>
              {cage.fan ? "AKTIF" : "NONAKTIF"}
            </span>
          </div>

          <div className="sensor-row">
            <span className="sensor-label">
              <FaLightbulb className="me-2 text-warning" /> Lampu Pemanas
            </span>
            <span className={cage.lamp ? "badge bg-success" : "badge bg-secondary"}>
              {cage.lamp ? "AKTIF" : "NONAKTIF"}
            </span>
          </div>

          <div className="sensor-row mb-0">
            <span className="sensor-label">
              <GiWaterSplash className="me-2 text-primary" /> Pompa Air
            </span>
            <span className={cage.sprinkler ? "badge bg-success" : "badge bg-secondary"}>
              {cage.sprinkler ? "AKTIF" : "NONAKTIF"}
            </span>
          </div>

          <div className="cage-footer mt-auto pt-3 border-top">
            <div className="d-flex justify-content-between align-items-center">
              <div className="text-muted small">
                <FaClock className="me-1" /> Update Terakhir
              </div>
              <div className="fw-semibold">{formatTime(cage.last_update)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CageCard;
