
import React from 'react';
import { Section } from '../types';

interface SidebarProps {
  sections: Section[];
  activeTopicId: string;
  onTopicClick: (id: string) => void;
  isSidebarOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ sections, activeTopicId, onTopicClick, isSidebarOpen }) => {
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:translate-x-0 overflow-y-auto`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <i className="fas fa-terminal text-xl"></i>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">BashExpert</h1>
        </div>

        <nav className="space-y-8">
          {sections.map((section) => (
            <div key={section.id}>
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 px-2">
                <i className={`fas ${section.icon} ${section.color}`}></i>
                {section.title}
              </h2>
              <ul className="space-y-1">
                {section.topics.map((topic) => (
                  <li key={topic.id}>
                    <button
                      onClick={() => onTopicClick(topic.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        activeTopicId === topic.id
                          ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {topic.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
};
