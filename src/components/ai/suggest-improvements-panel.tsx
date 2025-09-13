'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { suggestCodeImprovements } from '@/ai/flows/suggest-code-improvements';
import { Lightbulb, Loader, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '../ui/label';

interface SuggestImprovementsPanelProps {
  code: string;
}

const languages = ["javascript", "python", "typescript", "java", "csharp", "go", "rust"];

export function SuggestImprovementsPanel({ code }: SuggestImprovementsPanelProps) {
  const [improvements, setImprovements] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    setIsLoading(true);
    setError(null);
    setImprovements('');
    try {
      const result = await suggestCodeImprovements({ code, programmingLanguage: language });
      setImprovements(result.improvements);
    } catch (e: any) {
      setError('Failed to get suggestions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Identify areas for improvement and get refactoring suggestions.</p>
      
      <div className="space-y-2">
        <Label htmlFor="language-select">Programming Language</Label>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger id="language-select">
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map(lang => (
              <SelectItem key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Button onClick={handleSuggest} disabled={isLoading || !code}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
        Suggest Improvements
      </Button>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {improvements && (
        <ScrollArea className="flex-1 rounded-md border p-4 text-sm">
          <pre className="whitespace-pre-wrap font-body">{improvements}</pre>
        </ScrollArea>
      )}
    </div>
  );
}
