const StatCard = ({ icon, label, value, accent = "#ffb60a", trend }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={{ background: `${accent}22`, color: accent }}>
        {icon}
      </div>
      <div className="stat-card-body">
        <span className="stat-card-label">{label}</span>
        <h3 className="stat-card-value">{value}</h3>
        {trend && <span className="stat-card-trend">{trend}</span>}
      </div>
    </div>
  );
};

export default StatCard;
