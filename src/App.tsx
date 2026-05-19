import "./styles/main.scss";

interface Stat {
  id: number;
  label: string;
  value: string;
  delta: string;
}

const stats: Stat[] = [
  { id: 1, label: "Revenue", value: "$48,250", delta: "+12% this month" },
  { id: 2, label: "Users", value: "3,842", delta: "+8% this month" },
  { id: 3, label: "Conversion", value: "4.6%", delta: "+0.3% this month" },
  { id: 4, label: "Churn", value: "1.2%", delta: "-0.1% this month" },
];

function StatCard({ label, value, delta }: Omit<Stat, "id">) {
  return (
    <div className="stat-card">
      <span className="stat-card__label">{label}</span>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__delta">{delta}</span>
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
