import { useEffect } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useStore';
import { supabase } from './api/supabaseClient.js';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ClassesPage from './pages/ClassesPage.jsx';
import SubjectsPage from './pages/SubjectsPage.jsx';
import PaymentsPage from './pages/PaymentsPage.jsx';
import TransportPage from './pages/TransportPage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';
import UsersPage from './pages/UsersPage.jsx';
import TimetablePage from './pages/TimetablePage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import ParentsPage from './pages/ParentsPage.jsx';
import SchoolRequestsPage from './pages/SchoolRequestsPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import SchoolRequestPage from './pages/SchoolRequestPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (data?.session?.access_token) {
        const token = data.session.access_token;
        const response = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const userData = await response.json();
          setUser(userData, token);
        }
      }
    };
    initializeAuth();
  }, [setUser]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/request-school" element={<SchoolRequestPage />} />
        <Route path="/dashboard" element={<ProtectedRoute user={user}><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<DashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="subjects" element={<SubjectsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
            <Route path="transport" element={<TransportPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="parents" element={<ParentsPage />} />
            <Route path="timetable" element={<TimetablePage />} />
            <Route path="school-requests" element={<SchoolRequestsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
