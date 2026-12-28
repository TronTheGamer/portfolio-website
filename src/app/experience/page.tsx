import { experienceItems } from '@/data/portfolio';
import { Calendar, MapPin } from 'lucide-react';

const ExperiencePage = () => {
  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl">
      <h1 className="text-3xl lobster font-bold mb-8 text-center">Experience</h1>
      <div className="space-y-6">
        {experienceItems.map((exp) => (
          <div
            key={exp.id}
            className="bg-secondary rounded-lg p-6 shadow-md border border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-xl font-semibold text-white">{exp.role}</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/15 px-3 py-1 rounded border border-amber-500/30 w-fit">
                <Calendar className="w-3.5 h-3.5" />
                {exp.period}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
              <span className="font-medium text-gray-300">{exp.company}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {exp.location}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-300 list-disc list-inside">
              {exp.highlights.map((h, idx) => (
                <li key={idx}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperiencePage;
