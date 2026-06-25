import {
  FaServer,
  FaWifi,
  FaMicrochip
} from "react-icons/fa";

const systemItems = [
  { key: "backend", label: "Backend", icon: FaServer },
  { key: "esp8266", label: "ESP8266", icon: FaWifi },
  { key: "arduino", label: "Arduino", icon: FaMicrochip }
];

function SystemCard({ system }) {
  const statusClass = (status) =>
    status ? "status-badge online" : "status-badge offline";

  const statusText = (status) => (status ? "Aktif" : "Tidak Aktif");

  return (
    <div className="card system-card shadow-sm">
      <div className="card-body">
        <div className="system-header">
          <h2>Status Sistem</h2>
          <p>Pantau koneksi dan perangkat utama secara real time.</p>
        </div>

        <div className="system-grid">
          {systemItems.map(({ key, label, icon: Icon }) => (
            <div className="system-item" key={key}>
              <div className="system-icon">
                <Icon />
              </div>
              <h5>{label}</h5>
              <span className={statusClass(system?.[key])}>
                {statusText(system?.[key])}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SystemCard;
