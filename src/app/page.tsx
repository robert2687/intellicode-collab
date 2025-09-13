'use client';
import { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { generateApp } from '@/ai/flows/generateApp';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [initialUserPrompt, setInitialUserPrompt] = useState('');
  const [prompt, setPrompt] = useState('');
  const [refinementPrompt, setRefinementPrompt] = useState('');
  const [activeTab, setActiveTab] = useState('preview');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState('');
  const [isClient, setIsClient] = useState(false);

  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const previewFrameRef = useRef<HTMLIFrameElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  function handleEditorDidMount(editor: editor.IStandaloneCodeEditor) {
    editorRef.current = editor;
  }

  const handleGenerate = async () => {
    if (!prompt) {
      setError("Please enter a description for your application.");
      return;
    }
    setError('');
    setIsLoading(true);
    setGeneratedCode('');
    setInitialUserPrompt(prompt);

    try {
      const result = await generateApp({
        mode: 'generate',
        initialPrompt: prompt,
      });
      setGeneratedCode(result.code);
    } catch (e: any) {
      setError(e.message || "An error occurred during generation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async () => {
    if (!refinementPrompt) {
      setError("Please enter a refinement request.");
      return;
    }
    if (!editorRef.current) {
        setError("Editor not initialized.");
        return;
    }
    setError('');
    setIsRefining(true);
    
    const currentCode = editorRef.current.getValue();

    try {
        const result = await generateApp({
            mode: 'refine',
            initialPrompt: initialUserPrompt,
            currentCode: currentCode,
            refinementRequest: refinementPrompt,
        });
        setGeneratedCode(result.code);
        setRefinementPrompt('');
    } catch (e: any) {
        setError(e.message || "An error occurred during refinement.");
    } finally {
        setIsRefining(false);
    }
  };

  const handleClear = () => {
    setPrompt('');
    setRefinementPrompt('');
    setGeneratedCode('');
    setError('');
    setInitialUserPrompt('');
  };

  const switchTab = (tab: string) => {
    if (generatedCode) {
      setActiveTab(tab);
    }
  };
  
  const copyCode = () => {
    if (editorRef.current) {
      navigator.clipboard.writeText(editorRef.current.getValue())
        .then(() => {
          toast({ title: "Code copied to clipboard!" });
        })
        .catch(() => {
          setError("Failed to copy code.");
        });
    }
  };

  const downloadCode = () => {
    if (editorRef.current) {
      const code = editorRef.current.getValue();
      const blob = new Blob([code], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ai-builder-studio-app.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };
  
  useEffect(() => {
    if (generatedCode && previewFrameRef.current) {
      const blob = new Blob([generatedCode], { type: 'text/html' });
      const objectURL = URL.createObjectURL(blob);
      previewFrameRef.current.src = objectURL;

      return () => {
        URL.revokeObjectURL(objectURL);
      };
    }
  }, [generatedCode]);

  if (!isClient) return null;

  return (
    <div className="flex flex-col h-screen font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 shadow-lg z-10">
        <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          AI Builder Studio
        </h1>
        <p className="text-center text-gray-400 text-sm mt-1">Generate and edit applications in a professional IDE, powered by AI.</p>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 overflow-hidden">
        <div className="flex flex-col bg-gray-800 rounded-xl shadow-2xl overflow-hidden ring-1 ring-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-indigo-300">1. Describe Your Application</h2>
            <p className="text-sm text-gray-400 mt-1">Start with the main concept. You can refine it or edit the code directly.</p>
          </div>
          <div className="flex-grow p-6 flex flex-col">
            <textarea
              id="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full flex-grow p-4 bg-gray-900/50 rounded-lg border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none placeholder-gray-500"
              placeholder="E.g., 'Create a simple to-do list application with a dark, minimalist design.'"
            />
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Examples:</h3>
              <div className="flex flex-wrap gap-2">
                {['Calculator', 'Weather App', 'Joke Generator'].map(p => (
                  <button key={p} onClick={() => setPrompt(`Create an application for a '${p}'. The application should be visually appealing, modern, and fully functional. Use a dark theme.`)} className="example-prompt text-xs bg-gray-700 hover:bg-indigo-600 px-3 py-1 rounded-full transition-colors">{p}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-gray-700 space-y-3">
            <button onClick={handleClear} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center transition-colors duration-200">
              <Trash2Icon className="w-5 h-5 mr-2" />
              Clear All
            </button>
            <button onClick={handleGenerate} disabled={isLoading} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoading ? (
                <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              ) : (
                <SparklesIcon className="w-5 h-5 mr-2" />
              )}
              <span>{isLoading ? 'Generating...' : 'Generate Application'}</span>
            </button>
            {error && <div className="text-red-400 text-sm pt-2 text-center">{error}</div>}
          </div>
        </div>

        <div className="flex flex-col bg-gray-800 rounded-xl shadow-2xl overflow-hidden ring-1 ring-gray-700">
          <div className="flex items-center justify-between border-b border-gray-700 pr-4">
            <div className="flex">
              <button onClick={() => switchTab('preview')} className={`tab-btn py-3 px-4 text-sm font-semibold border-b-2 transition-colors duration-200 ${activeTab === 'preview' ? 'border-indigo-500 text-indigo-300' : 'border-transparent text-gray-400'}`}>Preview</button>
              <button onClick={() => switchTab('code')} className={`tab-btn py-3 px-4 text-sm font-semibold border-b-2 transition-colors duration-200 ${activeTab === 'code' ? 'border-indigo-500 text-indigo-300' : 'border-transparent text-gray-400'}`}>Code Editor</button>
            </div>
            {generatedCode && (
              <div className="flex items-center gap-3">
                <button onClick={copyCode} title="Copy Code" className="p-2 rounded-md hover:bg-gray-700 transition-colors"><CopyIcon className="w-5 h-5 text-gray-400" /></button>
                <button onClick={downloadCode} title="Download HTML" className="p-2 rounded-md hover:bg-gray-700 transition-colors"><DownloadIcon className="w-5 h-5 text-gray-400" /></button>
              </div>
            )}
          </div>

          <div className="flex-grow bg-gray-900/50 relative overflow-hidden">
            {!generatedCode && !isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <CodeXmlIcon className="w-16 h-16 text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-400">Your App Preview Will Appear Here</h3>
                <p className="text-gray-500 mt-1">Enter a description and click 'Generate Application' to start.</p>
              </div>
            )}
            {isLoading && (
                <div className="w-full h-full p-4">
                    <div className="animate-pulse">
                        <div className="bg-gray-700 h-8 w-3/4 rounded-md mb-4"></div>
                        <div className="bg-gray-700 h-4 w-1/2 rounded-md mb-6"></div>
                        <div className="bg-gray-700 h-12 w-full rounded-md mb-4"></div>
                        <div className="bg-gray-700 h-12 w-full rounded-md"></div>
                    </div>
                </div>
            )}
             <iframe ref={previewFrameRef} className={`w-full h-full border-0 ${activeTab === 'preview' && generatedCode ? '' : 'hidden'}`} title="Application Preview"></iframe>
             <div className={`w-full h-full ${activeTab === 'code' && generatedCode ? '' : 'hidden'}`}>
                <Editor
                    height="100%"
                    language="html"
                    theme="vs-dark"
                    value={generatedCode}
                    onMount={handleEditorDidMount}
                    options={{ minimap: { enabled: false }, wordWrap: 'on' }}
                />
             </div>
          </div>

          {generatedCode && (
            <div className="p-4 border-t border-gray-700">
              <label htmlFor="refinement-input" className="text-sm font-semibold text-indigo-300">2. Refine Your Application</label>
              <div className="flex gap-2 mt-2">
                <input
                  id="refinement-input"
                  type="text"
                  value={refinementPrompt}
                  onChange={(e) => setRefinementPrompt(e.target.value)}
                  className="w-full p-2 bg-gray-900/50 rounded-lg border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="E.g., 'Change the button color to green.'"
                />
                <button onClick={handleRefine} disabled={isRefining} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg flex-shrink-0 disabled:opacity-50">
                  {isRefining ? 'Refining...' : 'Refine'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m12.728 0l.707-.707M6.343 17.657l-.707.707m12.728 0l.707.707M12 21v-1m-6.364-1.636l.707-.707m12.728 0l-.707.707" />
    </svg>
  );
}

function LoaderIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
    )
}

function Trash2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}

function CopyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function DownloadIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function CodeXmlIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </svg>
    )
}
