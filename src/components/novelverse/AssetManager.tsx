
"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import VisualizerForm from "./VisualizerForm";
import NextImage from 'next/image'; // Renamed to avoid conflict
import type { GenerateNovelAssetImageOutput } from '@/ai/flows/generate-novel-asset-image';
import { ImageIcon, PlusCircle, Edit3, Trash2, Sparkles, UploadCloud } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface Asset {
  id: string;
  name: string;
  type: string;
  description: string;
  imageUrl?: string;
}

export default function AssetManager() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isVisualizerModalOpen, setIsVisualizerModalOpen] = useState(false);
  
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [currentName, setCurrentName] = useState('');
  const [currentType, setCurrentType] = useState('');
  const [currentDescription, setCurrentDescription] = useState('');
  const [currentImageUrl, setCurrentImageUrl] = useState<string | undefined>(undefined);
  const { toast } = useToast();

  // Effect to populate form when editingAsset changes
  useEffect(() => {
    if (editingAsset) {
      setCurrentName(editingAsset.name);
      setCurrentType(editingAsset.type);
      setCurrentDescription(editingAsset.description);
      setCurrentImageUrl(editingAsset.imageUrl);
      setIsFormModalOpen(true);
    } else {
      // Reset form for new asset
      setCurrentName('');
      setCurrentType('');
      setCurrentDescription('');
      setCurrentImageUrl(undefined);
    }
  }, [editingAsset]);


  const openNewAssetForm = () => {
    setEditingAsset(null); // Ensure we are not editing
    setIsFormModalOpen(true);
  };

  const openEditAssetForm = (asset: Asset) => {
    setEditingAsset(asset);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File Too Large",
          description: "Please upload an image smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentImageUrl(reader.result as string);
        toast({ title: "Image Selected", description: "Image preview updated. Save the asset to confirm." });
      };
      reader.onerror = () => {
        toast({
          title: "Error Reading File",
          description: "Could not read the selected image file.",
          variant: "destructive",
        });
      }
      reader.readAsDataURL(file);
    }
     // Reset file input to allow selecting the same file again if needed
    event.target.value = '';
  };

  const handleFormSubmit = () => {
    if (!currentName.trim() || !currentType.trim()) {
      toast({ title: "Missing Information", description: "Asset Name and Type are required.", variant: "destructive" });
      return;
    }

    if (editingAsset) { // Editing existing asset
      setAssets(assets.map(a => a.id === editingAsset.id ? { ...a, name: currentName, type: currentType, description: currentDescription, imageUrl: currentImageUrl } : a));
      toast({ title: "Asset Updated", description: `"${currentName}" has been successfully updated.` });
    } else { // Creating new asset
      const newAsset: Asset = { id: Date.now().toString(), name: currentName, type: currentType, description: currentDescription, imageUrl: currentImageUrl };
      setAssets(prev => [...prev, newAsset]);
      toast({ title: "Asset Created", description: `"${currentName}" has been successfully added.` });
    }
    setIsFormModalOpen(false);
    setEditingAsset(null); // Reset editing state
  };

  const handleDeleteAsset = (assetId: string) => {
    setAssets(assets.filter(a => a.id !== assetId));
    toast({ title: "Asset Deleted", description: "The asset has been removed.", variant: "destructive" });
  };

  const openVisualizer = (asset?: Asset) => {
    if (asset) { 
      setEditingAsset(asset); 
    } else if (!editingAsset && !currentName.trim() && !currentDescription.trim()) { 
        toast({ title: "Asset Info Required", description: "Please enter an asset name or description before generating an image.", variant: "destructive"});
        return;
    }
    setIsVisualizerModalOpen(true);
  };

  const handleImageGenerated = (imageData: GenerateNovelAssetImageOutput) => {
    if (editingAsset) { 
      setAssets(prevAssets => prevAssets.map(asset =>
        asset.id === editingAsset.id ? { ...asset, imageUrl: imageData.imageUrl } : asset
      ));
      if (isFormModalOpen && editingAsset.name === currentName) {
        setCurrentImageUrl(imageData.imageUrl);
      }
    } else { 
       setCurrentImageUrl(imageData.imageUrl);
    }
    setIsVisualizerModalOpen(false);
    toast({ title: "AI Image Generated", description: "Image preview updated. Save the asset to confirm." });
  };


  return (
    <div className="space-y-8">
      <Card className="shadow-xl">
        <CardHeader className="flex flex-row justify-between items-center">
          <div>
            <CardTitle className="font-headline text-3xl text-primary">Asset Manager</CardTitle>
            <CardDescription className="text-muted-foreground">Design, manage, and visualize your novel's unique assets.</CardDescription>
          </div>
          <Button onClick={openNewAssetForm} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <PlusCircle className="mr-2 h-5 w-5" /> Add New Asset
          </Button>
        </CardHeader>
      </Card>

      <Dialog open={isFormModalOpen} onOpenChange={(isOpen) => { setIsFormModalOpen(isOpen); if (!isOpen) setEditingAsset(null); }}>
        <DialogContent className="sm:max-w-[525px] bg-card border-border shadow-2xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary">{editingAsset ? 'Edit Asset' : 'Create New Asset'}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {editingAsset ? 'Update the details for your asset.' : 'Add details for your new asset. You can upload or generate an image.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="asset-name-modal" className="font-headline text-accent">Name</Label>
              <Input id="asset-name-modal" value={currentName} onChange={e => setCurrentName(e.target.value)} placeholder="e.g., The Starfire Lance" className="font-body"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="asset-type-modal" className="font-headline text-accent">Type</Label>
              <Input id="asset-type-modal" value={currentType} onChange={e => setCurrentType(e.target.value)} placeholder="e.g., Weapon, Vehicle, Ship" className="font-body"/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="asset-description-modal" className="font-headline text-accent">Description</Label>
              <Textarea id="asset-description-modal" value={currentDescription} onChange={e => setCurrentDescription(e.target.value)} className="font-body" placeholder="Detailed description of the asset" rows={4}/>
            </div>
            {currentImageUrl && (
               <div className="flex justify-center p-2 border border-dashed border-accent rounded-md bg-muted/50">
                 <NextImage src={currentImageUrl} alt={currentName || "Asset Image"} width={200} height={200} className="rounded-md shadow-md object-contain" data-ai-hint={currentType.toLowerCase().split(' ')[0] || "asset image"}/>
               </div>
            )}
             <Input
                type="file"
                id="asset-image-upload-input-modal"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
          </div>
           <div className="flex flex-col sm:flex-row justify-between items-center mt-4 pt-4 border-t border-border gap-2">
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" onClick={() => document.getElementById('asset-image-upload-input-modal')?.click()} className="flex-1 sm:flex-initial text-foreground border-input hover:bg-muted/50">
                <UploadCloud className="mr-2 h-4 w-4" /> {currentImageUrl ? 'Replace Upload' : 'Upload Image'}
              </Button>
              <Button variant="outline" onClick={() => openVisualizer(editingAsset)} className="flex-1 sm:flex-initial text-accent border-accent hover:bg-accent/10">
                  <Sparkles className="mr-2 h-4 w-4" /> {currentImageUrl ? 'Generate New AI' : 'Generate AI'}
              </Button>
            </div>
            <Button onClick={handleFormSubmit} className="w-full sm:w-auto bg-primary hover:bg-primary/90">{editingAsset ? 'Save Changes' : 'Create Asset'}</Button>
           </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isVisualizerModalOpen} onOpenChange={setIsVisualizerModalOpen}>
          <DialogContent className="sm:max-w-[480px] bg-card border-border shadow-2xl p-0">
              <VisualizerForm 
                onImageGenerated={handleImageGenerated} 
                initialPrompt={editingAsset?.description || currentDescription || editingAsset?.name || currentName || ''}
              />
          </DialogContent>
      </Dialog>

      {assets.length === 0 && (
        <Card className="text-center py-12 bg-card shadow-lg">
          <CardContent className="flex flex-col items-center gap-4">
            <ImageIcon className="w-16 h-16 text-muted-foreground" />
            <p className="text-xl font-headline text-muted-foreground">No assets yet.</p>
            <p className="text-muted-foreground">Click "Add New Asset" to start building your collection.</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map(asset => (
          <Card key={asset.id} className="flex flex-col shadow-lg hover:shadow-accent/30 transition-shadow duration-300 bg-card border-border">
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary">{asset.name}</CardTitle>
              <CardDescription className="text-muted-foreground">{asset.type}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col items-center">
              {asset.imageUrl ? (
                <NextImage src={asset.imageUrl} alt={asset.name} width={300} height={200} className="rounded-md object-cover w-full h-48 mb-4 shadow-md border border-accent/30" data-ai-hint={asset.type.toLowerCase().split(' ')[0] || "asset"} />
              ) : (
                <div className="w-full h-48 mb-4 bg-muted/50 rounded-md flex items-center justify-center text-muted-foreground border border-dashed border-border">
                  <ImageIcon className="w-12 h-12" />
                </div>
              )}
              <p className="text-sm font-body text-foreground/80 line-clamp-3">{asset.description}</p>
            </CardContent>
            <CardFooter className="grid grid-cols-3 gap-2 pt-4 border-t border-border mt-auto">
              <Button variant="outline" size="sm" onClick={() => openEditAssetForm(asset)} className="text-primary border-primary hover:bg-primary/10">
                <Edit3 className="mr-1 h-4 w-4 sm:mr-2" /> <span className="hidden sm:inline">Edit</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => openVisualizer(asset)} className="text-accent border-accent hover:bg-accent/10">
                <Sparkles className="mr-1 h-4 w-4 sm:mr-2" /> <span className="hidden sm:inline">Image</span>
              </Button>
              <Button variant="destructiveOutline" size="sm" onClick={() => handleDeleteAsset(asset.id)}>
                <Trash2 className="mr-1 h-4 w-4 sm:mr-2" /> <span className="hidden sm:inline">Delete</span>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
