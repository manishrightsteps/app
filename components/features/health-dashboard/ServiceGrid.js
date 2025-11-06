import { motion } from 'motion/react';

const ServiceStatus = ({ name, status, description, delay = 0 }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'healthy':
      case 'ready':
      case 'alive':
        return {
          color: 'text-green-600',
          bg: 'bg-green-500/10',
          border: 'border-green-500/20',
          icon: '●'
        };
      case 'warning':
        return {
          color: 'text-yellow-600',
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/20',
          icon: '▲'
        };
      case 'error':
        return {
          color: 'text-red-600',
          bg: 'bg-red-500/10',
          border: 'border-red-500/20',
          icon: '●'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted/30',
          border: 'border-border',
          icon: '○'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <motion.div
      className={`p-4 rounded-lg border ${config.bg} ${config.border}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-medium text-foreground">{name}</h4>
        <motion.span
          className={`text-lg ${config.color}`}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {config.icon}
        </motion.span>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="mt-2">
        <span className={`text-xs font-medium capitalize ${config.color}`}>
          {status || 'Unknown'}
        </span>
      </div>
    </motion.div>
  );
};

export default function ServiceGrid({ healthData }) {
  const getDatabaseStatus = () => {
    const dbData = healthData.database?.data;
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

  const services = [
    {
      name: 'API Server',
      status: healthData.basic?.data?.status,
      description: 'Main application server'
    },
    {
      name: 'Database',
      status: getDatabaseStatus(),
      description: 'Primary database connection'
    },
    {
      name: 'Readiness',
      status: healthData.ready?.data?.status,
      description: 'Service ready to accept requests'
    },
    {
      name: 'Liveness',
      status: healthData.live?.data?.status,
      description: 'Service is running and responsive'
    },
    {
      name: 'Redis Cache',
      status: healthData.database?.data?.redis?.connected ? 'healthy' : 'warning',
      description: 'Redis cache layer'
    }
  ];

  return (
    <motion.div
      className="bg-card border border-border rounded-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Service Status</h3>
        <motion.div
          className="flex items-center space-x-2 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span>Live monitoring</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {services.map((service, index) => (
          <ServiceStatus
            key={service.name}
            name={service.name}
            status={service.status}
            description={service.description}
            delay={index * 0.1}
          />
        ))}
      </div>

      <motion.div
        className="mt-6 pt-4 border-t border-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last checked</span>
          <span className="text-foreground font-medium">
            {new Date().toLocaleTimeString()}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}