import { FileText, Search, GitMerge, Bug, Puzzle, Settings2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { icon: FileText, label: 'Files' },
  { icon: Search, label: 'Search' },
  { icon: GitMerge, label: 'Source Control' },
  { icon: Bug, label: 'Run and Debug' },
  { icon: Puzzle, label: 'Extensions' },
];

const bottomItems = [
  { icon: Settings2, label: 'Settings' }
]

export function AppSidebar() {
  return (
    <aside className="flex flex-col items-center justify-between border-r bg-background p-2">
      <TooltipProvider delayDuration={0}>
        <nav className="flex flex-col items-center gap-2">
          {navItems.map((item, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <button className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground data-[active=true]:bg-accent data-[active=true]:text-accent-foreground" data-active={index === 0}>
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
        <div className="flex flex-col items-center gap-2">
           {bottomItems.map((item, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <button className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground">
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </aside>
  );
}
