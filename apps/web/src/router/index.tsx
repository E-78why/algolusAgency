import { createBrowserRouter } from 'react-router';
import { RegisterPage } from '../modules/auth/pages/RegisterPage';
import { LoginPage } from '../modules/auth/pages/LoginPage';
import { DashboardPage } from '../modules/dashboard/pages/DashboardPage';
import { AcademicRecordPage } from '../modules/dashboard/pages/AcademicRecordPage';
import { CourseRegistrationPage } from '../modules/dashboard/pages/CourseRegistrationPage';
import { CampusLifePage } from '../modules/dashboard/pages/CampusLifePage';
import { FinancialAidPage } from '../modules/dashboard/pages/FinancialAidPage';
import { SettingsPage } from '../modules/dashboard/pages/SettingsPage';
import { SupportPage } from '../modules/dashboard/pages/SupportPage';
import { ProtectedRoute } from '../shared/routing/ProtectedRoute';
import { DashboardShell } from '../layouts/DashboardShell';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    element: (
      <ProtectedRoute>
        <DashboardShell />
      </ProtectedRoute>
    ),
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/academic-record', element: <AcademicRecordPage /> },
      { path: '/course-registration', element: <CourseRegistrationPage /> },
      { path: '/campus-life', element: <CampusLifePage /> },
      { path: '/financial-aid', element: <FinancialAidPage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/support', element: <SupportPage /> },
    ],
  },
]);
