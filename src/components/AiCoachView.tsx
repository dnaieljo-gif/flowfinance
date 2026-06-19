import React, { useState, useRef, useEffect } from 'react';
import { Cpu, Send, Sparkles, User, Database, ArrowRight, Zap, HelpCircle, AlertCircle } from 'lucide-react';
import { Transaction, Budget, FinancialGoal, UserProfile } from '../types';

interface Message {
  role: 'user' | 'assistant';
  parts: { text: string }[];
}

interface AiCoachViewProps {
  transactions: Transaction[];
  budgets: Budget[];
  goals: FinancialGoal[];
  streak: number;
  user: UserProfile;
}

// Compact robust parsing helper to format Markdown patterns into elegant React nodes without external dependencies
function formatMessageMarkdown(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    // 1. Triple Headers
    if (line.startsWith('### ')) {
      return <h4 key={idx} className="text-sm font-bold text-slate-100 font-sans tracking-tight mt-3 mb-1.5">{line.replace('### ', '')}</h4>;
    }
    // 2. Regular Bullet Points
    if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
      const bulletText = line.replace(/^\s*[\*\-]\s+/, '');
      return (
        <div key={idx} className="flex items-start space-x-2 pl-2.5 py-0.5">
          <span className="text-blue-500 select-none mt-1">•</span>
          <span className="text-zinc-300 font-sans text-xs">{parseBoldInline(bulletText)}</span>
        </div>
      );
    }
    // 3. Horizontal Dividers
    if (line.trim() === '---') {
      return <hr key={idx} className="border-white/[0.05] my-2" />;
    }
    // 4. Fallback line
    if (line.trim() === '') return <div key={idx} className="h-2" />;
    return <p key={idx} className="text-zinc-300 font-sans text-xs leading-relaxed">{parseBoldInline(line)}</p>;
  });
}

