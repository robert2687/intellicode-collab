'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { AppSidebar } from '@/components/app-sidebar';
import { MainPanel } from '@/components/main-panel';
import { AIPanel } from '@/components/ai/ai-panel';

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
  const [code, setCode] = useState<string>(initialCode);

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar />
        <main className="flex flex-1 gap-4 p-4 overflow-hidden">
          <MainPanel code={code} onCodeChange={setCode} />
          <AIPanel code={code} onCodeChange={setCode} />
        </main>
      </div>
    </div>
  );
}
