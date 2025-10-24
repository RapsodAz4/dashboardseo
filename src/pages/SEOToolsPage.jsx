import React, { useState } from 'react';

const SEOToolsPage = () => {
  const [keywordSearch, setKeywordSearch] = useState('');
  const [competitorDomain, setCompetitorDomain] = useState('');

  // Mock data for Rank Tracker
  const rankTrackerData = [
    { keyword: 'SEO para principiantes', position: 5, change: '+2', volume: '10K' },
    { keyword: 'herramientas SEO gratuitas', position: 12, change: '-1', volume: '5K' },
    { keyword: 'auditoría SEO web', position: 3, change: '+1', volume: '8K' },
    { keyword: 'marketing digital 2024', position: 8, change: '+3', volume: '15K' },
  ];

  const handleKeywordSearch = (e) => {
    e.preventDefault();
    alert(`Buscando palabras clave para: ${keywordSearch}`);
    console.log('Keyword Research for:', keywordSearch);
    // In a real app, you'd fetch data based on keywordSearch
  };

  const handleCompetitorAnalysis = (e) => {
    e.preventDefault();
    alert(`Analizando competencia para: ${competitorDomain}`);
    console.log('Competitor Analysis for:', competitorDomain);
    // In a real app, you'd fetch data based on competitorDomain
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-[#1E293B] mb-6">Posicionamiento y Palabras Clave</h2>

      {/* Rank Tracker Section */}
      <section className="mb-8">
        <h3 className="text-2xl font-semibold text-[#1E293B] mb-4">Rastreo de Posiciones</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-600">Palabra Clave</th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-600">Posición</th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-600">Cambio</th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-600">Volumen de Búsqueda</th>
              </tr>
            </thead>
            <tbody>
              {rankTrackerData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b text-sm text-gray-700">{item.keyword}</td>
                  <td className="py-2 px-4 border-b text-sm text-gray-700">{item.position}</td>
                  <td className="py-2 px-4 border-b text-sm text-gray-700">{item.change}</td>
                  <td className="py-2 px-4 border-b text-sm text-gray-700">{item.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Keyword Research Section */}
      <section className="mb-8">
        <h3 className="text-2xl font-semibold text-[#1E293B] mb-4">Análisis de Palabras Clave</h3>
        <form onSubmit={handleKeywordSearch} className="flex space-x-4">
          <input
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            placeholder="Introduce una palabra clave para investigar"
            value={keywordSearch}
            onChange={(e) => setKeywordSearch(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-[#3B82F6] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Investigar
          </button>
        </form>
        <div className="mt-4 p-4 border border-dashed border-[#94A3B8] rounded-md text-[#94A3B8] h-32 flex items-center justify-center">
          [Resultados del Análisis de Palabras Clave]
        </div>
      </section>

      {/* Competitor Analysis Section */}
      <section>
        <h3 className="text-2xl font-semibold text-[#1E293B] mb-4">Análisis de Competencia</h3>
        <form onSubmit={handleCompetitorAnalysis} className="flex space-x-4">
          <input
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            placeholder="Introduce el dominio del competidor (ej. ejemplo.com)"
            value={competitorDomain}
            onChange={(e) => setCompetitorDomain(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-[#3B82F6] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Analizar
          </button>
        </form>
        <div className="mt-4 p-4 border border-dashed border-[#94A3B8] rounded-md text-[#94A3B8] h-32 flex items-center justify-center">
          [Resultados del Análisis de Competencia]
        </div>
      </section>
    </div>
  );
};

export default SEOToolsPage;
