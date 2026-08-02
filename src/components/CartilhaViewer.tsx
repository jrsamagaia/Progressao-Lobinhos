import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Award, 
  BookOpen, 
  Plus, 
  Trash2, 
  Sparkles,
  Search,
  Check,
  Plane,
  Ship,
  Info
} from 'lucide-react';
import { Lobinho, EixoId, RegistroAtividadeConcluida, GrupoEscoteiro, ModalidadeGrupo } from '../types/lobinhos';
import { EIXOS, BLOCOS } from '../data/cartilhaData';
import { calcularProgressoLobinho, isAtividadeFixaObrigatoria } from '../utils/progressionHelpers';

interface CartilhaViewerProps {
  selectedLobinho: Lobinho | null;
  lobinhos: Lobinho[];
  grupos?: GrupoEscoteiro[];
  setSelectedLobinhoId: (id: string) => void;
  onUpdateLobinho: (updated: Lobinho) => void;
}

export const CartilhaViewer: React.FC<CartilhaViewerProps> = ({
  selectedLobinho,
  lobinhos,
  grupos = [],
  setSelectedLobinhoId,
  onUpdateLobinho,
}) => {
  const [activeEixo, setActiveEixo] = useState<EixoId | 'todos' | 'cruzeiro'>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeNoteBloco, setActiveNoteBloco] = useState<string | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [dateInputs, setDateInputs] = useState<Record<string, string>>({});
  const [obsInputs, setObsInputs] = useState<Record<string, string>>({});

  if (!selectedLobinho) {
    return (
      <div className="bg-emerald-50/60 border-2 border-emerald-200 rounded-2xl p-8 text-center max-w-3xl mx-auto my-8 shadow-xs">
        <div className="w-16 h-16 bg-amber-400 text-emerald-950 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-black shadow-md border-2 border-amber-300">
          L
        </div>
        <h2 className="text-2xl font-black text-emerald-950 mb-2">
          Selecione um Lobinho para Registrar as Ações da Cartilha
        </h2>
        <p className="text-emerald-800 text-sm mb-6 max-w-lg mx-auto font-medium">
          Para acompanhar o progresso individual, marcar atividades concluídas e registrar observações, escolha um integrante da alcateia abaixo.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
          {lobinhos.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedLobinhoId(l.id)}
              className="flex items-center space-x-3 p-3 bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-300 rounded-xl shadow-xs transition text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center border border-emerald-300 shrink-0">
                {l.nome.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900 text-sm truncate">{l.nome}</p>
                <p className="text-xs text-slate-500 capitalize">{l.matilha} • {l.cargo}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const lobinhoStats = calcularProgressoLobinho(selectedLobinho, grupos);

  const selectedGrupo = grupos.find((g) => g.id === selectedLobinho.grupoId) || grupos[0];
  const modalidadeLobinho: ModalidadeGrupo = selectedGrupo?.modalidade || 'Básica';

  const toggleAtividade = (atividadeId: string) => {
    const jaConcluida = !!selectedLobinho.atividadesConcluidas[atividadeId];
    const novasConcluidas = { ...selectedLobinho.atividadesConcluidas };

    if (jaConcluida) {
      delete novasConcluidas[atividadeId];
    } else {
      const data = dateInputs[atividadeId] || new Date().toISOString().slice(0, 10);
      const obs = obsInputs[atividadeId] || '';
      novasConcluidas[atividadeId] = {
        atividadeId,
        dataConclusao: data,
        observacao: obs,
        validadoPorChefe: 'Akela',
      };

      // Confetti effect!
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
      });
    }

    const lobinhoAtualizado: Lobinho = {
      ...selectedLobinho,
      atividadesConcluidas: novasConcluidas,
    };

    onUpdateLobinho(lobinhoAtualizado);
  };

  const salvarObsAtividade = (atividadeId: string, texto: string) => {
    setObsInputs((prev) => ({ ...prev, [atividadeId]: texto }));
    if (selectedLobinho.atividadesConcluidas[atividadeId]) {
      const atual = selectedLobinho.atividadesConcluidas[atividadeId];
      const novasConcluidas = {
        ...selectedLobinho.atividadesConcluidas,
        [atividadeId]: { ...atual, observacao: texto },
      };
      onUpdateLobinho({ ...selectedLobinho, atividadesConcluidas: novasConcluidas });
    }
  };

  const adicionarNotaBloco = (blocoId: string) => {
    if (!newNoteText.trim()) return;
    const notasAtuais = selectedLobinho.notasPessoaisBlocos?.[blocoId] || [];
    const novasNotas = [...notasAtuais, newNoteText.trim()];
    
    onUpdateLobinho({
      ...selectedLobinho,
      notasPessoaisBlocos: {
        ...(selectedLobinho.notasPessoaisBlocos || {}),
        [blocoId]: novasNotas,
      },
    });

    setNewNoteText('');
    setActiveNoteBloco(null);
  };

  const removerNotaBloco = (blocoId: string, idx: number) => {
    const notasAtuais = selectedLobinho.notasPessoaisBlocos?.[blocoId] || [];
    const novasNotas = notasAtuais.filter((_, i) => i !== idx);

    onUpdateLobinho({
      ...selectedLobinho,
      notasPessoaisBlocos: {
        ...(selectedLobinho.notasPessoaisBlocos || {}),
        [blocoId]: novasNotas,
      },
    });
  };

  // Filter blocks
  const blocosFiltrados = Object.values(BLOCOS).filter((bloco) => {
    const pertencaEixo = activeEixo === 'todos' || bloco.eixoId === activeEixo;
    const atendeBusca = !searchTerm || 
      bloco.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bloco.acoesFixas.some(a => a.texto.toLowerCase().includes(searchTerm.toLowerCase())) ||
      bloco.acoesVariaveis.some(a => a.texto.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return pertencaEixo && atendeBusca;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Lobinho Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white rounded-2xl p-5 shadow-md border-2 border-emerald-700/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-amber-400 text-emerald-950 font-black text-2xl flex items-center justify-center border-2 border-amber-300 shadow-md shrink-0 overflow-hidden">
              {selectedLobinho.fotoUrl ? (
                <img src={selectedLobinho.fotoUrl} alt={selectedLobinho.nome} className="w-full h-full object-cover" />
              ) : (
                selectedLobinho.nome.charAt(0)
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <h2 className="text-2xl font-black text-white">{selectedLobinho.nome}</h2>
                <span className="bg-emerald-950 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-700">
                  Matilha {selectedLobinho.matilha}
                </span>
                <span className="bg-emerald-700 text-emerald-100 text-xs px-2 py-0.5 rounded-full font-semibold capitalize">
                  {selectedLobinho.cargo}
                </span>
                {selectedGrupo && (
                  <span className="bg-emerald-950/80 text-emerald-200 text-xs px-2.5 py-0.5 rounded-full font-bold border border-emerald-600 flex items-center space-x-1">
                    <span>{selectedGrupo.nome}</span>
                    <span className="text-amber-300 ml-1">({modalidadeLobinho})</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-200 mt-1 font-medium">
                Etapa Atual: <strong className="text-amber-300 font-bold">{lobinhoStats.etapaAtual.replace(/_/g, ' ').toUpperCase()}</strong> • 
                {selectedLobinho.promessaFeita ? ' Promessa Realizada ✓' : ' Promessa Pendente'}
              </p>
            </div>
          </div>

          {/* Overall Progress Counter */}
          <div className="bg-emerald-950/90 border border-emerald-700 rounded-xl p-3.5 min-w-[220px]">
            <div className="flex justify-between items-center text-xs font-bold text-emerald-200 mb-1">
              <span>Progresso da Cartilha</span>
              <span className="text-amber-400 text-sm font-black">{lobinhoStats.percentualGeral}%</span>
            </div>
            <div className="w-full bg-emerald-900 h-3.5 rounded-full overflow-hidden p-0.5 border border-emerald-700">
              <div 
                className="bg-gradient-to-r from-amber-400 to-amber-300 h-full rounded-full transition-all duration-500 shadow-xs"
                style={{ width: `${lobinhoStats.percentualGeral}%` }}
              />
            </div>
            <p className="text-[11px] text-emerald-300/90 mt-1.5 text-right font-medium">
              {lobinhoStats.totalConcluidas} ações concluídas
            </p>
          </div>
        </div>
      </div>

      {/* Filters Bar: Eixos & Search */}
      <div className="bg-white rounded-xl p-3 shadow-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Eixos Tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveEixo('todos')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeEixo === 'todos'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100/70'
            }`}
          >
            Todos os Eixos (18 Blocos)
          </button>

          <button
            onClick={() => setActiveEixo('cruzeiro')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activeEixo === 'cruzeiro'
                ? 'bg-amber-500 text-emerald-950 shadow-md font-black ring-2 ring-amber-300'
                : 'bg-amber-100 text-amber-900 hover:bg-amber-200 border border-amber-300'
            }`}
          >
            <span>⭐ Cruzeiro do Sul</span>
            {selectedLobinho.caminhoCacadorConcluido && selectedLobinho.autoavaliacaoConcluida && selectedLobinho.rocaConselhoAprovado && (
              <span className="bg-emerald-800 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">✓</span>
            )}
          </button>

          {(Object.keys(EIXOS) as EixoId[]).map((eixoId) => {
            const eixo = EIXOS[eixoId];
            const isSelected = activeEixo === eixoId;
            const stat = lobinhoStats.statsEixos[eixoId];

            return (
              <button
                key={eixoId}
                onClick={() => setActiveEixo(eixoId)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? 'text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
                style={{
                  backgroundColor: isSelected ? eixo.corHex : undefined,
                }}
              >
                <span>{eixo.nome}</span>
                <span 
                  className="px-1.5 py-0.2 rounded-full text-[10px] font-black"
                  style={{
                    backgroundColor: isSelected ? 'rgba(255,255,255,0.25)' : '#e0e0e0',
                    color: isSelected ? '#ffffff' : '#333333',
                  }}
                >
                  {stat.percentual}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar atividade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
          />
        </div>
      </div>

      {/* Cruzeiro do Sul Special Panel or Blocks List */}
      {activeEixo === 'cruzeiro' ? (
        <div className="bg-white rounded-2xl shadow-md border-2 border-amber-400 overflow-hidden space-y-6 p-6">
          <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 -mx-6 -mt-6 p-6 text-slate-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-slate-950 text-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Novo Programa 2025/2026
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Guia do Povo Livre - Pág. 199
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-950 mt-1 flex items-center space-x-2">
                <span>⭐ Checklist de Reconhecimento de Cruzeiro do Sul</span>
              </h3>
              <p className="text-xs text-slate-900 font-semibold mt-1 max-w-2xl">
                O distintivo Cruzeiro do Sul celebra a conclusão de toda a Progressão Pessoal no Ramo Lobinho (18 Blocos de Aprendizagem) + realização do Caminho do Caçador + Autoavaliação e aprovação na Roca de Conselho.
              </p>
            </div>

            <div className="bg-slate-950 text-white rounded-xl p-4 text-center shrink-0 border border-amber-300/40">
              <span className="text-xs font-bold text-slate-300 block">Status de Elegibilidade</span>
              <span className={`text-sm font-black mt-1 block ${lobinhoStats.prontoParaCruzeiroDoSul ? 'text-emerald-400' : 'text-amber-400'}`}>
                {lobinhoStats.prontoParaCruzeiroDoSul ? '✓ Pronto para Concessão!' : 'Em Andamento'}
              </span>
            </div>
          </div>

          {/* Requisitos Mínimos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className={`p-4 rounded-xl border-2 ${
              Object.values(lobinhoStats.statsBlocos).filter(b => b.concluido).length === 18 &&
              Object.values(lobinhoStats.statsBlocos).every(b => b.fixasConcluidas === b.totalFixas)
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-amber-50/60 border-amber-300 text-slate-800'
            }`}>
              <span className="text-xs font-black uppercase tracking-wider block text-slate-500 mb-1">Requisito 1</span>
              <h4 className="font-bold text-sm mb-1">18 Blocos Concluídos</h4>
              <p className="text-xs font-semibold">
                {Object.values(lobinhoStats.statsBlocos).filter(b => b.concluido).length} de 18 blocos completos
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                (Exige 100% das ações fixas de todos os blocos)
              </p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${
              selectedLobinho.caminhoCacadorConcluido
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-amber-50/60 border-amber-300 text-slate-800'
            }`}>
              <span className="text-xs font-black uppercase tracking-wider block text-slate-500 mb-1">Requisito 2</span>
              <h4 className="font-bold text-sm mb-1">Caminho do Caçador</h4>
              <p className="text-xs font-semibold">
                {selectedLobinho.caminhoCacadorConcluido ? '✓ Realizado' : 'Pendente'}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Atividade/Aventura de 1 dia ao ar livre
              </p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${
              selectedLobinho.autoavaliacaoConcluida
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-amber-50/60 border-amber-300 text-slate-800'
            }`}>
              <span className="text-xs font-black uppercase tracking-wider block text-slate-500 mb-1">Requisito 3</span>
              <h4 className="font-bold text-sm mb-1">Minha Autoavaliação</h4>
              <p className="text-xs font-semibold">
                {selectedLobinho.autoavaliacaoConcluida ? '✓ Preenchida' : 'Pendente'}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Reflexão pessoal do Ramo Lobinho
              </p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${
              selectedLobinho.rocaConselhoAprovado
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-amber-50/60 border-amber-300 text-slate-800'
            }`}>
              <span className="text-xs font-black uppercase tracking-wider block text-slate-500 mb-1">Requisito 4</span>
              <h4 className="font-bold text-sm mb-1">Roca de Conselho</h4>
              <p className="text-xs font-semibold">
                {selectedLobinho.rocaConselhoAprovado ? '✓ Aprovado' : 'Pendente'}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Aprovação da Alcateia e Velhos Lobos
              </p>
            </div>
          </div>

          {/* Form / Checklist details */}
          <div className="space-y-6 pt-4 border-t border-slate-200">
            {/* Seção Caminho do Caçador */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900 text-base flex items-center space-x-2">
                    <span>1. Atividade de Aventura "Caminho do Caçador"</span>
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Jornada ao ar livre (caminhada/trilha de ~1km com bússola/estrelas, montagem de abrigo/fogueira e lanche mateiro).
                  </p>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-300 hover:border-emerald-500 font-bold text-xs text-slate-800">
                  <input
                    type="checkbox"
                    checked={!!selectedLobinho.caminhoCacadorConcluido}
                    onChange={(e) => {
                      onUpdateLobinho({
                        ...selectedLobinho,
                        caminhoCacadorConcluido: e.target.checked,
                        caminhoCacadorData: e.target.checked ? (selectedLobinho.caminhoCacadorData || new Date().toISOString().slice(0, 10)) : selectedLobinho.caminhoCacadorData,
                      });
                      if (e.target.checked) {
                        confetti({ particleCount: 30, spread: 50 });
                      }
                    }}
                    className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                  />
                  <span>Concluído</span>
                </label>
              </div>

              {selectedLobinho.caminhoCacadorConcluido && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Data da Atividade</label>
                    <input
                      type="date"
                      value={selectedLobinho.caminhoCacadorData || new Date().toISOString().slice(0, 10)}
                      onChange={(e) => onUpdateLobinho({ ...selectedLobinho, caminhoCacadorData: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-800 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Local / Trilha / Parque</label>
                    <input
                      type="text"
                      placeholder="Ex: Parque Estadual ou Sede do Grupo Escoteiro"
                      value={selectedLobinho.caminhoCacadorLocal || ''}
                      onChange={(e) => onUpdateLobinho({ ...selectedLobinho, caminhoCacadorLocal: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Companheiros de Trilha</label>
                    <input
                      type="text"
                      placeholder="Ex: Mowgli, Kaa e Chefe Akela"
                      value={selectedLobinho.caminhoCacadorCompanheiros || ''}
                      onChange={(e) => onUpdateLobinho({ ...selectedLobinho, caminhoCacadorCompanheiros: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Reflexão do Lobinho sobre a Aventura</label>
                    <textarea
                      rows={2}
                      placeholder="Relato ou aprendizados sobre o Caminho do Caçador..."
                      value={selectedLobinho.caminhoCacadorReflexao || ''}
                      onChange={(e) => onUpdateLobinho({ ...selectedLobinho, caminhoCacadorReflexao: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Seção Autoavaliação */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900 text-base flex items-center space-x-2">
                    <span>2. Minha Autoavaliação - Ramo Lobinho (Guia pág. 199)</span>
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Questionário de reflexão pessoal sobre o aprendizado, esforço e convivência na Alcateia.
                  </p>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-300 hover:border-emerald-500 font-bold text-xs text-slate-800">
                  <input
                    type="checkbox"
                    checked={!!selectedLobinho.autoavaliacaoConcluida}
                    onChange={(e) => {
                      onUpdateLobinho({
                        ...selectedLobinho,
                        autoavaliacaoConcluida: e.target.checked,
                      });
                      if (e.target.checked) {
                        confetti({ particleCount: 30, spread: 50 });
                      }
                    }}
                    className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                  />
                  <span>Concluída</span>
                </label>
              </div>

              <div className="space-y-4 pt-2 text-xs">
                {/* Autoavaliação Questions */}
                {[
                  { key: 'q1esforco', label: '1. Dei o meu melhor para realizar as atividades da Cartilha e aprender coisas novas?' },
                  { key: 'q2participacao', label: '2. Participei com alegria, assiduidade e entusiasmo das reuniões e acampamentos?' },
                  { key: 'q3valores', label: '3. Procurei viver a Lei e a Promessa no meu dia a dia com a família e amigos?' },
                  { key: 'q4ajudaMatilha', label: '4. Ajudei meus irmãos de matilha e encorajei os lobinhos mais novos?' },
                  { key: 'q5escolaFamilia', label: '5. Pratiquei boas ações em casa, na escola e na comunidade com carinho?' },
                ].map((q) => {
                  const val = (selectedLobinho.autoavaliacaoRespostas as any)?.[q.key] || 5;

                  return (
                    <div key={q.key} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                      <p className="font-bold text-slate-800">{q.label}</p>
                      <div className="flex items-center space-x-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            onClick={() => {
                              const prevResp = selectedLobinho.autoavaliacaoRespostas || {};
                              onUpdateLobinho({
                                ...selectedLobinho,
                                autoavaliacaoRespostas: {
                                  ...prevResp,
                                  [q.key]: num,
                                },
                              });
                            }}
                            className={`w-9 h-9 rounded-xl font-black text-xs transition cursor-pointer flex items-center justify-center ${
                              val === num
                                ? 'bg-amber-400 text-slate-950 border-2 border-amber-500 shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-300'
                            }`}
                          >
                            {num} ⭐
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <label className="font-bold text-slate-800 block">Qual foi seu maior desafio superado na Alcateia?</label>
                  <input
                    type="text"
                    placeholder="Ex: Vencer a timidez, aprender nós ou acampar longe de casa"
                    value={selectedLobinho.autoavaliacaoRespostas?.desafioSuperado || ''}
                    onChange={(e) => {
                      const prevResp = selectedLobinho.autoavaliacaoRespostas || {};
                      onUpdateLobinho({
                        ...selectedLobinho,
                        autoavaliacaoRespostas: { ...prevResp, desafioSuperado: e.target.value },
                      });
                    }}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                  />
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <label className="font-bold text-slate-800 block">Como você ajudou a sua Alcateia a ser mais unida?</label>
                  <input
                    type="text"
                    placeholder="Ex: Ajudando na organização, ouvindo os amigos e respeitando o Akela"
                    value={selectedLobinho.autoavaliacaoRespostas?.ajudaAlcateia || ''}
                    onChange={(e) => {
                      const prevResp = selectedLobinho.autoavaliacaoRespostas || {};
                      onUpdateLobinho({
                        ...selectedLobinho,
                        autoavaliacaoRespostas: { ...prevResp, ajudaAlcateia: e.target.value },
                      });
                    }}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Seção Roca de Conselho */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900 text-base flex items-center space-x-2">
                    <span>3. Aprovação na Roca de Conselho</span>
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Recomendação unânime dos companheiros de Alcateia e conselho dos Velhos Lobos.
                  </p>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-300 hover:border-emerald-500 font-bold text-xs text-slate-800">
                  <input
                    type="checkbox"
                    checked={!!selectedLobinho.rocaConselhoAprovado}
                    onChange={(e) => {
                      onUpdateLobinho({
                        ...selectedLobinho,
                        rocaConselhoAprovado: e.target.checked,
                        rocaConselhoData: e.target.checked ? (selectedLobinho.rocaConselhoData || new Date().toISOString().slice(0, 10)) : selectedLobinho.rocaConselhoData,
                      });
                      if (e.target.checked) {
                        confetti({ particleCount: 50, spread: 80 });
                      }
                    }}
                    className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                  />
                  <span>Aprovado</span>
                </label>
              </div>

              {selectedLobinho.rocaConselhoAprovado && (
                <div className="pt-2 text-xs">
                  <label className="block font-bold text-slate-700 mb-1">Data de Aprovação na Roca de Conselho</label>
                  <input
                    type="date"
                    value={selectedLobinho.rocaConselhoData || new Date().toISOString().slice(0, 10)}
                    onChange={(e) => onUpdateLobinho({ ...selectedLobinho, rocaConselhoData: e.target.value })}
                    className="max-w-xs bg-white border border-slate-300 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Blocks List */
        <div className="space-y-8">
        {blocosFiltrados.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-slate-500 border border-slate-200 shadow-xs">
            Nenhum bloco ou atividade encontrado com os filtros atuais.
          </div>
        ) : (
          blocosFiltrados.map((bloco) => {
            const eixo = EIXOS[bloco.eixoId];
            const bStat = lobinhoStats.statsBlocos[bloco.id];
            const isBlocoCompleto = bStat?.concluido;

            return (
              <div
                key={bloco.id}
                className={`bg-white rounded-2xl shadow-xs border-2 overflow-hidden transition ${
                  isBlocoCompleto ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-slate-200'
                }`}
              >
                {/* Block Header Banner */}
                <div
                  className="p-4 sm:p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-3"
                  style={{ backgroundColor: eixo.corHex }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <span className="bg-black/20 text-white text-[11px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {eixo.nome}
                      </span>
                      {bloco.numeroPagina && (
                        <span className="bg-white/20 text-white text-[11px] font-medium px-2 py-0.5 rounded-md">
                          Página {bloco.numeroPagina} da Cartilha
                        </span>
                      )}
                      {isBlocoCompleto && (
                        <span className="bg-amber-400 text-emerald-950 text-xs font-black px-2.5 py-0.5 rounded-full flex items-center shadow-xs">
                          <Check className="w-3.5 h-3.5 mr-1" /> Bloco Concluído!
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-black tracking-tight text-white">{bloco.nome}</h3>
                  </div>

                  {/* Block Completion Pill */}
                  <div className="bg-black/25 backdrop-blur-xs border border-white/20 rounded-xl p-2.5 text-center min-w-[140px] shrink-0">
                    <div className="text-[11px] font-bold text-white/90">
                      Concluído: <strong className="text-white text-sm">{bStat?.percentual || 0}%</strong>
                    </div>
                    <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden mt-1">
                      <div
                        className="bg-white h-full rounded-full transition-all duration-500"
                        style={{ width: `${bStat?.percentual || 0}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Objectives Box */}
                <div className="bg-slate-50/80 p-4 border-b border-slate-200 text-xs text-slate-700 flex items-start space-x-3">
                  <div className="p-1.5 bg-emerald-100 text-emerald-900 rounded-lg shrink-0 mt-0.5 border border-emerald-200">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-0.5">Objetivo do Lobinho:</p>
                    <p className="italic text-slate-700 font-medium">"{bloco.objetivos}"</p>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="p-4 sm:p-6 space-y-6">
                  {/* Ações Fixas Section */}
                  {bloco.acoesFixas.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 border-b-2 border-rose-200 pb-1.5">
                        <span className="bg-rose-600 text-white text-xs font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                          📌 Ações Fixas ({bStat.fixasConcluidas}/{bloco.acoesFixas.length})
                        </span>
                        <span className="text-xs text-stone-500 font-medium">(Obrigatórias)</span>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5">
                        {bloco.acoesFixas.map((af) => {
                          const isDone = !!selectedLobinho.atividadesConcluidas[af.id];
                          const reg = selectedLobinho.atividadesConcluidas[af.id];

                          return (
                            <div
                              key={af.id}
                              className={`p-3.5 rounded-xl border transition flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                                isDone
                                  ? 'bg-rose-50/60 border-rose-300'
                                  : 'bg-stone-50 hover:bg-stone-100/80 border-stone-200'
                              }`}
                            >
                              <div className="flex items-start space-x-3 flex-1 min-w-0">
                                <button
                                  onClick={() => toggleAtividade(af.id)}
                                  className="mt-0.5 text-stone-400 hover:text-rose-600 transition cursor-pointer shrink-0"
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-6 h-6 text-rose-600 fill-rose-100" />
                                  ) : (
                                    <Circle className="w-6 h-6" />
                                  )}
                                </button>
                                <div className="space-y-1">
                                  <p className={`text-sm font-semibold leading-snug ${isDone ? 'text-stone-900 line-through/30' : 'text-stone-800'}`}>
                                    {af.texto}
                                  </p>
                                  {af.icone === 'Plane' && (
                                    <span className="inline-flex items-center text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full">
                                      <Plane className="w-3 h-3 mr-1" /> Atividade Aérea
                                    </span>
                                  )}
                                  {af.icone === 'Ship' && (
                                    <span className="inline-flex items-center text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                                      <Ship className="w-3 h-3 mr-1" /> Atividade Naval / Marítima
                                    </span>
                                  )}

                                  {/* Observation / Note Input */}
                                  {isDone && (
                                    <div className="pt-2">
                                      <input
                                        type="text"
                                        placeholder="Observação do Chefe ou do Lobinho..."
                                        value={obsInputs[af.id] !== undefined ? obsInputs[af.id] : (reg?.observacao || '')}
                                        onChange={(e) => salvarObsAtividade(af.id, e.target.value)}
                                        className="w-full text-xs bg-white border border-rose-200 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-rose-500"
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Date & Actions */}
                              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 text-xs">
                                {isDone ? (
                                  <div className="text-right">
                                    <span className="inline-flex items-center text-[11px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-md">
                                      <Calendar className="w-3 h-3 mr-1" />
                                      {reg?.dataConclusao || 'Concluído'}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="flex items-center space-x-1">
                                    <input
                                      type="date"
                                      value={dateInputs[af.id] || new Date().toISOString().slice(0, 10)}
                                      onChange={(e) => setDateInputs((p) => ({ ...p, [af.id]: e.target.value }))}
                                      className="text-xs bg-white border border-stone-300 rounded-md px-1.5 py-0.5 focus:outline-none"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Ações Variáveis Section */}
                  {bloco.acoesVariaveis.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between border-b-2 border-emerald-200 pb-1.5 flex-wrap gap-2">
                        <div className="flex items-center space-x-2 flex-wrap">
                          <span className="bg-emerald-700 text-white text-xs font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                            📋 Ações Variáveis ({bStat.substituidoPorEquivalencia ? bloco.minAcoesVariaveis : bStat.variaveisConcluidas}/{bloco.minAcoesVariaveis} necessárias)
                          </span>
                          <span className="text-xs text-emerald-800 font-bold">
                            Meta mínima: Realizar {bloco.minAcoesVariaveis} ações ou 1 Insígnia/Especialidade equivalente
                          </span>
                        </div>
                        {bStat.substituidoPorEquivalencia ? (
                          <span className="text-xs font-black text-amber-950 bg-amber-300 px-2.5 py-0.5 rounded-md border border-amber-400 flex items-center shadow-xs">
                            <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-900" />
                            100% Cumprido por Equivalência ({bStat.itemSubstitutoNome})
                          </span>
                        ) : (
                          <span className="text-xs font-black text-emerald-950 bg-emerald-100 px-2.5 py-0.5 rounded-md border border-emerald-300">
                            {bStat.variaveisConcluidas >= bloco.minAcoesVariaveis ? 'Meta Alcançada ✓' : `${bStat.variaveisConcluidas}/${bloco.minAcoesVariaveis}`}
                          </span>
                        )}
                      </div>

                      {/* Equivalency Banner if applied */}
                      {bStat.substituidoPorEquivalencia && (
                        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 text-xs text-amber-950 flex items-start space-x-2.5 shadow-xs">
                          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-extrabold text-amber-900">
                              Equivalência de Regras do Ramo Lobinho Aplicada!
                            </p>
                            <p className="text-amber-800 font-medium mt-0.5">
                              O lobinho conquistou <strong className="font-bold underline text-amber-950">{bStat.itemSubstitutoNome}</strong>, cumprindo automaticamente 100% das ações variáveis deste bloco ({bloco.nome}).
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-2.5">
                        {bloco.acoesVariaveis.map((av) => {
                          const isDone = !!selectedLobinho.atividadesConcluidas[av.id];
                          const reg = selectedLobinho.atividadesConcluidas[av.id];

                          return (
                            <div
                              key={av.id}
                              className={`p-3.5 rounded-xl border transition flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                                isDone
                                  ? 'bg-emerald-50/70 border-emerald-300'
                                  : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
                              }`}
                            >
                              <div className="flex items-start space-x-3 flex-1 min-w-0">
                                <button
                                  onClick={() => toggleAtividade(av.id)}
                                  className="mt-0.5 text-slate-400 hover:text-emerald-600 transition cursor-pointer shrink-0"
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                                  ) : (
                                    <Circle className="w-6 h-6" />
                                  )}
                                </button>
                                <div className="space-y-1">
                                  <p className={`text-sm font-semibold leading-snug ${isDone ? 'text-slate-900 line-through/30' : 'text-slate-800'}`}>
                                    {av.texto}
                                  </p>

                                  {av.icone === 'Plane' && (
                                    <span className="inline-flex items-center text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full">
                                      <Plane className="w-3 h-3 mr-1" /> Atividade Aérea
                                    </span>
                                  )}
                                  {av.icone === 'Ship' && (
                                    <span className="inline-flex items-center text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                                      <Ship className="w-3 h-3 mr-1" /> Atividade Naval / Marítima
                                    </span>
                                  )}

                                  {/* Observation / Note Input */}
                                  {isDone && (
                                    <div className="pt-2">
                                      <input
                                        type="text"
                                        placeholder="Detalhes ou registro da atividade..."
                                        value={obsInputs[av.id] !== undefined ? obsInputs[av.id] : (reg?.observacao || '')}
                                        onChange={(e) => salvarObsAtividade(av.id, e.target.value)}
                                        className="w-full text-xs bg-white border border-emerald-200 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Date */}
                              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 text-xs">
                                {isDone ? (
                                  <div className="text-right">
                                    <span className="inline-flex items-center text-[11px] font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300">
                                      <Calendar className="w-3 h-3 mr-1" />
                                      {reg?.dataConclusao || 'Concluído'}
                                    </span>
                                  </div>
                                ) : (
                                  <input
                                    type="date"
                                    value={dateInputs[av.id] || new Date().toISOString().slice(0, 10)}
                                    onChange={(e) => setDateInputs((p) => ({ ...p, [av.id]: e.target.value }))}
                                    className="text-xs bg-white border border-slate-300 rounded-md px-1.5 py-0.5 focus:outline-none text-slate-800"
                                  />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Lined Notebook Replica Section for Lobinho's Custom Actions & Notes */}
                  <div className="bg-emerald-50/40 border-2 border-dashed border-emerald-300/80 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-emerald-800" />
                        <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wider">
                          Diário de Atividades / Outras Ações Registradas pelo Lobinho
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveNoteBloco(activeNoteBloco === bloco.id ? null : bloco.id)}
                        className="text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold px-2.5 py-1 rounded-md transition flex items-center space-x-1 cursor-pointer border border-emerald-300"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Adicionar Registro</span>
                      </button>
                    </div>

                    {/* Lined notebook text listing */}
                    <div className="bg-white/80 border border-emerald-200 rounded-lg p-3 space-y-2 divide-y divide-emerald-100">
                      {selectedLobinho.notasPessoaisBlocos?.[bloco.id]?.length ? (
                        selectedLobinho.notasPessoaisBlocos[bloco.id].map((nota, nIdx) => (
                          <div key={nIdx} className="pt-2 first:pt-0 flex items-center justify-between gap-2">
                            <p className="text-xs text-slate-800 font-medium italic leading-relaxed">
                              • "{nota}"
                            </p>
                            <button
                              onClick={() => removerNotaBloco(bloco.id, nIdx)}
                              className="text-slate-400 hover:text-rose-600 transition shrink-0 p-1 cursor-pointer"
                              title="Remover anotação"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-emerald-800/70 italic text-center py-1 font-medium">
                          Nenhum registro personalizado inserido para este bloco ainda.
                        </p>
                      )}
                    </div>

                    {/* Add note modal input */}
                    {activeNoteBloco === bloco.id && (
                      <div className="flex items-center space-x-2 pt-2">
                        <input
                          type="text"
                          placeholder="Digite a ação personalizada realizada pelo lobinho..."
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && adicionarNotaBloco(bloco.id)}
                          className="flex-1 text-xs bg-white border border-emerald-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                        />
                        <button
                          onClick={() => adicionarNotaBloco(bloco.id)}
                          className="bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-900 transition cursor-pointer"
                        >
                          Salvar
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Especialidades Elegíveis Badge */}
                  {bloco.especialidadesElegiveis && bloco.especialidadesElegiveis.length > 0 && (
                    <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs space-y-1.5">
                      <div className="flex items-center space-x-1.5 text-stone-800 font-bold">
                        <Award className="w-4 h-4 text-amber-600" />
                        <span>Especialidades recomendadas que somam nas ações variáveis deste bloco:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {bloco.especialidadesElegiveis.map((esp) => (
                          <span
                            key={esp}
                            className="bg-white border border-stone-300 text-stone-700 px-2 py-0.5 rounded-md text-[11px] font-medium"
                          >
                            {esp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Substitutos por Equivalência (PDF Ramo Lobinho) */}
                  {bloco.itensEquivalenciaSubstitutos && bloco.itensEquivalenciaSubstitutos.length > 0 && (
                    <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 text-xs space-y-1.5">
                      <div className="flex items-center space-x-1.5 text-amber-950 font-bold">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>Especialidades e Insígnias que substituem as Atividades Variáveis (100% do bloco):</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {bloco.itensEquivalenciaSubstitutos.map((sub) => {
                          const isConquistado = (selectedLobinho.especialidades || []).some(e => e.nome.toLowerCase().includes(sub.toLowerCase())) ||
                            (selectedLobinho.insignias || []).some(i => i.nome.toLowerCase().includes(sub.toLowerCase()));

                          return (
                            <span
                              key={sub}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                                isConquistado
                                  ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-2xs'
                                  : 'bg-white border-amber-300 text-amber-900'
                              }`}
                            >
                              {isConquistado ? `✓ ${sub} (Conquistada)` : sub}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      )}
    </div>
  );
};
