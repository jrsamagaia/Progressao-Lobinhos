import { Lobinho, EtapaProgresso, EixoId, RelatorioChefe, GrupoEscoteiro, ModalidadeGrupo } from '../types/lobinhos';
import { BLOCOS, EIXOS, ETAPAS } from '../data/cartilhaData';

export function isAtividadeFixaObrigatoria(
  iconeAtividade: string | undefined,
  modalidadeGrupo: ModalidadeGrupo = 'Básica'
): boolean {
  if (!iconeAtividade) return true; // Atividade básica comum
  if (iconeAtividade === 'Plane') {
    return modalidadeGrupo === 'Ar';
  }
  if (iconeAtividade === 'Ship') {
    return modalidadeGrupo === 'Mar';
  }
  return true;
}

export interface BlocoStats {
  blocoId: string;
  blocoNome: string;
  eixoId: EixoId;
  totalFixas: number;
  fixasConcluidas: number;
  minVariaveis: number;
  variaveisConcluidas: number;
  substituidoPorEquivalencia?: boolean;
  itemSubstitutoNome?: string;
  percentual: number; // 0 to 100
  concluido: boolean;
}

export interface EixoStats {
  eixoId: EixoId;
  eixoNome: string;
  percentual: number; // 0 to 100
  blocosConcluidos: number;
  totalBlocos: number;
}

export interface LobinhoProgressoCompleto {
  percentualGeral: number; // 0 to 100
  totalAtividadesMinimas: number;
  totalConcluidas: number;
  statsBlocos: Record<string, BlocoStats>;
  statsEixos: Record<EixoId, EixoStats>;
  etapaAtual: EtapaProgresso;
  proximaEtapa: EtapaProgresso | null;
  prontoParaCruzeiroDoSul: boolean;
  pendenciasProximaEtapa: string[];
}

