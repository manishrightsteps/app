import { motion } from 'motion/react';

export default function DatabaseStatus({ healthData }) {
  const dbData = healthData.database?.data;
  const dbMessage = healthData.database?.message || 'Database status unknown';
  
  const getDatabaseStatus = () => {
    if (!dbData) return 'unknown';
    
    const hasErrors = dbData.errors && dbData.errors.length > 0;
    if (hasErrors) return 'error';
    
    const postgresHealthy = dbData.postgresql?.write && dbData.postgresql?.read;
    const mongoHealthy = dbData.mongodb?.connected;
    const redisHealthy = dbData.redis?.connected;
    
    if (postgresHealthy && mongoHealthy && redisHealthy) return 'healthy';
    if (!postgresHealthy || !mongoHealthy || !redisHealthy) return 'warning';
    
    return 'unknown';
  };

  const dbStatus = getDatabaseStatus();

  const getStatusConfig = (status) => {
    switch (status) {
      case 'healthy':
        return {
          color: 'text-green-600',
          bg: 'bg-green-500/10',
          border: 'border-green-500/20',
          icon: '✓'
        };
      case 'warning':
        return {
          color: 'text-yellow-600',
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/20',
          icon: '⚠'
        };
      case 'error':
        return {
          color: 'text-red-600',
          bg: 'bg-red-500/10',
          border: 'border-red-500/20',
          icon: '✗'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/30',
          border: 'border-border',
          icon: '?'
        };
    }
  };

  const config = getStatusConfig(dbStatus);

  return (
    <motion.div
      className="bg-card border border-border rounded-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Database Health</h3>
        <motion.div
          className={`w-3 h-3 rounded-full ${dbStatus === 'healthy' ? 'bg-green-500' : 'bg-muted-foreground'}`}
          animate={dbStatus === 'healthy' ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <motion.div
        className={`p-4 rounded-lg border ${config.bg} ${config.border} mb-6`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center space-x-3">
          <span className={`text-xl ${config.color}`}>{config.icon}</span>
          <div>
            <div className={`font-medium capitalize ${config.color}`}>{dbStatus}</div>
            <div className="text-sm text-muted-foreground">{dbMessage}</div>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-muted-foreground">PostgreSQL</span>
          <span className={`text-foreground font-medium ${dbData?.postgresql?.write && dbData?.postgresql?.read ? 'text-green-600' : 'text-red-600'}`}>
            {dbData?.postgresql?.write && dbData?.postgresql?.read ? 'Connected' : 'Disconnected'}
          </span>
        </motion.div>

        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-muted-foreground">MongoDB</span>
          <span className={`text-foreground font-medium ${dbData?.mongodb?.connected ? 'text-green-600' : 'text-red-600'}`}>
            {dbData?.mongodb?.connected ? 'Connected' : 'Disconnected'}
          </span>
        </motion.div>

        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-muted-foreground">Redis</span>
          <span className={`text-foreground font-medium ${dbData?.redis?.connected ? 'text-green-600' : 'text-red-600'}`}>
            {dbData?.redis?.connected ? 'Connected' : 'Disconnected'}
          </span>
        </motion.div>

        <div className="pt-4 border-t border-border space-y-3">
          <motion.div
            className="flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-muted-foreground">PostgreSQL Latency</span>
            <span className="text-foreground font-medium">
              {dbData?.postgresql ? `W:${dbData.postgresql.writeLatency}ms R:${dbData.postgresql.readLatency}ms` : 'N/A'}
            </span>
          </motion.div>
          <motion.div
            className="flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span className="text-muted-foreground">MongoDB Latency</span>
            <span className="text-foreground font-medium">
              {dbData?.mongodb?.latency ? `${dbData.mongodb.latency}ms` : 'N/A'}
            </span>
          </motion.div>
          <motion.div
            className="flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="text-muted-foreground">Redis Latency</span>
            <span className="text-foreground font-medium">
              {dbData?.redis?.latency ? `${dbData.redis.latency}ms` : 'N/A'}
            </span>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="mt-6 p-3 bg-muted/30 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-center text-xs text-muted-foreground">
          <motion.div
            className="w-1 h-1 bg-primary rounded-full mr-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Database metrics updated every 15 seconds
        </div>
      </motion.div>
    </motion.div>
  );
}