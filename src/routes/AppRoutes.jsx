import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Bookmark,
  MessageSquare,
  Bell,
  BookOpen,
  User,
  Users,
  Calendar,
  ShieldCheck,
  Settings,
} from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import PortalLayout from '../layouts/PortalLayout';
import { useApp } from '../context/AppContext';
import { demoCandidateProfile } from '../data/mock/candidateData';

// Public pages
import LandingPage from '../pages/public/LandingPage';
import ExploreJobsPage from '../pages/public/ExploreJobsPage';
import JobDetailsPage from '../pages/public/JobDetailsPage';
import CulturePage from '../pages/public/CulturePage';
import ProcessPage from '../pages/public/ProcessPage';
import AboutPage from '../pages/public/AboutPage';
import ConnectivityPage from '../pages/public/ConnectivityPage';

// Auth pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import OtpVerifyPage from '../pages/auth/OtpVerifyPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

// Candidate pages
import CandidateDashboard from '../pages/candidate/CandidateDashboard';
import CandidateApplications from '../pages/candidate/CandidateApplications';
import ApplicationDetailsPage from '../pages/candidate/ApplicationDetailsPage';
import SinglePageApplicationForm from '../pages/candidate/SinglePageApplicationForm';
import SavedJobsPage from '../pages/candidate/SavedJobsPage';
import CandidateProfilePage from '../pages/candidate/CandidateProfilePage';
import MessagesPage from '../pages/candidate/MessagesPage';
import NotificationsPage from '../pages/candidate/NotificationsPage';
import InterviewPrepPage from '../pages/candidate/InterviewPrepPage';

// HR pages
import HrDashboard from '../pages/hr/HrDashboard';
import HrJobsPage from '../pages/hr/HrJobsPage';
import HrCandidatesPage from '../pages/hr/HrCandidatesPage';
import HrInterviewsPage from '../pages/hr/HrInterviewsPage';

// Admin pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminHrAccountsPage from '../pages/admin/AdminHrAccountsPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  const { savedJobIds } = useApp();

  const candidateNav = [
    { to: '/candidate', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/candidate/jobs', label: 'Explore Jobs', icon: Briefcase },
    { to: '/candidate/applications', label: 'My Applications', icon: FileText },
    { to: '/candidate/saved', label: 'Saved Jobs', icon: Bookmark, count: savedJobIds.length },
    { to: '/candidate/messages', label: 'Messages', icon: MessageSquare, count: 1 },
    { to: '/candidate/notifications', label: 'Notifications', icon: Bell, count: 2 },
    { to: '/candidate/interview-prep', label: 'Interview Prep', icon: BookOpen },
    { to: '/candidate/profile', label: 'My Profile', icon: User },
  ];

  const hrNav = [
    { to: '/hr', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/hr/jobs', label: 'Job Management', icon: Briefcase },
    { to: '/hr/candidates', label: 'Candidates', icon: Users },
    { to: '/hr/interviews', label: 'Interviews', icon: Calendar },
    { to: '/hr/messages', label: 'Messages', icon: MessageSquare },
  ];

  const adminNav = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/hr-accounts', label: 'HR Accounts', icon: ShieldCheck },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="/jobs" element={<ExploreJobsPage />}>
           <Route path="/jobs/:id" element={<JobDetailsPage />} />
          </Route>
          <Route path="/culture" element={<CulturePage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dev/connectivity" element={<ConnectivityPage />} />
        </Route>

        {/* Authentication Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<OtpVerifyPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Candidate Portal Routes */}
        <Route
          path="/candidate"
          element={
            <PortalLayout
              portalName="Candidate Portal"
              navItems={candidateNav}
              roleLabel="Candidate"
              userSummary={{ name: demoCandidateProfile.fullName, subtitle: 'Demo Applicant' }}
            />
          }
        >
          <Route index element={<CandidateDashboard />} />
          <Route path="applications" element={<CandidateApplications />} />
          <Route path="applications/:appId" element={<ApplicationDetailsPage />} />
          <Route path="jobs" element={<ExploreJobsPage />} />
          <Route path="jobs/:id" element={<JobDetailsPage />} />
          <Route path="apply/:jobId" element={<SinglePageApplicationForm />} />
          <Route path="saved" element={<SavedJobsPage />} />
          <Route path="messages" element={<MessagesPage mode="candidate" />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="interview-prep" element={<InterviewPrepPage />} />
          <Route path="profile" element={<CandidateProfilePage />} />
        </Route>

        {/* HR Portal Routes */}
        <Route
          path="/hr"
          element={
            <PortalLayout
              portalName="HR Workspace"
              navItems={hrNav}
              roleLabel="HR Manager"
              userSummary={{ name: 'Neha Verma', subtitle: 'Talent Acquisition (Demo)' }}
            />
          }
        >
          <Route index element={<HrDashboard />} />
          <Route path="jobs" element={<HrJobsPage />} />
          <Route path="candidates" element={<HrCandidatesPage />} />
          <Route path="interviews" element={<HrInterviewsPage />} />
          <Route path="messages" element={<MessagesPage mode="hr" />} />
        </Route>

        {/* Admin Portal Routes */}
        <Route
          path="/admin"
          element={
            <PortalLayout
              portalName="Admin Console"
              navItems={adminNav}
              roleLabel="Administrator"
              userSummary={{ name: 'Platform Admin', subtitle: 'Internal Preview' }}
            />
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="hr-accounts" element={<AdminHrAccountsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default AppRoutes;
