import { Textarea } from './ui/textarea';

interface CodeEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
}

export function CodeEditor({ code, onCodeChange }: CodeEditorProps) {
  return (
    <div className="h-full w-full p-2">
       <Textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        className="h-full w-full resize-none rounded-md bg-background font-code text-sm !border-0 focus:ring-0 focus:!ring-offset-0 focus-visible:!ring-0 focus-visible:!ring-offset-0"
        placeholder="Type your code here..."
        aria-label="Code Editor"
      />
    </div>
  );
}
