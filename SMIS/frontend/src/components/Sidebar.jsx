import { NavLink } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const allLinks = [
    { label: 'Dashboard', path: '/dashboard', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher', 'student', 'parent', 'driver', 'board_member'] },
    { label: 'Classes', path: '/dashboard/classes', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher'] },
    { label: 'Subjects', path: '/dashboard/subjects', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher'] },
    { label: 'Payments', path: '/dashboard/payments', roles: ['super_admin', 'admin', 'assistant_admin', 'parent'] },
    { label: 'Timetable', path: '/dashboard/timetable', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher', 'student', 'parent'] },
    { label: 'Transport', path: '/dashboard/transport', roles: ['super_admin', 'admin', 'assistant_admin', 'driver'] },
    { label: 'Messages', path: '/dashboard/messages', roles: ['super_admin', 'admin', 'assistant_admin', 'teacher', 'driver'] },
    { label: 'Students', path: '/dashboard/students', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher'] },
    { label: 'Parents', path: '/dashboard/parents', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher'] },
    { label: 'School Requests', path: '/dashboard/school-requests', roles: ['super_admin', 'admin'] },
    { label: 'Users', path: '/dashboard/users', roles: ['super_admin', 'admin', 'assistant_admin'] },
    { label: 'Profile', path: '/dashboard/profile', roles: ['super_admin', 'admin', 'assistant_admin', 'head_teacher', 'teacher', 'student', 'parent', 'driver', 'board_member'] }
  ];

  const menu = allLinks.filter((link) => link.roles.includes(role));

  return (
    <aside className="w-64 border-r border-slate-200 bg-white p-4">
      <div className="mb-8 text-xl font-semibold text-slate-800">SMIS</div>
      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 text-sm font-medium ${
                isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