export function calcularProgressoLobinho(
  lobinho: Lobinho,
  grupos: GrupoEscoteiro[] = []
): LobinhoProgressoCompleto {
  // Descobre a modalidade do grupo do lobinho
  let modalidadeLobinho: ModalidadeGrupo = 'Básica';
  if (lobinho.grupoId && grupos.length > 0) {
    const grp = grupos.find((g) => g.id === lobinho.grupoId);
    if (grp) {
      modalidadeLobinho = grp.modalidade;
    }
  }

  const statsBlocos: Record<string, BlocoStats> = {};
  const statsEixos: Record<EixoId, EixoStats> = {
    habilidades_para_vida: { eixoId: 'habilidades_para_vida', eixoNome: EIXOS.habilidades_para_vida.nome, percentual: 0, blocosConcluidos: 0, totalBlocos: 4 },
    meio_ambiente: { eixoId: 'meio_ambiente', eixoNome: EIXOS.meio_ambiente.nome, percentual: 0, blocosConcluidos: 0, totalBlocos: 4 },
    paz_desenvolvimento: { eixoId: 'paz_desenvolvimento', eixoNome: EIXOS.paz_desenvolvimento.nome, percentual: 0, blocosConcluidos: 0, totalBlocos: 5 },
    saude_bem_estar: { eixoId: 'saude_bem_estar', eixoNome: EIXOS.saude_bem_estar.nome, percentual: 0, blocosConcluidos: 0, totalBlocos: 5 },
  };

  let somaTotalRequerida = 0;
  let somaTotalConcluidoEfetivo = 0;
  let totalAtividadesContadas = 0;

  // Lista de todas as conquistas do lobinho para análise de equivalência
  const conquistasEspecialidades = (lobinho.especialidades || []).map((e) => e.nome.trim());
  const conquistasInsignias = (lobinho.insignias || []).map((i) => i.nome.trim());
  const todasConquistas = [...conquistasEspecialidades, ...conquistasInsignias];

  Object.values(BLOCOS).forEach((bloco) => {
    // Filtra apenas as ações fixas que são OBRIGATÓRIAS para a modalidade do grupo do lobinho
    const acoesFixasObrigatorias = bloco.acoesFixas.filter((af) =>
      isAtividadeFixaObrigatoria(af.icone, modalidadeLobinho)
    );

    const totalFixas = acoesFixasObrigatorias.length;
    const minVariaveis = bloco.minAcoesVariaveis;
    const metaBloco = totalFixas + minVariaveis;

    let fixasConcluidas = 0;
    acoesFixasObrigatorias.forEach((af) => {
      if (lobinho.atividadesConcluidas[af.id]) {
        fixasConcluidas++;
      }
    });

    let variaveisConcluidas = 0;
    bloco.acoesVariaveis.forEach((av) => {
      if (lobinho.atividadesConcluidas[av.id]) {
        variaveisConcluidas++;
      }
    });

    // Análise de Equivalência do Ramo Lobinho
    const substitutos = bloco.itensEquivalenciaSubstitutos || [];
    let substituidoPorEquivalencia = false;
    let itemSubstitutoNome: string | undefined = undefined;

    if (substitutos.length > 0) {
      const match = substitutos.find((sub) =>
        todasConquistas.some((c) => {
          const normC = c.toLowerCase();
          const normSub = sub.toLowerCase();
          return (
            normC === normSub ||
            normC.includes(normSub) ||
            normSub.includes(normC)
          );
        })
      );
      if (match) {
        substituidoPorEquivalencia = true;
        itemSubstitutoNome = match;
      }
    }

    const variaveisEfetivas = substituidoPorEquivalencia
      ? minVariaveis
      : Math.min(variaveisConcluidas, minVariaveis);

    const concluidoEfetivo = fixasConcluidas + variaveisEfetivas;
    const percentualBloco = metaBloco > 0 ? Math.round((concluidoEfetivo / metaBloco) * 100) : 100;
    const concluido = fixasConcluidas === totalFixas && (variaveisConcluidas >= minVariaveis || substituidoPorEquivalencia);

    statsBlocos[bloco.id] = {
      blocoId: bloco.id,
      blocoNome: bloco.nome,
      eixoId: bloco.eixoId,
      totalFixas,
      fixasConcluidas,
      minVariaveis,
      variaveisConcluidas,
      substituidoPorEquivalencia,
      itemSubstitutoNome,
      percentual: percentualBloco,
      concluido,
    };

    somaTotalRequerida += metaBloco;
    somaTotalConcluidoEfetivo += concluidoEfetivo;
    totalAtividadesContadas += (fixasConcluidas + variaveisConcluidas);

    if (concluido && statsEixos[bloco.eixoId]) {
      statsEixos[bloco.eixoId].blocosConcluidos++;
    }
  });

  // Calculate percentage per Eixo
  (Object.keys(statsEixos) as EixoId[]).forEach((eixoId) => {
    const blocosDoEixo = EIXOS[eixoId].blocosIds;
    let somaPerc = 0;
    blocosDoEixo.forEach((bId) => {
      if (statsBlocos[bId]) {
        somaPerc += statsBlocos[bId].percentual;
      }
    });
    statsEixos[eixoId].percentual = Math.round(somaPerc / blocosDoEixo.length);
  });

  const percentualGeral = somaTotalRequerida > 0 
    ? Math.min(100, Math.round((somaTotalConcluidoEfetivo / somaTotalRequerida) * 100))
    : 0;

  // Determine Etapa baseada nos Blocos de Aprendizagem Concluídos (Novo Programa Guia 2025/2026)
  const totalBlocosConcluidos = Object.values(statsBlocos).filter((b) => b.concluido).length;
  const totalFixasIncompletas = Object.values(statsBlocos).reduce(
    (acc, b) => acc + (b.totalFixas - b.fixasConcluidas),
    0
  );

  let etapaAtual: EtapaProgresso = 'pata_tenra';
  let proximaEtapa: EtapaProgresso | null = 'saltador';

  if (!lobinho.promessaFeita) {
    etapaAtual = 'pata_tenra';
    proximaEtapa = 'saltador';
  } else if (
    totalBlocosConcluidos === 18 &&
    totalFixasIncompletas === 0 &&
    lobinho.caminhoCacadorConcluido &&
    lobinho.autoavaliacaoConcluida &&
    lobinho.rocaConselhoAprovado
  ) {
    etapaAtual = 'cruzeiro_do_sul';
    proximaEtapa = null;
  } else if (totalBlocosConcluidos >= 13) {
    etapaAtual = 'cacador';
    proximaEtapa = 'cruzeiro_do_sul';
  } else if (totalBlocosConcluidos >= 8) {
    etapaAtual = 'rastreador';
    proximaEtapa = 'cacador';
  } else if (totalBlocosConcluidos >= 4) {
    etapaAtual = 'saltador';
    proximaEtapa = 'rastreador';
  } else {
    etapaAtual = 'pata_tenra';
    proximaEtapa = 'saltador';
  }

  const pendenciasProximaEtapa: string[] = [];
  if (!lobinho.promessaFeita) {
    pendenciasProximaEtapa.push('Realizar a Cerimônia de Promessa do Lobinho');
  }

  if (proximaEtapa === 'saltador') {
    if (totalBlocosConcluidos < 4) {
      pendenciasProximaEtapa.push(`Concluir no mínimo 4 Blocos de Aprendizagem (atualmente: ${totalBlocosConcluidos} de 4)`);
    }
  } else if (proximaEtapa === 'rastreador') {
    if (totalBlocosConcluidos < 8) {
      pendenciasProximaEtapa.push(`Concluir no mínimo 8 Blocos de Aprendizagem (atualmente: ${totalBlocosConcluidos} de 8)`);
    }
  } else if (proximaEtapa === 'cacador') {
    if (totalBlocosConcluidos < 13) {
      pendenciasProximaEtapa.push(`Concluir no mínimo 13 Blocos de Aprendizagem (atualmente: ${totalBlocosConcluidos} de 13)`);
    }
  } else if (proximaEtapa === 'cruzeiro_do_sul') {
    if (totalBlocosConcluidos < 18) {
      pendenciasProximaEtapa.push(`Concluir todos os 18 Blocos de Aprendizagem da Progressão Pessoal (atualmente: ${totalBlocosConcluidos} de 18)`);
    }
    if (totalFixasIncompletas > 0) {
      pendenciasProximaEtapa.push(`Cumprir 100% das ações fixas de todos os blocos (pendentes: ${totalFixasIncompletas} ações fixas)`);
    }
    if (!lobinho.caminhoCacadorConcluido) {
      pendenciasProximaEtapa.push('Realizar a atividade especial ao ar livre "Caminho do Caçador" (trilha 1km, orientação Cruzeiro do Sul, fogueira/refeição)');
    }
    if (!lobinho.autoavaliacaoConcluida) {
      pendenciasProximaEtapa.push('Preencher a "Minha Autoavaliação - Ramo Lobinho"');
    }
    if (!lobinho.rocaConselhoAprovado) {
      pendenciasProximaEtapa.push('Receber aprovação e avaliação positiva dos companheiros e Velhos Lobos na Roca de Conselho');
    }
  }

  const prontoParaCruzeiroDoSul = 
    lobinho.promessaFeita && 
    totalBlocosConcluidos === 18 && 
    totalFixasIncompletas === 0 &&
    !!lobinho.caminhoCacadorConcluido &&
    !!lobinho.autoavaliacaoConcluida &&
    !!lobinho.rocaConselhoAprovado;

  return {
    percentualGeral,
    totalAtividadesMinimas: somaTotalRequerida,
    totalConcluidas: totalAtividadesContadas,
    statsBlocos,
    statsEixos,
    etapaAtual,
    proximaEtapa,
    prontoParaCruzeiroDoSul,
    pendenciasProximaEtapa,
  };
}

