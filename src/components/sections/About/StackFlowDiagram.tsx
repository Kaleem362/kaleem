import { ArrowRight, Database, Server, Monitor, Cpu } from 'lucide-react';

export function StackFlowDiagram() {
  const steps = [
    {
      title: "Computer Science",
      subtitle: "Algorithms & OOP",
      icon: <Cpu className="w-5 h-5 text-violet" />,
      color: "border-violet/30 bg-violet/5",
    },
    {
      title: "React.js Frontend",
      subtitle: "UI & State Logic",
      icon: <Monitor className="w-5 h-5 text-accent" />,
      color: "border-accent/30 bg-accent/5",
    },
    {
      title: "Node & Express",
      subtitle: "REST API Gateway",
      icon: <Server className="w-5 h-5 text-info" />,
      color: "border-info/30 bg-info/5",
    },
    {
      title: "MongoDB & Data",
      subtitle: "NoSQL Modeling",
      icon: <Database className="w-5 h-5 text-positive" />,
      color: "border-positive/30 bg-positive/5",
    },
  ];

  return (
    <div className="w-full bg-surface border border-line rounded-2xl p-6 backdrop-blur-md">
      <div className="text-xs font-mono text-muted uppercase tracking-wider mb-4 flex items-center justify-between">
        <span>Architectural Thought Process</span>
        <span className="text-accent">Full-Stack Flow</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className={`p-4 rounded-xl border ${step.color} relative flex flex-col justify-between space-y-3 transition-transform hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-surface border border-line">
                {step.icon}
              </div>
              <span className="text-[10px] font-mono text-muted">0{idx + 1}</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-ink font-display">{step.title}</h4>
              <p className="text-xs text-muted font-mono mt-0.5">{step.subtitle}</p>
            </div>
            {idx < steps.length - 1 && (
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-muted">
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
