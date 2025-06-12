import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, FileUp } from "lucide-react";

export default function NovelWriter() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">Novel Writer</CardTitle>
        <CardDescription className="text-muted-foreground">Craft your story, chapter by chapter, in an immersive environment.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="chapter-title" className="text-lg font-headline text-accent">Chapter Title</Label>
          <Input id="chapter-title" type="text" placeholder="Enter chapter title" className="text-lg font-body" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="novel-content" className="text-lg font-headline text-accent">Content</Label>
          <Textarea 
            id="novel-content" 
            placeholder="Start writing your novel here..." 
            rows={25} 
            className="font-body text-base leading-relaxed bg-input/50 border-border focus:bg-input focus:border-accent"
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-3 pt-6">
        <Button variant="outline">
          <FileUp className="mr-2 h-5 w-5" /> Load Chapter
        </Button>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Save className="mr-2 h-5 w-5" /> Save Chapter
        </Button>
      </CardFooter>
    </Card>
  );
}
