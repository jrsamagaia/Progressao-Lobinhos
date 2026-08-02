export type MatilhaColor = 'preta' | 'cinza' | 'castanha' | 'vermelha' | 'branca' | 'amarela';

export interface MatilhaInfo {
  id: MatilhaColor | string;
  nome: string;
  corHex: string;
  bgHex: string;
}

export type ModalidadeGrupo = 'Básica' | 'Ar' | 'Mar';

export interface GrupoEscoteiro {
  id: string;
  nome: string;
  numeral?: string;
  modalidade: ModalidadeGrupo;
}

export interface Alcateia {
  id: string;
  nome: string;
  grupoId: string;
}

export interface MatilhaConfig {
  id: string;
  nome: string;
  grupoId: string;
  alcateiaId: string;
  corHex?: string;
  bgHex?: string;
}

export type CargoAlcateia = 'lobinho' | 'primo' | 'segundo';

export type EtapaProgresso = 
  | 'pata_tenra' 
  | 'saltador' 
  | 'rastreador' 
  | 'cacador' 
  | 'cruzeiro_do_sul';

export interface EtapaInfo {
  id: EtapaProgresso;
  nome: string;
  descricao: string;
  insigniaUrl?: string;
  requisitosMinimos: string;
  ordem: number;
}

export type EixoId = 
  | 'habilidades_para_vida' 
  | 'meio_ambiente' 
  | 'paz_desenvolvimento' 
  | 'saude_bem_estar';

export interface EixoInfo {
  id: EixoId;
  nome: string;
  descricao: string;
  corHex: string;
  corLightHex: string;
  corBorderHex: string;
  icone: string;
  blocosIds: string[];
}

export interface AtividadeItem {
  id: string;
  texto: string;
  tipo: 'fixa' | 'variavel';
  icone?: string; // e.g. 'aviao', 'barco'
  dicaExplicativa?: string;
}

export interface BlocoProgresso {
  id: string;
  eixoId: EixoId;
  nome: string;
  objetivos: string;
  acoesFixas: AtividadeItem[];
  acoesVariaveis: AtividadeItem[];
  minAcoesVariaveis: number; // e.g. 5, 4, 3, 2
  especialidadesElegiveis?: string[];
  insigniaElegivel?: {
    nome: string;
    tipo: 'especialidade' | 'insignia';
  };
  itensEquivalenciaSubstitutos?: string[]; // Especialidades e Insígnias que substituem as ações variáveis segundo a Ferramenta de Equivalência PDF
  numeroPagina?: string;
}

export interface RegistroAtividadeConcluida {
  atividadeId: string;
  dataConclusao: string; // ISO format or YYYY-MM-DD
  observacao?: string;
  validadoPorChefe?: string; // Nome do chefe/Akela
}

export interface EspecialidadeConquistada {
  id: string;
  nome: string;
  ramo?: string; // e.g. "Ciência e Tecnologia", "Habilidades Escoteiras", "Serviços", "Desportos", "Cultura"
  nivel: 1 | 2;
  dataConquisita: string;
  validadoPorChefe?: string;
}

export interface InsigniaConquistada {
  id: string;
  nome: string;
  descricao?: string;
  dataConquisita: string;
  validadoPorChefe?: string;
}

export interface Lobinho {
  id: string;
  nome: string;
  nomeCompleto?: string;
  dataNascimento: string;
  dataIngresso: string;
  grupoId?: string;
  alcateiaId?: string;
  matilhaId?: string;
  matilha: MatilhaColor;
  cargo: CargoAlcateia;
  promessaFeita: boolean;
  dataPromessa?: string;
  fotoUrl?: string;
  observacoesMedicas?: string;
  contatoResponsavel?: string;
  
  // Progressão
  atividadesConcluidas: Record<string, RegistroAtividadeConcluida>; // key is atividadeId
  especialidades: EspecialidadeConquistada[];
  insignias: InsigniaConquistada[];
  
  // Novo Programa 2025/2026: Requisitos do Cruzeiro do Sul e Transições
  periodoAcolhidaConcluido?: boolean;
  caminhoCacadorConcluido?: boolean;
  caminhoCacadorData?: string;
  caminhoCacadorLocal?: string;
  caminhoCacadorCompanheiros?: string;
  caminhoCacadorReflexao?: string;
  
  autoavaliacaoConcluida?: boolean;
  autoavaliacaoRespostas?: {
    q1esforco?: number;
    q2participacao?: number;
    q3valores?: number;
    q4ajudaMatilha?: number;
    q5escolaFamilia?: number;
    desafioSuperado?: string;
    ajudaAlcateia?: string;
    boaAcaoComunidade?: string;
  };

  rocaConselhoAprovado?: boolean;
  rocaConselhoData?: string;

  caminhoRamoEscoteiroConcluido?: boolean;
  
  // Custom notes or actions entered by the scout
  notasPessoaisBlocos?: Record<string, string[]>; // key is blocoId, array of custom action descriptions
}

export interface FiltrosAlcateia {
  busca: string;
  matilha: MatilhaColor | 'todas';
  etapa: EtapaProgresso | 'todas';
}

export interface RelatorioChefe {
  totalLobinhos: number;
  porcentagemGeralAlcateia: number;
  progressoPorEixo: Record<EixoId, number>;
  lobinhosProntosPromessa: Lobinho[];
  lobinhosProntosEtapa: Array<{
    lobinho: Lobinho;
    proximaEtapa: EtapaProgresso;
    progressoMinimoAtendido: boolean;
  }>;
  lobinhosElegiveisCruzeiroDoSul: Lobinho[];
}
