import React from 'react';
import OverviewCard from '@/components/dashboard/OverviewCard';
import AnimatedMetric from '@/components/dashboard/AnimatedMetric';
import RealtimeChart from '@/components/dashboard/RealtimeChart';
import useRealtimeData from '@/hooks/useRealtimeData';

const DashboardPage = () => {
  const { visits, position, clicks } = useRealtimeData({
    visits: 12345,
    position: 3.7,
    clicks: 8765,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <h2 className="col-span-full text-3xl font-bold text-[#1E293B] mb-6">Dashboard General</h2>
      {/* Overview Cards */}
      <OverviewCard
        title="Visitas Totales"
        value={visits.toLocaleString()}
        iconName="ChartLine"
        description="+20.1% desde el mes pasado"
      />
      <OverviewCard
        title="Posición Media"
        value={position}
        iconName="Target"
        description="-0.5 desde el mes pasado"
      />
      <OverviewCard
        title="Clics"
        value={clicks.toLocaleString()}
        iconName="Click"
        description="+15.3% desde el mes pasado"
      />

      {/* Realtime Chart */}
      <div className="col-span-full bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-[#1E293B] mb-4">Tráfico en Tiempo Real</h3>
        <RealtimeChart />
      </div>

      {/* Animated Metrics */}
      <AnimatedMetric
        title="Palabras Clave"
        value="500"
        iconName="Key"
        description="Nuevas 50 palabras clave este mes"
      />
      <AnimatedMetric
        title="Backlinks"
        value="1,200"
        iconName="Link"
        description="+150 backlinks nuevos"
      />
    </div>
  );
};

export default DashboardPage;
