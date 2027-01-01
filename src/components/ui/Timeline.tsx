import type { TimelineItem } from '../../types';

interface TimelineProps {
  title: string;
  items: TimelineItem[];
}

const Timeline = ({ title, items }: TimelineProps) => (
  <div>
    <h3 className="text-2xl font-bold">{title}</h3>
    <ul className="mt-6 space-y-8">
      {items.map((item) => (
        <li key={item.title}>
          <h4 className="text-lg font-semibold">{item.title}</h4>
          <p className="text-muted">
            {item.place}, {item.period}
          </p>
          <p className="mt-2 max-w-prose">{item.description}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Timeline;
