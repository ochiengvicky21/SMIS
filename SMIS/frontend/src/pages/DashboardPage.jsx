import { useAuthStore } from '../store/useStore.js';
import Sidebar from '../components/Sidebar.jsx';

const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);
  const role = user?.role || 'guest';

  const cards = {
    super_admin: [
      { title: 'School approvals', description: 'Review pending school onboarding requests.' },
      { title: 'Platform analytics', description: 'Track active schools and system usage.' },
      { title: 'System health', description: 'Monitor system-wide activity and logs.' }
    ],
    admin: [
      { title: 'Fees dashboard', description: 'Monitor student payments and balances.' },
      { title: 'User management', description: 'Invite teachers, parents, and staff.' },
      { title: 'Transport status', description: 'Track routes, buses, and driver logs.' }
    ],
    teacher: [
      { title: 'Timetable', description: 'View classes and schedule details.' },
      { title: 'Class assignments', description: 'Check subjects and assigned classes.' },
      { title: 'Attendance', description: 'Record attendance and student notes.' }
    ],
    parent: [
      { title: 'Child progress', description: 'Check fee status and timetable updates.' },
      { title: 'Notifications', description: 'Receive announcements and messages.' },
      { title: 'Support contacts', description: 'Reach school administration quickly.' }
    ],
    driver: [
      { title: 'Route plan', description: 'View assigned routes and stops.' },
      { title: 'Daily log', description: 'Record mileage, issues, and attendance.' },
      { title: 'Bus roster', description: 'See student assignments for each trip.' }
    ]
  };

  const activeCards = cards[role] || cards.admin;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen grid-cols-[18rem_1fr]">
        <Sidebar role={role} />
        <main className="p-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">{role === 'super_admin' ? 'Super Admin Dashboard' : `${role.charAt(0).toUpperCase() + role.slice(1)} Dashboard`}</h1>
                <p className="mt-2 text-slate-600">Welcome back, {user?.full_name || user?.email}</p>
              </div>
            </div>
            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {activeCards.map((card) => (
                <article key={card.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <h2 className="text-lg font-semibold">{card.title}</h2>
                  <p className="mt-2 text-slate-600">{card.description}</p>
                </article>
              ))}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
