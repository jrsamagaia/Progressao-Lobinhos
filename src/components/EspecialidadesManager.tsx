import React, { useState } from 'react';
import { 
  Award, 
  Plus, 
  Search, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  User, 
  Trash2,
  ShieldCheck,
  Star
} from 'lucide-react';
import { Lobinho, EspecialidadeConquistada, InsigniaConquistada } from '../types/lobinhos';
import { TODAS_INSIGNIAS } from '../data/cartilhaData';

interface EspecialidadesManagerProps {
  lobinhos: Lobinho[];
  selectedLobinho: Lobinho | null;
  setSelectedLobinhoId: (id: string) => void;
  onUpdateLobinho: (updated: Lobinho) => void;
}

const ESPECIALIDADES_SUGERIDAS = [
  'Aeronáutica', 'Administração', 'Agricultura', 'Animais Venenosos', 'Anatomia Humana', 
  'Aquarismo', 'Arqueologia', 'Arquitetura e Urbanismo', 'Arte Digital', 'Artes Marciais',
  'Artes Visuais', 'Artesanato', 'Astronomia', 'Babá', 'Biblioteconomia', 'Biologia',
  'Botânica', 'Canoagem', 'Capoeira', 'Cartografia', 'Ciclismo', 'Comunicação',
  'Confeitaria', 'Corrida de Orientação', 'Corrida de Rua', 'Costura e Estilismo',
  'Criptografia', 'Culinária', 'Culinária Mateira', 'Desportos Inclusivos', 'Desenho',
  'Educação Financeira', 'Empreendedorismo', 'Entomologia', 'Escalada', 'Escotismo Mundial',
  'Esporte de Quadra', 'Etiqueta', 'Fogo de Conselho', 'Fotografia', 'Futebol',
  'Geografia', 'Geologia', 'Grafite', 'História do Escotismo', 'História Local',
  'Inclusão', 'Informática', 'Jornalismo', 'Libras', 'Línguas', 'Mágica e Ilusionismo',
  'Manicure', 'Marcenaria', 'Marinharia', 'Matemática', 'Mecânica de Automóveis',
  'Meteorologia', 'Natação', 'Nutrição', 'Oratória', 'Patinação', 'Pioneiria',
  'Pintura', 'Prevenção de Incêndio', 'Primeiros Socorros', 'Programação',
  'Química', 'Radioamadorismo', 'Robótica', 'Segurança no Trânsito', 'Sobrevivência',
  'Tênis de Mesa', 'Vendas', 'Web Design', 'Xadrez', 'Yoga', 'Zoologia'
];

