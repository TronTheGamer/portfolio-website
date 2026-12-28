"use client";

import { educationItems } from '@/data/portfolio';
import { Calendar, MapPin } from 'lucide-react';

const EducationPage = () => {
  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl">
      <h1 className="text-3xl lobster font-bold mb-8 text-center">Education</h1>
      <div className="space-y-6">
        {educationItems.map((item) => (
          <div
            key={item.id}
            className="bg-secondary rounded-lg p-6 shadow-md border border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-xl font-semibold text-white">{item.degree}</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300 bg-cyan-500/15 px-3 py-1 rounded border border-cyan-500/30 w-fit">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mt-1">
              <span className="font-medium text-gray-300">{item.college}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {item.location}
              </span>
              <span>•</span>
              <span className="text-cyan-300 font-medium">CGPA: {item.cgpa}</span>
            </div>
            <div className="mt-4">
              <div className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                Relevant Coursework
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.coursework.map((course) => (
                  <span
                    key={course}
                    className="text-xs px-2.5 py-1 rounded bg-background/60 text-gray-200 border border-white/10"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationPage;
