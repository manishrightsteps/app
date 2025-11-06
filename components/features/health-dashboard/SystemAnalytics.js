import { motion } from 'motion/react';

const ProgressBar = ({ label, value, max, color = 'primary', delay = 0 }) => {
  const percentage = max ? Math.round((value / max) * 100) : 0;
  
  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-foreground font-medium">
          {value}{max ? `/${max}` : ''} {max ? `(${percentage}%)` : ''}
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <motion.div
          className={`h-2 rounded-full bg-${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: delay + 0.2 }}
        />
      </div>
    </motion.div>
  );
};

const SystemCard = ({ title, children, delay = 0 }) => (
  <motion.div
    className="bg-card border border-border rounded-xl p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
    {children}
  </motion.div>
);

export default function SystemAnalytics({ healthData }) {
  const memory = healthData.basic?.data?.memory || {};
  const cpu = healthData.basic?.data?.cpu || {};

  const cpuUserTime = cpu.usage?.user || 0;
  const cpuSystemTime = cpu.usage?.system || 0;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold text-foreground mb-6">Rightsteps System Analytics</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SystemCard title="Memory Usage" delay={0.1}>
          <div className="space-y-6">
            <ProgressBar
              label="Memory Used"
              value={memory.used || 0}
              max={memory.total || 0}
              color="primary"
              delay={0.2}
            />
            <ProgressBar
              label="External Memory"
              value={memory.external || 0}
              max={memory.total || 0}
              color="blue-500"
              delay={0.3}
            />
            <div className="pt-4 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-foreground">{memory.used || 0}</div>
                  <div className="text-xs text-muted-foreground">Used MB</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{memory.total || 0}</div>
                  <div className="text-xs text-muted-foreground">Total MB</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{memory.external || 0}</div>
                  <div className="text-xs text-muted-foreground">External MB</div>
                </div>
              </div>
            </div>
          </div>
        </SystemCard>

        <SystemCard title="CPU Performance" delay={0.2}>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">
                  {(cpuUserTime / 1000).toFixed(1)}s
                </div>
                <div className="text-sm text-muted-foreground">User Time</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">
                  {(cpuSystemTime / 1000).toFixed(1)}s
                </div>
                <div className="text-sm text-muted-foreground">System Time</div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total CPU Time</span>
                <span className="text-xl font-bold text-primary">
                  {((cpuUserTime + cpuSystemTime) / 1000).toFixed(1)}s
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CPU Load</span>
                <span className="text-foreground">Normal</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <motion.div
                  className="h-2 rounded-full bg-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: '35%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
          </div>
        </SystemCard>
      </div>

      <SystemCard title="Performance Metrics" delay={0.3}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <motion.div
              className="text-3xl font-bold text-primary mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {healthData.basic?.data?.uptime ? `${((healthData.basic.data.uptime / 86400) * 100).toFixed(1)}%` : 'N/A'}
            </motion.div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
          <div className="text-center">
            <motion.div
              className="text-3xl font-bold text-blue-500 mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {healthData.database?.data?.postgresql ? 
                `${Math.round((healthData.database.data.postgresql.writeLatency + healthData.database.data.postgresql.readLatency) / 2)}ms` : 
                'N/A'
              }
            </motion.div>
            <div className="text-sm text-muted-foreground">DB Response</div>
          </div>
          <div className="text-center">
            <motion.div
              className="text-3xl font-bold text-green-500 mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {healthData.basic?.data?.environment === 'development' ? 'DEV' : 
               healthData.basic?.data?.environment === 'production' ? 'PROD' : 
               healthData.basic?.data?.environment?.toUpperCase() || 'N/A'}
            </motion.div>
            <div className="text-sm text-muted-foreground">Environment</div>
          </div>
          <div className="text-center">
            <motion.div
              className="text-3xl font-bold text-orange-500 mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              {healthData.database?.data?.errors?.length || 0}
            </motion.div>
            <div className="text-sm text-muted-foreground">DB Errors</div>
          </div>
        </div>
      </SystemCard>
    </div>
  );
}