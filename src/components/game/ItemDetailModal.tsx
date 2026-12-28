"use client";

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
  profileData,
  skillGroups,
} from '@/data/portfolio';
import { PodStand } from '@/game/interior';
import ProjectDiagram from './ProjectDiagram';
import { Award, Calendar, ExternalLink, Mail, MapPin } from 'lucide-react';

interface ItemDetailModalProps {
  pod: PodStand | null;
  onClose: () => void;
}

export default function ItemDetailModal({ pod, onClose }: ItemDetailModalProps) {
  if (!pod) return null;

  const { item } = pod;

  return (
    <Dialog open={!!pod} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[85vh] overflow-y-auto bg-[#161210]/95 backdrop-blur-xl border text-foreground shadow-2xl"
        style={{ borderColor: `${pod.color}66` }}
      >
        <DialogHeader className="border-b border-white/10 pb-3">
          <div className="text-xs uppercase tracking-widest text-gray-400">
            Pod {pod.badge} • {pod.subtitle}
          </div>
          <DialogTitle className="text-2xl lobster tracking-wide mt-1">
            {pod.label}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Details for {pod.label}
          </DialogDescription>
        </DialogHeader>

        <div className="py-3">
          {item.kind === 'profile' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <Image
                  src={profileData.avatarUrl}
                  alt={profileData.name}
                  width={110}
                  height={110}
                  className="rounded-full border-2 shadow-lg shrink-0"
                  style={{ borderColor: pod.color }}
                />
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold">{profileData.name}</h3>
                  <p className="text-sm text-rose-400 mt-1">{profileData.tagline}</p>
                  <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-xs text-gray-400 mt-2">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {profileData.location}
                    </span>
                    <a href={`mailto:${profileData.email}`} className="inline-flex items-center gap-1 hover:text-white">
                      <Mail className="w-3.5 h-3.5" />
                      {profileData.email}
                    </a>
                    <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                      <ExternalLink className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                    <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                      <ExternalLink className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/60 rounded-lg p-4 border border-white/10">
                <p className="text-sm text-gray-300 leading-relaxed">{profileData.summary}</p>
              </div>
            </div>
          )}

          {item.kind === 'skills' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="bg-secondary/50 rounded-lg p-3.5 border border-white/10"
                >
                  <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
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
          )}

          {item.kind === 'achievements' && (
            <div className="space-y-2.5">
              {achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="bg-secondary/50 rounded-lg p-3.5 border border-white/10 text-sm flex items-start gap-2.5"
                >
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">{ach.title}: </span>
                    <span className="text-gray-300">{ach.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {item.kind === 'education' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                <span className="font-semibold text-white">{item.education.degree}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-cyan-300">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.education.period}
                </span>
                <span>•</span>
                <span className="text-cyan-300 font-medium">CGPA: {item.education.cgpa}</span>
              </div>
              <div className="text-xs text-gray-400 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {item.education.location}
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Relevant Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.education.coursework.map((course) => (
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
          )}

          {item.kind === 'experience' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm text-gray-300 font-medium">
                  {item.experience.role}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded border border-amber-500/30">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.experience.period}
                </span>
              </div>
              <div className="text-xs text-gray-400 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {item.experience.location}
              </div>
              <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside bg-secondary/40 rounded-lg p-4 border border-white/10">
                {item.experience.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {item.kind === 'project' && (
            <div className="space-y-4">
              <div className="w-full h-52 rounded-lg overflow-hidden border border-white/10 bg-[#0b0d14]">
                <ProjectDiagram projectId={item.project.id} />
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-purple-300">
                <Calendar className="w-3.5 h-3.5" />
                {item.project.period}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {item.project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          {item.kind === 'project' && item.project.githubUrl ? (
            <Button asChild variant="outline" size="sm" className="border-white/20">
              <a href={item.project.githubUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-1.5" />
                View on GitHub
              </a>
            </Button>
          ) : (
            <span />
          )}
          <Button onClick={onClose} className="bg-primary hover:bg-primary/90 text-white">
            Back to Room (Esc)
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
