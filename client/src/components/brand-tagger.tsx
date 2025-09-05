import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Plus, ShoppingCart, Search, Shirt } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface BrandTaggerProps {
  isOpen: boolean;
  onClose: () => void;
  postId: string;
  imageUrl: string;
}

export default function BrandTagger({ isOpen, onClose, postId, imageUrl }: BrandTaggerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const [brandSearch, setBrandSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  // Fetch available brands
  const { data: brands, isLoading: brandsLoading } = useQuery({
    queryKey: ["/api/brands"],
    enabled: isOpen,
    retry: false,
  });

  // Create brand mutation
  const createBrandMutation = useMutation({
    mutationFn: async (brandName: string) => {
      const response = await apiRequest("POST", "/api/brands", { name: brandName });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
    },
  });

  // Create brand tag mutation
  const createTagMutation = useMutation({
    mutationFn: async (tagData: any) => {
      return apiRequest("POST", `/api/posts/${postId}/brand-tags`, tagData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/posts/${postId}/brand-tags`] });
      toast({
        title: "Brand tagged!",
        description: "Brand has been added to your outfit",
      });
      setIsAddingTag(false);
      setClickPosition(null);
      setSelectedBrand(null);
      setBrandSearch("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to tag brand",
        variant: "destructive",
      });
    },
  });

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!isAddingTag) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setClickPosition({ x, y });
  };

  const handleCreateTag = async () => {
    if (!selectedBrand || !clickPosition) return;

    // Create brand if it doesn't exist
    let brandId = selectedBrand.id;
    if (!brandId) {
      const newBrand = await createBrandMutation.mutateAsync(selectedBrand.name);
      brandId = newBrand.id;
    }

    // Create the tag
    createTagMutation.mutate({
      brandId,
      xPosition: Math.round(clickPosition.x),
      yPosition: Math.round(clickPosition.y),
    });
  };

  const filteredBrands = Array.isArray(brands) 
    ? brands.filter((brand: any) => 
        brand.name.toLowerCase().includes(brandSearch.toLowerCase())
      )
    : [];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Tag Brands</h3>
              <p className="text-sm text-gray-500">Click on your outfit to tag brands</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-96">
          {/* Image with tagging */}
          <div className="relative mb-6">
            <img
              src={imageUrl}
              alt="Outfit to tag"
              className={`w-full rounded-xl cursor-pointer ${isAddingTag ? 'ring-4 ring-purple-300' : ''}`}
              onClick={handleImageClick}
            />
            
            {/* Click position indicator */}
            {clickPosition && (
              <div
                className="absolute w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
                style={{
                  left: `${clickPosition.x}%`,
                  top: `${clickPosition.y}%`,
                }}
              >
                <Plus className="w-3 h-3 text-white" />
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <Button
              onClick={() => setIsAddingTag(!isAddingTag)}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                isAddingTag
                  ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <Shirt className="w-5 h-5 mr-2" />
              {isAddingTag ? 'Click on outfit to tag' : 'Start tagging brands'}
            </Button>

            {isAddingTag && clickPosition && (
              <div className="space-y-3 p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                <h4 className="font-semibold text-purple-900">Select or create brand</h4>
                
                {/* Brand search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search brands..."
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    className="pl-10 border-purple-200 focus:border-purple-400"
                  />
                </div>

                {/* Brand list */}
                <div className="max-h-32 overflow-y-auto space-y-1">
                  {brandSearch && (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-left hover:bg-purple-100"
                      onClick={() => setSelectedBrand({ name: brandSearch })}
                    >
                      <Plus className="w-4 h-4 mr-2 text-green-600" />
                      Create "{brandSearch}"
                    </Button>
                  )}
                  
                  {filteredBrands.map((brand: any) => (
                    <Button
                      key={brand.id}
                      variant="ghost"
                      className={`w-full justify-start text-left hover:bg-purple-100 ${
                        selectedBrand?.id === brand.id ? 'bg-purple-200' : ''
                      }`}
                      onClick={() => setSelectedBrand(brand)}
                    >
                      <Shirt className="w-4 h-4 mr-2 text-purple-600" />
                      {brand.name}
                    </Button>
                  ))}
                </div>

                {/* Create tag button */}
                {selectedBrand && (
                  <Button
                    onClick={handleCreateTag}
                    disabled={createTagMutation.isPending}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 rounded-lg"
                  >
                    Tag "{selectedBrand.name}"
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}