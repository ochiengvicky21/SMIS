import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <main className="mx-auto max-w-6xl p-8">
      <section className="rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-700 px-10 py-16 text-white shadow-xl">
        <h1 className="text-4xl font-semibold">School Management SaaS</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8">A modern multi-tenant platform for school operations, fees, transport, timetables, and communication.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/login" className="rounded-full bg-white px-6 py-3 text-slate-900 shadow hover:bg-slate-100">Login</Link>
          <Link to="/request-school" className="rounded-full border border-white px-6 py-3 text-white hover:bg-white/10">Request School Onboarding</Link>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
