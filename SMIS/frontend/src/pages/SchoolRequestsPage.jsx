import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const SchoolRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await apiFetch('/api/schools/requests');
        setRequests(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadRequests();
  }, []);

  const approveSchool = async (id) => {
    setError('');
    setStatus('Approving school...');
    try {
      await apiFetch(`/api/schools/approve/${id}`, { method: 'POST' });
      setRequests((prev) => prev.filter((item) => item.id !== id));
      setStatus('School approved successfully.');
    } catch (err) {
      setError(err.message);
      setStatus('Failed to approve school.');
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">School Onboarding Requests</h1>
          <p className="mt-2 text-slate-600">Review incoming school signups and approve them to activate the tenant.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {status && <p className="mb-4 text-sm text-slate-600">{status}</p>}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No pending requests.</div>
        ) : (
          requests.map((request) => (
            <div key={request.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{request.name}</h2>
                  <p className="text-slate-600">{request.email || 'No email provided'}</p>
                </div>
                <button
                  onClick={() => approveSchool(request.id)}
                  className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                >
                  Approve
                </button>
              </div>
              <p className="mt-4 text-slate-600">Status: {request.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SchoolRequestsPage;
