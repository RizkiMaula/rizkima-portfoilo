import { useState } from 'react';
import { Link } from 'react-router';
import { navigation } from '../../data/navigation';
import { profile } from '../../data/profile';
import ThemeToggle from '../ui/ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-5 sm:px-8">
        <Link to="/" onClick={closeMenu} className="mr-auto py-4 font-display text-xl font-bold">
          {profile.name}
        </Link>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="order-2 min-h-11 cursor-pointer px-2 font-semibold sm:hidden"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="main-menu"
          aria-label="Main"
          className={`order-3 basis-full pb-4 sm:order-1 sm:block sm:basis-auto sm:pb-0 ${isMenuOpen ? 'block' : 'hidden'}`}
        >
          <ul className="flex flex-col sm:flex-row sm:gap-7">
            {navigation.map(({ label, sectionId }) => (
              <li key={sectionId}>
                <Link
                  to={`/#${sectionId}`}
                  onClick={closeMenu}
                  className="block py-3 font-medium underline-offset-4 hover:text-accent hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="order-1 sm:order-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
