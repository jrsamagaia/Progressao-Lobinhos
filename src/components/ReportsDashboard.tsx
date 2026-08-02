import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  BarChart3, 
  Printer, 
  Award, 
  CheckCircle, 
  AlertCircle, 
  Crown, 
  Users, 
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { Lobinho, EixoId, GrupoEscoteiro } from '../types/lobinhos';
import { EIXOS, MATILHAS, ETAPAS } from '../data/cartilhaData';
import { gerarRelatorioAlcateia, calcularProgressoLobinho } from '../utils/progressionHelpers';

interface ReportsDashboardProps {
  lobinhos: Lobinho[];
  grupos?: GrupoEscoteiro[];
  onSelectLobinho: (id: string) => void;
  onOpenProfileModal: (lobinho: Lobinho) => void;
}

export const ReportsDashboard: React.FC<ReportsDashboardProps> = ({
  lobinhos,
  grupos = [],
  onSelectLobinho,
  onOpenProfileModal,
}) => {
  const relatorio = gerarRelatorioAlcateia(lobinhos, grupos);

  // Data for Eixo Chart
  const dataEixos = (Object.keys(EIXOS) as EixoId[]).map((eixoId) => ({
    name: EIXOS[eixoId].nome,
    porcentagem: relatorio.progressoPorEixo[eixoId] || 0,
    cor: EIXOS[eixoId].corHex,
  }));

  // Data for Matilha Chart
  const dataMatilhas = MATILHAS.map((m) => {
    const lobinhosDaMatilha = lobinhos.filter((l) => l.matilha === m.id);
    if (lobinhosDaMatilha.length === 0) return { name: m.nome, media: 0, count: 0, cor: m.bgHex };

    const soma = lobinhosDaMatilha.reduce((acc, l) => acc + calcularProgressoLobinho(l).percentualGeral, 0);
    return {
      name: m.nome.replace('Matilha ', ''),
      media: Math.round(soma / lobinhosDaMatilha.length),
      count: lobinhosDaMatilha.length,
      cor: m.bgHex,
    };
  });

  // Distribution by Etapa
  const dataEtapas = ETAPAS.map((et) => {
    const count = lobinhos.filter((l) => calcularProgressoLobinho(l).etapaAtual === et.id).length;
    return { name: et.nome.split(' ')[1] || et.nome, value: count };
  }).filter((d) => d.value > 0);

  const COLORS_PIE = ['#795548', '#d32f2f', '#1976d2', '#388e3c', '#f57c00'];

  const handleImprimirRelatorio = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-12 print:p-0 print:space-y-4">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 print:border-none print:shadow-none">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-emerald-800" />
            <h2 className="text-2xl font-black text-slate-900">Relatórios de Progresso para Chefes</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Métricas consolidadas da Alcateia, alertas de promessa, recomendações de passagem de etapa e qualificação para o Cruzeiro do Sul.
          </p>
        </div>

        <button
          onClick={handleImprimirRelatorio}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-xs transition flex items-center justify-center space-x-2 cursor-pointer shrink-0 print:hidden"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir / Exportar PDF</span>
        </button>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center shrink-0 border border-emerald-300">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{relatorio.totalLobinhos}</span>
            <span className="text-xs text-slate-500 font-medium">Lobinhos Ativos</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center shrink-0 border border-emerald-300">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{relatorio.porcentagemGeralAlcateia}%</span>
            <span className="text-xs text-slate-500 font-medium">Média de Progresso Geral</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-900 font-bold flex items-center justify-center shrink-0 border border-sky-300">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{relatorio.lobinhosProntosEtapa.length}</span>
            <span className="text-xs text-slate-500 font-medium">Prontos p/ Nova Etapa</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 border border-amber-300">
            <Crown className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{relatorio.lobinhosElegiveisCruzeiroDoSul.length}</span>
            <span className="text-xs text-slate-500 font-medium">Elegíveis Cruzeiro do Sul</span>
          </div>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print:grid-cols-1">
        {/* Progress by Eixo */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
            <span>Média de Progresso por Eixo Escoteiro</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataEixos} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} textAnchor="end" angle={-15} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip formatter={(val) => [`${val}%`, 'Média Concluída']} />
                <Bar dataKey="porcentagem" radius={[8, 8, 0, 0]}>
                  {dataEixos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cor} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress by Matilha */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
            <span>Média de Progresso por Matilha</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataMatilhas} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip formatter={(val, _n, props) => [`${val}% (${props.payload.count} lobinhos)`, 'Progresso Médio']} />
                <Bar dataKey="media" radius={[8, 8, 0, 0]}>
                  {dataMatilhas.map((entry, index) => (
                    <Cell key={`cell-m-${index}`} fill={entry.cor} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Actionable Recommendations for Scout Leaders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Promessa Recommender */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-emerald-900 border-b border-emerald-200 pb-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <h3 className="font-black text-sm uppercase tracking-wider text-slate-900">Prontos para Promessa ({relatorio.lobinhosProntosPromessa.length})</h3>
          </div>

          {relatorio.lobinhosProntosPromessa.length === 0 ? (
            <p className="text-xs text-slate-500 italic">Todos os lobinhos ativos com atividades já realizaram a promessa.</p>
          ) : (
            <div className="space-y-2">
              {relatorio.lobinhosProntosPromessa.map((l) => (
                <div key={l.id} className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-emerald-950">{l.nome}</p>
                    <p className="text-[11px] text-emerald-800 capitalize font-medium">Matilha {l.matilha} • {Object.keys(l.atividadesConcluidas).length} ações feitas</p>
                  </div>
                  <button
                    onClick={() => onSelectLobinho(l.id)}
                    className="bg-emerald-700 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg hover:bg-emerald-800 cursor-pointer transition shadow-xs"
                  >
                    Ver Cartilha
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Next Etapa Candidates */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-sky-950 border-b border-sky-200 pb-2">
            <Award className="w-5 h-5 text-sky-700" />
            <h3 className="font-black text-sm uppercase tracking-wider text-slate-900">Passagem de Etapa ({relatorio.lobinhosProntosEtapa.length})</h3>
          </div>

          {relatorio.lobinhosProntosEtapa.length === 0 ? (
            <p className="text-xs text-slate-500 italic">Nenhum lobinho com requisitos 100% preenchidos para a próxima etapa neste momento.</p>
          ) : (
            <div className="space-y-2">
              {relatorio.lobinhosProntosEtapa.map(({ lobinho, proximaEtapa }) => (
                <div key={lobinho.id} className="bg-sky-50/70 p-3 rounded-xl border border-sky-200 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-sky-950">{lobinho.nome}</p>
                    <p className="text-[11px] text-sky-800 font-medium">Recomendado para: <strong>{proximaEtapa.replace(/_/g, ' ').toUpperCase()}</strong></p>
                  </div>
                  <button
                    onClick={() => onOpenProfileModal(lobinho)}
                    className="bg-sky-700 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg hover:bg-sky-800 cursor-pointer transition shadow-xs"
                  >
                    Ficha PDF
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cruzeiro do Sul Candidates */}
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-850 to-emerald-950 text-white rounded-2xl p-5 border border-emerald-700 shadow-md space-y-3">
          <div className="flex items-center space-x-2 border-b border-emerald-700/80 pb-2">
            <Crown className="w-5 h-5 text-amber-400" />
            <h3 className="font-black text-sm uppercase tracking-wider text-amber-300">Grande Prêmio Cruzeiro do Sul</h3>
          </div>

          {relatorio.lobinhosElegiveisCruzeiroDoSul.length === 0 ? (
            <p className="text-xs text-emerald-200/80 italic font-medium">
              Nenhum lobinho atendeu todos os requisitos do Cruzeiro do Sul ainda (requer os 18 Blocos de Aprendizagem + Caminho do Caçador + Autoavaliação e Roca de Conselho).
            </p>
          ) : (
            <div className="space-y-2">
              {relatorio.lobinhosElegiveisCruzeiroDoSul.map((l) => (
                <div key={l.id} className="bg-emerald-950/80 p-3 rounded-xl border border-emerald-700 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-white">{l.nome}</p>
                    <p className="text-[11px] text-amber-300 font-medium">
                      {l.especialidades.length} Esp. • {l.insignias.length} Insígnias • Prontíssimo!
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenProfileModal(l)}
                    className="bg-amber-400 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-lg hover:bg-amber-300 cursor-pointer transition shadow-xs"
                  >
                    Emitir Ata
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Roster Detailed Table for Chief Archive */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-lg font-black text-slate-900">Resumo de Acompanhamento da Alcateia</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase font-black tracking-wider text-[11px] border-b border-slate-200">
                <th className="p-3">Lobinho</th>
                <th className="p-3">Matilha</th>
                <th className="p-3">Etapa Atual</th>
                <th className="p-3">Progresso Cartilha</th>
                <th className="p-3">Especialidades</th>
                <th className="p-3">Insígnias</th>
                <th className="p-3 print:hidden">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {lobinhos.map((l) => {
                const prog = calcularProgressoLobinho(l, grupos);
                return (
                  <tr key={l.id} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-bold text-slate-900">{l.nome}</td>
                    <td className="p-3 capitalize text-slate-700 font-medium">{l.matilha}</td>
                    <td className="p-3 font-semibold text-emerald-800">{prog.etapaAtual.replace(/_/g, ' ').toUpperCase()}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-600 h-full" style={{ width: `${prog.percentualGeral}%` }} />
                        </div>
                        <span className="font-bold text-slate-800">{prog.percentualGeral}%</span>
                      </div>
                    </td>
                    <td className="p-3 font-bold text-slate-800">{l.especialidades.length}</td>
                    <td className="p-3 font-bold text-slate-800">{l.insignias.length}</td>
                    <td className="p-3 print:hidden">
                      <button
                        onClick={() => onOpenProfileModal(l)}
                        className="text-emerald-700 hover:text-emerald-900 font-bold hover:underline cursor-pointer"
                      >
                        Ficha PDF
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
