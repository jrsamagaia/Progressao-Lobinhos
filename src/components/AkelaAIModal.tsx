import React, { useState } from 'react';
import { Bot, Sparkles, Send, Loader2, BookOpen, Lightbulb, Award, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Lobinho } from '../types/lobinhos';

interface AkelaAIModalProps {
  lobinhos: Lobinho[];
  selectedLobinho: Lobinho | null;
}

export const AkelaAIModal: React.FC<AkelaAIModalProps> = ({ lobinhos, selectedLobinho }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: `**Sempre Alerta, Chefe!** 🐺\n\nSou o **Akela Virtual**, assistente com inteligência artificial treinado na Cartilha Oficial e no Guia do Ramo Lobinho.\n\nComo posso ajudar sua chefia hoje? Escolha uma das sugestões rápidas abaixo ou faça qualquer pergunta sobre atividades, reuniões de alcateia e acompanhamento dos lobinhos!`,
    },
  ]);

  const QUICK_PROMPTS = [
    {
      icon: Lightbulb,
      title: 'Plano de Reunião',
      prompt: 'Sugerir um plano de jogos e atividades dinâmicas para a próxima Reunião de Alcateia focado em ajudar os lobinhos a concluírem ações dos blocos de Vida ao Ar Livre e Criatividade.',
    },
    {
      icon: BookOpen,
      title: 'Orientar Meio Ambiente',
      prompt: 'Como posso organizar uma caçada ecológica para trabalhar o Eixo Meio Ambiente (Consumo Responsável, Mudanças Climáticas e Biodiversidade) com a alcateia?',
    },
    {
      icon: Award,
      title: 'Especialidades e Insígnias',
      prompt: selectedLobinho
        ? `Sugerir especialidades e insígnias ideais para o lobinho ${selectedLobinho.nome} com base no seu progresso atual na cartilha.`
        : 'Sugerir especialidades e insígnias de interesse especial para engajar os lobinhos mais novos.',
    },
    {
      icon: FileText,
      title: 'Ata de Cruzeiro do Sul',
      prompt: 'Redigir uma ata e mensagem de felicitações para uma cerimônia de entrega da Insígnia do Grande Prêmio Cruzeiro do Sul na Flor Vermelha.',
    },
  ];

  const handleSendPrompt = async (textToSend?: string) => {
    const activeText = textToSend || prompt;
    if (!activeText.trim() || loading) return;

    const newMessages = [...messages, { role: 'user' as const, text: activeText }];
    setMessages(newMessages);
    setPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: activeText,
          alcateiaContext: {
            totalLobinhos: lobinhos.length,
            selectedLobinho: selectedLobinho
              ? {
                  nome: selectedLobinho.nome,
                  matilha: selectedLobinho.matilha,
                  cargo: selectedLobinho.cargo,
                  promessa: selectedLobinho.promessaFeita,
                  numAtividadesDone: Object.keys(selectedLobinho.atividadesConcluidas).length,
                  numEspecialidades: selectedLobinho.especialidades.length,
                  numInsignias: selectedLobinho.insignias.length,
                }
              : null,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao conectar ao Akela IA.');
      }

      setMessages([...newMessages, { role: 'assistant', text: data.text }]);
    } catch (err: any) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: `⚠️ **Erro:** ${err?.message || 'Não foi possível obter resposta no momento. Verifique se a chave GEMINI_API_KEY está configurada no painel de Segredos.'}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[650px] max-w-5xl mx-auto my-4">
      {/* Assistant Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white p-4 flex items-center justify-between border-b-2 border-emerald-600">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold shadow-inner border border-emerald-300">
            <Bot className="w-6 h-6 text-emerald-800" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white flex items-center space-x-2">
              <span>Akela IA — Assistente dos Chefes</span>
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            </h2>
            <p className="text-xs text-emerald-200/90 font-medium">
              Inteligência artificial para planejamento de reuniões, análise de progressão e orientação pedagógica no Ramo Lobinho.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Suggestions Bar */}
      <div className="bg-emerald-50/70 border-b border-emerald-200 p-3 flex items-center space-x-2 overflow-x-auto scrollbar-none">
        {QUICK_PROMPTS.map((qp, idx) => {
          const IconComp = qp.icon;
          return (
            <button
              key={idx}
              disabled={loading}
              onClick={() => handleSendPrompt(qp.prompt)}
              className="bg-white hover:bg-emerald-100/80 border border-slate-200 text-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold transition flex items-center space-x-1.5 whitespace-nowrap cursor-pointer shrink-0 disabled:opacity-50 shadow-xs"
            >
              <IconComp className="w-3.5 h-3.5 text-emerald-700" />
              <span>{qp.title}</span>
            </button>
          );
        })}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/60">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed shadow-xs ${
                m.role === 'user'
                  ? 'bg-emerald-700 text-white rounded-br-none font-medium'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
              }`}
            >
              {m.role === 'assistant' ? (
                <div className="markdown-body space-y-2">
                  <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              ) : (
                <p className="font-semibold">{m.text}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-emerald-200 rounded-2xl rounded-bl-none p-4 text-xs text-emerald-950 flex items-center space-x-2 shadow-xs">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
              <span className="font-bold">Akela está consultando a Jângal e elaborando a melhor resposta...</span>
            </div>
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <div className="p-3 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendPrompt();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            placeholder="Pergunte ao Akela sobre reuniões, jogos, atividades da cartilha..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-xs transition flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
