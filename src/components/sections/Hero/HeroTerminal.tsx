import { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData.js';

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = portfolioData.terminalCommands[activeTab].output;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-line shadow-2xl overflow-hidden font-mono">
      <div className="bg-raised px-4 py-3 border-b border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-xs text-muted ml-2 font-mono flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-accent" />
            kaleem@mern-workstation:~
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="text-muted hover:text-accent text-xs flex items-center gap-1 p-1 rounded hover:bg-raised transition-colors"
          title="Copy output"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className="flex border-b border-line bg-raised text-xs">
        {portfolioData.terminalCommands.map((cmd, idx) => (
          <button
            key={cmd.command}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-2 border-r border-line transition-colors ${
              activeTab === idx
                ? 'bg-surface text-accent border-b-2 border-b-accent font-semibold'
                : 'text-muted hover:text-copy'
            }`}
          >
            $ {cmd.command.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="p-5 text-xs sm:text-sm text-copy leading-relaxed min-h-[160px] bg-surface">
        <div className="flex items-center gap-2 text-accent mb-2">
          <span className="text-muted">guest@portfolio:~$</span>
          <span>{portfolioData.terminalCommands[activeTab].command}</span>
        </div>
        <pre className="text-copy whitespace-pre-wrap font-mono mt-2 bg-surface p-3 rounded-xl border border-line text-xs sm:text-[13px] overflow-x-auto text-positive">
          {portfolioData.terminalCommands[activeTab].output}
        </pre>
      </div>
    </div>
  );
}
