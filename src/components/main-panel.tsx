import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CodeEditor } from "@/components/code-editor"
import { Terminal } from "@/components/terminal"

interface MainPanelProps {
  code: string;
  onCodeChange: (code: string) => void;
}

export function MainPanel({ code, onCodeChange }: MainPanelProps) {
  return (
    <div className="flex flex-1 flex-col rounded-lg border bg-card overflow-hidden">
      <Tabs defaultValue="editor" className="flex h-full flex-col">
        <TabsList className="m-2 self-start bg-transparent border-0 p-0">
          <TabsTrigger value="editor" className="data-[state=active]:bg-card data-[state=active]:shadow-none data-[state=active]:border-b rounded-none border-b-2 border-transparent data-[state=active]:border-primary">Editor</TabsTrigger>
          <TabsTrigger value="terminal" className="data-[state=active]:bg-card data-[state=active]:shadow-none data-[state=active]:border-b rounded-none border-b-2 border-transparent data-[state=active]:border-primary">Terminal</TabsTrigger>
        </TabsList>
        <TabsContent value="editor" className="flex-1 overflow-auto p-0 m-0 mt-0 ring-offset-0 focus-visible:ring-0">
          <CodeEditor code={code} onCodeChange={onCodeChange} />
        </TabsContent>
        <TabsContent value="terminal" className="flex-1 overflow-auto p-0 m-0 mt-0 ring-offset-0 focus-visible:ring-0">
          <Terminal />
        </TabsContent>
      </Tabs>
    </div>
  )
}
