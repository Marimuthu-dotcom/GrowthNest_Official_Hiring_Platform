import { Outlet } from 'react-router-dom';
import PublicNavbar from '../components/navigation/PublicNavbar';
import Footer from '../components/navigation/Footer';

export function PublicLayout() {
  return (
    <div className="min-h-dvh w-full flex flex-col bg-canvas text-ink">
      <PublicNavbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default PublicLayout;
