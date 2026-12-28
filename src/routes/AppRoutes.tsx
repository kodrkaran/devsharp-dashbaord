import { Navigate, Route, Routes } from "react-router-dom";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import AccountPage, {
  LogoutPage,
  MessagesPage,
  NotificationsPage,
  ResourcesPage,
  SearchPage,
  SupportPage,
} from "../pages/Account/AccountPages";
import ActivityPage from "../pages/Activity/ActivityPage";
import CalendarPage from "../pages/Manage/CalendarPage";
import ManagePage from "../pages/Manage/ManagePage";
import OverviewPage from "../pages/Overview/OverviewPage";
import ProgramPage from "../pages/Program/ProgramPage";
import TeamPage from "../pages/Program/TeamPage";
import ReportsPage from "../pages/Reports/ReportsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<WorkspaceLayout />}>
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview" element={<OverviewPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="manage" element={<ManagePage />} />
        <Route path="tasks" element={<ManagePage />} />
        <Route path="program" element={<ProgramPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="dashboard" element={<OverviewPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="settings" element={<AccountPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="help" element={<SupportPage />} />
        <Route path="logout" element={<LogoutPage />} />
        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Route>
    </Routes>
  );
}
