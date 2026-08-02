import React, { useState } from 'react';
import {
  Building2,
  Users,
  Compass,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  ShieldAlert,
  Plane,
  Ship,
  TreePine,
  Sliders,
  RotateCcw,
  Download,
  Upload,
  Info
} from 'lucide-react';
import { GrupoEscoteiro, Alcateia, MatilhaConfig, ModalidadeGrupo, Lobinho } from '../types/lobinhos';

interface ConfiguracoesManagerProps {
  grupos: GrupoEscoteiro[];
  alcateias: Alcateia[];
  matilhas: MatilhaConfig[];
  lobinhos?: Lobinho[];
  onUpdateGrupos: (grupos: GrupoEscoteiro[]) => void;
  onUpdateAlcateias: (alcateias: Alcateia[]) => void;
  onUpdateMatilhas: (matilhas: MatilhaConfig[]) => void;
  onResetData?: () => void;
  onExportBackup?: () => void;
}

export const ConfiguracoesManager: React.FC<ConfiguracoesManagerProps> = ({
  grupos,
  alcateias,
  matilhas,
  lobinhos = [],
  onUpdateGrupos,
  onUpdateAlcateias,
  onUpdateMatilhas,
  onResetData,
  onExportBackup,
}) => {
  const [activeTab, setActiveTab] = useState<'grupos' | 'alcateias' | 'matilhas' | 'regras'>('grupos');

  // Form states for Grupo
  const [grupoForm, setGrupoForm] = useState<{ id?: string; nome: string; numeral: string; modalidade: ModalidadeGrupo }>({
    nome: '',
    numeral: '',
    modalidade: 'Básica',
  });
  const [editingGrupoId, setEditingGrupoId] = useState<string | null>(null);

  // Form states for Alcateia
  const [alcateiaForm, setAlcateiaForm] = useState<{ id?: string; nome: string; grupoId: string }>({
    nome: '',
    grupoId: grupos[0]?.id || '',
  });
  const [editingAlcateiaId, setEditingAlcateiaId] = useState<string | null>(null);

  // Form states for Matilha
  const [matilhaForm, setMatilhaForm] = useState<{
    id?: string;
    nome: string;
    grupoId: string;
    alcateiaId: string;
    corHex: string;
    bgHex: string;
  }>({
    nome: '',
    grupoId: grupos[0]?.id || '',
    alcateiaId: alcateias[0]?.id || '',
    corHex: '#1e293b',
    bgHex: '#334155',
  });
  const [editingMatilhaId, setEditingMatilhaId] = useState<string | null>(null);

  // Helper colors for Matilhas
  const PRESET_COLORS = [
    { name: 'Preta', corHex: '#1e293b', bgHex: '#334155' },
    { name: 'Cinza', corHex: '#64748b', bgHex: '#94a3b8' },
    { name: 'Castanha', corHex: '#78350f', bgHex: '#92400e' },
    { name: 'Vermelha', corHex: '#991b1b', bgHex: '#b91c1c' },
    { name: 'Branca', corHex: '#475569', bgHex: '#cbd5e1' },
    { name: 'Amarela', corHex: '#ca8a04', bgHex: '#eab308' },
    { name: 'Azul', corHex: '#1d4ed8', bgHex: '#3b82f6' },
    { name: 'Verde', corHex: '#15803d', bgHex: '#22c55e' },
  ];

  // --- Handlers for Grupo Escoteiro ---
  const handleSaveGrupo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grupoForm.nome.trim()) return;

    if (editingGrupoId) {
      const updated = grupos.map((g) =>
        g.id === editingGrupoId
          ? { ...g, nome: grupoForm.nome.trim(), numeral: grupoForm.numeral.trim(), modalidade: grupoForm.modalidade }
          : g
      );
      onUpdateGrupos(updated);
      setEditingGrupoId(null);
    } else {
      const newGrupo: GrupoEscoteiro = {
        id: `grp_${Date.now()}`,
        nome: grupoForm.nome.trim(),
        numeral: grupoForm.numeral.trim(),
        modalidade: grupoForm.modalidade,
      };
      onUpdateGrupos([...grupos, newGrupo]);
    }
    setGrupoForm({ nome: '', numeral: '', modalidade: 'Básica' });
  };

  const handleEditGrupo = (g: GrupoEscoteiro) => {
    setEditingGrupoId(g.id);
    setGrupoForm({
      nome: g.nome,
      numeral: g.numeral || '',
      modalidade: g.modalidade,
    });
  };

  const handleDeleteGrupo = (id: string) => {
    if (grupos.length <= 1) {
      alert('Você precisa ter ao menos um Grupo Escoteiro cadastrado!');
      return;
    }
    if (confirm('Tem certeza que deseja excluir este Grupo Escoteiro? As alcateias associadas podem ficar sem grupo.')) {
      onUpdateGrupos(grupos.filter((g) => g.id !== id));
    }
  };

  // --- Handlers for Alcateia ---
  const handleSaveAlcateia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alcateiaForm.nome.trim() || !alcateiaForm.grupoId) return;

    if (editingAlcateiaId) {
      const updated = alcateias.map((a) =>
        a.id === editingAlcateiaId
          ? { ...a, nome: alcateiaForm.nome.trim(), grupoId: alcateiaForm.grupoId }
          : a
      );
      onUpdateAlcateias(updated);
      setEditingAlcateiaId(null);
    } else {
      const newAlc: Alcateia = {
        id: `alc_${Date.now()}`,
        nome: alcateiaForm.nome.trim(),
        grupoId: alcateiaForm.grupoId,
      };
      onUpdateAlcateias([...alcateias, newAlc]);
    }
    setAlcateiaForm({ nome: '', grupoId: grupos[0]?.id || '' });
  };

  const handleEditAlcateia = (a: Alcateia) => {
    setEditingAlcateiaId(a.id);
    setAlcateiaForm({
      nome: a.nome,
      grupoId: a.grupoId,
    });
  };

  const handleDeleteAlcateia = (id: string) => {
    if (alcateias.length <= 1) {
      alert('Você precisa ter ao menos uma Alcateia cadastrada!');
      return;
    }
    if (confirm('Deseja excluir esta Alcateia?')) {
      onUpdateAlcateias(alcateias.filter((a) => a.id !== id));
    }
  };

  // --- Handlers for Matilha ---
  const handleSaveMatilha = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matilhaForm.nome.trim() || !matilhaForm.grupoId || !matilhaForm.alcateiaId) return;

    if (editingMatilhaId) {
      const updated = matilhas.map((m) =>
        m.id === editingMatilhaId
          ? {
              ...m,
              nome: matilhaForm.nome.trim(),
              grupoId: matilhaForm.grupoId,
              alcateiaId: matilhaForm.alcateiaId,
              corHex: matilhaForm.corHex,
              bgHex: matilhaForm.bgHex,
            }
          : m
      );
      onUpdateMatilhas(updated);
      setEditingMatilhaId(null);
    } else {
      const newMat: MatilhaConfig = {
        id: `mat_${Date.now()}`,
        nome: matilhaForm.nome.trim(),
        grupoId: matilhaForm.grupoId,
        alcateiaId: matilhaForm.alcateiaId,
        corHex: matilhaForm.corHex,
        bgHex: matilhaForm.bgHex,
      };
      onUpdateMatilhas([...matilhas, newMat]);
    }
    setMatilhaForm({
      nome: '',
      grupoId: grupos[0]?.id || '',
      alcateiaId: alcateias[0]?.id || '',
      corHex: '#1e293b',
      bgHex: '#334155',
    });
  };

  const handleEditMatilha = (m: MatilhaConfig) => {
    setEditingMatilhaId(m.id);
    setMatilhaForm({
      nome: m.nome,
      grupoId: m.grupoId,
      alcateiaId: m.alcateiaId,
      corHex: m.corHex || '#1e293b',
      bgHex: m.bgHex || '#334155',
    });
  };

  const handleDeleteMatilha = (id: string) => {
    if (matilhas.length <= 1) {
      alert('Você precisa ter ao menos uma Matilha cadastrada!');
      return;
    }
    if (confirm('Deseja excluir esta Matilha?')) {
      onUpdateMatilhas(matilhas.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sliders className="w-6 h-6 text-emerald-800" />
            <h2 className="text-2xl font-black text-slate-900">Configurações & Estrutura do Grupo Escoteiro</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Gerencie o cadastro de Grupos Escoteiros, Modalidades (Básica, Ar e Mar), Alcateias e Matilhas interligados em todo o aplicativo.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onExportBackup}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-2 rounded-xl text-xs transition flex items-center space-x-1.5 cursor-pointer border border-slate-300 shadow-2xs"
            title="Exportar backup completo do sistema em formato JSON"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Backup JSON</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Atenção: deseja restaurar todos os dados do sistema para a demonstração inicial padrão?')) {
                onResetData();
              }
            }}
            className="bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold px-3 py-2 rounded-xl text-xs transition flex items-center space-x-1.5 cursor-pointer border border-amber-200 shadow-2xs"
            title="Restaurar dados padrões da demonstração"
          >
            <RotateCcw className="w-4 h-4 text-amber-700" />
            <span>Restaurar Padrão</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex space-x-2 border-b border-slate-200 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('grupos')}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'grupos'
              ? 'bg-emerald-800 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Grupos Escoteiros ({grupos.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('alcateias')}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'alcateias'
              ? 'bg-emerald-800 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Alcateias ({alcateias.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('matilhas')}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'matilhas'
              ? 'bg-emerald-800 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Matilhas ({matilhas.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('regras')}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'regras'
              ? 'bg-emerald-800 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Info className="w-4 h-4" />
          <span>Regras de Modalidade (Básica / Ar / Mar)</span>
        </button>
      </div>

      {/* --- TAB 1: GRUPOS ESCOTEIROS --- */}
      {activeTab === 'grupos' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="text-sm font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Building2 className="w-4 h-4 text-emerald-800" />
              <span>{editingGrupoId ? 'Editar Grupo Escoteiro' : 'Novo Grupo Escoteiro'}</span>
            </h3>

            <form onSubmit={handleSaveGrupo} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Grupo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Grupo Escoteiro Seeonee"
                  value={grupoForm.nome}
                  onChange={(e) => setGrupoForm({ ...grupoForm, nome: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Numeral / Região (Opcional)</label>
                <input
                  type="text"
                  placeholder="Ex: 03º/SP"
                  value={grupoForm.numeral}
                  onChange={(e) => setGrupoForm({ ...grupoForm, numeral: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Modalidade *</label>
                <select
                  value={grupoForm.modalidade}
                  onChange={(e) => setGrupoForm({ ...grupoForm, modalidade: e.target.value as ModalidadeGrupo })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Básica">Básica (Atividades padrão do Ramo Lobinho)</option>
                  <option value="Ar">Ar (Básica + Atividades específicas do Ar)</option>
                  <option value="Mar">Mar (Básica + Atividades específicas do Mar)</option>
                </select>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed font-medium">
                  💡 <strong>Impacto nas Ações Fixas:</strong> Grupos da modalidade <em>Básica</em> cumprem apenas as ações fixas padrão. Grupos do <em>Ar</em> e <em>Mar</em> cumprem as ações fixas de suas respectivas modalidades específicas além da básica.
                </p>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingGrupoId ? 'Atualizar Grupo' : 'Cadastrar Grupo'}</span>
                </button>
                {editingGrupoId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGrupoId(null);
                      setGrupoForm({ nome: '', numeral: '', modalidade: 'Básica' });
                    }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-3 py-2.5 rounded-xl text-xs transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider text-[11px]">
              Grupos Escoteiros Cadastrados ({grupos.length})
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {grupos.map((g) => {
                const alcateiasDoGrupo = alcateias.filter((a) => a.grupoId === g.id);
                const lobinhosDoGrupo = lobinhos.filter((l) => l.grupoId === g.id);

                return (
                  <div key={g.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3 relative overflow-hidden">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center shrink-0 border border-emerald-300">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{g.nome}</h4>
                          {g.numeral && <span className="text-xs text-slate-500 font-semibold">{g.numeral}</span>}
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleEditGrupo(g)}
                          className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Editar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteGrupo(g.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-slate-600">Modalidade:</span>
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[11px] flex items-center space-x-1 ${
                          g.modalidade === 'Ar'
                            ? 'bg-sky-100 text-sky-900 border border-sky-300'
                            : g.modalidade === 'Mar'
                            ? 'bg-blue-100 text-blue-900 border border-blue-300'
                            : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        }`}>
                          {g.modalidade === 'Ar' && <Plane className="w-3 h-3 text-sky-800 inline mr-1" />}
                          {g.modalidade === 'Mar' && <Ship className="w-3 h-3 text-blue-800 inline mr-1" />}
                          {g.modalidade === 'Básica' && <TreePine className="w-3 h-3 text-emerald-800 inline mr-1" />}
                          <span>{g.modalidade}</span>
                        </span>
                      </div>

                      <span className="text-[11px] font-bold text-slate-500">
                        {alcateiasDoGrupo.length} Alcateia(s) • {lobinhosDoGrupo.length} Lobinho(s)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 2: ALCATEIAS --- */}
      {activeTab === 'alcateias' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="text-sm font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Users className="w-4 h-4 text-emerald-800" />
              <span>{editingAlcateiaId ? 'Editar Alcateia' : 'Nova Alcateia'}</span>
            </h3>

            <form onSubmit={handleSaveAlcateia} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome da Alcateia *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Alcateia Seeonee"
                  value={alcateiaForm.nome}
                  onChange={(e) => setAlcateiaForm({ ...alcateiaForm, nome: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Grupo Escoteiro Pertencente *</label>
                <select
                  required
                  value={alcateiaForm.grupoId}
                  onChange={(e) => setAlcateiaForm({ ...alcateiaForm, grupoId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {grupos.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nome} ({g.modalidade})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingAlcateiaId ? 'Atualizar Alcateia' : 'Cadastrar Alcateia'}</span>
                </button>
                {editingAlcateiaId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAlcateiaId(null);
                      setAlcateiaForm({ nome: '', grupoId: grupos[0]?.id || '' });
                    }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-3 py-2.5 rounded-xl text-xs transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider text-[11px]">
              Alcateias Cadastradas ({alcateias.length})
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {alcateias.map((a) => {
                const parentGrupo = grupos.find((g) => g.id === a.grupoId);
                const matilhasDaAlcateia = matilhas.filter((m) => m.alcateiaId === a.id);
                const lobinhosDaAlcateia = lobinhos.filter((l) => l.alcateiaId === a.id);

                return (
                  <div key={a.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center shrink-0 border border-emerald-300">
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{a.nome}</h4>
                          <span className="text-xs text-emerald-800 font-semibold block">
                            {parentGrupo ? parentGrupo.nome : 'Sem grupo definido'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleEditAlcateia(a)}
                          className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Editar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAlcateia(a.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                      <span>{matilhasDaAlcateia.length} Matilha(s)</span>
                      <span>{lobinhosDaAlcateia.length} Lobinho(s) integrados</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 3: MATILHAS --- */}
      {activeTab === 'matilhas' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs h-fit space-y-4">
            <h3 className="text-sm font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Compass className="w-4 h-4 text-emerald-800" />
              <span>{editingMatilhaId ? 'Editar Matilha' : 'Nova Matilha'}</span>
            </h3>

            <form onSubmit={handleSaveMatilha} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome da Matilha *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Matilha Vermelha"
                  value={matilhaForm.nome}
                  onChange={(e) => setMatilhaForm({ ...matilhaForm, nome: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Grupo Escoteiro *</label>
                <select
                  required
                  value={matilhaForm.grupoId}
                  onChange={(e) => {
                    const gId = e.target.value;
                    const matchingAlc = alcateias.find((a) => a.grupoId === gId);
                    setMatilhaForm({
                      ...matilhaForm,
                      grupoId: gId,
                      alcateiaId: matchingAlc ? matchingAlc.id : matilhaForm.alcateiaId,
                    });
                  }}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {grupos.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Alcateia *</label>
                <select
                  required
                  value={matilhaForm.alcateiaId}
                  onChange={(e) => setMatilhaForm({ ...matilhaForm, alcateiaId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {alcateias
                    .filter((a) => a.grupoId === matilhaForm.grupoId)
                    .map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.nome}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cor Temática da Matilha</label>
                <div className="grid grid-cols-4 gap-2 mt-1">
                  {PRESET_COLORS.map((pc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMatilhaForm({ ...matilhaForm, corHex: pc.corHex, bgHex: pc.bgHex })}
                      className={`p-2 rounded-xl text-[11px] font-bold border transition text-center text-white cursor-pointer ${
                        matilhaForm.corHex === pc.corHex ? 'ring-2 ring-emerald-600 scale-105' : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: pc.bgHex }}
                    >
                      {pc.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingMatilhaId ? 'Atualizar Matilha' : 'Cadastrar Matilha'}</span>
                </button>
                {editingMatilhaId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMatilhaId(null);
                      setMatilhaForm({
                        nome: '',
                        grupoId: grupos[0]?.id || '',
                        alcateiaId: alcateias[0]?.id || '',
                        corHex: '#1e293b',
                        bgHex: '#334155',
                      });
                    }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-3 py-2.5 rounded-xl text-xs transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider text-[11px]">
              Matilhas Cadastradas ({matilhas.length})
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matilhas.map((m) => {
                const parentGrupo = grupos.find((g) => g.id === m.grupoId);
                const parentAlc = alcateias.find((a) => a.id === m.alcateiaId);
                const lobinhosDaMatilha = lobinhos.filter((l) => l.matilhaId === m.id || l.matilha === m.nome.toLowerCase().replace('matilha ', ''));

                return (
                  <div key={m.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div
                          className="w-10 h-10 rounded-xl text-white font-bold flex items-center justify-center shrink-0 shadow-inner"
                          style={{ backgroundColor: m.bgHex || '#334155' }}
                        >
                          <Compass className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{m.nome}</h4>
                          <p className="text-[11px] text-slate-500 font-medium">
                            {parentAlc ? parentAlc.nome : 'Sem alcateia'} • {parentGrupo ? parentGrupo.nome : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleEditMatilha(m)}
                          className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Editar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMatilha(m.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600 font-semibold">
                      <span>Integrantes Ativos:</span>
                      <span className="font-bold text-emerald-800">{lobinhosDaMatilha.length} Lobinho(s)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 4: REGRAS E GUIA DE MODALIDADES --- */}
      {activeTab === 'regras' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold border border-emerald-300 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Regras de Validação das Modalidades no Ramo Lobinho</h3>
              <p className="text-xs text-slate-500 font-medium">
                Entenda como as atividades fixas obrigatórias são processadas pelo sistema para os Grupos das Modalidades Básica, Ar e Mar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Básica */}
            <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-900">
                <TreePine className="w-5 h-5 text-emerald-700" />
                <h4 className="font-black text-sm uppercase tracking-wider">Modalidade Básica</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Lobinhos de grupos da modalidade básica realizam todas as ações fixas padrão da cartilha.
              </p>
              <div className="bg-white p-3 rounded-xl border border-emerald-200 text-xs space-y-1">
                <p className="font-bold text-emerald-900">✔ Ações Fixas Padrão: Obrigatórias</p>
                <p className="text-slate-500 text-[11px]">✖ Ações do Ar: Opcionais (não travam a etapa)</p>
                <p className="text-slate-500 text-[11px]">✖ Ações do Mar: Opcionais (não travam a etapa)</p>
              </div>
            </div>

            {/* Ar */}
            <div className="bg-sky-50/70 rounded-2xl p-5 border border-sky-200 space-y-3">
              <div className="flex items-center space-x-2 text-sky-950">
                <Plane className="w-5 h-5 text-sky-700" />
                <h4 className="font-black text-sm uppercase tracking-wider">Modalidade do Ar</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Grupos da Modalidade do Ar cumprem as ações fixas da Modalidade Básica <strong>MAIS</strong> as ações fixas específicas do Ar (marcadas com o ícone de avião).
              </p>
              <div className="bg-white p-3 rounded-xl border border-sky-200 text-xs space-y-1">
                <p className="font-bold text-sky-950">✔ Ações Fixas Padrão: Obrigatórias</p>
                <p className="font-bold text-sky-800 text-[11px]">✔ Ações do Ar (Plane): Obrigatórias</p>
                <p className="text-slate-500 text-[11px]">✖ Ações do Mar: Opcionais</p>
              </div>
            </div>

            {/* Mar */}
            <div className="bg-blue-50/70 rounded-2xl p-5 border border-blue-200 space-y-3">
              <div className="flex items-center space-x-2 text-blue-950">
                <Ship className="w-5 h-5 text-blue-700" />
                <h4 className="font-black text-sm uppercase tracking-wider">Modalidade do Mar</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Grupos da Modalidade do Mar cumprem as ações fixas da Modalidade Básica <strong>MAIS</strong> as ações fixas específicas do Mar (marcadas com o ícone de navio).
              </p>
              <div className="bg-white p-3 rounded-xl border border-blue-200 text-xs space-y-1">
                <p className="font-bold text-blue-950">✔ Ações Fixas Padrão: Obrigatórias</p>
                <p className="font-bold text-blue-800 text-[11px]">✔ Ações do Mar (Ship): Obrigatórias</p>
                <p className="text-slate-500 text-[11px]">✖ Ações do Ar: Opcionais</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-start space-x-3 text-xs text-slate-700">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Sincronização Automática de Progressão:</strong> Sempre que a modalidade de um Grupo Escoteiro for alterada nesta tela de Configurações, o percentual de conclusão e os relatórios de todos os lobinhos associados a esse grupo serão automaticamente recalculados e atualizados em tempo real!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
