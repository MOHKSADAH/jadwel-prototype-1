import { Outlet } from 'react-router';
import { ThemeProvider } from '../../components/ThemeContext';
import { AppProvider } from '../../components/AppContext';
import { DevNavigation } from '../../components/DevNavigation';
import { Layout } from '../../components/Layout';
import { Toaster } from '../../components/ui/sonner';

export default function LayoutRoute() {
    return (
        <ThemeProvider>
            <AppProvider>
                <div className="min-h-screen bg-background text-foreground">
                    <DevNavigation />
                    <Layout />
                    <Toaster />
                </div>
            </AppProvider>
        </ThemeProvider>
    );
}
