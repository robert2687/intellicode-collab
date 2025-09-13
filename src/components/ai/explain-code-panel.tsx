'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { explainCodeSnippet } from '@/ai/flows/explain-code-snippet';
import { Wand2, Loader, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ExplainCodePanelProps {
  code: string;
}

export function ExplainCodePanel({ code }: ExplainCodePanelProps) {
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async () => {
    setIsLoading(true);
    setError(null);
    setExplanation('');
    try {
      const result = await explainCodeSnippet({ code });
      setExplanation(result.explanation);
    } catch (e: any) {
      setError('Failed to get explanation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Get a plain language explanation of the code in the editor.</p>
      <Button onClick={handleExplain} disabled={isLoading || !code}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
        Explain Code
      </Button>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {explanation && (
        <ScrollArea className="flex-1 rounded-md border p-4 text-sm">
          <pre className="whitespace-pre-wrap font-body">{explanation}</pre>
        </ScrollArea>
      )}
    </div>
  );
}
