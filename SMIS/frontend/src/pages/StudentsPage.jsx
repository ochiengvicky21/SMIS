import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await apiFetch('/api/students');
        setStudents(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadStudents();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Students</h1>
          <p className="mt-2 text-slate-600">Manage student enrollment, classes, and fee records.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {students.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No students yet.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {students.map((student) => (
            <div key={student.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-slate-900">{student.users?.full_name || 'Unknown'}</h2>
              <p className="mt-2 text-slate-600">Admission No: {student.admission_number || 'N/A'}</p>
              <p className="mt-1 text-slate-600">Class: {student.classes?.name || 'Unassigned'}</p>
              <p className="mt-1 text-slate-600">Year: {student.enrollment_year || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentsPage;