export function gerarRelatorioAlcateia(
  lobinhos: Lobinho[],
  grupos: GrupoEscoteiro[] = []
): RelatorioChefe {
  if (lobinhos.length === 0) {
    return {
      totalLobinhos: 0,
      porcentagemGeralAlcateia: 0,
      progressoPorEixo: {
        habilidades_para_vida: 0,
        meio_ambiente: 0,
        paz_desenvolvimento: 0,
        saude_bem_estar: 0,
      },
      lobinhosProntosPromessa: [],
      lobinhosProntosEtapa: [],
      lobinhosElegiveisCruzeiroDoSul: [],
    };
  }

  let somaGeral = 0;
  const somaEixos: Record<EixoId, number> = {
    habilidades_para_vida: 0,
    meio_ambiente: 0,
    paz_desenvolvimento: 0,
    saude_bem_estar: 0,
  };

  const lobinhosProntosPromessa: Lobinho[] = [];
  const lobinhosProntosEtapa: Array<{
    lobinho: Lobinho;
    proximaEtapa: EtapaProgresso;
    progressoMinimoAtendido: boolean;
  }> = [];
  const lobinhosElegiveisCruzeiroDoSul: Lobinho[] = [];

  lobinhos.forEach((l) => {
    const prog = calcularProgressoLobinho(l, grupos);
    somaGeral += prog.percentualGeral;

    (Object.keys(somaEixos) as EixoId[]).forEach((eixo) => {
      somaEixos[eixo] += prog.statsEixos[eixo].percentual;
    });

    if (!l.promessaFeita && Object.keys(l.atividadesConcluidas).length >= 3) {
      lobinhosProntosPromessa.push(l);
    }

    if (prog.proximaEtapa && prog.pendenciasProximaEtapa.length === 0) {
      lobinhosProntosEtapa.push({
        lobinho: l,
        proximaEtapa: prog.proximaEtapa,
        progressoMinimoAtendido: true,
      });
    }

    if (prog.prontoParaCruzeiroDoSul) {
      lobinhosElegiveisCruzeiroDoSul.push(l);
    }
  });

  const total = lobinhos.length;
  return {
    totalLobinhos: total,
    porcentagemGeralAlcateia: Math.round(somaGeral / total),
    progressoPorEixo: {
      habilidades_para_vida: Math.round(somaEixos.habilidades_para_vida / total),
      meio_ambiente: Math.round(somaEixos.meio_ambiente / total),
      paz_desenvolvimento: Math.round(somaEixos.paz_desenvolvimento / total),
      saude_bem_estar: Math.round(somaEixos.saude_bem_estar / total),
    },
    lobinhosProntosPromessa,
    lobinhosProntosEtapa,
    lobinhosElegiveisCruzeiroDoSul,
  };
}
