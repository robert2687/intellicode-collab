'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExplainCodePanel } from './explain-code-panel';
import { FixCodePanel } from './fix-code-panel';
import { SuggestImprovementsPanel } from './suggest-improvements-panel';
import { GenerateCodePanel } from './generate-code-panel';
import { Bot } from 'lucide-react';
import { GenerateApplicationPanel } from './generate-application-panel';
import { CaptionImagePanel } from './caption-image-panel';

interface AIPanelProps {
  code: string;
  onCodeChange: (code: string) => void;
}

export function AIPanel({ code, onCodeChange }: AIPanelProps) {
  return (
    <aside className="flex flex-col gap-4 rounded-lg border bg-card p-4 shrink-0 h-full">
      <div className="flex items-center gap-2">
        <Bot className="h-6 w-6 text-primary" />
        <h2 className="font-headline text-lg font-bold">AI Assistant</h2>
      </div>
      <Tabs defaultValue="explain" className="flex flex-1 flex-col overflow-hidden">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="explain">Explain</TabsTrigger>
          <TabsTrigger value="fix">Fix</TabsTrigger>
          <TabsTrigger value="improve">Improve</TabsTrigger>
          <TabsTrigger value="generate">Generate</TabsTrigger>
          <TabsTrigger value="architect">Architect</TabsTrigger>
          <TabsTrigger value="caption">Captioner</TabsTrigger>
        </TabsList>
        <TabsContent value="explain" className="flex-1 overflow-auto mt-4">
          <ExplainCodePanel code={code} />
        </TabsContent>
        <TabsContent value="fix" className="flex-1 overflow-auto mt-4">
          <FixCodePanel code={code} onCodeChange={onCodeChange} />
        </TabsContent>
        <TabsContent value="improve" className="flex-1 overflow-auto mt-4">
          <SuggestImprovementsPanel code={code} />
        </TabsContent>
        <TabsContent value="generate" className="flex-1 overflow-auto mt-4">
          <GenerateCodePanel onCodeChange={onCodeChange} />
        </TabsContent>
        <TabsContent value="architect" className="flex-1 overflow-auto mt-4">
            <GenerateApplicationPanel onCodeChange={onCodeChange} />
        </TabsContent>
        <TabsContent value="caption" className="flex-1 overflow-auto mt-4">
            <CaptionImagePanel />
        </TabsContent>
      </Tabs>
    </aside>
  );
}
