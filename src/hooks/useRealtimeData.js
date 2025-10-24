import { useState, useEffect } from 'react';

const useRealtimeData = (initialData) => {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setData((prevData) => ({
        visits: prevData.visits + Math.floor(Math.random() * 100),
        position: parseFloat((prevData.position + (Math.random() * 0.1 - 0.05)).toFixed(1)),
        clicks: prevData.clicks + Math.floor(Math.random() * 50),
      }));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return data;
};

export default useRealtimeData;
