const toneMap = {
  green: "badge-green",
  yellow: "badge-yellow",
  blue: "badge-blue",
  red: "badge-red",
  gray: "badge-gray",
};

const Badge = ({ children, tone = "gray" }) => (
  <span className={`admin-badge ${toneMap[tone] || toneMap.gray}`}>{children}</span>
);

export default Badge;
