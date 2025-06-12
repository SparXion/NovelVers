import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/novelverse/Header";
import NovelWriter from "@/components/novelverse/NovelWriter";
import CharacterTracker from "@/components/novelverse/CharacterTracker";
import AssetManager from "@/components/novelverse/AssetManager";
import WorldBuilder from "@/components/novelverse/WorldBuilder";
import LoreConsistencyTool from "@/components/novelverse/LoreConsistencyTool";
import NotesApp from "@/components/novelverse/NotesApp";
import { BookOpen, Users, Package, Globe2, Bot, StickyNote } from "lucide-react";

export default function NovelVersePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow p-4 md:p-8 container mx-auto">
        <Tabs defaultValue="novel-writer" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6 mb-6 md:mb-8 rounded-lg shadow-md bg-card border-border">
            <TabsTrigger value="novel-writer" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <BookOpen className="mr-2 h-5 w-5" /> Novel Writer
            </TabsTrigger>
            <TabsTrigger value="character-tracker" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <Users className="mr-2 h-5 w-5" /> Characters
            </TabsTrigger>
            <TabsTrigger value="asset-manager" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <Package className="mr-2 h-5 w-5" /> Assets
            </TabsTrigger>
            <TabsTrigger value="world-builder" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <Globe2 className="mr-2 h-5 w-5" /> World
            </TabsTrigger>
            <TabsTrigger value="lore-consistency" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <Bot className="mr-2 h-5 w-5" /> Lore AI
            </TabsTrigger>
            <TabsTrigger value="notes-app" className="py-3 font-headline text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10">
              <StickyNote className="mr-2 h-5 w-5" /> Notes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="novel-writer" className="mt-6">
            <NovelWriter />
          </TabsContent>
          <TabsContent value="character-tracker" className="mt-6">
            <CharacterTracker />
          </TabsContent>
          <TabsContent value="asset-manager" className="mt-6">
            <AssetManager />
          </TabsContent>
          <TabsContent value="world-builder" className="mt-6">
            <WorldBuilder />
          </TabsContent>
          <TabsContent value="lore-consistency" className="mt-6">
            <LoreConsistencyTool />
          </TabsContent>
          <TabsContent value="notes-app" className="mt-6">
            <NotesApp />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="text-center p-4 border-t border-border text-sm text-muted-foreground mt-auto">
        © {new Date().getFullYear()} NovelVerse. Your Creative Cosmos.
      </footer>
    </div>
  );
}
