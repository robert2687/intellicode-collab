'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { fixCodeErrors, FixCodeErrorsOutput } from '@/ai/flows/fix-code-errors';
import { Wrench, Loader, Copy, Check, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FixCodePanelProps {
  code: string;
  onCodeChange: (newCode: string) => void;
}

export function FixCodePanel({ code, onCodeChange }: FixCodePanelProps) {
  const [result, setResult] = useState<FixCodeErrorsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFix = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fixCodeErrors({ code });
      setResult(res);
    } catch (e: any) {
      setError('Failed to fix errors. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.correctedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const handleApply = () => {
    if (result) {
        onCodeChange(result.correctedCode);
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Automatically detect and correct errors in your code.</p>
      <Button onClick={handleFix} disabled={isLoading || !code}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Wrench className="mr-2 h-4 w-4" />}
        Find & Fix Errors
      </Button>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <ScrollArea className="flex-1">
          <div className="space-y-4">
            <Card>
              <CardHeader className='p-4'>
                <CardTitle className="text-base">Explanation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm p-4 pt-0">
                <p>{result.explanation}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between p-4">
                <CardTitle className="text-base">Corrected Code</CardTitle>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent className='p-4 pt-0'>
                <pre className="text-xs font-code bg-background p-2 rounded-md overflow-x-auto">{result.correctedCode}</pre>
                <Button onClick={handleApply} className="w-full mt-2">Apply Fix</Button>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
