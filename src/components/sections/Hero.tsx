import profilePhoto from '../../assets/profile.webp';
import { profile } from '../../data/profile';
import ButtonLink from '../ui/ButtonLink';

const Hero = () => (
  <section className="bg-band">
    <div className="mx-auto grid max-w-6xl items-end gap-x-12 px-5 sm:px-8 md:grid-cols-[1fr_20rem]">
      <div className="py-14 md:py-24">
        <h1 className="text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[1.02] font-extrabold tracking-tight">
          I build websites people enjoy using.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          I'm Rizki, a frontend web developer in Jakarta. I work mostly with React, Next.js, and
          Tailwind CSS, and I like projects with a sense of humor.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#projects">See projects</ButtonLink>
          <ButtonLink href={profile.cvUrl} target="_blank" rel="noreferrer" variant="outline">
            View CV
          </ButtonLink>
        </div>
      </div>
      <img
        src={profilePhoto}
        alt={profile.name}
        width={800}
        height={1000}
        className="h-auto w-56 grayscale md:w-full"
      />
    </div>
  </section>
);

export default Hero;
