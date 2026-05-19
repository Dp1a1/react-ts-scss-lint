import "./styles/main.scss";
import { MiniChart } from "./components/MiniChart";

interface Stat {
  id: number;
  label: string;
  value: string;
  delta: string;
  chartData: { label: string; value: number }[];
}

const stats: Stat[] = [
  {
    id: 1, label: "Revenue", value: "$48,250", delta: "+12% this month",
    chartData: [
      { label: "Jan", value: 32000 }, { label: "Feb", value: 38000 },
      { label: "Mar", value: 41000 }, { label: "Apr", value: 48250 },
    ],
  },
  {
    id: 2, label: "Users", value: "3,842", delta: "+8% this month",
    chartData: [
      { label: "Jan", value: 2800 }, { label: "Feb", value: 3100 },
      { label: "Mar", value: 3500 }, { label: "Apr", value: 3842 },
    ],
  },
  {
    id: 3, label: "Conversion", value: "4.6%", delta: "+0.3% this month",
    chartData: [
      { label: "Jan", value: 3.8 }, { label: "Feb", value: 4.1 },
      { label: "Mar", value: 4.3 }, { label: "Apr", value: 4.6 },
    ],
  },
  {
    id: 4, label: "Churn", value: "1.2%", delta: "-0.1% this month",
    chartData: [
      { label: "Jan", value: 1.8 }, { label: "Feb", value: 1.6 },
      { label: "Mar", value: 1.4 }, { label: "Apr", value: 1.2 },
    ],
  },
];

function StatCard({ label, value, delta, chartData }: Omit<Stat, "id">) {
  return (
    <div className="stat-card">
      <span className="stat-card__label">{label}</span>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__delta">{delta}</span>
      <MiniChart data={chartData} />
    </div>
  );
}

export default function App() {
  return (
    <div className="dashboard">
      <h1 className="dashboard__heading">Dashboard</h1>
      <div className="dashboard__cards">
        {stats.map(({ id, ...rest }) => (
          <StatCard key={id} {...rest} />
        ))}
      </div>
    </div>
  );
}
