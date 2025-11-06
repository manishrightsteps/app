'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { healthService, serverService } from '@/services/apiService.js';
import HealthOverview from '@/components/features/health-dashboard/HealthOverview.js';
import SystemAnalytics from '@/components/features/health-dashboard/SystemAnalytics.js';
import DatabaseStatus from '@/components/features/health-dashboard/DatabaseStatus.js';
import PerformanceMetrics from '@/components/features/health-dashboard/PerformanceMetrics.js';
import ServiceGrid from '@/components/features/health-dashboard/ServiceGrid.js';
import HealthCharts from '@/components/features/health-dashboard/HealthCharts.js';

export default function HealthDashboard() {
  const [healthData, setHealthData] = useState({
    basic: null,
    detailed: null,
    database: null,
    system: null,
    ready: null,
    live: null,
    server: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllHealthData = async () => {
      try {
        setLoading(true);
        const [basic, detailed, database, system, ready, live, server] = await Promise.allSettled([
          healthService.basicHealthCheck(),
          healthService.detailedHealthCheck(),
          healthService.databaseHealthCheck(),
          healthService.systemStats(),
          healthService.readinessProbe(),
          healthService.livenessProbe(),
          serverService.getServerInfo()
        ]);

        setHealthData({
          basic: basic.status === 'fulfilled' ? basic.value : null,
          detailed: detailed.status === 'fulfilled' ? detailed.value : null,
          database: database.status === 'fulfilled' ? database.value : null,
          system: system.status === 'fulfilled' ? system.value : null,
          ready: ready.status === 'fulfilled' ? ready.value : null,
          live: live.status === 'fulfilled' ? live.value : null,
          server: server.status === 'fulfilled' ? server.value : null
        });
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllHealthData();
    const interval = setInterval(fetchAllHealthData, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-screen">
          <motion.div
            className="flex flex-col items-center space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <p className="text-muted-foreground text-lg">Loading Analytics...</p>
          </motion.div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-screen">
          <motion.div
            className="text-center p-12 rounded-2xl bg-destructive/5 border border-destructive/10 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="w-8 h-8 bg-destructive/20 rounded-full"></div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Service Unavailable</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <motion.button
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </motion.button>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">Rightsteps System Analytics</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Real-time health monitoring & performance insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div
                className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-primary/10 rounded-full"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm font-medium text-primary">Live</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <HealthOverview healthData={healthData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <SystemAnalytics healthData={healthData} />
            <PerformanceMetrics healthData={healthData} />
          </div>
          <div className="space-y-6 sm:space-y-8">
            <ServiceGrid healthData={healthData} />
            <DatabaseStatus healthData={healthData} />
          </div>
        </div>

        <HealthCharts healthData={healthData} />
      </div>
    </main>
  );
}