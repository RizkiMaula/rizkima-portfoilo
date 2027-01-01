import { profile } from '../../data/profile';

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="mx-auto max-w-6xl px-5 py-8 text-muted sm:px-8">
    © {currentYear} {profile.name}
  </footer>
);

export default Footer;
