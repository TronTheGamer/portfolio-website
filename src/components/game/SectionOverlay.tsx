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
  achievements,
  educationItems,
  experienceItems,
  profileData,
  projects,
  ProjectItem,
  skillGroups,
} from '@/data/portfolio';
import { ZoneDefinition } from '@/game/types';
import PortfolioItemModal from '@/components/PortfolioItemModal';
import {
  Briefcase,
  GraduationCap,
  FolderGit2,
  User,
  MapPin,
  Calendar,
  Award,
  Mail,
  ExternalLink,
} from 'lucide-react';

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
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-xs text-gray-400 mt-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {profileData.location}
                      </span>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {profileData.email}
                      </a>
                      <a
                        href={profileData.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                      <a
                        href={profileData.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/60 rounded-lg p-5 border border-white/5">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Professional Summary
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{profileData.summary}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
                    Technical Skills
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {skillGroups.map((group) => (
                      <div
                        key={group.category}
                        className="bg-secondary/40 rounded-lg p-3.5 border border-white/5"
                      >
                        <div className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2">
                          {group.category}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-200 border border-white/10"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-rose-400" />
                    Achievements & Certificates
                  </h4>
                  <div className="space-y-2">
                    {achievements.map((ach) => (
                      <div
                        key={ach.title}
                        className="bg-secondary/40 rounded-lg px-4 py-2.5 border border-white/5 text-sm"
                      >
                        <span className="font-semibold text-white">{ach.title}: </span>
                        <span className="text-gray-300">{ach.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {zone.id === 'education' && (
              <div className="space-y-4">
                {educationItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-secondary/60 rounded-lg p-5 border border-white/10 hover:border-cyan-500/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="font-semibold text-lg text-white">{item.degree}</h3>
                      <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300 bg-cyan-500/15 px-2.5 py-1 rounded border border-cyan-500/30 w-fit">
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
                            className="text-xs px-2.5 py-1 rounded bg-white/5 text-gray-200 border border-white/10"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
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
                    className="text-left bg-secondary/60 rounded-lg overflow-hidden border border-white/10 hover:border-purple-500/60 transition-all group flex flex-col"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] text-purple-300 mb-1">{project.period}</div>
                        <h3 className="font-semibold text-white">{project.title}</h3>
                        <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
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
