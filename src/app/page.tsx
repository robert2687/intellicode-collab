'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { AppSidebar } from '@/components/app-sidebar';
import { MainPanel } from '@/components/main-panel';
import { AIPanel } from '@/components/ai/ai-panel';
import { LivePreviewPanel } from '@/components/live-preview-panel';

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

const LOCAL_STORAGE_KEY = 'intellicode-collab-code';

export default function Home() {
  const [code, setCode] = useState<string>('');
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    try {
      const savedCode = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedCode) {
        setCode(savedCode);
      } else {
        setCode(initialCode);
      }
    } catch (e) {
      console.warn("Could not restore session from localStorage.", e);
      setCode(initialCode);
    }
  }, []);
  
  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, code);
      } catch (e) {
        console.warn("Could not save session to localStorage.", e);
      }
    }
  }, [code, isClient]);
  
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
              <MainPanel code={code} onCodeChange={setCode} />
              <LivePreviewPanel />
            </div>
            <div className="overflow-auto">
              <AIPanel code={code} onCodeChange={setCode} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
