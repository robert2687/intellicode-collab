'use client';

import { useState, useEffect } from 'react';

const PREVIEW_STORAGE_KEY = 'intellicode-collab-preview-code';

export default function PreviewPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const scriptId = 'preview-script';
    // Remove existing script if it exists
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }
    
    // Clear console
    console.clear();

    const code = localStorage.getItem(PREVIEW_STORAGE_KEY);
    if (code) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.innerHTML = `
        // Override console.log to output to the document body
        const originalLog = console.log;
        console.log = (...args) => {
          originalLog(...args);
          const output = document.createElement('pre');
          output.textContent = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
              return JSON.stringify(arg, null, 2);
            }
            return String(arg);
          }).join(' ');
          document.body.appendChild(output);
        };

        try {
          ${code}
        } catch (e) {
          console.error(e);
          const errorOutput = document.createElement('pre');
          errorOutput.style.color = 'red';
          errorOutput.textContent = e;
          document.body.appendChild(errorOutput);
        }
      `;
      document.body.appendChild(script);
    }
    
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === PREVIEW_STORAGE_KEY) {
        window.location.reload();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };

  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <div style={{ fontFamily: 'monospace', whiteSpace: 'pre-wrap', padding: '1rem', color: 'hsl(var(--foreground))', background: 'hsl(var(--background))' }}>
    </div>
  );
}
