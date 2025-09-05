import { Button } from "@/components/ui/button";
import { X, ShoppingCart, ExternalLink, Search, Shirt, Sparkles } from "lucide-react";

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
          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 animate-pulse"></div>
            <div className="relative z-10 flex items-center gap-1">
              <Shirt className="text-purple-600 w-6 h-6" />
              <ShoppingCart className="text-pink-600 w-5 h-5" />
            </div>
            <Sparkles className="absolute top-2 right-2 w-3 h-3 text-yellow-500 animate-pulse" />
          </div>
          <h4 className="font-bold font-display mb-2 text-xl text-gray-900">{brandName}</h4>
          <p className="text-sm text-gray-600 mb-6">Get this look • Shop similar pieces • Find style inspiration</p>
          
          <div className="space-y-3">
            <Button
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold font-display py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-shop-brand"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Shop {brandName}
            </Button>
            <Button
              variant="outline"
              className="w-full border-2 border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300 font-semibold font-display py-3 rounded-xl transition-all duration-300"
              data-testid="button-find-similar"
            >
              <Search className="w-4 h-4 mr-2" />
              Find Similar Styles
            </Button>
            <Button
              variant="ghost"
              className="w-full text-gray-500 hover:text-gray-700 font-medium"
              data-testid="button-view-brand-profile"
            >
              <Shirt className="w-4 h-4 mr-2" />
              View Brand Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
