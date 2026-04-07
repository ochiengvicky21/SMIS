import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const MessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ target_role: '', audience: '', subject: '', body: '' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [messagesData, rolesData] = await Promise.all([apiFetch('/api/messages'), apiFetch('/api/roles')]);
        setMessages(messagesData);
        setRoles(rolesData);
      } catch (err) {
        setError(err.message);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('Sending message...');
    try {
      await apiFetch('/api/messages', { method: 'POST', body: form });
      setStatus('Message queued successfully');
      setForm({ target_role: '', audience: '', subject: '', body: '' });
    } catch (err) {
      setError(err.message);
      setStatus('');
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Messages</h1>
          <p className="mt-2 text-slate-600">Send SMS or announcements to school roles and groups.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Target role</label>
            <select value={form.target_role} onChange={(e) => setForm({ ...form, target_role: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <option value="">Select role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.key}>{role.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Audience phones</label>
            <input value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="+2547..., comma-separated" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Subject</label>
            <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" rows="5" required />
          </div>
          <button type="submit" className="rounded-2xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">Queue message</button>
          {status && <p className="text-sm text-slate-600">{status}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Recent messages</h2>
            <div className="mt-4 space-y-3">
              {messages.map((message) => (
                <div key={message.id} className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-slate-900">{message.subject}</span>
                    <span className="text-xs font-semibold uppercase text-slate-500">{message.status}</span>
                  </div>
                  <p className="mt-2 text-slate-600">{message.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
