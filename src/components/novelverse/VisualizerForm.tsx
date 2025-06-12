"use client";
import { useState, useEffect } from 'react';
import type { GenerateNovelAssetImageInput, GenerateNovelAssetImageOutput } from '@/ai/flows/generate-novel-asset-image';
import { generateNovelAssetImage } from '@/ai/flows/generate-novel-asset-image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import NextImage from 'next/image'; // Renamed to avoid conflict
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface VisualizerFormProps {
  onImageGenerated: (imageData: GenerateNovelAssetImageOutput) => void;
  initialPrompt?: string;
}

export default function VisualizerForm({ onImageGenerated, initialPrompt }: VisualizerFormProps) {
  const [prompt, setPrompt] = useState(initialPrompt || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError("Prompt cannot be empty.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const input: GenerateNovelAssetImageInput = { assetDescription: prompt };
      const result = await generateNovelAssetImage(input);
      setGeneratedImage(result.imageUrl);
      onImageGenerated(result);
      toast({
        title: "Image Generated!",
        description: "The visual for your asset has been created.",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate image. Please try again.';
      setError(errorMessage);
      toast({
        title: "Error Generating Image",
        description: errorMessage,
        variant: "destructive",
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-accent shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-accent flex items-center">
          <Sparkles className="mr-2 h-6 w-6" /> Asset Visualizer
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Bring your asset to life! Describe it in detail to generate a unique visual representation.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="asset-prompt" className="font-headline text-foreground">Asset Description Prompt</Label>
            <Input
              id="asset-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A sleek, silver spaceship with glowing blue engines and intricate alien carvings"
              required
              className="font-body"
            />
          </div>
          {generatedImage && (
            <div className="mt-4 p-2 border border-dashed border-accent rounded-md bg-muted/50 flex justify-center">
              <NextImage src={generatedImage} alt="Generated asset" width={300} height={300} className="rounded-md shadow-md" data-ai-hint="generated asset"/>
            </div>
          )}
          {error && <p className="text-sm text-destructive font-body">{error}</p>}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <><Sparkles className="mr-2 h-5 w-5" />Generate Image</>}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
