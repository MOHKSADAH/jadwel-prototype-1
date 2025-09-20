import { Outlet } from 'react-router';
import { Header } from './HeaderBlueTheme';
import { Footer } from './FooterModernBlue';
import { SupportButton } from './SupportButton';

export function Layout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
            <SupportButton />
        </>
    );
}
