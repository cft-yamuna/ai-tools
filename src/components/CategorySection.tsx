import { LucideIcon } from 'lucide-react';
import type { AITool } from '../types/tools';
import { ToolCard } from './ToolCard';

interface CategorySectionProps {
  title: string;
  icon: LucideIcon;
  tools: AITool[];
  gradient: string;
}

export function CategorySection({ title, icon: Icon, tools, gradient }: CategorySectionProps) {
  return (
    <section className="mb-12">
      <div className={`inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full ${gradient}`}>
        <Icon className="w-5 h-5 text-white" />
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
