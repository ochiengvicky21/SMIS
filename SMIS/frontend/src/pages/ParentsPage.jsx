import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const ParentsPage = () => {
  const [parents, setParents] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadParents = async () => {
      try {
        const data = await apiFetch('/api/parents');
        setParents(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadParents();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Parents</h1>
          <p className="mt-2 text-slate-600">Monitor guardian relationships and student linkages.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {parents.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No parents linked yet.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {parents.map((parent) => (
            <div key={parent.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-slate-900">{parent.users?.full_name || 'Unknown'}</h2>
              <p className="mt-2 text-slate-600">Relationship: {parent.relationship || 'N/A'}</p>
              <p className="mt-1 text-slate-600">Child admission: {parent.students?.admission_number || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ParentsPage;
