import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UserPlus, Save } from "lucide-react";

export default function CharacterTracker() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-accent">Character Tracker</CardTitle>
        <CardDescription className="text-muted-foreground">Develop your characters, their intricate stories, and dynamic relationships.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="char-name" className="font-headline text-accent">Character Name</Label>
            <Input id="char-name" placeholder="e.g., Captain Eva Rostova" className="font-body"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="char-role" className="font-headline text-accent">Role/Archetype</Label>
            <Input id="char-role" placeholder="e.g., Protagonist, Mentor, Antagonist" className="font-body"/>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="char-description" className="font-headline text-accent">Description & Backstory</Label>
          <Textarea id="char-description" placeholder="Detailed physical description, personality traits, history, motivations, fears, and goals..." rows={6} className="font-body"/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="char-relationships" className="font-headline text-accent">Relationships</Label>
          <Textarea id="char-relationships" placeholder="e.g., Allies with Jax (loyal companion), Rival of Zorgon (childhood enemy), Mentored by Elara (wise elder)" rows={4} className="font-body"/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="char-timeline" className="font-headline text-accent">Key Timeline Events & Character Arc</Label>
          <Textarea id="char-timeline" placeholder="List significant events, turning points, and the evolution of the character's arc throughout the story" rows={5} className="font-body"/>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end pt-6">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Save className="mr-2 h-5 w-5" /> Save Character
        </Button>
      </CardFooter>
    </Card>
  );
}
