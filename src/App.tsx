import React, { useState, useEffect } from 'react';
import { Lobinho, GrupoEscoteiro, Alcateia, MatilhaConfig } from './types/lobinhos';
import { 
  getStoredLobinhos, 
  saveStoredLobinhos, 
  getStoredGrupos,
  saveStoredGrupos,
  getStoredAlcateias,
  saveStoredAlcateias,
  getStoredMatilhas,
  saveStoredMatilhas,
  resetToDefaultData, 
  exportDataAsJSON 
} from './utils/storage';
import { Header } from './components/Header';
import { CartilhaViewer } from './components/CartilhaViewer';
import { LobinhoList } from './components/LobinhoList';
import { EspecialidadesManager } from './components/EspecialidadesManager';
import { ReportsDashboard } from './components/ReportsDashboard';
import { AkelaAIModal } from './components/AkelaAIModal';
import { LobinhoProfileModal } from './components/LobinhoProfileModal';
import { ConfiguracoesManager } from './components/ConfiguracoesManager';

export default function App() {
  const [lobinhos, setLobinhos] = useState<Lobinho[]>([]);
  const [grupos, setGrupos] = useState<GrupoEscoteiro[]>([]);
  const [alcateias, setAlcateias] = useState<Alcateia[]>([]);
  const [matilhas, setMatilhas] = useState<MatilhaConfig[]>([]);

  const [selectedLobinhoId, setSelectedLobinhoId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'cartilha' | 'alcateia' | 'especialidades' | 'relatorios' | 'ia_akela' | 'configuracoes'>('cartilha');
  const [profileModalLobinho, setProfileModalLobinho] = useState<Lobinho | null>(null);

  useEffect(() => {
    const loadedLobinhos = getStoredLobinhos();
    const loadedGrupos = getStoredGrupos();
    const loadedAlcateias = getStoredAlcateias();
    const loadedMatilhas = getStoredMatilhas();

    setLobinhos(loadedLobinhos);
    setGrupos(loadedGrupos);
    setAlcateias(loadedAlcateias);
    setMatilhas(loadedMatilhas);

    if (loadedLobinhos.length > 0) {
      setSelectedLobinhoId(loadedLobinhos[0].id);
    }
  }, []);

  const handleUpdateLobinho = (updated: Lobinho) => {
    const novasLista = lobinhos.map((l) => (l.id === updated.id ? updated : l));
    setLobinhos(novasLista);
    saveStoredLobinhos(novasLista);
  };

  const handleSaveLobinho = (saved: Lobinho) => {
    const existe = lobinhos.some((l) => l.id === saved.id);
    let novasLista: Lobinho[];
    if (existe) {
      novasLista = lobinhos.map((l) => (l.id === saved.id ? saved : l));
    } else {
      novasLista = [...lobinhos, saved];
    }
    setLobinhos(novasLista);
    saveStoredLobinhos(novasLista);
    setSelectedLobinhoId(saved.id);
  };

  const handleDeleteLobinho = (id: string) => {
    const novasLista = lobinhos.filter((l) => l.id !== id);
    setLobinhos(novasLista);
    saveStoredLobinhos(novasLista);
    if (selectedLobinhoId === id) {
      setSelectedLobinhoId(novasLista.length > 0 ? novasLista[0].id : '');
    }
  };

  const handleUpdateGrupos = (newGrupos: GrupoEscoteiro[]) => {
    setGrupos(newGrupos);
    saveStoredGrupos(newGrupos);
  };

  const handleUpdateAlcateias = (newAlcateias: Alcateia[]) => {
    setAlcateias(newAlcateias);
    saveStoredAlcateias(newAlcateias);
  };

  const handleUpdateMatilhas = (newMatilhas: MatilhaConfig[]) => {
    setMatilhas(newMatilhas);
    saveStoredMatilhas(newMatilhas);
  };

  const handleExportData = () => {
    exportDataAsJSON(lobinhos, grupos, alcateias, matilhas);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.lobinhos && Array.isArray(json.lobinhos)) {
          setLobinhos(json.lobinhos);
          saveStoredLobinhos(json.lobinhos);
          if (json.grupos) { setGrupos(json.grupos); saveStoredGrupos(json.grupos); }
          if (json.alcateias) { setAlcateias(json.alcateias); saveStoredAlcateias(json.alcateias); }
          if (json.matilhas) { setMatilhas(json.matilhas); saveStoredMatilhas(json.matilhas); }
          if (json.lobinhos.length > 0) setSelectedLobinhoId(json.lobinhos[0].id);
          alert('Dados da Alcateia e Estrutura importados com sucesso!');
        } else if (Array.isArray(json) && json.length > 0) {
          setLobinhos(json);
          saveStoredLobinhos(json);
          setSelectedLobinhoId(json[0].id);
          alert('Dados dos Lobinhos importados com sucesso!');
        } else {
          alert('Formato de arquivo JSON inválido.');
        }
      } catch (err) {
        alert('Erro ao carregar o arquivo de backup.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = () => {
    if (confirm('Deseja restaurar os dados de exemplo da Alcateia Seeonee e Grupos? Suas alterações locais serão resetadas.')) {
      const resetado = resetToDefaultData();
      setLobinhos(resetado.lobinhos);
      setGrupos(resetado.grupos);
      setAlcateias(resetado.alcateias);
      setMatilhas(resetado.matilhas);
      setSelectedLobinhoId(resetado.lobinhos[0].id);
    }
  };

  const selectedLobinho = lobinhos.find((l) => l.id === selectedLobinhoId) || (lobinhos.length > 0 ? lobinhos[0] : null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedLobinho={selectedLobinho}
        lobinhos={lobinhos}
        grupos={grupos}
        alcateias={alcateias}
        setSelectedLobinhoId={setSelectedLobinhoId}
        onExport={handleExportData}
        onImport={handleImportData}
        onReset={handleResetData}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'cartilha' && (
          <CartilhaViewer
            selectedLobinho={selectedLobinho}
            lobinhos={lobinhos}
            grupos={grupos}
            setSelectedLobinhoId={setSelectedLobinhoId}
            onUpdateLobinho={handleUpdateLobinho}
          />
        )}

        {activeTab === 'alcateia' && (
          <LobinhoList
            lobinhos={lobinhos}
            grupos={grupos}
            alcateias={alcateias}
            matilhas={matilhas}
            onSelectLobinho={(id) => {
              setSelectedLobinhoId(id);
              setActiveTab('cartilha');
            }}
            onOpenProfileModal={(l) => setProfileModalLobinho(l)}
            onSaveLobinho={handleSaveLobinho}
            onDeleteLobinho={handleDeleteLobinho}
          />
        )}

        {activeTab === 'especialidades' && (
          <EspecialidadesManager
            lobinhos={lobinhos}
            selectedLobinho={selectedLobinho}
            setSelectedLobinhoId={setSelectedLobinhoId}
            onUpdateLobinho={handleUpdateLobinho}
          />
        )}

        {activeTab === 'relatorios' && (
          <ReportsDashboard
            lobinhos={lobinhos}
            grupos={grupos}
            onSelectLobinho={(id) => {
              setSelectedLobinhoId(id);
              setActiveTab('cartilha');
            }}
            onOpenProfileModal={(l) => setProfileModalLobinho(l)}
          />
        )}

        {activeTab === 'ia_akela' && (
          <AkelaAIModal lobinhos={lobinhos} selectedLobinho={selectedLobinho} />
        )}

        {activeTab === 'configuracoes' && (
          <ConfiguracoesManager
            grupos={grupos}
            alcateias={alcateias}
            matilhas={matilhas}
            onUpdateGrupos={handleUpdateGrupos}
            onUpdateAlcateias={handleUpdateAlcateias}
            onUpdateMatilhas={handleUpdateMatilhas}
          />
        )}
      </main>

      {/* Printable Profile Card Modal */}
      {profileModalLobinho && (
        <LobinhoProfileModal
          lobinho={profileModalLobinho}
          grupos={grupos}
          alcateias={alcateias}
          matilhas={matilhas}
          onClose={() => setProfileModalLobinho(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-200/80 border-t border-slate-300 py-4 text-center text-xs text-slate-600 print:hidden">
        <p className="font-semibold text-slate-700">
          Progressão dos Lobinhos • Baseado na Cartilha Oficial das Ações da Progressão Pessoal • Escoteiros do Brasil
        </p>
        <p className="text-[11px] text-slate-500 mt-0.5">
          "O Lobinho ouve o Velho Lobo. O Lobinho não escuta a si mesmo. Melhores Possíveis!"
        </p>
      </footer>
    </div>
  );
}
