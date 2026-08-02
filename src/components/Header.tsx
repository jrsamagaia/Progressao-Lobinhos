import React from 'react';
import { 
  BookOpen, 
  Users, 
  Award, 
  BarChart3, 
  Bot, 
  Download, 
  Upload, 
  RotateCcw,
  Sparkles,
  Sliders
} from 'lucide-react';
import { Lobinho, GrupoEscoteiro, Alcateia } from '../types/lobinhos';

interface HeaderProps {
  activeTab: 'cartilha' | 'alcateia' | 'especialidades' | 'relatorios' | 'ia_akela' | 'configuracoes';
  setActiveTab: (tab: 'cartilha' | 'alcateia' | 'especialidades' | 'relatorios' | 'ia_akela' | 'configuracoes') => void;
  selectedLobinho: Lobinho | null;
  lobinhos: Lobinho[];
  grupos?: GrupoEscoteiro[];
  alcateias?: Alcateia[];
  setSelectedLobinhoId: (id: string) => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedLobinho,
  lobinhos,
  grupos = [],
  alcateias = [],
  setSelectedLobinhoId,
  onExport,
  onImport,
  onReset,
}) => {
  let currentAlcName = alcateias[0]?.nome || 'Alcateia';
  let currentGrupoName = grupos[0]?.nome || 'Grupo Escoteiro';

  if (selectedLobinho) {
    const foundAlc = alcateias.find((a) => a.id === selectedLobinho.alcateiaId);
    const foundGrp = grupos.find((g) => g.id === (selectedLobinho.grupoId || foundAlc?.grupoId));

    if (foundAlc) {
      currentAlcName = foundAlc.nome;
    }
    if (foundGrp) {
      currentGrupoName = foundGrp.nome;
    }
  }

  return (
    <header className="bg-emerald-900 text-white shadow-md border-b-4 border-emerald-700 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between py-3.5 gap-3 border-b border-emerald-800/80">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center font-bold text-xl shadow-md border-2 border-amber-300 shrink-0">
              L
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-wide text-white">
                  Progressão dos Lobinhos
                </h1>
                <span className="bg-emerald-800 text-emerald-300 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-700">
                  {currentAlcName} • {currentGrupoName}
                </span>
              </div>
              <p className="text-xs text-emerald-200/90 font-medium">
                Cartilha Oficial de Ações da Progressão Pessoal • Escoteiros do Brasil
              </p>
            </div>
          </div>

          {/* Lobinho Quick Selector & Actions */}
          <div className="flex items-center flex-wrap gap-2.5">
            <div className="flex items-center bg-emerald-950/70 border border-emerald-800 rounded-lg px-3 py-1.5 text-sm">
              <label htmlFor="select-lobinho" className="text-xs text-amber-400 mr-2 font-bold uppercase tracking-wider">
                Lobinho:
              </label>
              <select
                id="select-lobinho"
                value={selectedLobinho?.id || ''}
                onChange={(e) => setSelectedLobinhoId(e.target.value)}
                className="bg-transparent text-emerald-100 font-semibold text-sm focus:outline-none cursor-pointer"
              >
                <option value="" className="bg-emerald-950 text-emerald-100">
                  -- Todos da Alcateia --
                </option>
                {lobinhos.map((l) => (
                  <option key={l.id} value={l.id} className="bg-emerald-950 text-emerald-100">
                    {l.nome} ({l.matilha.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-1 pl-2 border-l border-emerald-800">
              <button
                onClick={onExport}
                title="Exportar Dados da Alcateia (JSON)"
                className="p-1.5 text-emerald-200 hover:text-white hover:bg-emerald-800 rounded-lg transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>
              
              <label 
                title="Importar Backup JSON" 
                className="p-1.5 text-emerald-200 hover:text-white hover:bg-emerald-800 rounded-lg transition cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <input type="file" accept=".json" onChange={onImport} className="hidden" />
              </label>

              <button
                onClick={onReset}
                title="Restaurar dados de exemplo"
                className="p-1.5 text-amber-300 hover:text-amber-100 hover:bg-emerald-800 rounded-lg transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1.5 sm:space-x-2 overflow-x-auto py-2.5 scrollbar-none" aria-label="Navegação do App">
          <button
            onClick={() => setActiveTab('cartilha')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'cartilha'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-200 hover:bg-emerald-800/60 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Cartilha de Blocos</span>
          </button>

          <button
            onClick={() => setActiveTab('alcateia')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'alcateia'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-200 hover:bg-emerald-800/60 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Alcateia e Integrantes ({lobinhos.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('especialidades')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'especialidades'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-200 hover:bg-emerald-800/60 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Especialidades e Insígnias</span>
          </button>

          <button
            onClick={() => setActiveTab('relatorios')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'relatorios'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-200 hover:bg-emerald-800/60 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Relatórios dos Chefes</span>
          </button>

          <button
            onClick={() => setActiveTab('ia_akela')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'ia_akela'
                ? 'bg-amber-400 text-emerald-950 shadow-sm font-black'
                : 'text-amber-300 hover:bg-emerald-800/80 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 text-amber-300" />
            <span className="flex items-center">
              Akela IA
              <Sparkles className="w-3.5 h-3.5 ml-1 text-amber-300 animate-pulse" />
            </span>
          </button>

          <button
            onClick={() => setActiveTab('configuracoes')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
              activeTab === 'configuracoes'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-emerald-200 hover:bg-emerald-800/60 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Configurações</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
