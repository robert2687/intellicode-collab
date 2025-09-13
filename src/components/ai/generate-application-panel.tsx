'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { prototypeApp, PrototypeAppOutput } from '@/ai/flows/prototype-app';
import { Rocket, Loader, Copy, Check, Terminal, Image as ImageIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';

interface GenerateApplicationPanelProps {
  onCodeChange: (newCode: string) => void;
}

export function GenerateApplicationPanel({ onCodeChange }: GenerateApplicationPanelProps) {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [result, setResult] = useState<PrototypeAppOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setImage(event.target.files[0]);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      let imageDataUri: string | undefined = undefined;
      if (image) {
        imageDataUri = await fileToDataUri(image);
      }
      const res = await prototypeApp({ description, imageDataUri });
      setResult(res);
    } catch (e: any) {
      setError('Failed to generate application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApply = () => {
    if (result) {
        onCodeChange(result.code);
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Generate an entire application from a description and an optional image.</p>
      
      <div className="space-y-2">
        <Label htmlFor="app-description-textarea">Application Description</Label>
        <Textarea 
          id="app-description-textarea"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="e.g., A simple to-do list app with a text input and a list of tasks."
          rows={6}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="image-upload">Visual Inspiration (Optional)</Label>
        <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
            <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
        </div>
      </div>
      
      <Button onClick={handleGenerate} disabled={isLoading || !description}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Rocket className="mr-2 h-4 w-4" />}
        Prototype with AI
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
                <CardTitle className="text-base">Generated Code for page.tsx</CardTitle>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent className='p-4 pt-0'>
                <pre className="text-xs font-code bg-background p-2 rounded-md overflow-x-auto">{result.code}</pre>
                <Button onClick={handleApply} className="w-full mt-2">Replace Editor Content</Button>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
