
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Actúa como un gurú de sistemas Linux y Bash. Responde en español de forma técnica pero amigable. 
        Si te piden un comando, explica qué hace cada flag (ej: -r, -v, -i).
        Pregunta del usuario: ${prompt}`,
        config: {
          systemInstruction: "Eres un mentor experto en Bash. Tus explicaciones deben ser precisas, didácticas y enfocadas a mejores prácticas."
        }
      });
      setResponse(result.text || "No pude generar una respuesta en este momento.");
    } catch (error) {
      setResponse("Error de conexión con la IA. Por favor, intenta de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="glass w-80 md:w-[400px] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[550px] animate-slideUp">
          <div className="p-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                <i className="fas fa-terminal text-sm"></i>
              </div>
              <div>
                <h3 className="font-bold text-sm">Mentor Bash IA</h3>
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-semibold">Online ahora</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform duration-200 p-2">
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white dark:bg-slate-900">
            <div className="flex gap-3">
               <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <i className="fas fa-robot"></i>
               </div>
               <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none text-sm text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                ¡Hola! Soy tu mentor experto. ¿Tienes dudas con algún flag, comando complejo o lógica de scripts? Pregúntame lo que sea.
              </div>
            </div>

            {response && (
              <div className="flex gap-3 animate-fadeIn">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex-shrink-0 flex items-center justify-center text-indigo-600">
                  <i className="fas fa-brain"></i>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl rounded-tl-none text-sm shadow-sm border border-indigo-100 dark:border-indigo-800 text-slate-800 dark:text-slate-200 prose prose-sm dark:prose-invert">
                  {response}
                </div>
              </div>
            )}
            
            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs font-medium animate-pulse">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
                <span>Pensando como un SysAdmin...</span>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
            <div className="relative group">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                placeholder="Escribe tu duda técnica..."
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white shadow-inner transition-all"
              />
              <button 
                onClick={handleAsk}
                disabled={loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white w-8 h-8 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center disabled:opacity-50"
              >
                <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-arrow-up'}`}></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-2xl shadow-2xl hover:shadow-blue-500/40 transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center text-3xl group"
        >
          <i className="fas fa-terminal group-hover:animate-pulse"></i>
        </button>
      )}
    </div>
  );
};
