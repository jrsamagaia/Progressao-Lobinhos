import { Lobinho, GrupoEscoteiro, Alcateia, MatilhaConfig } from '../types/lobinhos';
import { INITIAL_LOBINHOS, INITIAL_GRUPOS, INITIAL_ALCATEIAS, INITIAL_MATILHAS } from '../data/initialAlcateia';

const STORAGE_KEY_LOBINHOS = 'alcateia_lobinhos_v1';
const STORAGE_KEY_GRUPOS = 'alcateia_grupos_v1';
const STORAGE_KEY_ALCATEIAS = 'alcateia_alcateias_v1';
const STORAGE_KEY_MATILHAS = 'alcateia_matilhas_v1';

export function getStoredLobinhos(): Lobinho[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LOBINHOS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_LOBINHOS, JSON.stringify(INITIAL_LOBINHOS));
      return INITIAL_LOBINHOS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_LOBINHOS;
  } catch (err) {
    console.error('Erro ao ler do localStorage:', err);
    return INITIAL_LOBINHOS;
  }
}

export function saveStoredLobinhos(lobinhos: Lobinho[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_LOBINHOS, JSON.stringify(lobinhos));
  } catch (err) {
    console.error('Erro ao salvar no localStorage:', err);
  }
}

export function getStoredGrupos(): GrupoEscoteiro[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_GRUPOS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_GRUPOS, JSON.stringify(INITIAL_GRUPOS));
      return INITIAL_GRUPOS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_GRUPOS;
  } catch (err) {
    console.error('Erro ao ler grupos do localStorage:', err);
    return INITIAL_GRUPOS;
  }
}

export function saveStoredGrupos(grupos: GrupoEscoteiro[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_GRUPOS, JSON.stringify(grupos));
  } catch (err) {
    console.error('Erro ao salvar grupos:', err);
  }
}

export function getStoredAlcateias(): Alcateia[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ALCATEIAS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_ALCATEIAS, JSON.stringify(INITIAL_ALCATEIAS));
      return INITIAL_ALCATEIAS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_ALCATEIAS;
  } catch (err) {
    console.error('Erro ao ler alcateias do localStorage:', err);
    return INITIAL_ALCATEIAS;
  }
}

export function saveStoredAlcateias(alcateias: Alcateia[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_ALCATEIAS, JSON.stringify(alcateias));
  } catch (err) {
    console.error('Erro ao salvar alcateias:', err);
  }
}

export function getStoredMatilhas(): MatilhaConfig[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MATILHAS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_MATILHAS, JSON.stringify(INITIAL_MATILHAS));
      return INITIAL_MATILHAS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_MATILHAS;
  } catch (err) {
    console.error('Erro ao ler matilhas do localStorage:', err);
    return INITIAL_MATILHAS;
  }
}

export function saveStoredMatilhas(matilhas: MatilhaConfig[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_MATILHAS, JSON.stringify(matilhas));
  } catch (err) {
    console.error('Erro ao salvar matilhas:', err);
  }
}

export function resetToDefaultData(): {
  lobinhos: Lobinho[];
  grupos: GrupoEscoteiro[];
  alcateias: Alcateia[];
  matilhas: MatilhaConfig[];
} {
  try {
    localStorage.setItem(STORAGE_KEY_LOBINHOS, JSON.stringify(INITIAL_LOBINHOS));
    localStorage.setItem(STORAGE_KEY_GRUPOS, JSON.stringify(INITIAL_GRUPOS));
    localStorage.setItem(STORAGE_KEY_ALCATEIAS, JSON.stringify(INITIAL_ALCATEIAS));
    localStorage.setItem(STORAGE_KEY_MATILHAS, JSON.stringify(INITIAL_MATILHAS));
  } catch (err) {
    console.error('Erro ao resetar dados:', err);
  }
  return {
    lobinhos: INITIAL_LOBINHOS,
    grupos: INITIAL_GRUPOS,
    alcateias: INITIAL_ALCATEIAS,
    matilhas: INITIAL_MATILHAS,
  };
}

export function exportDataAsJSON(
  lobinhos: Lobinho[],
  grupos: GrupoEscoteiro[] = [],
  alcateias: Alcateia[] = [],
  matilhas: MatilhaConfig[] = []
): void {
  const exportPayload = {
    lobinhos,
    grupos,
    alcateias,
    matilhas,
    exportDate: new Date().toISOString(),
  };
  const jsonStr = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `alcateia_sistema_completo_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
