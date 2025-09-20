import { Routes, Route } from 'react-router';
import { ThemeProvider } from '../../components/ThemeContext';
import { AppProvider } from '../../components/AppContext';
import { AdminDashboard } from '../../components/AdminDashboardUpdated';
import { TripManagement } from '../../components/admin/TripManagement';
import { AdminSidebar } from '../../components/admin/AdminSidebar';

export default function AdminPage() {
    return (
        <ThemeProvider>
            <AppProvider>
                <div className="flex min-h-screen bg-background">
                    <AdminSidebar />
                    <main className="flex-1 p-6 overflow-auto">
                        <Routes>
                            <Route index element={<AdminDashboard />} />
                            <Route path="trips" element={<TripManagement />} />
                            <Route path="*" element={<AdminDashboard />} />
                        </Routes>
                    </main>
                </div>
            </AppProvider>
        </ThemeProvider>
    );
}
