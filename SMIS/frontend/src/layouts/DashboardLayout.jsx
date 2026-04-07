import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { useAuthStore } from '../store/useStore.js';

const DashboardLayout = () => {
  const user = useAuthStore((state) => state.user);
  const role = user?.role || 'guest';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen grid-cols-[18rem_1fr]">
        <Sidebar role={role} />
        <main className="p-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
