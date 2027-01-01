import { education, experience, skills } from '../../data/background';
import Timeline from '../ui/Timeline';

const Background = () => (
  <section id="background" className="scroll-mt-16 bg-band">
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Background</h2>
      <div className="mt-12 grid gap-14 md:grid-cols-2">
        <Timeline title="Education" items={education} />
        <div className="space-y-14">
          <Timeline title="Experience" items={experience} />
          <div>
            <h3 className="text-2xl font-bold">Skills</h3>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">{skills.join(', ')}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Background;
