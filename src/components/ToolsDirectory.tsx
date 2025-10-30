import { Image, Video, Palette, Layout, Layers, LogOut } from 'lucide-react';
import { CategorySection } from './CategorySection';
import { AI_TOOLS } from '../types/tools';
import { supabase } from '../lib/supabase';

export function ToolsDirectory() {
  const categories = [
    {
      title: 'Image Generation',
      icon: Image,
      gradient: 'bg-gradient-to-r from-purple-600 to-pink-600',
      category: 'image' as const
    },
    {
      title: 'Video Tools',
      icon: Video,
      gradient: 'bg-gradient-to-r from-blue-600 to-cyan-600',
      category: 'video' as const
    },
    {
      title: 'Logo Design',
      icon: Palette,
      gradient: 'bg-gradient-to-r from-orange-600 to-red-600',
      category: 'logo' as const
    },
    {
      title: 'Design Tools',
      icon: Layout,
      gradient: 'bg-gradient-to-r from-green-600 to-teal-600',
      category: 'design' as const
    },
    {
      title: 'Creative Suite',
      icon: Layers,
      gradient: 'bg-gradient-to-r from-slate-700 to-slate-900',
      category: 'creative-suite' as const
    }
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16 relative">
          <button
            onClick={handleSignOut}
            className="absolute right-0 top-0 flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 text-sm font-medium shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>

          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600">
            AI Tools Directory
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover and explore powerful AI tools for image generation, video editing, design, and more
          </p>
        </header>

        <main>
          {categories.map((category) => {
            const tools = AI_TOOLS.filter(tool => tool.category === category.category);
            return tools.length > 0 ? (
              <CategorySection
                key={category.category}
                title={category.title}
                icon={category.icon}
                tools={tools}
                gradient={category.gradient}
              />
            ) : null;
          })}
        </main>

        <footer className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Click any tool to visit its website
          </p>
        </footer>
      </div>
    </div>
  );
}
