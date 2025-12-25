import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function MainLayout() {
  return (
    <div className="min-h-dvh">
      <Header />
      <main className="max-w-6xl mx-auto px-3 sm:px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
}

