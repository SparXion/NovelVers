
"use client";
import { useState } from 'react';
import type { CheckLoreConsistencyInput } from '@/ai/flows/check-lore-consistency'; // Output type not strictly needed here
import { checkLoreConsistency } from '@/ai/flows/check-lore-consistency';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle, AlertTriangle, Bot } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from "@/hooks/use-toast";


export default function LoreConsistencyTool() {
  const [lore, setLore] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lore.trim()) {
      setError("Lore input cannot be empty.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const input: CheckLoreConsistencyInput = { novelLore: lore };
      const result = await checkLoreConsistency(input);
      setReport(result.consistencyReport);
      toast({
        title: "Lore Analysis Complete!",
        description: "The AI has reviewed your lore for consistency.",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to check lore consistency. Please try again.';
      setError(errorMessage);
      toast({
        title: "Error Analyzing Lore",
        description: errorMessage,
        variant: "destructive",
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-accent flex items-center">
          <Bot className="mr-3 h-8 w-8" /> AI Lore Consistency Checker
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Paste your novel lore below. The AI will meticulously analyze it for inconsistencies, timeline conflicts, and discrepancies, providing a detailed report for your review.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="novel-lore" className="font-headline text-accent text-lg">Novel Lore Input</Label>
            <Textarea
              id="novel-lore"
              value={lore}
              onChange={(e) => setLore(e.target.value)}
              placeholder="Enter your comprehensive novel lore here: character bios, timelines, world rules, event sequences, etc..."
              required
              rows={18}
              className="font-body text-base leading-relaxed bg-input/50 border-border focus:bg-input focus:border-accent"
            />
          </div>
          {error && <p className="text-sm text-destructive font-body flex items-center"><AlertTriangle className="mr-2 h-4 w-4" />{error}</p>}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full text-lg py-3 bg-primary hover:bg-primary/90 text-primary-foreground">
            {isLoading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : <><CheckCircle className="mr-2 h-6 w-6" />Analyze Lore Consistency</>}
          </Button>
        </CardFooter>
      </form>
      {report && (
        <Card className="mt-8 border-accent shadow-inner">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-accent flex items-center">
             <Bot className="mr-2 h-6 w-6"/> AI Consistency Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] w-full rounded-md border border-dashed border-accent p-4 bg-muted/50">
              <pre className="whitespace-pre-wrap font-body text-sm text-foreground">{report}</pre>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </Card>
  );
}
