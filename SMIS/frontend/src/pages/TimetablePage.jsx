import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const groupByDay = (entries) => {
  return entries.reduce((days, entry) => {
    if (!days[entry.day_of_week]) days[entry.day_of_week] = [];
    days[entry.day_of_week].push(entry);
    return days;
  }, {});
};

const TimetablePage = () => {
  const [timetable, setTimetable] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTimetable = async () => {
      try {
        const data = await apiFetch('/api/timetable');
        setTimetable(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadTimetable();
  }, []);

  const days = groupByDay(timetable);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Timetable</h1>
          <p className="mt-2 text-slate-600">View your school schedule across days and subjects.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="space-y-8">
        {Object.entries(days).length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No timetable items found.</div>
        ) : (
          Object.entries(days).map(([day, entries]) => (
            <div key={day} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-900">{day}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {entries.map((entry) => (
                  <div key={entry.id} className="rounded-3xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">{entry.start_time} - {entry.end_time}</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">{entry.subject_id || 'Subject'}</h3>
                    <p className="mt-1 text-slate-600">Class: {entry.class_id || 'N/A'}</p>
                    <p className="mt-1 text-slate-600">Teacher: {entry.teacher_id || 'TBD'}</p>
                    <p className="mt-2 text-slate-500">Room: {entry.room || 'Main'}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TimetablePage;
