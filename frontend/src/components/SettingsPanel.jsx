import { useEffect, useState } from "react";
import api from "../services/api";

function SettingsPanel() {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const response = await api.get("/settings");
    setSettings(response.data.data || {});
  };

  const saveSettings = async () => {
    try {
      await api.post("/settings", settings);
      alert("Settings berhasil disimpan");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan settings");
    }
  };

  const labels = {
    hum_max: "Batas Atas Kelembaban (%)",
    hum_min: "Batas Bawah Kelembaban (%)",
    temp_max: "Batas Atas Suhu (°C)",
    temp_min: "Batas Bawah Suhu (°C)",
    sampling_interval: "Interval Sampling (ms)"
  };

  const hasSettings = Object.keys(settings).length > 0;

  return (
    <div className="card shadow mb-4 settings-card">
      <div className="card-body">
        <div className="panel-heading mb-4">
          <h3 className="panel-title">Pengaturan Sistem</h3>
          <p className="text-muted small mb-0">
            Sesuaikan ambang batas dan interval pengambilan data.
          </p>
        </div>

        {!hasSettings ? (
          <div className="text-muted">Memuat pengaturan...</div>
        ) : (
          Object.keys(settings).map((key) => (
            <div className="mb-3" key={key}>
              <label className="form-label">{labels[key]}</label>
              <input
                type="number"
                className="form-control"
                value={settings[key]}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    [key]: Number(e.target.value)
                  })
                }
              />
            </div>
          ))
        )}

        <button className="btn btn-success w-100" onClick={saveSettings}>
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
}

export default SettingsPanel;
