
"use client";
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StickyNote, UploadCloud, Copy, Trash2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Note {
  id: string;
  title: string;
  content: string;
  fileName?: string;
}

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNoteTitle, setCurrentNoteTitle] = useState('');
  const [currentNoteContent, setCurrentNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const { toast } = useToast();

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== "text/plain" && file.type !== "text/markdown") {
        toast({ title: "Invalid File Type", description: "Please upload a .txt or .md file.", variant: "destructive" });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const lines = text.split('\n');
        const title = lines[0] || file.name.replace(/\.(txt|md)$/i, '') || "Untitled Note";
        const content = lines.slice(1).join('\n');
        
        const newNote: Note = {
          id: crypto.randomUUID(),
          title,
          content,
          fileName: file.name,
        };
        setNotes(prev => [newNote, ...prev]);
        toast({ title: "Note Imported", description: `Imported "${title}".` });
      };
      reader.readAsText(file);
    }
    event.target.value = ''; // Reset file input
  };

  const handleSaveNote = () => {
    if (!currentNoteTitle.trim() && !currentNoteContent.trim()) {
      toast({ title: "Empty Note", description: "Cannot save an empty note.", variant: "destructive"});
      return;
    }
    const titleToSave = currentNoteTitle.trim() || "Untitled Note";

    if (editingNoteId) {
      setNotes(notes.map(n => n.id === editingNoteId ? { ...n, title: titleToSave, content: currentNoteContent } : n));
      toast({ title: "Note Updated", description: `"${titleToSave}" saved.` });
    } else {
      const newNote: Note = {
        id: crypto.randomUUID(),
        title: titleToSave,
        content: currentNoteContent,
      };
      setNotes([newNote, ...notes]);
      toast({ title: "Note Saved", description: `"${titleToSave}" created.` });
    }
    setCurrentNoteTitle('');
    setCurrentNoteContent('');
    setEditingNoteId(null);
  };

  const handleEditNote = (note: Note) => {
    setCurrentNoteTitle(note.title);
    setCurrentNoteContent(note.content);
    setEditingNoteId(note.id);
    toast({ title: "Editing Note", description: `Now editing "${note.title}".`});
  };

  const handleCancelEdit = () => {
    setCurrentNoteTitle('');
    setCurrentNoteContent('');
    setEditingNoteId(null);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(n => n.id !== noteId));
    toast({ title: "Note Deleted", variant: "destructive" });
    if (editingNoteId === noteId) {
      handleCancelEdit();
    }
  };

  const handleCopyContent = (content: string) => {
    navigator.clipboard.writeText(content)
      .then(() => toast({ title: "Content Copied!", description: "Note content copied to clipboard." }))
      .catch(() => toast({ title: "Copy Failed", description: "Could not copy content.", variant: "destructive" }));
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)] md:h-auto">
      <Card className="md:col-span-1 shadow-xl flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <StickyNote className="mr-2 h-6 w-6" /> Your Notes
          </CardTitle>
          <CardDescription className="text-muted-foreground">Import, create, and manage your ideas.</CardDescription>
           <div className="pt-2">
            <Input
                type="file"
                id="note-file-upload"
                className="hidden"
                accept=".txt,.md"
                onChange={handleFileImport}
              />
            <Button variant="outline" onClick={() => document.getElementById('note-file-upload')?.click()} className="w-full border-accent text-accent hover:bg-accent/10">
              <UploadCloud className="mr-2 h-5 w-5" /> Import Note (.txt, .md)
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-grow overflow-hidden p-0">
          <ScrollArea className="h-full p-4">
            {notes.length === 0 && (
              <p className="text-muted-foreground text-sm text-center py-4">No notes yet. Create one or import a file.</p>
            )}
            <ul className="space-y-3">
              {notes.map(note => (
                <li key={note.id} className={`p-3 rounded-lg border ${editingNoteId === note.id ? 'bg-primary/10 border-primary shadow-md' : 'bg-card hover:bg-muted/50 border-border'}`}>
                  <h3 className="font-semibold text-primary truncate" title={note.title}>{note.title}</h3>
                  {note.fileName && <p className="text-xs text-muted-foreground truncate italic">From: {note.fileName}</p>}
                  <p className="text-sm text-foreground/80 line-clamp-2 my-1">{note.content || "Empty note"}</p>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" onClick={() => handleEditNote(note)} className="text-xs">
                      {editingNoteId === note.id ? "Editing..." : "Edit"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleCopyContent(note.content)} className="text-xs">
                      <Copy className="mr-1 h-3 w-3" /> Copy
                    </Button>
                     <Button size="sm" variant="destructiveOutline" onClick={() => handleDeleteNote(note.id)} className="text-xs ml-auto">
                      <Trash2 className="mr-1 h-3 w-3" /> Delete
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 shadow-xl flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">{editingNoteId ? 'Edit Note' : 'Create New Note'}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {editingNoteId ? 'Modify your existing note.' : 'Jot down fleeting ideas, research snippets, or anything related to your NovelVerse.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 flex-grow flex flex-col">
          <div className="space-y-2">
            <Label htmlFor="note-title-editor" className="font-headline text-accent">Note Title</Label>
            <Input 
              id="note-title-editor" 
              placeholder="e.g., Plot twist for Chapter 5" 
              className="font-body"
              value={currentNoteTitle}
              onChange={(e) => setCurrentNoteTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2 flex-grow flex flex-col">
            <Label htmlFor="note-content-editor" className="font-headline text-accent">Content</Label>
            <Textarea 
              id="note-content-editor" 
              placeholder="Capture your thoughts, references, or research material here..." 
              className="font-body text-base leading-relaxed bg-input/50 border-border focus:bg-input focus:border-accent flex-grow"
              value={currentNoteContent}
              onChange={(e) => setCurrentNoteContent(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-3 pt-6">
          {editingNoteId && (
            <Button variant="outline" onClick={handleCancelEdit}>
              Cancel Edit
            </Button>
          )}
          <Button onClick={handleSaveNote} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <FileText className="mr-2 h-5 w-5" /> {editingNoteId ? 'Save Changes' : 'Save Note'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
