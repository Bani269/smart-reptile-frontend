import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function CageChart({ title, history }) {
  const entries =
    Object.entries(history || {})
      .filter(([key]) => key !== "init")
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .slice(-20);

  const labels = entries.map(([timestamp]) => {
    const date = new Date(Number(timestamp));
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    });
  });

  const temperature = entries.map(([, value]) => value.temperature);
  const humidity = entries.map(([, value]) => value.humidity);

  const data = {
    labels,
    datasets: [
      {
        label: "Suhu (°C)",
        data: temperature,
        yAxisID: "temperature",
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.1)",
        fill: true,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#ef4444",
        tension: 0.3
      },
      {
        label: "Kelembaban (%)",
        data: humidity,
        yAxisID: "humidity",
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.1)",
        fill: true,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#2563eb",
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#475569",
          font: { size: 12, weight: "600" },
          padding: 16,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.9)",
        titleColor: "#ffffff",
        bodyColor: "#e2e8f0",
        padding: 12,
        borderRadius: 6,
        titleFont: { size: 12, weight: "700" },
        bodyFont: { size: 11, weight: "600" }
      },
      filler: {
        propagate: true
      }
    },
    scales: {
      x: {
        ticks: {
          color: "#64748b",
          font: { size: 11 }
        },
        grid: {
          color: "rgba(148,163,184,0.1)",
          drawBorder: false
        }
      },
      temperature: {
        type: "linear",
        position: "left",
        ticks: {
          color: "#ef4444",
          font: { size: 11 }
        },
        title: {
          display: true,
          text: "Suhu (°C)",
          color: "#ef4444",
          font: { size: 11, weight: "700" }
        },
        grid: {
          color: "rgba(239,68,68,0.1)",
          drawBorder: false
        }
      },
      humidity: {
        type: "linear",
        position: "right",
        ticks: {
          color: "#2563eb",
          font: { size: 11 }
        },
        title: {
          display: true,
          text: "Kelembaban (%)",
          color: "#2563eb",
          font: { size: 11, weight: "700" }
        },
        grid: {
          drawOnChartArea: false,
          drawBorder: false
        }
      }
    }
  };

  const hasData = labels.length > 0;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h4>{title}</h4>
      </div>
      {hasData ? (
        <div className="chart-wrapper">
          <Line data={data} options={options} />
        </div>
      ) : (
        <div className="empty-chart">
          <p className="mb-0">Belum ada data historis untuk kandang ini.</p>
        </div>
      )}
    </div>
  );
}

export default CageChart;
