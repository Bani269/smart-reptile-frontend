import { useState } from "react";
import api from "../services/api";

import {
  FaFan,
  FaLightbulb
} from "react-icons/fa";

import { GiWaterSplash } from "react-icons/gi";

function ControlPanel() {
  const [control, setControl] = useState({
    target_cage: 1,
    mode: "AUTO",
    fan: false,
    lamp: false,
    sprinkler: false
  });

  const handleSubmit = async () => {
    try {
      await api.post("/control", control);
      alert("Pengaturan berhasil disimpan");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan pengaturan");
    }
  };

  return (
    <div className="card shadow-sm mb-4 control-card">
      <div className="card-body">
        <div className="panel-heading mb-4">
          <h3 className="panel-title">Panel Kendali</h3>
          <p className="text-muted small mb-0">
            Atur mode dan perangkat utama untuk kandang terpilih.
          </p>
        </div>

        <div className="mb-3">
          <label className="form-label">Pilih Kandang</label>
          <select
            className="form-select"
            value={control.target_cage}
            onChange={(e) =>
              setControl({
                ...control,
                target_cage: Number(e.target.value)
              })
            }
          >
            <option value={1}>Kandang 1</option>
            <option value={2}>Kandang 2</option>
            <option value={3}>Kandang 3</option>
            <option value={4}>Kandang 4</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="form-label">Mode Operasi</label>
          <select
            className="form-select"
            value={control.mode}
            onChange={(e) =>
              setControl({
                ...control,
                mode: e.target.value
              })
            }
          >
            <option value="AUTO">Otomatis</option>
            <option value="MANUAL">Manual</option>
          </select>
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={control.fan}
            onChange={(e) =>
              setControl({
                ...control,
                fan: e.target.checked
              })
            }
          />
          <label className="form-check-label">
            <FaFan className="me-2" /> Kipas
          </label>
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={control.lamp}
            onChange={(e) =>
              setControl({
                ...control,
                lamp: e.target.checked
              })
            }
          />
          <label className="form-check-label">
            <FaLightbulb className="me-2" /> Lampu Pemanas
          </label>
        </div>

        <div className="form-check form-switch mb-4">
          <input
            className="form-check-input"
            type="checkbox"
            checked={control.sprinkler}
            onChange={(e) =>
              setControl({
                ...control,
                sprinkler: e.target.checked
              })
            }
          />
          <label className="form-check-label">
            <GiWaterSplash className="me-2" /> Pompa Air
          </label>
        </div>

        <button className="btn btn-primary w-100" onClick={handleSubmit}>
          Simpan Kendali
        </button>
      </div>
    </div>
  );
}

export default ControlPanel;
