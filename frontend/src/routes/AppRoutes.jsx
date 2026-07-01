import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout';
import DashboardPage from '../pages/DashboardPage';
import EnquiriesPage from '../pages/EnquiriesPage';
import FollowUpsPage from '../pages/FollowUpsPage';
import CoursesPage from '../pages/CoursesPage';
import CounsellorsPage from '../pages/CounsellorsPage';
import ReportsPage from '../pages/ReportsPage';
import SettingsPage from '../pages/SettingsPage';

export default function AppRoutes(){return <Routes><Route element={<Layout/>}><Route path="/dashboard" element={<DashboardPage/>}/><Route path="/enquiries" element={<EnquiriesPage/>}/><Route path="/follow-ups" element={<FollowUpsPage/>}/><Route path="/courses" element={<CoursesPage/>}/><Route path="/counsellors" element={<CounsellorsPage/>}/><Route path="/reports" element={<ReportsPage/>}/><Route path="/settings" element={<SettingsPage/>}/><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Route></Routes>}
