import { motion } from 'motion/react';

const StatusBadge = ({ status, label }) => {
  const getStatusStyle = (status) => {
    switch (status) {
      case 'healthy':
      case 'ready':
      case 'alive':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'warning':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'error':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusStyle(status)}`}>
      {label}
    </div>
  );
};

const MetricCard = ({ title, value, change, trend, icon, delay }) => (
  <motion.div
    className="bg-card border border-border rounded-xl p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-primary/10 rounded-lg">
        {icon}
      </div>
      {trend && (
        <div className={`text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? '↗' : '↘'} {change}
        </div>
      )}
    </div>
    <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
    <p className="text-2xl font-bold text-foreground">{value}</p>
  </motion.div>
);

export default function HealthOverview({ healthData }) {
  const formatUptime = (uptime) => {
    if (!uptime) return '0s';
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m`;
    return `${Math.floor(uptime)}s`;
  };

  const getOverallStatus = () => {
    const statuses = [
      healthData.basic?.data?.status,
      healthData.ready?.data?.status,
      healthData.live?.data?.status
    ].filter(Boolean);
    
    if (statuses.some(s => s === 'error')) return 'error';
    if (statuses.some(s => s === 'warning')) return 'warning';
    if (statuses.every(s => s === 'healthy' || s === 'ready' || s === 'alive')) return 'healthy';
    return 'unknown';
  };

  const overallStatus = getOverallStatus();
  const uptime = healthData.basic?.data?.uptime;
  const memoryUsed = healthData.basic?.data?.memory?.used || 0;
  const memoryTotal = healthData.basic?.data?.memory?.total || 0;
  const memoryPercent = memoryTotal ? Math.round((memoryUsed / memoryTotal) * 100) : 0;

  return (
    <div className="space-y-6">
      <motion.div
        className="bg-card border border-border rounded-xl p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">System Overview</h2>
            <p className="text-muted-foreground">Current system health and performance status</p>
          </div>
          <StatusBadge 
            status={overallStatus} 
            label={overallStatus === 'healthy' ? 'All Systems Operational' : 'Issues Detected'}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="text-center p-3 sm:p-4 bg-muted/30 rounded-lg">
            <div className="text-xs sm:text-sm text-muted-foreground mb-1">Uptime</div>
            <div className="text-lg sm:text-xl font-bold text-foreground">{formatUptime(uptime)}</div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-muted/30 rounded-lg">
            <div className="text-xs sm:text-sm text-muted-foreground mb-1">Memory Usage</div>
            <div className="text-lg sm:text-xl font-bold text-foreground">{memoryPercent}%</div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-muted/30 rounded-lg">
            <div className="text-xs sm:text-sm text-muted-foreground mb-1">Environment</div>
            <div className="text-lg sm:text-xl font-bold text-foreground capitalize">
              {healthData.basic?.data?.environment || 'Unknown'}
            </div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-muted/30 rounded-lg">
            <div className="text-xs sm:text-sm text-muted-foreground mb-1">Version</div>
            <div className="text-lg sm:text-xl font-bold text-foreground">
              {healthData.basic?.data?.version || 'N/A'}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <MetricCard
          title="Database Response"
          value={`${Math.round((
            (healthData.database?.data?.postgresql?.writeLatency || 0) +
            (healthData.database?.data?.postgresql?.readLatency || 0) +
            (healthData.database?.data?.mongodb?.latency || 0) +
            (healthData.database?.data?.redis?.latency || 0)
          ) / 4) || 0}ms`}
          icon={<div className="w-4 h-4 bg-primary rounded-full"></div>}
          delay={0.1}
        />
        <MetricCard
          title="Services Online"
          value={`${[
            healthData.basic?.data?.status === 'healthy',
            healthData.ready?.data?.status === 'ready',
            healthData.live?.data?.status === 'alive',
            healthData.database?.data?.postgresql?.write && healthData.database?.data?.postgresql?.read,
            healthData.database?.data?.mongodb?.connected,
            healthData.database?.data?.redis?.connected
          ].filter(Boolean).length}/6`}
          icon={<div className="w-4 h-4 bg-green-500 rounded-full"></div>}
          delay={0.2}
        />
        <MetricCard
          title="Memory Usage"
          value={`${memoryUsed}/${memoryTotal}MB`}
          icon={<div className="w-4 h-4 bg-blue-500 rounded-full"></div>}
          delay={0.3}
        />
      </div>
    </div>
  );
}