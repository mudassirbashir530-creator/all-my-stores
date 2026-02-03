
import React, { useState } from 'react';
import { Sparkles, MessageSquareQuote, Copy, Check, Loader2, Send } from 'lucide-react';
import { generateProductDescription, generateReviewResponse } from '../services/geminiService';

const AITools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'desc' | 'review'>('desc');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput('');
    
    const result = activeTab === 'desc' 
      ? await generateProductDescription(input)
      : await generateReviewResponse(input);
    
    setOutput(result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">AI Selling Assistant</h1>
        <p className="text-slate-500 font-medium">Powered by Google Gemini 3 Flash for maximum accuracy.</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl w-fit">
        <button
          onClick={() => { setActiveTab('desc'); setOutput(''); setInput(''); }}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'desc' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Sparkles size={18} />
          Description Generator
        </button>
        <button
          onClick={() => { setActiveTab('review'); setOutput(''); setInput(''); }}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'review' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <MessageSquareQuote size={18} />
          Review Responder
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Input Section */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {activeTab === 'desc' ? 'Product Name' : 'Customer Review'}
            </h3>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={activeTab === 'desc' ? 'e.g. Wireless Noise Cancelling Headphones' : 'Paste the customer review here...'}
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-slate-700 font-medium resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Generating...
              </>
            ) : (
              <>
                <Send size={20} />
                Generate {activeTab === 'desc' ? 'Description' : 'Response'}
              </>
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Magic Output</h3>
            {output && (
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>

          {!output && !loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                <Sparkles size={32} />
              </div>
              <p className="font-medium">Enter some text to see AI magic.</p>
            </div>
          ) : loading ? (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4 text-center">
               <Loader2 className="animate-spin text-indigo-600" size={40} />
               <p className="font-medium">Crafting the perfect text...</p>
             </div>
          ) : (
            <div className="flex-1 bg-indigo-50/50 p-6 rounded-2xl text-slate-700 leading-relaxed font-medium overflow-y-auto whitespace-pre-wrap">
              {output}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AITools;
