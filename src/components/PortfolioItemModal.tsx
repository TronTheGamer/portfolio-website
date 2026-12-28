"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ProjectDiagram from "@/components/game/ProjectDiagram";
import { ExternalLink, Calendar } from "lucide-react";

interface PortfolioItem {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
  period?: string;
  techStack?: string[];
  githubUrl?: string;
}

interface PortfolioItemModalProps {
  item: PortfolioItem;
  onClose: () => void;
}

const PortfolioItemModal: React.FC<PortfolioItemModalProps> = ({
  item,
  onClose,
}) => {
  return (
    <Dialog open={!!item} onOpenChange={() => onClose()}>
      <DialogContent className="bg-[#161210] border border-white/15 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-xl text-white">{item.title}</DialogTitle>
          {item.period && (
            <div className="inline-flex items-center gap-1.5 text-xs text-purple-300 mt-1">
              <Calendar className="w-3.5 h-3.5" />
              {item.period}
            </div>
          )}
          <DialogDescription asChild>
            <div className="space-y-3 pt-2 text-gray-300">
              <div className="w-full h-48 rounded-md overflow-hidden border border-white/10 bg-[#0b0d14]">
                <ProjectDiagram projectId={item.id} />
              </div>
              <p className="text-sm leading-relaxed">{item.description}</p>
              {item.techStack && item.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between pt-2">
          {item.githubUrl ? (
            <Button asChild variant="outline" size="sm" className="border-white/20">
              <a href={item.githubUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-1.5" />
                View on GitHub
              </a>
            </Button>
          ) : (
            <span />
          )}
          <Button onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioItemModal;
