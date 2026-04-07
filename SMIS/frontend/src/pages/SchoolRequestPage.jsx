import { useState } from 'react';

const SchoolRequestPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ school_name: name, email, password: 'ChangeMe123!' })
    });
    const data = await response.json();
    if (response.ok) {
      setStatus('School request submitted. Await approval.');
    } else {
      setStatus(data.error || 'Failed to submit request');
    }
  };

  return (
    <main className="mx-auto max-w-3xl p-8">
      <div className="rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-semibold text-slate-900">Request School Onboarding</h1>
        <p className="mt-3 text-slate-600">Start your school onboarding request and wait for Super Admin approval.</p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">School Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" type="email" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Message</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" rows="4" />
          </label>
          <button className="rounded-2xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700" type="submit">Submit Request</button>
        </form>
        {status && <p className="mt-4 text-sm text-slate-700">{status}</p>}
      </div>
    </main>
  );
};

export default SchoolRequestPage;
