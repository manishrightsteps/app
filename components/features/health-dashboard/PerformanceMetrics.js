import { motion } from 'motion/react';

const MetricCard = ({ title, value, unit, description, color = 'primary', delay = 0 }) => (
  <motion.div
    className="bg-card border border-border rounded-xl p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <div className="flex items-center justify-between mb-4">
      <h4 className="font-medium text-foreground">{title}</h4>
      <div className={`text-2xl font-bold text-${color}`}>
        {value}{unit}
      </div>
    </div>
    <p className="text-sm text-muted-foreground">{description}</p>
  </motion.div>
);

export default function PerformanceMetrics({ healthData }) {
  const calculateAvgLatency = () => {
    const latencies = [
      healthData.database?.data?.postgresql?.writeLatency,
      healthData.database?.data?.postgresql?.readLatency,
      healthData.database?.data?.mongodb?.latency,
      healthData.database?.data?.redis?.latency
    ].filter(Boolean);
    
    return latencies.length > 0 ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : 0;
  };

  const getConnectionCount = () => {
    return [
      healthData.database?.data?.postgresql?.write && healthData.database?.data?.postgresql?.read,
      healthData.database?.data?.mongodb?.connected,
      healthData.database?.data?.redis?.connected
    ].filter(Boolean).length;
  };

  const getErrorCount = () => {
    return healthData.database?.data?.errors?.length || 0;
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Performance Metrics</h2>
        <motion.div
          className="text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Real-time data
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Average Latency"
          value={calculateAvgLatency()}
          unit="ms"
          description="Average response time across all databases"
          color="primary"
          delay={0.1}
        />
        <MetricCard
          title="Active Connections"
          value={getConnectionCount()}
          unit="/3"
          description="Number of active database connections"
          color="blue-500"
          delay={0.2}
        />
        <MetricCard
          title="System Uptime"
          value={healthData.basic?.data?.uptime ? Math.floor(healthData.basic.data.uptime / 3600) : 0}
          unit="h"
          description="Hours since last system restart"
          color="green-500"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          className="bg-card border border-border rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Database Latency</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">PostgreSQL Write</span>
              <span className="text-foreground font-medium">
                {healthData.database?.data?.postgresql?.writeLatency || 0}ms
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="h-2 rounded-full bg-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((healthData.database?.data?.postgresql?.writeLatency || 0) / 200 * 100, 100)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">PostgreSQL Read</span>
              <span className="text-foreground font-medium">
                {healthData.database?.data?.postgresql?.readLatency || 0}ms
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="h-2 rounded-full bg-green-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((healthData.database?.data?.postgresql?.readLatency || 0) / 200 * 100, 100)}%` }}
                transition={{ duration: 1, delay: 0.6 }}
              />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">MongoDB</span>
              <span className="text-foreground font-medium">
                {healthData.database?.data?.mongodb?.latency || 0}ms
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="h-2 rounded-full bg-orange-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((healthData.database?.data?.mongodb?.latency || 0) / 200 * 100, 100)}%` }}
                transition={{ duration: 1, delay: 0.7 }}
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Redis</span>
              <span className="text-foreground font-medium">
                {healthData.database?.data?.redis?.latency || 0}ms
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="h-2 rounded-full bg-red-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((healthData.database?.data?.redis?.latency || 0) / 200 * 100, 100)}%` }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-card border border-border rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <div className="flex items-center justify-between">
                <span className="text-green-600 font-medium">System Health</span>
                <span className="text-green-600 capitalize">
                  {healthData.basic?.data?.status || 'Unknown'}
                </span>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg ${healthData.ready?.data?.status === 'ready' ? 'bg-green-500/10 border-green-500/20' : 'bg-yellow-500/10 border-yellow-500/20'}`}>
              <div className="flex items-center justify-between">
                <span className={`font-medium ${healthData.ready?.data?.status === 'ready' ? 'text-green-600' : 'text-yellow-600'}`}>
                  Readiness
                </span>
                <span className={`capitalize ${healthData.ready?.data?.status === 'ready' ? 'text-green-600' : 'text-yellow-600'}`}>
                  {healthData.ready?.data?.status || 'Unknown'}
                </span>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg ${healthData.live?.data?.status === 'alive' ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
              <div className="flex items-center justify-between">
                <span className={`font-medium ${healthData.live?.data?.status === 'alive' ? 'text-green-600' : 'text-red-600'}`}>
                  Liveness
                </span>
                <span className={`capitalize ${healthData.live?.data?.status === 'alive' ? 'text-green-600' : 'text-red-600'}`}>
                  {healthData.live?.data?.status || 'Unknown'}
                </span>
              </div>
            </div>

            {getErrorCount() > 0 && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-medium">Database Errors</span>
                  <span className="text-red-600">{getErrorCount()}</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}