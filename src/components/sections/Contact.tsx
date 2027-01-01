import { profile } from '../../data/profile';

const Contact = () => (
  <section id="contact" className="scroll-mt-16 border-b border-line">
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Contact</h2>
      <p className="mt-6 max-w-prose text-lg">
        Have a project or a role in mind? Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-block font-display text-[clamp(1.35rem,5vw,3rem)] font-bold break-all text-accent underline decoration-2 underline-offset-8 hover:text-ink"
      >
        {profile.email}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
        {profile.links.map(({ label, url }) => (
          <li key={label}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-2 font-semibold underline-offset-4 hover:underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;
