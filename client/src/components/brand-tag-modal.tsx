import { Button } from "@/components/ui/button";
import { X, Tag, ExternalLink, Search } from "lucide-react";

interface BrandTagModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName?: string;
}

export default function BrandTagModal({ isOpen, onClose, brandName = "Urban Outfitters" }: BrandTagModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg font-display">Brand Tagged</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            data-testid="button-close-brand-modal"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Tag className="text-primary w-8 h-8" />
          </div>
          <h4 className="font-bold font-display mb-2 text-lg">{brandName}</h4>
          <p className="text-sm text-muted-foreground mb-6">Discover similar pieces and shop this brand</p>
          
          <div className="space-y-3">
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold font-display"
              data-testid="button-shop-brand"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Shop This Brand
            </Button>
            <Button
              variant="outline"
              className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold font-display"
              data-testid="button-find-similar"
            >
              <Search className="w-4 h-4 mr-2" />
              Find Similar Pieces
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
