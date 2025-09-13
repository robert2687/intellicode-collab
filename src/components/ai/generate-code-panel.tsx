'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateCodeFromDescription } from '@/ai/flows/generate-code-from-description';
import { Sparkles, Loader, Copy, Check, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '../ui/label';

interface GenerateCodePanelProps {
  onCodeChange: (newCode: string) => void;
}

const languages = ["javascript", "python", "typescript", "html", "css", "java", "csharp", "go", "rust"];

export function GenerateCodePanel({ onCodeChange }: GenerateCodePanelProps) {
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedCode('');
    try {
      const result = await generateCodeFromDescription({ description, language });
      setGeneratedCode(result.code);
    } catch (e: any) {
      setError('Failed to generate code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleInsert = () => {
    onCodeChange(generatedCode);
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Generate code snippets from a natural language description.</p>
      
      <div className="space-y-2">
        <Label htmlFor="description-textarea">Description</Label>
        <Textarea 
          id="description-textarea"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="e.g., a React component for a login form"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="language-select-gen">Programming Language</Label>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger id="language-select-gen">
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map(lang => (
              <SelectItem key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Button onClick={handleGenerate} disabled={isLoading || !description}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
        Generate Code
      </Button>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {generatedCode && (
        <ScrollArea className="flex-1">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <CardTitle className="text-base">Generated Code</CardTitle>
              <Button variant="ghost" size="icon" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </CardHeader>
            <CardContent className='p-4 pt-0'>
              <pre className="text-xs font-code bg-background p-2 rounded-md overflow-x-auto">{generatedCode}</pre>
              <Button onClick={handleInsert} className="w-full mt-2">Insert into Editor</Button>
            </CardContent>
          </Card>
        </ScrollArea>
      )}
    </div>
  );
}
