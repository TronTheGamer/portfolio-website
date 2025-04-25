"use client";

import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";

interface PortfolioItem {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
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
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-48 object-cover mb-4"
            />
            {item.description}
          </DialogDescription>
        </DialogHeader>
        <Button onClick={onClose}>Close</Button>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioItemModal;
