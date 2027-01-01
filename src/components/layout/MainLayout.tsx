import { Outlet } from 'react-router';
import useScrollOnNavigate from '../../hooks/useScrollOnNavigate';
import Footer from './Footer';
import Header from './Header';

const MainLayout = () => {
  useScrollOnNavigate();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-20 bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
