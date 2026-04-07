import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await apiFetch('/api/users');
        setUsers(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadUsers();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">School Users</h1>
          <p className="mt-2 text-slate-600">Manage the users assigned to this school.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {users.map((user) => (
          <div key={user.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">{user.full_name || user.email}</h2>
            <p className="mt-2 text-slate-600">{user.email}</p>
            <p className="mt-2 text-sm text-slate-500">Created: {new Date(user.created_at).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
