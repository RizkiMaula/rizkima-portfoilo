import Background from '../components/sections/Background';
import Contact from '../components/sections/Contact';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import useDocumentTitle from '../hooks/useDocumentTitle';

const HomePage = () => {
  useDocumentTitle('Rizki Maulana, frontend web developer');

  return (
    <>
      <Hero />
      <Projects />
      <Background />
      <Contact />
    </>
  );
};

export default HomePage;
