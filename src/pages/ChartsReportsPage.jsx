import React from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale, // Import RadialLinearScale for Radar and PolarArea charts
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar, PolarArea } from 'react-chartjs-2'; // Import Radar and PolarArea

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale, // Register RadialLinearScale
  Title,
  Tooltip,
  Legend
);

const ChartsReportsPage = () => {
  // Data for Bar Chart
  const barChartData = {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'],
    datasets: [
      {
        label: 'Ventas Mensuales',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Options for Bar Chart
  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Gráfico de Barras de Ventas Mensuales',
      },
    },
  };

  // Data for Line Chart
  const lineChartData = {
    labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    datasets: [
      {
        label: 'Visitas Semanales',
        data: [300, 450, 280, 600, 500, 700, 400],
        fill: false,
        borderColor: 'rgba(153, 102, 255, 1)',
        tension: 0.1,
      },
    ],
  };

  // Options for Line Chart
  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Gráfico de Líneas de Visitas Semanales',
      },
    },
  };

  // Data for Doughnut Chart
  const doughnutChartData = {
    labels: ['Directo', 'Referido', 'Orgánico', 'Social'],
    datasets: [
      {
        label: 'Fuentes de Tráfico',
        data: [300, 50, 100, 80],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Options for Doughnut Chart
  const doughnutChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Gráfico de Donut de Fuentes de Tráfico',
      },
    },
  };

  // Data for Radar Chart
  const radarChartData = {
    labels: ['Comunicación', 'Trabajo en Equipo', 'Creatividad', 'Liderazgo', 'Resolución de Problemas'],
    datasets: [
      {
        label: 'Habilidades del Equipo',
        data: [65, 59, 90, 81, 56],
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Options for Radar Chart
  const radarChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Gráfico de Radar de Habilidades del Equipo',
      },
    },
    scales: {
      r: {
        angleLines: {
          display: false,
        },
        suggestedMin: 0,
        suggestedMax: 100,
      },
    },
  };

  // Data for Polar Area Chart
  const polarAreaChartData = {
    labels: ['Marketing', 'Desarrollo', 'Diseño', 'Soporte', 'Ventas'],
    datasets: [
      {
        label: 'Departamentos',
        data: [11, 16, 7, 3, 14],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 205, 86, 0.6)',
          'rgba(201, 203, 207, 0.6)',
          'rgba(54, 162, 235, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(201, 203, 207, 1)',
          'rgba(54, 162, 235, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Options for Polar Area Chart
  const polarAreaChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Gráfico de Área Polar por Departamentos',
      },
    },
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-[#1E293B] mb-6">Gráficos y Reportes</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <Bar data={barChartData} options={barChartOptions} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <Line data={lineChartData} options={lineChartOptions} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <Radar data={radarChartData} options={radarChartOptions} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <PolarArea data={polarAreaChartData} options={polarAreaChartOptions} />
        </div>
      </div>
    </div>
  );
};

export default ChartsReportsPage;
