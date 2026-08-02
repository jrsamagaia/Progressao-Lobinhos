import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  User, 
  Calendar, 
  Award, 
  ShieldCheck, 
  FileText, 
  Edit3, 
  Trash2, 
  CheckCircle,
  X,
  Building2,
  Users,
  Compass
} from 'lucide-react';
import { Lobinho, MatilhaColor, CargoAlcateia, EtapaProgresso, GrupoEscoteiro, Alcateia, MatilhaConfig } from '../types/lobinhos';
import { MATILHAS, ETAPAS } from '../data/cartilhaData';
import { calcularProgressoLobinho } from '../utils/progressionHelpers';

interface LobinhoListProps {
  lobinhos: Lobinho[];
  grupos?: GrupoEscoteiro[];
  alcateias?: Alcateia[];
  matilhas?: MatilhaConfig[];
  onSelectLobinho: (id: string) => void;
  onOpenProfileModal: (lobinho: Lobinho) => void;
  onSaveLobinho: (lobinho: Lobinho) => void;
  onDeleteLobinho: (id: string) => void;
}

export const LobinhoList: React.FC<LobinhoListProps> = ({
  lobinhos,
  grupos = [],
  alcateias = [],
  matilhas = [],
  onSelectLobinho,
  onOpenProfileModal,
  onSaveLobinho,
  onDeleteLobinho,
}) => {
  const [filterMatilha, setFilterMatilha] = useState<MatilhaColor | 'todas'>('todas');
  const [filterEtapa, setFilterEtapa] = useState<EtapaProgresso | 'todas'>('todas');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLobinho, setEditingLobinho] = useState<Partial<Lobinho> | null>(null);

  const defaultGrupoId = grupos[0]?.id || '';
  const defaultAlcId = alcateias.find((a) => a.grupoId === defaultGrupoId)?.id || alcateias[0]?.id || '';
  const defaultMatId = matilhas.find((m) => m.alcateiaId === defaultAlcId)?.id || matilhas[0]?.id || '';

  const handleOpenAdd = () => {
    setEditingLobinho({
      id: `lob_${Date.now()}`,
      nome: '',
      nomeCompleto: '',
      dataNascimento: '2016-01-01',
      dataIngresso: new Date().toISOString().slice(0, 10),
      grupoId: defaultGrupoId,
      alcateiaId: defaultAlcId,
      matilhaId: defaultMatId,
      matilha: 'preta',
      cargo: 'lobinho',
      promessaFeita: false,
      atividadesConcluidas: {},
      especialidades: [],
      insignias: [],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (l: Lobinho, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingLobinho({ ...l });
    setIsModalOpen(true);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLobinho?.nome) return;

    // Find matilha config if available
    const selectedMatConfig = matilhas.find((m) => m.id === editingLobinho.matilhaId);
    let matColor: MatilhaColor = editingLobinho.matilha || 'preta';
    if (selectedMatConfig) {
      const lowerMat = selectedMatConfig.nome.toLowerCase();
      if (lowerMat.includes('cinza')) matColor = 'cinza';
      else if (lowerMat.includes('castanha')) matColor = 'castanha';
      else if (lowerMat.includes('vermelha')) matColor = 'vermelha';
      else if (lowerMat.includes('branca')) matColor = 'branca';
      else if (lowerMat.includes('amarela')) matColor = 'amarela';
      else if (lowerMat.includes('preta')) matColor = 'preta';
    }

    const saved: Lobinho = {
      id: editingLobinho.id || `lob_${Date.now()}`,
      nome: editingLobinho.nome,
      nomeCompleto: editingLobinho.nomeCompleto || editingLobinho.nome,
      dataNascimento: editingLobinho.dataNascimento || '2016-01-01',
      dataIngresso: editingLobinho.dataIngresso || new Date().toISOString().slice(0, 10),
      grupoId: editingLobinho.grupoId || defaultGrupoId,
      alcateiaId: editingLobinho.alcateiaId || defaultAlcId,
      matilhaId: editingLobinho.matilhaId || defaultMatId,
      matilha: matColor,
      cargo: editingLobinho.cargo || 'lobinho',
      promessaFeita: !!editingLobinho.promessaFeita,
      dataPromessa: editingLobinho.dataPromessa,
      fotoUrl: editingLobinho.fotoUrl,
      observacoesMedicas: editingLobinho.observacoesMedicas,
      contatoResponsavel: editingLobinho.contatoResponsavel,
      atividadesConcluidas: editingLobinho.atividadesConcluidas || {},
      especialidades: editingLobinho.especialidades || [],
      insignias: editingLobinho.insignias || [],
      notasPessoaisBlocos: editingLobinho.notasPessoaisBlocos || {},
    };

    onSaveLobinho(saved);
    setIsModalOpen(false);
    setEditingLobinho(null);
  };

  // Filtering
  const lobinhosFiltrados = lobinhos.filter((l) => {
    const prog = calcularProgressoLobinho(l);
    const matchesMatilha = filterMatilha === 'todas' || l.matilha === filterMatilha;
    const matchesEtapa = filterEtapa === 'todas' || prog.etapaAtual === filterEtapa;
    const matchesSearch = !searchQuery || 
      l.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.nomeCompleto && l.nomeCompleto.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesMatilha && matchesEtapa && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Title & Action Row */}
      <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center space-x-2">
            <span>Integrantes da Alcateia Seeonee</span>
            <span className="bg-emerald-100 text-emerald-900 text-xs px-2.5 py-0.5 rounded-full font-bold border border-emerald-300">
              {lobinhos.length} Lobinhos
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Gerencie os dados dos lobinhos, atribua matilhas e cargos e visualize as fichas individuais.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-xs transition flex items-center justify-center space-x-2 cursor-pointer shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>Cadastrar Novo Lobinho</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
          />
        </div>

        {/* Matilha Filter */}
        <div>
          <select
            value={filterMatilha}
            onChange={(e) => setFilterMatilha(e.target.value as any)}
            className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none font-semibold text-slate-800 cursor-pointer"
          >
            <option value="todas">Todas as Matilhas</option>
            {MATILHAS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome}
              </option>
            ))}
          </select>
        </div>

        {/* Etapa Filter */}
        <div>
          <select
            value={filterEtapa}
            onChange={(e) => setFilterEtapa(e.target.value as any)}
            className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none font-semibold text-slate-800 cursor-pointer"
          >
            <option value="todas">Todas as Etapas</option>
            {ETAPAS.map((et) => (
              <option key={et.id} value={et.id}>
                {et.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lobinhos Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {lobinhosFiltrados.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-8 text-center text-stone-500 border border-stone-200">
            Nenhum lobinho cadastrado com os filtros selecionados.
          </div>
        ) : (
          lobinhosFiltrados.map((l) => {
            const prog = calcularProgressoLobinho(l);
            const mat = MATILHAS.find((m) => m.id === l.matilha);

            return (
              <div
                key={l.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between hover:border-emerald-400"
              >
                <div>
                  {/* Card Header Banner with Matilha Color */}
                  <div
                    className="p-3 text-white flex items-center justify-between"
                    style={{ backgroundColor: mat?.bgHex || '#065f46' }}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black uppercase tracking-wider bg-black/25 px-2 py-0.5 rounded-md">
                        Matilha {l.matilha}
                      </span>
                      <span className="text-xs font-semibold capitalize bg-white/20 px-2 py-0.5 rounded-md">
                        {l.cargo}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={(e) => handleOpenEdit(l, e)}
                        className="p-1 hover:bg-white/20 rounded-md transition text-white cursor-pointer"
                        title="Editar Dados do Lobinho"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Tem certeza que deseja excluir ${l.nome}?`)) {
                            onDeleteLobinho(l.id);
                          }
                        }}
                        className="p-1 hover:bg-rose-600/80 rounded-md transition text-white cursor-pointer"
                        title="Excluir Lobinho"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Lobinho Info Body */}
                  <div className="p-4 space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-400 flex items-center justify-center font-black text-emerald-900 text-xl overflow-hidden shrink-0 shadow-inner">
                        {l.fotoUrl ? (
                          <img src={l.fotoUrl} alt={l.nome} className="w-full h-full object-cover" />
                        ) : (
                          l.nome.charAt(0)
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-black text-slate-900 truncate leading-snug">{l.nome}</h3>
                        <p className="text-xs text-slate-500 truncate">{l.nomeCompleto || l.nome}</p>
                        <p className="text-[11px] font-bold text-emerald-800 mt-0.5">
                          Etapa: {ETAPAS.find(e => e.id === prog.etapaAtual)?.nome || prog.etapaAtual}
                        </p>
                      </div>
                    </div>

                    {/* Promessa Status */}
                    <div className="flex items-center justify-between text-xs bg-slate-50 border border-slate-200 rounded-lg p-2">
                      <span className="text-slate-600 font-medium">Promessa de Lobinho:</span>
                      {l.promessaFeita ? (
                        <span className="text-emerald-700 font-bold flex items-center">
                          <CheckCircle className="w-3.5 h-3.5 mr-1" /> Realizada ({l.dataPromessa || 'Sim'})
                        </span>
                      ) : (
                        <span className="text-amber-700 font-semibold italic">Ainda não realizada</span>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span>Cartilha Concluída</span>
                        <span className="text-emerald-950 font-black">{prog.percentualGeral}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5 border border-slate-300">
                        <div
                          className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                          style={{ width: `${prog.percentualGeral}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 text-right">
                        {prog.totalConcluidas} ações registradas
                      </p>
                    </div>

                    {/* Badges Counts */}
                    <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-1.5">
                        <span className="text-emerald-900 font-black text-base block">{l.especialidades.length}</span>
                        <span className="text-[10px] text-emerald-800 font-medium uppercase tracking-wider">Especialidades</span>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-1.5">
                        <span className="text-amber-900 font-black text-base block">{l.insignias.length}</span>
                        <span className="text-[10px] text-amber-800 font-medium uppercase tracking-wider">Insígnias</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center space-x-2">
                  <button
                    onClick={() => onSelectLobinho(l.id)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 rounded-xl transition text-center cursor-pointer shadow-xs"
                  >
                    Marcar Cartilha
                  </button>
                  <button
                    onClick={() => onOpenProfileModal(l)}
                    className="bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 font-bold text-xs py-2 px-3 rounded-xl transition flex items-center space-x-1 cursor-pointer"
                    title="Ver Ficha de Progressão para Impressão"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Ficha</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal Add/Edit Lobinho */}
      {isModalOpen && editingLobinho && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border-2 border-emerald-600 relative space-y-4 my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-900 border-b border-emerald-200 pb-2">
              {editingLobinho.id && lobinhos.some(x => x.id === editingLobinho.id)
                ? 'Editar Dados do Lobinho'
                : 'Cadastrar Novo Lobinho'}
            </h3>

            <form onSubmit={handleSaveSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Nome de Lobinho / Apelido *</label>
                <input
                  type="text"
                  required
                  value={editingLobinho.nome || ''}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, nome: e.target.value })}
                  placeholder="Ex: Mowgli, Kaa, Akela, Joãozinho..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={editingLobinho.nomeCompleto || ''}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, nomeCompleto: e.target.value })}
                  placeholder="Ex: Mowgli de Oliveira Silva"
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
              </div>

              {/* Hierarchical Structure Selection */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3">
                <p className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center space-x-1">
                  <Building2 className="w-3.5 h-3.5 text-emerald-800" />
                  <span>Vincular ao Grupo, Alcateia e Matilha</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-0.5 text-[11px]">Grupo Escoteiro *</label>
                    <select
                      required
                      value={editingLobinho.grupoId || defaultGrupoId}
                      onChange={(e) => {
                        const newGrpId = e.target.value;
                        const matchingAlc = alcateias.find((a) => a.grupoId === newGrpId);
                        const matchingMat = matilhas.find((m) => m.grupoId === newGrpId);
                        setEditingLobinho({
                          ...editingLobinho,
                          grupoId: newGrpId,
                          alcateiaId: matchingAlc ? matchingAlc.id : editingLobinho.alcateiaId,
                          matilhaId: matchingMat ? matchingMat.id : editingLobinho.matilhaId,
                        });
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs font-semibold focus:outline-none text-slate-800 cursor-pointer"
                    >
                      {grupos.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.nome} ({g.modalidade})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-0.5 text-[11px]">Alcateia *</label>
                    <select
                      required
                      value={editingLobinho.alcateiaId || defaultAlcId}
                      onChange={(e) => {
                        const newAlcId = e.target.value;
                        const matchingMat = matilhas.find((m) => m.alcateiaId === newAlcId);
                        setEditingLobinho({
                          ...editingLobinho,
                          alcateiaId: newAlcId,
                          matilhaId: matchingMat ? matchingMat.id : editingLobinho.matilhaId,
                        });
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs font-semibold focus:outline-none text-slate-800 cursor-pointer"
                    >
                      {alcateias
                        .filter((a) => a.grupoId === (editingLobinho.grupoId || defaultGrupoId))
                        .map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.nome}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-0.5 text-[11px]">Matilha *</label>
                    <select
                      required
                      value={editingLobinho.matilhaId || defaultMatId}
                      onChange={(e) => {
                        const newMatId = e.target.value;
                        const matObj = matilhas.find((m) => m.id === newMatId);
                        let mColor: MatilhaColor = 'preta';
                        if (matObj) {
                          const name = matObj.nome.toLowerCase();
                          if (name.includes('cinza')) mColor = 'cinza';
                          else if (name.includes('castanha')) mColor = 'castanha';
                          else if (name.includes('vermelha')) mColor = 'vermelha';
                          else if (name.includes('branca')) mColor = 'branca';
                          else if (name.includes('amarela')) mColor = 'amarela';
                          else if (name.includes('preta')) mColor = 'preta';
                        }
                        setEditingLobinho({
                          ...editingLobinho,
                          matilhaId: newMatId,
                          matilha: mColor,
                        });
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs font-semibold focus:outline-none text-slate-800 cursor-pointer"
                    >
                      {matilhas
                        .filter((m) => m.alcateiaId === (editingLobinho.alcateiaId || defaultAlcId))
                        .map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.nome}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Cargo na Alcateia *</label>
                <select
                  value={editingLobinho.cargo || 'lobinho'}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, cargo: e.target.value as CargoAlcateia })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs font-semibold focus:outline-none capitalize text-slate-800 cursor-pointer"
                >
                  <option value="lobinho">Lobinho</option>
                  <option value="primo">Primo de Matilha</option>
                  <option value="segundo">Segundo de Matilha</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Data de Nascimento</label>
                  <input
                    type="date"
                    value={editingLobinho.dataNascimento || ''}
                    onChange={(e) => setEditingLobinho({ ...editingLobinho, dataNascimento: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Data de Ingresso</label>
                  <input
                    type="date"
                    value={editingLobinho.dataIngresso || ''}
                    onChange={(e) => setEditingLobinho({ ...editingLobinho, dataIngresso: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                  />
                </div>
              </div>

              {/* Promessa Check */}
              <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-emerald-950">Promessa de Lobinho Realizada?</p>
                  <p className="text-[11px] text-emerald-800 font-medium">Concede a Insígnia da Promessa e avança para Pata Acompanhadora.</p>
                </div>
                <input
                  type="checkbox"
                  checked={!!editingLobinho.promessaFeita}
                  onChange={(e) => setEditingLobinho({ 
                    ...editingLobinho, 
                    promessaFeita: e.target.checked,
                    dataPromessa: e.target.checked ? (editingLobinho.dataPromessa || new Date().toISOString().slice(0, 10)) : undefined
                  })}
                  className="w-5 h-5 accent-emerald-700 cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">URL da Foto (opcional)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={editingLobinho.fotoUrl || ''}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, fotoUrl: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Contato do Responsável</label>
                <input
                  type="text"
                  placeholder="Ex: Maria (Mãe) - (11) 99999-8888"
                  value={editingLobinho.contatoResponsavel || ''}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, contatoResponsavel: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Observações Médicas / Restrições Alimentares</label>
                <textarea
                  rows={2}
                  placeholder="Alergias, medicamentos, restrições..."
                  value={editingLobinho.observacoesMedicas || ''}
                  onChange={(e) => setEditingLobinho({ ...editingLobinho, observacoesMedicas: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition cursor-pointer shadow-xs"
                >
                  Salvar Lobinho
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
