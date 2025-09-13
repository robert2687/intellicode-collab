'use client';

import Editor from '@monaco-editor/react';
import { useTheme } from 'next-themes';

interface CodeEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
  language?: string;
}

export function CodeEditor({ code, onCodeChange, language = 'javascript' }: CodeEditorProps) {
  
  // Note: The theme is currently hardcoded to dark in layout.tsx.
  // If a theme switcher is added in the future, this will adapt.
  const editorTheme = 'vs-dark'; 

  return (
    <div className="h-full w-full">
      <Editor
        height="100%"
        language={language}
        theme={editorTheme}
        value={code}
        onChange={(value) => onCodeChange(value || '')}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
}
