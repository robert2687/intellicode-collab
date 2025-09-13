'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { AppSidebar } from '@/components/app-sidebar';
import { MainPanel } from '@/components/main-panel';
import { AIPanel } from '@/components/ai/ai-panel';
import { LivePreviewPanel } from '@/components/live-preview-panel';

const CODE_STORAGE_KEY = 'intellicode-collab-code';
const PREVIEW_STORAGE_KEY = 'intellicode-collab-preview-code';

const initialCode = `function factorial(n) {
  // A simple recursive function to calculate factorial
  if (n < 0) {
    return "Factorial is not defined for negative numbers";
  }
  if (n === 0) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}

const num = 5;
console.log(\`The factorial of \${num} is \${factorial(num)}\`);
`;

export default function Home() {
  const [code, setCode] = useState<string>('');
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    try {
      const savedCode = localStorage.getItem(CODE_STORAGE_KEY);
      if (savedCode) {
        setCode(savedCode);
        localStorage.setItem(PREVIEW_STORAGE_KEY, savedCode);
      } else {
        setCode(initialCode);
        localStorage.setItem(PREVIEW_STORAGE_KEY, initialCode);
      }
    } catch (e) {
      console.warn("Could not restore session from localStorage.", e);
      setCode(initialCode);
    }
  }, []);
  
  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (isClient) {
      try {
        localStorage.setItem(CODE_STORAGE_KEY, newCode);
        localStorage.setItem(PREVIEW_STORAGE_KEY, newCode);
      } catch (e) {
        console.warn("Could not save session to localStorage.", e);
      }
    }
  };
  
  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar />
        <main className="flex flex-1 gap-4 p-4 overflow-hidden">
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="flex flex-col gap-4 overflow-hidden">
              <MainPanel code={code} onCodeChange={handleCodeChange} />
              <LivePreviewPanel />
            </div>
            <div className="overflow-auto">
              <AIPanel code={code} onCodeChange={handleCodeChange} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
