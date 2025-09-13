import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function LivePreviewPanel() {
  const previewUrl = process.env.NEXT_PUBLIC_PREVIEW_URL || 'http://localhost:9002';

  return (
    <Card className="flex flex-1 flex-col overflow-hidden">
      <Tabs defaultValue="preview" className="flex h-full flex-col">
        <TabsList className="m-2 self-start bg-transparent border-0 p-0">
          <TabsTrigger
            value="preview"
            className="data-[state=active]:bg-card data-[state=active]:shadow-none data-[state=active]:border-b rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
          >
            Live Preview
          </TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="flex-1 overflow-auto p-0 m-0 mt-0 ring-offset-0 focus-visible:ring-0">
          <iframe src={previewUrl} className="w-full h-full border-0" title="Live Preview" />
        </TabsContent>
      </Tabs>
    </Card>
  );
}
