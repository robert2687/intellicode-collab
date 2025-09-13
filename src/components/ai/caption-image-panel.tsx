'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateImageCaption } from '@/ai/flows/generate-image-caption';
import { ImagePlus, Loader, Terminal, Copy, Check } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import Image from 'next/image';

export function CaptionImagePanel() {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [caption, setCaption] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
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
    if (!image) return;

    setIsLoading(true);
    setError(null);
    setCaption('');
    try {
      const imageDataUri = await fileToDataUri(image);
      const res = await generateImageCaption({ imageDataUri });
      setCaption(res.caption);
    } catch (e: any) {
      setError('Failed to generate caption. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (caption) {
      navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-muted-foreground">Generate a descriptive caption for any image.</p>
      
      <div className="space-y-2">
        <Label htmlFor="image-upload-caption">Upload Image</Label>
        <Input id="image-upload-caption" type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
      </div>

      {imagePreview && (
          <div className="relative w-full aspect-video rounded-md overflow-hidden border">
            <Image src={imagePreview} alt="Image preview" fill style={{ objectFit: 'contain' }} />
          </div>
      )}
      
      <Button onClick={handleGenerate} disabled={isLoading || !image}>
        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <ImagePlus className="mr-2 h-4 w-4" />}
        Generate Caption
      </Button>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {caption && (
        <ScrollArea className="flex-1">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between p-4">
                <CardTitle className="text-base">Generated Caption</CardTitle>
                 <Button variant="ghost" size="icon" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent className='p-4 pt-0'>
                <p className="text-sm">{caption}</p>
              </CardContent>
            </Card>
        </ScrollArea>
      )}
    </div>
  );
}