export const EspecialidadesManager: React.FC<EspecialidadesManagerProps> = ({
  lobinhos,
  selectedLobinho,
  setSelectedLobinhoId,
  onUpdateLobinho,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'especialidades' | 'insignias'>('especialidades');
  const [searchTerm, setSearchTerm] = useState('');
  
  // New Award Form State
  const [nomeEspecialidade, setNomeEspecialidade] = useState('');
  const [ramo, setRamo] = useState('Habilidades Escoteiras');
  const [nivel, setNivel] = useState<1 | 2>(1);
  const [nomeInsignia, setNomeInsignia] = useState(TODAS_INSIGNIAS[0]);
  const [dataConquista, setDataConquista] = useState(new Date().toISOString().slice(0, 10));
  const [chefeValidador, setChefeValidador] = useState('Akela');

  if (!selectedLobinho) {
    return (
      <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-8 text-center max-w-2xl mx-auto my-8 shadow-xs">
        <Award className="w-16 h-16 text-emerald-700 mx-auto mb-3" />
        <h2 className="text-2xl font-black text-emerald-950 mb-2">Selecione um Lobinho</h2>
        <p className="text-emerald-800 text-xs mb-6 font-medium">
          Escolha um lobinho da alcateia para conceder e gerenciar suas especialidades e insígnias.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-left">
          {lobinhos.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedLobinhoId(l.id)}
              className="p-3 bg-white hover:bg-emerald-100/70 border border-slate-200 rounded-xl transition text-xs font-bold text-emerald-950 flex items-center space-x-2 cursor-pointer shadow-xs"
            >
              <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0 border border-emerald-300">
                {l.nome.charAt(0)}
              </span>
              <span className="truncate">{l.nome}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const handleAdicionarEspecialidade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeEspecialidade.trim()) return;

    const nova: EspecialidadeConquistada = {
      id: `esp_${Date.now()}`,
      nome: nomeEspecialidade.trim(),
      ramo,
      nivel,
      dataConquisita: dataConquista,
      validadoPorChefe: chefeValidador,
    };

    const existentes = selectedLobinho.especialidades.filter(
      (e) => e.nome.toLowerCase() !== nova.nome.toLowerCase()
    );

    const atualizados = [...existentes, nova];
    onUpdateLobinho({ ...selectedLobinho, especialidades: atualizados });

    setNomeEspecialidade('');
  };

  const handleRemoverEspecialidade = (id: string) => {
    const atualizados = selectedLobinho.especialidades.filter((e) => e.id !== id);
    onUpdateLobinho({ ...selectedLobinho, especialidades: atualizados });
  };

  const handleAdicionarInsignia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeInsignia) return;

    const nova: InsigniaConquistada = {
      id: `ins_${Date.now()}`,
      nome: nomeInsignia,
      dataConquisita: dataConquista,
      validadoPorChefe: chefeValidador,
    };

    const existentes = selectedLobinho.insignias.filter(
      (i) => i.nome.toLowerCase() !== nova.nome.toLowerCase()
    );

    const atualizados = [...existentes, nova];
    onUpdateLobinho({ ...selectedLobinho, insignias: atualizados });
  };

  const handleRemoverInsignia = (id: string) => {
    const atualizados = selectedLobinho.insignias.filter((i) => i.id !== id);
    onUpdateLobinho({ ...selectedLobinho, insignias: atualizados });
  };

  const especialidadesFiltradas = selectedLobinho.especialidades.filter((e) =>
    e.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white p-5 rounded-2xl shadow-md border-2 border-emerald-700/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
            Gerenciamento de Distintivos e Conquistas
          </span>
          <h2 className="text-2xl font-black text-white">{selectedLobinho.nome}</h2>
          <p className="text-xs text-emerald-200 mt-0.5 font-medium">
            Matilha {selectedLobinho.matilha.toUpperCase()} • {selectedLobinho.especialidades.length} Especialidades • {selectedLobinho.insignias.length} Insígnias
          </p>
        </div>

        {/* Lobinho Selector */}
        <div className="bg-emerald-950/90 border border-emerald-700 rounded-xl p-2.5 flex items-center space-x-2">
          <span className="text-xs font-bold text-emerald-200">Trocar Lobinho:</span>
          <select
            value={selectedLobinho.id}
            onChange={(e) => setSelectedLobinhoId(e.target.value)}
            className="bg-emerald-900 text-white font-bold text-xs p-1.5 rounded-lg focus:outline-none cursor-pointer border border-emerald-700"
          >
            {lobinhos.map((l) => (
              <option key={l.id} value={l.id}>
                {l.nome} ({l.matilha})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-4">
        <button
          onClick={() => setActiveSubTab('especialidades')}
          className={`pb-3 px-2 font-black text-sm transition cursor-pointer flex items-center space-x-2 border-b-2 ${
            activeSubTab === 'especialidades'
              ? 'border-emerald-700 text-emerald-950'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-600" />
          <span>Especialidades ({selectedLobinho.especialidades.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('insignias')}
          className={`pb-3 px-2 font-black text-sm transition cursor-pointer flex items-center space-x-2 border-b-2 ${
            activeSubTab === 'insignias'
              ? 'border-emerald-700 text-emerald-950'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Insígnias de Interesse Especial ({selectedLobinho.insignias.length})</span>
        </button>
      </div>

      {/* Subtab 1: Especialidades */}
      {activeSubTab === 'especialidades' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form to Grant Specialty */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 h-fit">
            <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
              <Plus className="w-4 h-4 text-emerald-700" />
              <span>Conceder Nova Especialidade</span>
            </h3>

            <form onSubmit={handleAdicionarEspecialidade} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Nome da Especialidade *</label>
                <input
                  type="text"
                  required
                  list="sugestoes-esp"
                  placeholder="Ex: Primeiros Socorros, Culinária Mateira..."
                  value={nomeEspecialidade}
                  onChange={(e) => setNomeEspecialidade(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
                <datalist id="sugestoes-esp">
                  {ESPECIALIDADES_SUGERIDAS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Ramo do Conhecimento</label>
                <select
                  value={ramo}
                  onChange={(e) => setRamo(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs font-semibold focus:outline-none text-slate-800"
                >
                  <option value="Habilidades Escoteiras">Habilidades Escoteiras</option>
                  <option value="Ciência e Tecnologia">Ciência e Tecnologia</option>
                  <option value="Serviços">Serviços</option>
                  <option value="Desportos">Desportos</option>
                  <option value="Cultura">Cultura</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Nível Conquistado *</label>
                <div className="grid grid-cols-2 gap-2">
                  {[1, 2].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNivel(n as 1 | 2)}
                      className={`py-2 rounded-lg font-bold text-xs border transition cursor-pointer ${
                        nivel === n
                          ? 'bg-emerald-700 text-white border-emerald-800 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      Nível {n} ({n === 1 ? '1/3' : '2/3'})
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Data</label>
                  <input
                    type="date"
                    value={dataConquista}
                    onChange={(e) => setDataConquista(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-xs focus:outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Chefe Validador</label>
                  <input
                    type="text"
                    value={chefeValidador}
                    onChange={(e) => setChefeValidador(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-xs focus:outline-none text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-xs transition cursor-pointer mt-2"
              >
                Registrar Especialidade
              </button>
            </form>
          </div>

          {/* List of Earned Specialties */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900">
                Especialidades Conquistadas por {selectedLobinho.nome}
              </h3>
              <div className="relative min-w-[180px]">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filtrar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none text-slate-800"
                />
              </div>
            </div>

            {especialidadesFiltradas.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center text-slate-500 border border-slate-200">
                Nenhuma especialidade registrada para este lobinho ainda.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {especialidadesFiltradas.map((esp) => (
                  <div
                    key={esp.id}
                    className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:border-emerald-400 transition flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{esp.nome}</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 font-medium">{esp.ramo || 'Geral'}</p>

                      <div className="flex items-center space-x-1 text-amber-500 pt-1">
                        {[1, 2].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= esp.nivel ? 'fill-amber-400 text-amber-500' : 'text-slate-200'
                            }`}
                          />
                        ))}
                        <span className="text-xs font-black text-slate-800 ml-1">Nível {esp.nivel}</span>
                      </div>

                      <p className="text-[10px] text-slate-400 pt-1">
                        Conquistado em {esp.dataConquisita} • Por: {esp.validadoPorChefe || 'Chefe'}
                      </p>
                    </div>

                    <button
                      onClick={() => handleRemoverEspecialidade(esp.id)}
                      className="text-slate-300 hover:text-rose-600 transition p-1 shrink-0 cursor-pointer"
                      title="Remover Especialidade"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subtab 2: Insígnias */}
      {activeSubTab === 'insignias' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form to Grant Insignia */}
          <div className="bg-white rounded-2xl p-5 border-2 border-sky-200 shadow-xs space-y-4 h-fit">
            <h3 className="text-base font-black text-sky-950 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-sky-800" />
              <span>Conceder Insígnia Especial</span>
            </h3>

            <form onSubmit={handleAdicionarInsignia} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-800 mb-1">Insígnia Oficial de Interesse Especial *</label>
                <select
                  value={nomeInsignia}
                  onChange={(e) => setNomeInsignia(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {TODAS_INSIGNIAS.map((ins) => (
                    <option key={ins} value={ins}>
                      {ins}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Data da Cerimônia</label>
                  <input
                    type="date"
                    value={dataConquista}
                    onChange={(e) => setDataConquista(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-1.5 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Chefe Validador</label>
                  <input
                    type="text"
                    value={chefeValidador}
                    onChange={(e) => setChefeValidador(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-1.5 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-sky-800 hover:bg-sky-900 text-white font-bold py-2.5 px-4 rounded-xl shadow-xs transition cursor-pointer mt-2"
              >
                Conceder Insígnia
              </button>
            </form>
          </div>

          {/* List of Earned Insígnias */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-black text-amber-950">
              Insígnias Conquistadas por {selectedLobinho.nome}
            </h3>

            {selectedLobinho.insignias.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center text-stone-500 border border-stone-200">
                Nenhuma insígnia concedida a este lobinho ainda.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedLobinho.insignias.map((ins) => (
                  <div
                    key={ins.id}
                    className="bg-gradient-to-br from-sky-50 to-white rounded-xl p-4 border border-sky-300 shadow-xs hover:border-sky-500 transition flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-5 h-5 text-sky-600 shrink-0" />
                        <h4 className="font-bold text-sky-950 text-sm leading-snug">{ins.nome}</h4>
                      </div>
                      <p className="text-[11px] text-stone-600">Insígnia de Interesse Especial (Ações da Progressão Pessoal)</p>
                      <p className="text-[10px] text-stone-400 pt-1">
                        Concedida em {ins.dataConquisita} • Validador: {ins.validadoPorChefe || 'Chefe'}
                      </p>
                    </div>

                    <button
                      onClick={() => handleRemoverInsignia(ins.id)}
                      className="text-stone-300 hover:text-rose-600 transition p-1 shrink-0"
                      title="Remover Insígnia"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
