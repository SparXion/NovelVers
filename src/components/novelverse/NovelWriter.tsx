
"use client";
import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { PlusCircle, Trash2, Bot, Loader2, Wand2, FileText, ChevronRight, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { GenerateNovelStructureInput, GenerateNovelStructureOutput, NovelStructureType } from '@/ai/flows/generate-novel-structure-flow';
import { generateNovelStructure } from '@/ai/flows/generate-novel-structure-flow';
import { Separator } from '@/components/ui/separator';

interface Chapter {
  id: string;
  title: string;
  summary: string;
  content: string;
}

// Re-defined locally as it's no longer exported from the 'use server' file
const novelStructureTypeOptions: NovelStructureType[] = ["THREE_ACT_STRUCTURE", "HERO_JOURNEY", "CUSTOM_THEME"];


export default function NovelWriter() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null);
  const [isLoadingAiStructure, setIsLoadingAiStructure] = useState(false);
  const [aiStructureType, setAiStructureType] = useState<NovelStructureType>("THREE_ACT_STRUCTURE");
  const [aiCustomTheme, setAiCustomTheme] = useState('');
  const [aiNumChapters, setAiNumChapters] = useState<number>(12);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  const { toast } = useToast();

  const currentChapter = useMemo(() => {
    return chapters.find(ch => ch.id === currentChapterId) || null;
  }, [chapters, currentChapterId]);

  useEffect(() => {
    if (chapters.length > 0 && !currentChapterId) {
      setCurrentChapterId(chapters[0].id);
    }
  }, [chapters, currentChapterId]);

  const handleAddChapter = () => {
    const newChapter: Chapter = {
      id: crypto.randomUUID(),
      title: `New Chapter ${chapters.length + 1}`,
      summary: 'A brief summary of this chapter.',
      content: '',
    };
    setChapters(prev => [...prev, newChapter]);
    setCurrentChapterId(newChapter.id);
    toast({ title: "Chapter Added", description: newChapter.title });
  };

  const handleDeleteChapter = (chapterId: string) => {
    if (!chapterId) return;
    setChapters(prev => prev.filter(ch => ch.id !== chapterId));
    if (currentChapterId === chapterId) {
      setCurrentChapterId(chapters.length > 1 ? chapters.filter(ch => ch.id !== chapterId)[0]?.id || null : null);
    }
    toast({ title: "Chapter Deleted", variant: "destructive" });
  };

  const handleChapterTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (currentChapter) {
      setChapters(prev => prev.map(ch => ch.id === currentChapterId ? { ...ch, title: e.target.value } : ch));
    }
  };

  const handleChapterContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (currentChapter) {
      setChapters(prev => prev.map(ch => ch.id === currentChapterId ? { ...ch, content: e.target.value } : ch));
    }
  };
  
  const handleSelectChapter = (chapterId: string) => {
    setCurrentChapterId(chapterId);
  };

  const toggleChapterExpand = (chapterId: string) => {
    setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const handleGenerateAiStructure = async () => {
    setIsLoadingAiStructure(true);
    try {
      const input: GenerateNovelStructureInput = {
        structureType: aiStructureType,
        customTheme: aiStructureType === "CUSTOM_THEME" ? aiCustomTheme : undefined,
        numChapters: aiNumChapters,
      };
      const result = await generateNovelStructure(input);
      const newChapters: Chapter[] = result.chapters.map(ch => ({
        id: crypto.randomUUID(),
        title: ch.title,
        summary: ch.summary,
        content: '',
      }));
      setChapters(newChapters);
      setCurrentChapterId(newChapters[0]?.id || null);
      setExpandedChapters({}); // Collapse all chapters after generating new structure
      toast({ title: "AI Structure Generated!", description: `Generated ${newChapters.length} chapters.` });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate AI structure.";
      toast({ title: "Error", description: errorMessage, variant: "destructive" });
    } finally {
      setIsLoadingAiStructure(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-200px)] md:h-auto">
      <Card className="w-full md:w-1/3 lg:w-1/4 shadow-xl flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-accent flex items-center">
            <FileText className="mr-2 h-6 w-6" /> Chapters
          </CardTitle>
          <CardDescription className="text-muted-foreground">Manage your novel's chapters.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow overflow-hidden p-0">
          <ScrollArea className="h-full p-4">
            {chapters.length === 0 && (
              <p className="text-muted-foreground text-sm text-center py-4">No chapters yet. Add one or generate a structure!</p>
            )}
            <ul className="space-y-2">
              {chapters.map(chapter => (
                <li key={chapter.id} className={`rounded-md border ${currentChapterId === chapter.id ? 'border-accent bg-accent/10' : 'border-border hover:bg-muted/50'}`}>
                  <div 
                    className={`flex items-center justify-between p-3 cursor-pointer ${currentChapterId === chapter.id ? 'text-accent font-semibold' : 'text-foreground'}`}
                    onClick={() => handleSelectChapter(chapter.id)}
                  >
                    <span className="truncate flex-1" title={chapter.title}>{chapter.title}</span>
                    <div className="flex items-center">
                      <Button variant="ghost" size="icon" className="h-7 w-7 mr-1" onClick={(e) => { e.stopPropagation(); toggleChapterExpand(chapter.id); }}>
                        {expandedChapters[chapter.id] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive/70 hover:text-destructive" onClick={(e) => { e.stopPropagation(); handleDeleteChapter(chapter.id); }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {expandedChapters[chapter.id] && (
                    <div className="p-3 border-t border-border bg-card">
                      <p className="text-xs text-muted-foreground italic line-clamp-3" title={chapter.summary}>{chapter.summary || "No summary provided."}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t border-border">
          <Button onClick={handleAddChapter} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <PlusCircle className="mr-2 h-5 w-5" /> Add New Chapter
          </Button>
        </CardFooter>
      </Card>

      <div className="flex-grow flex flex-col gap-6">
        <Card className="shadow-xl flex-grow flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-accent">Novel Editor</CardTitle>
            <CardDescription className="text-muted-foreground">
              {currentChapter ? `Editing: ${currentChapter.title}` : "Select or create a chapter to start writing."}
            </CardDescription>
          </CardHeader>
          {currentChapter ? (
            <>
              <CardContent className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-1">
                  <Label htmlFor="chapter-title-editor" className="text-lg font-headline text-accent">Chapter Title</Label>
                  <Input 
                    id="chapter-title-editor" 
                    type="text" 
                    placeholder="Enter chapter title" 
                    value={currentChapter.title}
                    onChange={handleChapterTitleChange}
                    className="text-lg font-body" 
                  />
                </div>
                 {currentChapter.summary && (
                  <div className="p-2 bg-muted/30 rounded-md border border-dashed border-border">
                    <p className="text-xs text-muted-foreground italic"><strong className="text-accent/80">AI Summary:</strong> {currentChapter.summary}</p>
                  </div>
                )}
                <div className="space-y-1 flex-grow flex flex-col">
                  <Label htmlFor="novel-content-editor" className="text-lg font-headline text-accent">Content</Label>
                  <Textarea 
                    id="novel-content-editor" 
                    placeholder="Start writing your chapter here..." 
                    value={currentChapter.content}
                    onChange={handleChapterContentChange}
                    className="font-body text-base leading-relaxed bg-input/50 border-border focus:bg-input focus:border-accent flex-grow"
                  />
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <p className="text-muted-foreground text-lg">Select a chapter or generate a structure to begin.</p>
            </CardContent>
          )}
        </Card>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-accent flex items-center">
              <Bot className="mr-2 h-6 w-6" /> AI Chapter Structure Generator
            </CardTitle>
            <CardDescription className="text-muted-foreground">Let AI help you outline your novel.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="ai-structure-type" className="font-headline text-accent">Structure Type</Label>
                <Select value={aiStructureType} onValueChange={(value) => setAiStructureType(value as NovelStructureType)}>
                  <SelectTrigger id="ai-structure-type">
                    <SelectValue placeholder="Select structure type" />
                  </SelectTrigger>
                  <SelectContent>
                    {novelStructureTypeOptions.map(option => (
                      <SelectItem key={option} value={option}>
                        {option.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="ai-num-chapters" className="font-headline text-accent">Number of Chapters (approx.)</Label>
                <Input 
                  id="ai-num-chapters" 
                  type="number" 
                  value={aiNumChapters} 
                  onChange={(e) => setAiNumChapters(Math.max(5, Math.min(50, parseInt(e.target.value,10) || 12)))} 
                  min="5" max="50"
                />
              </div>
            </div>
            {aiStructureType === "CUSTOM_THEME" && (
              <div>
                <Label htmlFor="ai-custom-theme" className="font-headline text-accent">Custom Theme/Genre</Label>
                <Input 
                  id="ai-custom-theme" 
                  placeholder="e.g., Cyberpunk detective story in Neo-Tokyo" 
                  value={aiCustomTheme}
                  onChange={(e) => setAiCustomTheme(e.target.value)}
                />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateAiStructure} disabled={isLoadingAiStructure} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              {isLoadingAiStructure ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
              Generate AI Structure
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
