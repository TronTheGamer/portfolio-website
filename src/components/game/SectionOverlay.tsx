"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  educationItems,
  experienceItems,
  profileData,
  projects,
  ProjectItem,
} from '@/data/portfolio';
import { ZoneDefinition } from '@/game/types';
import PortfolioItemModal from '@/components/PortfolioItemModal';
import { Briefcase, GraduationCap, FolderGit2, User, MapPin, Calendar } from 'lucide-react';

interface SectionOverlayProps {
  zone: ZoneDefinition | null;
  onClose: () => void;
}

export default function SectionOverlay({ zone, onClose }: SectionOverlayProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  if (!zone) return null;

  const renderIcon = () => {
    switch (zone.id) {
      case 'home':
        return <User className="w-5 h-5" style={{ color: zone.accentColor }} />;
      case 'education':
        return <GraduationCap className="w-5 h-5" style={{ color: zone.accentColor }} />;
      case 'experience':
        return <Briefcase className="w-5 h-5" style={{ color: zone.accentColor }} />;
      case 'projects':
        return <FolderGit2 className="w-5 h-5" style={{ color: zone.accentColor }} />;
    }
  };

  return (
    <>
      <Dialog open={!!zone} onOpenChange={(open) => !open && onClose()}>
        <DialogContent
          className="max-w-3xl max-h-[85vh] overflow-y-auto bg-[#161210]/95 backdrop-blur-xl border text-foreground shadow-2xl"
          style={{ borderColor: `${zone.accentColor}66` }}
        >
          <DialogHeader className="border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              {renderIcon()}
              <span>{zone.district}</span>
            </div>
            <DialogTitle className="text-2xl lobster tracking-wide mt-1">
              {zone.title}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {zone.subtitle}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {zone.id === 'home' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <Image
                    src={profileData.avatarUrl}
                    alt={profileData.name}
                    width={120}
                    height={120}
                    className="rounded-full border-2 shadow-lg shrink-0"
                    style={{ borderColor: zone.accentColor }}
                  />
                  <div className="text-center sm:text-left">
                    <h3 className="text-2xl font-bold">{profileData.name}</h3>
                    <p className="text-sm text-rose-400 mt-1">{profileData.tagline}</p>
                  </div>
                </div>
                <div className="bg-secondary/60 rounded-lg p-5 border border-white/5">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Professional Summary
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{profileData.summary}</p>
                </div>
              </div>
            )}

            {zone.id === 'education' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {educationItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-secondary/60 rounded-lg p-4 border border-white/10 hover:border-cyan-500/50 transition-colors"
                  >
                    <h3 className="font-semibold text-base text-white">{item.degree}</h3>
                    <p className="text-sm text-gray-400 mt-1">{item.college}</p>
                    <div className="mt-3 inline-block text-xs px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      CGPA: {item.cgpa}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {zone.id === 'experience' && (
              <div className="space-y-4">
                {experienceItems.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-secondary/60 rounded-lg p-5 border border-white/10 hover:border-amber-500/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="font-semibold text-lg text-white">{exp.role}</h3>
                      <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded border border-amber-500/30 w-fit">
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
                    <ul className="mt-3 space-y-1.5 text-sm text-gray-300 list-disc list-inside">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {zone.id === 'projects' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left bg-secondary/60 rounded-lg overflow-hidden border border-white/10 hover:border-purple-500/60 transition-all group"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-white">{project.title}</h3>
                      <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2 border-t border-white/10">
            <Button
              onClick={onClose}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Back to Driving (Esc)
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {selectedProject && (
        <PortfolioItemModal
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
