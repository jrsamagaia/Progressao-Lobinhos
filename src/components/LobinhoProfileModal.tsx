import React from 'react';
import { X, Printer, Award, Sparkles, CheckCircle2, Calendar, User, BookOpen, Building2 } from 'lucide-react';
import { Lobinho, EixoId, RegistroAtividadeConcluida, GrupoEscoteiro, Alcateia, MatilhaConfig } from '../types/lobinhos';
import { EIXOS, BLOCOS } from '../data/cartilhaData';
import { calcularProgressoLobinho } from '../utils/progressionHelpers';

interface LobinhoProfileModalProps {
  lobinho: Lobinho;
  grupos?: GrupoEscoteiro[];
  alcateias?: Alcateia[];
  matilhas?: MatilhaConfig[];
  onClose: () => void;
}

export const LobinhoProfileModal: React.FC<LobinhoProfileModalProps> = ({
  lobinho,
  grupos = [],
  alcateias = [],
  matilhas = [],
  onClose,
}) => {
  const prog = calcularProgressoLobinho(lobinho, grupos);

  const grp = grupos.find((g) => g.id === lobinho.grupoId) || grupos[0];
  const alc = alcateias.find((a) => a.id === lobinho.alcateiaId) || alcateias[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:bg-white print:p-0 print:static print:overflow-visible">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl border-2 border-emerald-600 relative space-y-6 my-auto print:border-none print:shadow-none print:p-0 print:max-w-none">
        {/* Close & Print Buttons */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 print:hidden">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-black text-slate-900">Ficha Individual de Progressão do Lobinho</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Ficha</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Header Card */}
        <div className="border-2 border-emerald-800 rounded-xl p-4 bg-emerald-50/40 space-y-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 border-b border-emerald-200 pb-4">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center font-black text-3xl text-emerald-900 overflow-hidden shrink-0">
                {lobinho.fotoUrl ? (
                  <img src={lobinho.fotoUrl} alt={lobinho.nome} className="w-full h-full object-cover" />
                ) : (
                  lobinho.nome.charAt(0)
                )}
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900">{lobinho.nome}</h2>
                <p className="text-xs text-slate-600 font-semibold">{lobinho.nomeCompleto || lobinho.nome}</p>
                <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                  <span className="bg-emerald-800 text-white text-xs px-2.5 py-0.5 rounded-md font-bold uppercase">
                    Matilha {lobinho.matilha}
                  </span>
                  <span className="bg-emerald-100 text-emerald-950 border border-emerald-300 text-xs px-2 py-0.5 rounded-md font-bold capitalize">
                    {lobinho.cargo}
                  </span>
                  <span className="bg-slate-900 text-amber-300 text-xs px-2.5 py-0.5 rounded-md font-black">
                    {prog.etapaAtual.replace(/_/g, ' ').toUpperCase()}
                  </span>
                  {grp && (
                    <span className="bg-emerald-950 text-emerald-200 border border-emerald-700 text-xs px-2 py-0.5 rounded-md font-bold">
                      {grp.nome} ({grp.modalidade})
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="text-right text-xs text-slate-700 space-y-1 sm:border-l sm:border-emerald-200 sm:pl-4 font-medium">
              <p><strong>Nascimento:</strong> {lobinho.dataNascimento || 'N/I'}</p>
              <p><strong>Ingresso:</strong> {lobinho.dataIngresso || 'N/I'}</p>
              <p><strong>Promessa:</strong> {lobinho.promessaFeita ? `Realizada (${lobinho.dataPromessa || 'Sim'})` : 'Pendente'}</p>
              {lobinho.contatoResponsavel && <p><strong>Responsável:</strong> {lobinho.contatoResponsavel}</p>}
            </div>
          </div>

          {/* Progress per Eixo Bar Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {(Object.keys(EIXOS) as EixoId[]).map((eixoId) => {
              const eixo = EIXOS[eixoId];
              const stat = prog.statsEixos[eixoId];

              return (
                <div key={eixoId} className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-1">
                  <div className="flex justify-between font-bold text-slate-800 text-[11px]">
                    <span className="truncate">{eixo.nome}</span>
                    <span>{stat.percentual}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${stat.percentual}%`, backgroundColor: eixo.corHex }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Earned Specialties & Insígnias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <h3 className="font-black text-slate-900 flex items-center space-x-1.5 text-sm">
              <Award className="w-4 h-4 text-emerald-700" />
              <span>Especialidades Conquistadas ({lobinho.especialidades.length})</span>
            </h3>
            {lobinho.especialidades.length === 0 ? (
              <p className="text-slate-500 italic">Nenhuma especialidade registrada.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {lobinho.especialidades.map((e) => (
                  <span key={e.id} className="bg-white border border-emerald-300 text-emerald-950 font-bold px-2 py-1 rounded-md shadow-2xs">
                    {e.nome} (Nível {e.nivel})
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <h3 className="font-black text-slate-900 flex items-center space-x-1.5 text-sm">
              <Sparkles className="w-4 h-4 text-sky-700" />
              <span>Insígnias Conquistadas ({lobinho.insignias.length})</span>
            </h3>
            {lobinho.insignias.length === 0 ? (
              <p className="text-slate-500 italic">Nenhuma insígnia registrada.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {lobinho.insignias.map((i) => (
                  <span key={i.id} className="bg-sky-100 border border-sky-300 text-sky-950 font-bold px-2 py-1 rounded-md">
                    {i.nome}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Cruzeiro do Sul Qualification Box */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-amber-950 text-sm flex items-center space-x-1.5">
              <span>⭐ Qualificação do Cruzeiro do Sul (Novo Programa)</span>
            </h3>
            <span className={`font-black px-2.5 py-0.5 rounded-full text-[11px] ${
              prog.prontoParaCruzeiroDoSul
                ? 'bg-emerald-700 text-white'
                : 'bg-amber-200 text-amber-900'
            }`}>
              {prog.prontoParaCruzeiroDoSul ? '✓ Elegível / Aprovado' : 'Em Andamento'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-1 font-semibold text-amber-900">
            <div>• 18 Blocos de Aprendizagem: <strong>{prog.percentualGeral === 100 ? '100% Completo' : `${prog.percentualGeral}%`}</strong></div>
            <div>• Caminho do Caçador: <strong>{lobinho.caminhoCacadorConcluido ? `Sim (${lobinho.caminhoCacadorData || 'Realizado'})` : 'Pendente'}</strong></div>
            <div>• Autoavaliação: <strong>{lobinho.autoavaliacaoConcluida ? 'Concluída' : 'Pendente'}</strong></div>
            <div>• Roca de Conselho: <strong>{lobinho.rocaConselhoAprovado ? `Sim (${lobinho.rocaConselhoData || 'Aprovado'})` : 'Pendente'}</strong></div>
          </div>
        </div>

        {/* Completed Activities Log */}
        <div className="space-y-3 text-xs">
          <h3 className="font-black text-slate-900 text-sm flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>Histórico de Atividades Concluídas ({prog.totalConcluidas} ações)</span>
          </h3>

          <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-xl p-3 space-y-2 bg-slate-50 divide-y divide-slate-200/80">
            {Object.keys(lobinho.atividadesConcluidas).length === 0 ? (
              <p className="text-slate-500 italic font-medium">Nenhuma atividade registrada na cartilha ainda.</p>
            ) : (
              Object.values(lobinho.atividadesConcluidas).map((reg: RegistroAtividadeConcluida) => {
                let textoAtividade = reg.atividadeId;
                Object.values(BLOCOS).forEach((b) => {
                  const achouFixa = b.acoesFixas.find((af) => af.id === reg.atividadeId);
                  if (achouFixa) textoAtividade = achouFixa.texto;
                  const achouVar = b.acoesVariaveis.find((av) => av.id === reg.atividadeId);
                  if (achouVar) textoAtividade = achouVar.texto;
                });

                return (
                  <div key={reg.atividadeId} className="pt-2 first:pt-0 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 leading-snug">{textoAtividade}</p>
                      {reg.observacao && <p className="text-[11px] text-emerald-800 italic">Obs: {reg.observacao}</p>}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-300 px-2 py-0.5 rounded-md shrink-0">
                      {reg.dataConclusao}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Signatures for Chief Archive */}
        <div className="pt-6 border-t border-slate-300 grid grid-cols-2 gap-8 text-center text-xs text-slate-700">
          <div>
            <div className="border-b border-slate-400 mb-1 w-3/4 mx-auto" />
            <p className="font-bold">Assinatura de Akela / Chefe de Seção</p>
          </div>
          <div>
            <div className="border-b border-slate-400 mb-1 w-3/4 mx-auto" />
            <p className="font-bold">Data de Validação da Chefia</p>
          </div>
        </div>
      </div>
    </div>
  );
};
