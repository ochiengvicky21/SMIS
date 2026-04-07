import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await apiFetch('/api/auth/me');
        setProfile(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadProfile();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Profile</h1>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {profile ? (
        <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{profile.full_name}</h2>
            <p className="text-slate-600">{profile.email}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-500">Role</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{profile.role}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-500">School ID</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{profile.school_id}</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-slate-600">Loading profile...</p>
      )}
    </div>
  );
};

export default ProfilePage;
