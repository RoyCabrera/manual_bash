
import React, { useState, useMemo, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopicDetail } from './components/TopicDetail';
import { AIAssistant } from './components/AIAssistant';
import { BASH_CONTENT } from './constants';
import { Topic } from './types';

const App: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string>(BASH_CONTENT[0].topics[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentTopic = useMemo(() => {
    for (const section of BASH_CONTENT) {
      const topic = section.topics.find(t => t.id === activeTopicId);
      if (topic) return topic;
    }
    return BASH_CONTENT[0].topics[0];
  }, [activeTopicId]);

  const filteredSections = useMemo(() => {
    if (!searchQuery) return BASH_CONTENT;
    
    return BASH_CONTENT.map(section => ({
      ...section,
      topics: section.topics.filter(topic => 
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(section => section.topics.length > 0);
  }, [searchQuery]);

  // Navigate directly to the first match if user presses Enter
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const firstSection = filteredSections[0];
      if (firstSection && firstSection.topics.length > 0) {
        const targetId = firstSection.topics[0].id;
        setActiveTopicId(targetId);
        setSearchQuery(''); // Clear search to show full sidebar again
      }
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTopicId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        sections={filteredSections} 
        activeTopicId={activeTopicId}
        onTopicClick={(id) => {
          setActiveTopicId(id);
          setIsSidebarOpen(false);
        }}
        isSidebarOpen={isSidebarOpen}
      />

      <main className="flex-1 md:ml-72 transition-all">
        <header className="sticky top-0 z-20 h-16 glass border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden text-slate-600 dark:text-slate-400 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              <i className="fas fa-bars"></i>
            </button>
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Busca y pulsa Enter para ir..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm w-48 sm:w-64 md:w-96 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-500/20">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Modo Experto Activo
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8">
          <TopicDetail topic={currentTopic} />
        </div>

        <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 py-12 px-8 text-center text-slate-500 text-sm">
          <p className="mb-4">BashExpert © 2024 - Documentación avanzada para la comunidad Linux.</p>
        </footer>
      </main>

      <AIAssistant />
    </div>
  );
};

export default App;
