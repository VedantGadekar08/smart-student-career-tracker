import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatCard = ({ title, value, icon: Icon, color = 'var(--primary)', trend }) => {
  const bgColor = color + '18';
  const borderColor = color + '30';

  return (
    <div className="glass-card glass-card-hover stat-card">
      <div
        className="stat-card-icon"
        style={{
          background: bgColor,
          border: `1px solid ${borderColor}`,
          color: color,
        }}
      >
        {Icon && <Icon />}
      </div>
      <div className="stat-card-content">
        <p className="stat-card-title">{title}</p>
        <h3 className="stat-card-value">{value}</h3>
        {trend && (
          <div className={`stat-card-trend ${trend.direction}`}>
            {trend.direction === 'up' ? <FiTrendingUp /> : <FiTrendingDown />}
            <span>{trend.value}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
