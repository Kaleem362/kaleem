import { BookOpen, CheckCircle2, Code2, Layers, ShieldCheck } from 'lucide-react';
import { Container } from '../../common/Container.js';
import { SectionHeader } from '../../common/SectionHeader.js';
import { StackFlowDiagram } from './StackFlowDiagram.js';

export function About() {
  const highlights = [
    {
      icon: <BookOpen className="w-5 h-5 text-accent" />,
      title: "BS Computer Science Background",
      desc: "Deep theoretical grounding in Data Structures, Algorithms, Relational DBs, and Software Engineering methodologies."
    },
    {
      icon: <Code2 className="w-5 h-5 text-info" />,
      title: "Strong Frontend Foundation",
      desc: "Began with high-standard React.js architectures, master of hooks, component lifecycle, and modern UI engineering."
    },
    {
      icon: <Layers className="w-5 h-5 text-violet" />,
      title: "Full-Stack MERN Integration",
      desc: "Unified React with Node.js, Express REST routing, and MongoDB aggregations for complete end-to-end product delivery."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-positive" />,
      title: "Production Engineering Mindset",
      desc: "Focus on clean architecture, defensive security, error boundaries, rate limiting, and scalable code organization."
    }
  ];

  return (
    <section id="about" className="content-section">
      <Container>
        <SectionHeader
          badge="About"
          title="A practical approach to full-stack development"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7 space-y-5 text-copy text-sm sm:text-base leading-relaxed">
            <p>I studied computer science before specializing in web development. That background shapes how I work with data, write APIs, and organize code so a project stays maintainable as it grows.</p>
            <p>I build accessible interfaces with React and TypeScript, then connect them to Node.js APIs and MongoDB. I enjoy working across both sides of a feature, from the first interaction to the underlying data model.</p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-muted">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-positive" /> Clean Architecture
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-positive" /> RESTful Standards
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-positive" /> Optimized Aggregations
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-positive" /> Type Safety
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-surface border border-line hover:border-line-strong transition-all flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-raised border border-line-strong shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink font-display">{item.title}</h4>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <StackFlowDiagram />
      </Container>
    </section>
  );
}
