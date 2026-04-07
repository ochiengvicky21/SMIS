import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const SubjectsPage = () => {
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const data = await apiFetch('/api/subjects');
        setSubjects(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadSubjects();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Subjects</h1>
          <p className="mt-2 text-slate-600">Browse the subject catalog for your school.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((subject) => (
          <div key={subject.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">{subject.name}</h2>
            <p className="mt-2 text-slate-600">Code: {subject.code}</p>
            <p className="mt-1 text-slate-600">{subject.description || 'No description provided.'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectsPage;
