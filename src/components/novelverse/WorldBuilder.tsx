import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Globe2, Save } from "lucide-react";

export default function WorldBuilder() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-accent">World Builder</CardTitle>
        <CardDescription className="text-muted-foreground">Define the vast galaxies, intricate planets, and significant historical events of your universe.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="lore-element-name" className="font-headline text-accent">Element Name</Label>
            <Input id="lore-element-name" placeholder="e.g., Xylos Galaxy, Planet Terra Nova, The Great Cataclysm" className="font-body"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="lore-element-type" className="font-headline text-accent">Element Type</Label>
            <Input id="lore-element-type" placeholder="e.g., Galaxy, Planet, Star System, Historical Event, Faction" className="font-body"/>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="lore-description" className="font-headline text-accent">Description & Details</Label>
          <Textarea id="lore-description" placeholder="Describe its history, geography, culture, inhabitants, technological level, significance in the narrative..." rows={8} className="font-body"/>
        </div>
        <div className="space-y-2">
          <Label htmlFor="lore-timeline" className="font-headline text-accent">Timeline & Key Dates</Label>
          <Textarea id="lore-timeline" placeholder="List important dates, periods, and events related to this element. How does it fit into the grander timeline?" rows={5} className="font-body"/>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end pt-6">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Save className="mr-2 h-5 w-5" /> Save World Element
        </Button>
      </CardFooter>
    </Card>
  );
}