function parseBoldInline(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-extrabold text-blue-400 font-sans">{part.slice(2, -2)}</strong>;
    }
    // Inline mono styling
    const subParts = part.split(/(\`.*?\`)/g);
    return subParts.map((sub, j) => {
      if (sub.startsWith('`') && sub.endsWith('`')) {
        return <code key={j} className="bg-slate-850 font-mono text-[10px] text-slate-300 px-1.5 py-0.5 border border-white/[0.08] rounded">{sub.slice(1, -1)}</code>;
      }
      return sub;
    });
  });
}

export default function AiCoachView({ transactions, budgets, goals, streak, user }: AiCoachViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      parts: [{ text: "### 💬 ASSISTANT CHAT READY\n\nHello! I am your personal financial assistant. I have reviewed your active ledger logs, limits, and goals.\n\nAsk me any question or execute a quick analysis using the action prompts below." }]
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle submissions to the server-side API proxying Gemini-3.5-Flash
  const handleChatSubmit = async (e?: React.FormEvent, customPrompt?: string) => {
    e?.preventDefault();
    const prompt = customPrompt || userInput;
    if (!prompt.trim() || isLoading) return;

    // Append user message
    const updatedMessages: Message[] = [
      ...messages,
      { role: 'user', parts: [{ text: prompt }] }
    ];
    setMessages(updatedMessages);
    if (!customPrompt) setUserInput('');
    setIsLoading(true);

    // Compute metric insights context to pass to deep analyser context on backend
    const totalInc = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
    const totalExp = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
    
    const baseLiq = typeof user.baselineLiquidity === 'number' ? user.baselineLiquidity : 24500;
    const baseInv = typeof user.baselineInvestments === 'number' ? user.baselineInvestments : 82500;
    const netAssets = baseLiq + baseInv + totalInc - totalExp;

      try {
        const response = await fetch('/api/ai/coach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages,
            context: {
              metrics: {
                netWorth: netAssets,
                monthlyIncome: totalInc || 5200,
                monthlyExpenses: totalExp || 3800,
                savingsStreak: streak,
                achievementsProgress: 75
              },
              transactions,
              budgets,
              goals
            }
          })
        });
  
        const data = await response.json();
        if (data.text) {
          setMessages(prev => [
            ...prev,
            { role: 'assistant', parts: [{ text: data.text }] }
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch assistant suggestion:", error);
        setMessages(prev => [
          ...prev,
          { role: 'assistant', parts: [{ text: "⚠️ Connection issue. Unable to connect to the assistant server. Please check your internet connectivity." }] }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

  const quickActionChips = [
    { label: "Analyze my food spending pacing", prompt: "Look at my recent Food logs. Am I spending too fast? Deliver a pacing report." },
    { label: "Plan to achieve my Cabin Fund goal", prompt: "Suggest an action timeline to fully fund my cabin goal using my current cash surplus rate." },
    { label: "Give me an overview of recurring subscriptions", prompt: "Identify any recurring bills or services logs. Are there leaks?" },
    { label: "Calculate my potential net worth in 3 years", prompt: "Based on my active cash-flow surplus, simulate my expanded net asset reserves in 36 months if compounding at 8% APY." }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-left font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.03] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center space-x-2.5">
            <Sparkles className="w-6 h-6 text-blue-400" />
            <span>Financial Coach</span>
          </h1>
          <p className="text-xs text-slate-400 tracking-wider mt-1">Get custom budget suggestions and savings tips from your assistant</p>
        </div>
      </div>

      {/* Main Terminal Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column: Quick Actions console */}
        <div className="space-y-4 bg-white/5 border border-white/10 p-5 rounded-xl h-fit">
          <div className="flex items-center space-x-1.5 text-blue-400 pb-2 border-b border-white/[0.03]">
            <Sparkles className="w-4 h-4" />
            <span className="font-sans uppercase tracking-wider text-[10px] font-bold">Analysis Prompts</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Click any trigger block to instantly analyze your logs on specific topics.
          </p>

          <div className="space-y-3">
            {quickActionChips.map((chip, i) => (
              <button
                key={i}
                onClick={() => handleChatSubmit(undefined, chip.prompt)}
                disabled={isLoading}
                className="w-full text-left p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.04] rounded-lg text-xs text-zinc-400 hover:text-blue-400 hover:border-blue-500/20 transition-all flex justify-between items-center group cursor-pointer"
              >
                <span className="pr-2">{chip.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-650 group-hover:text-blue-400 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Right column: Interactive Chat messages room */}
        <div className="lg:col-span-3 flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 overflow-hidden h-[540px]">
          
          {/* Scrollable conversation pane */}
          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            {messages.map((m, idx) => {
              const isAssistant = m.role === 'assistant';
              return (
                <div key={idx} className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} text-xs`}>
                  <div className={`flex items-start space-x-3.5 max-w-[85%] ${isAssistant ? '' : 'flex-row-reverse space-x-reverse'}`}>
                    
                    {/* Character Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      isAssistant 
                        ? 'bg-blue-600 border-blue-500 text-white' 
                        : 'bg-[#151c2c] border-white/10 text-blue-400'
                    }`}>
                      {isAssistant ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Chat bubble body */}
                    <div className={`p-4 rounded-xl relative shadow-md leading-relaxed space-y-2.5 ${
                      isAssistant 
                        ? 'bg-white/5 border border-white/10 text-slate-300 rounded-tl-sm' 
                        : 'bg-blue-500/10 border border-blue-500/20 text-slate-200 rounded-tr-sm'
                    }`}>
                      {formatMessageMarkdown(m.parts[0].text)}
                    </div>

                  </div>
                </div>
              );
            })}

            {/* AI loading indicator */}
            {isLoading && (
              <div className="flex justify-start text-xs">
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-blue-600 border-blue-500 text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-blue-400 text-xs rounded-tl-sm animate-pulse flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    <span>Assistant is drafting insights...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef}></div>
          </div>

          {/* Form input console */}
          <form onSubmit={handleChatSubmit} className="p-4 bg-white/5 border-t border-white/10 flex items-center space-x-3 text-xs">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask about budget limits, compound yields, allocations, streaks..."
              className="flex-1 bg-white/[0.02] border border-white/[0.08] rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
              required
            />
            <button
              type="submit"
              disabled={isLoading || !userInput.trim()}
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4.5 h-4.5 text-white" />
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}
