import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import dynamic from 'next/dynamic';
import { healthService } from '@/services/apiService.js';

const Chart = dynamic(() => import('react-apexcharts'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[300px]">
      <div className="w-6 h-6 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
    </div>
  )
});

export default function HealthCharts({ healthData: _healthData }) {
  const [historicalData, setHistoricalData] = useState(null);
  const [lastSystemStatsUpdate, setLastSystemStatsUpdate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const fetchHistoricalData = async () => {
      try {
        setLoading(true);
        const data = await healthService.systemHealthStatus(1, 20);
        setHistoricalData(data);
        setLastSystemStatsUpdate(new Date());
      } catch {
        // Silently handle API errors - component will show loading state
      } finally {
        setLoading(false);
      }
    };

    fetchHistoricalData();
    
    const interval = setInterval(() => {
      fetchHistoricalData();
    }, 600000);

    return () => clearInterval(interval);
  }, [isMounted]);

  if (!isMounted || loading || !historicalData) {
    return (
      <motion.div
        className="bg-card border border-border rounded-xl p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-center">
          <motion.div
            className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="ml-3 text-muted-foreground">Loading historical data...</span>
        </div>
      </motion.div>
    );
  }

  const records = historicalData.data?.records || [];
  
  const memoryChartData = {
    series: [
      {
        name: 'Memory Used',
        data: records.map(record => record.memory.used).reverse()
      },
      {
        name: 'Memory Total',
        data: records.map(record => record.memory.total).reverse()
      },
      {
        name: 'External Memory',
        data: records.map(record => record.memory.external).reverse()
      }
    ],
    options: {
      chart: {
        type: 'line',
        height: 300,
        background: 'transparent',
        toolbar: {
          show: false
        }
      },
      theme: {
        mode: 'dark'
      },
      colors: ['#22c55e', '#3b82f6', '#f59e0b'],
      stroke: {
        curve: 'smooth',
        width: 2
      },
      grid: {
        borderColor: '#374151',
        strokeDashArray: 4
      },
      xaxis: {
        categories: records.map(record => 
          new Date(record.timestamp).toLocaleTimeString()
        ).reverse(),
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      yaxis: {
        title: {
          text: 'Memory (MB)',
          style: {
            color: '#9ca3af'
          }
        },
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      legend: {
        labels: {
          colors: '#9ca3af'
        }
      },
      tooltip: {
        theme: 'dark'
      }
    }
  };

  const latencyChartData = {
    series: [
      {
        name: 'PostgreSQL Write',
        data: records.map(record => record.databases.postgresql.writeLatency).reverse()
      },
      {
        name: 'PostgreSQL Read',
        data: records.map(record => record.databases.postgresql.readLatency).reverse()
      },
      {
        name: 'MongoDB',
        data: records.map(record => record.databases.mongodb.latency).reverse()
      },
      {
        name: 'Redis',
        data: records.map(record => record.databases.redis.latency).reverse()
      }
    ],
    options: {
      chart: {
        type: 'area',
        height: 300,
        background: 'transparent',
        toolbar: {
          show: false
        }
      },
      theme: {
        mode: 'dark'
      },
      colors: ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444'],
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 0.4,
          opacityTo: 0.1,
          stops: [0, 90, 100]
        }
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      grid: {
        borderColor: '#374151',
        strokeDashArray: 4
      },
      xaxis: {
        categories: records.map(record => 
          new Date(record.timestamp).toLocaleTimeString()
        ).reverse(),
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      yaxis: {
        title: {
          text: 'Latency (ms)',
          style: {
            color: '#9ca3af'
          }
        },
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      legend: {
        labels: {
          colors: '#9ca3af'
        }
      },
      tooltip: {
        theme: 'dark'
      }
    }
  };

  const responseTimeChartData = {
    series: [
      {
        name: 'Response Time',
        data: records.map(record => record.responseTime).reverse()
      }
    ],
    options: {
      chart: {
        type: 'bar',
        height: 300,
        background: 'transparent',
        toolbar: {
          show: false
        }
      },
      theme: {
        mode: 'dark'
      },
      colors: ['#8b5cf6'],
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: false,
        }
      },
      grid: {
        borderColor: '#374151',
        strokeDashArray: 4
      },
      xaxis: {
        categories: records.map(record => 
          new Date(record.timestamp).toLocaleTimeString()
        ).reverse(),
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      yaxis: {
        title: {
          text: 'Response Time (ms)',
          style: {
            color: '#9ca3af'
          }
        },
        labels: {
          style: {
            colors: '#9ca3af'
          }
        }
      },
      tooltip: {
        theme: 'dark'
      }
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Historical Analytics</h2>
        <div className="flex items-center space-x-4">
          {lastSystemStatsUpdate && (
            <motion.div
              className="flex items-center space-x-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-green-600">
                Updated {lastSystemStatsUpdate.toLocaleTimeString()}
              </span>
            </motion.div>
          )}
          <motion.div
            className="text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Last {records.length} records
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <motion.div
          className="bg-card border border-border rounded-xl p-4 sm:p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">Memory Usage Trends</h3>
          <div className="w-full overflow-hidden">
            <Chart
              options={{
                ...memoryChartData.options,
                chart: {
                  ...memoryChartData.options.chart,
                  height: 250
                }
              }}
              series={memoryChartData.series}
              type="line"
              height={250}
            />
          </div>
        </motion.div>

        <motion.div
          className="bg-card border border-border rounded-xl p-4 sm:p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">Database Latency</h3>
          <div className="w-full overflow-hidden">
            <Chart
              options={{
                ...latencyChartData.options,
                chart: {
                  ...latencyChartData.options.chart,
                  height: 250
                }
              }}
              series={latencyChartData.series}
              type="area"
              height={250}
            />
          </div>
        </motion.div>

        <motion.div
          className="bg-card border border-border rounded-xl p-4 sm:p-6 lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">API Response Time</h3>
          <div className="w-full overflow-hidden">
            <Chart
              options={{
                ...responseTimeChartData.options,
                chart: {
                  ...responseTimeChartData.options.chart,
                  height: 250
                }
              }}
              series={responseTimeChartData.series}
              type="bar"
              height={250}
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="bg-card border border-border rounded-xl p-4 sm:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">System Information</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {records.length > 0 && records[0].nodeInfo && (
            <>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Node Version</div>
                <div className="text-lg font-bold text-foreground">
                  {records[0].nodeInfo.nodeVersion}
                </div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Platform</div>
                <div className="text-lg font-bold text-foreground capitalize">
                  {records[0].nodeInfo.platform}
                </div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Architecture</div>
                <div className="text-lg font-bold text-foreground">
                  {records[0].nodeInfo.arch}
                </div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Process ID</div>
                <div className="text-lg font-bold text-foreground">
                  {records[0].nodeInfo.pid}
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}