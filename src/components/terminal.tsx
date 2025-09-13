import { Input } from './ui/input';

export function Terminal() {
  return (
    <div className="flex h-full flex-col p-4 font-code text-sm">
      <div className="flex-1 overflow-y-auto">
        <p>IntelliCode Collab Terminal</p>
        <p>Type 'help' for a list of commands.</p>
        <p>&nbsp;</p>
        <p><span className="text-accent">~/intellicode-collab $</span> ls -la</p>
        <pre className="whitespace-pre-wrap">
{`total 8
drwxr-xr-x  2 user  staff  64 Jul 18 10:00 .
drwxr-xr-x  5 user  staff 160 Jul 18 09:58 ..
-rw-r--r--  1 user  staff 345 Jul 18 10:00 package.json
-rw-r--r--  1 user  staff 123 Jul 18 10:00 script.js`}
        </pre>
        <p>&nbsp;</p>
      </div>
      <div className="flex items-center gap-2 pt-2 border-t">
        <span className="text-accent">~/intellicode-collab $</span>
        <Input className="flex-1 border-0 bg-transparent p-0 h-6 focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Enter command..." />
      </div>
    </div>
  );
}
