import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const ClassesPage = () => {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadClasses = async () => {
      try {
        const data = await apiFetch('/api/classes');
        setClasses(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadClasses();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Classes</h1>
          <p className="mt-2 text-slate-600">Review all classes configured for your school.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {classes.map((classItem) => (
          <div key={classItem.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">{classItem.name}</h2>
            <p className="mt-2 text-slate-600">Grade: {classItem.grade || 'N/A'}</p>
            <p className="mt-1 text-slate-600">Section: {classItem.section || 'General'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassesPage;
