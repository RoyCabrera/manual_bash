
import React, { useEffect } from 'react';
import { Topic } from '../types';

interface TopicDetailProps {
  topic: Topic;
}

declare const Prism: any;

export const TopicDetail: React.FC<TopicDetailProps> = ({ topic }) => {
  useEffect(() => {
    if (typeof Prism !== 'undefined') {
      Prism.highlightAll();
    }
  }, [topic]);

  const getBadgeColor = (level: string) => {
    switch(level) {
      case 'beginner': return 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400';
      case 'advanced': return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-fadeIn">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getBadgeColor(topic.level)}`}>
            {topic.level === 'beginner' ? '🟢 Básico' : topic.level === 'intermediate' ? '🟡 Intermedio' : '🔴 Avanzado'}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
          {topic.title}
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed border-l-4 border-blue-500 pl-6 italic">
            {topic.description}
          </p>
        </div>
      </div>

      <div className="space-y-16">
        {topic.examples.map((example, index) => (
          <section key={index} className="relative group">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue-100 dark:bg-blue-900/30 rounded-full group-hover:bg-blue-500 transition-colors"></div>
            
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-500/20">
                  {index + 1}
                </span>
                {example.title}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg leading-snug">
                {example.description}
              </p>
            </div>
            
            <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-slate-800">
              <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-slate-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-slate-500 font-medium">script.sh</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(example.code)}
                    className="text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1.5"
                    title="Copiar al portapapeles"
                  >
                    <i className="far fa-copy"></i>
                  </button>
                </div>
              </div>
              <pre className="language-bash p-6 !m-0 !bg-transparent">
                <code className="language-bash">{example.code}</code>
              </pre>
            </div>

            {/* Terminal Output Preview */}
            {example.output && (
              <div className="mt-4 rounded-xl overflow-hidden border-2 border-slate-900/10 dark:border-slate-800 shadow-xl">
                 <div className="bg-slate-900 px-4 py-2 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider flex items-center gap-2">
                       <i className="fas fa-desktop text-green-500"></i>
                       Resultado en Terminal
                    </span>
                 </div>
                 <div className="bg-[#0f172a] p-4 font-mono text-sm text-green-400 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{example.output}</pre>
                 </div>
              </div>
            )}

            {/* Flag Explanation Helper */}
            {example.flags && example.flags.length > 0 && (
              <div className="mt-4 p-5 bg-slate-100 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <i className="fas fa-info-circle text-blue-500"></i>
                  Desglose de Flags y Sintaxis:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   {example.flags.map((f, i) => (
                     <div key={i} className="flex gap-3 items-start bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <code className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded shrink-0">
                          {f.flag}
                        </code>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {f.meaning}
                        </span>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-20 p-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl">
          <i className="fas fa-terminal"></i>
        </div>
        <div className="relative z-10">
          <h4 className="text-2xl font-black mb-4 flex items-center gap-3">
            <i className="fas fa-user-ninja"></i>
            Pro-Tip de Experto
          </h4>
          <p className="text-blue-50 text-lg leading-relaxed max-w-2xl">
            {topic.proTip || "La mejor forma de aprender es la práctica. Usa comandos como man <comando> en tu terminal para leer el manual completo."}
          </p>
        </div>
      </div>
    </div>
  );
};
