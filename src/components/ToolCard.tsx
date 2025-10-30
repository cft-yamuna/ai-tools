import { ExternalLink } from 'lucide-react';
import type { AITool } from '../types/tools';

interface ToolCardProps {
  tool: AITool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const handleClick = () => {
    window.open(tool.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      className="group relative w-full bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-200 hover:border-blue-400 transform hover:-translate-y-1"
    >
      <ExternalLink className="absolute top-4 right-4 w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />

      <div className="flex flex-col items-center">
        <div className="w-24 h-24 mb-4 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm">
          <img
            src={tool.logo}
            alt={`${tool.name} logo`}
            className="w-full h-full object-contain p-2"
            onError={(e) => {
              // Fallback to first letter if image fails to load
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `<span class="text-4xl font-bold text-gray-400">${tool.name.charAt(0)}</span>`;
              }
            }}
          />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
          {tool.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {tool.description}
        </p>
      </div>

      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
    </button>
  );
}
