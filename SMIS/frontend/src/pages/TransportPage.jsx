import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const TransportPage = () => {
  const [routes, setRoutes] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await apiFetch('/api/transport/routes');
        setRoutes(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadRoutes();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Transport</h1>
          <p className="mt-2 text-slate-600">Manage routes, stops, and assigned students.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {routes.map((route) => (
          <div key={route.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">{route.name}</h2>
            <p className="mt-2 text-slate-600">Stops: {Array.isArray(route.stops) ? route.stops.join(', ') : route.stops}</p>
            <p className="mt-3 text-sm text-slate-500">Created at {new Date(route.created_at).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransportPage;
