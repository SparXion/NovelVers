import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StickyNote, Save, FileUp } from "lucide-react";

export default function NotesApp() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">Notes & Ideas</CardTitle>
        <CardDescription className="text-muted-foreground">Jot down fleeting ideas, research snippets, character dialogues, or anything related to your NovelVerse.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="note-title" className="font-headline text-accent">Note Title / Tag</Label>
          <Input id="note-title" placeholder="e.g., Plot twist for Chapter 5, Spaceship design idea" className="font-body"/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="note-content" className="font-headline text-accent">Content</Label>
          <Textarea 
            id="note-content" 
            placeholder="Capture your thoughts, references, or research material here..." 
            rows={18} 
            className="font-body text-base leading-relaxed bg-input/50 border-border focus:bg-input focus:border-accent"
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-3 pt-6">
        <Button variant="outline">
          <FileUp className="mr-2 h-5 w-5" /> Load Note
        </Button>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Save className="mr-2 h-5 w-5" /> Save Note
        </Button>
      </CardFooter>
    </Card>
  );
}
