import { useEffect, useState } from "react";

import { ref, onValue } from "firebase/database";
import { db } from "./firebase";

import "./App.css";

import CageCard from "./components/CageCard";
import SystemCard from "./components/SystemCard";
import ControlPanel from "./components/ControlPanel";
import SettingsPanel from "./components/SettingsPanel";
import CageChart from "./components/CageChart";

function App() {

  const [cages, setCages] = useState({});
  const [system, setSystem] = useState({});
  const [history, setHistory] = useState({});
  const [selectedCage, setSelectedCage] = useState("cage1");

  useEffect(() => {

    const cagesRef =
      ref(db, "cages");

    const systemRef =
      ref(db, "system");

    const historyRef =
      ref(db, "history");

    const unsubscribeCages =
      onValue(
        cagesRef,
        (snapshot) => {

          if (
            snapshot.exists()
          ) {

            setCages(
              snapshot.val()
            );

          }

        }
      );

    const unsubscribeSystem =
      onValue(
        systemRef,
        (snapshot) => {

          if (
            snapshot.exists()
          ) {

            setSystem(
              snapshot.val()
            );

          }

        }
      );

    const unsubscribeHistory =
      onValue(
        historyRef,
        (snapshot) => {

          if (
            snapshot.exists()
          ) {

            setHistory(
              snapshot.val()
            );

          }

        }
      );

    return () => {

      unsubscribeCages();

      unsubscribeSystem();

      unsubscribeHistory();

    };

  }, []);

  const cageCount =
    Object.keys(cages).length;

  const systemHealthy =
    system.esp8266 &&
    system.arduino;

  const systemStatusLabel =
    systemHealthy
      ? "Operasional"
      : "Perhatian";

  const systemStatusClass =
    systemHealthy
      ? "text-success"
      : "text-danger";

  return (

    <div className="container-fluid dashboard-container">

      {/* =============================================== */}
      {/* HEADER */}
      {/* =============================================== */}

      <div className="dashboard-header">

        <h1>
          Sistem Monitoring dan Kontrol
          Kandang Reptil
        </h1>

        <p>
          Taman Margasatwa dan Budaya Kinantan
        </p>

      </div>

      {/* =============================================== */}
      {/* STATUS SISTEM */}
      {/* =============================================== */}

      <section className="dashboard-section">

        <SystemCard
          system={system}
        />

      </section>

      {/* =============================================== */}
      {/* RINGKASAN */}
      {/* =============================================== */}

      <section className="dashboard-section">

        <div className="row g-4">

          <div className="col-lg-6">

            <div className="card summary-card accent-blue">

              <div className="card-body">

                <div className="summary-title">
                  Total Kandang
                </div>

                <div className="summary-value">
                  {cageCount}
                </div>

                <div className="summary-note">
                  Unit Aktif
                </div>

              </div>

            </div>

          </div>

          <div className="col-lg-6">

            <div className="card summary-card accent-cyan">

              <div className="card-body">

                <div className="summary-title">
                  Status Sistem
                </div>

                <div
                  className={
                    `summary-value ${systemStatusClass}`
                  }
                >
                  {systemStatusLabel}
                </div>

                <div className="summary-note">
                  Kondisi Perangkat
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =============================================== */}
      {/* MONITORING */}
      {/* =============================================== */}

      <section className="dashboard-section">

        <div className="section-heading">

          Monitoring Kandang

        </div>

        <div className="row g-4">

          {
            Object.entries(cages).map(
              ([key, cage]) => (

                <CageCard
                  key={key}
                  name={key}
                  cage={cage}
                />

              )
            )
          }

        </div>

      </section>

      {/* =============================================== */}
      {/* GRAFIK */}
      {/* =============================================== */}

      <section className="dashboard-section">

        <div className="card border-0">

          <div className="card-body">

            <div className="section-heading">

              Grafik Historis

            </div>

            <div className="history-tabs">

              {
                [1, 2, 3, 4].map(
                  (item) => (

                    <button
                      key={item}
                      className={
                        selectedCage === `cage${item}`
                          ? "btn btn-primary"
                          : "btn btn-outline-primary"
                      }
                      onClick={() =>
                        setSelectedCage(
                          `cage${item}`
                        )
                      }
                    >

                      Kandang {item}

                    </button>

                  )
                )
              }

            </div>

            <CageChart
              title={
                `Grafik Suhu dan Kelembaban Kandang ${
                  selectedCage.replace(
                    "cage",
                    ""
                  )
                }`
              }
              history={
                history[
                  selectedCage
                ] || {}
              }
            />

          </div>

        </div>

      </section>

      {/* =============================================== */}
      {/* PANEL */}
      {/* =============================================== */}

      <section className="dashboard-section">

        <div className="row g-4">

          <div className="col-lg-5">

            <ControlPanel />

          </div>

          <div className="col-lg-7">

            <SettingsPanel />

          </div>

        </div>

      </section>

    </div>

  );

}

export default App;